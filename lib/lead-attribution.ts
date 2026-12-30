// Session-scoped campaign attribution for the lead form.
// Values go to the Google Sheet only (columns N–S). Nothing here is sent to
// analytics, and nothing personal or health-related is stored.

export const CAMPAIGN_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "gclid",
  "fbclid",
] as const;

export type CampaignKey = (typeof CAMPAIGN_KEYS)[number];

export type CampaignParams = Record<CampaignKey, string>;

export type LeadSource = CampaignParams & {
  pagePath: string;
  referrer: string;
};

type StoredAttribution = CampaignParams & {
  referrer: string;
};

export type AttributionStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

export type AttributionEnv = {
  pathname: string;
  search: string;
  referrer: string;
  origin: string;
  hostname: string;
  storage: AttributionStorage | null;
};

export const LEAD_ATTRIBUTION_STORAGE_KEY = "careconnect.leadAttribution";

const EMPTY_CAMPAIGN: CampaignParams = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  gclid: "",
  fbclid: "",
};

// Used when sessionStorage is missing or throws, so in-tab navigation can
// still keep the landing campaign for this JavaScript runtime.
let memoryStore: StoredAttribution | null = null;

export function resetLeadAttributionMemoryForTests(): void {
  memoryStore = null;
}

function emptyCampaign(): CampaignParams {
  return { ...EMPTY_CAMPAIGN };
}

function emptyStored(): StoredAttribution {
  return { ...EMPTY_CAMPAIGN, referrer: "" };
}

export function readCampaignParams(search: string): CampaignParams {
  const query = search.startsWith("?") ? search.slice(1) : search;
  const params = new URLSearchParams(query);
  const campaign = emptyCampaign();
  for (const key of CAMPAIGN_KEYS) {
    campaign[key] = params.get(key) ?? "";
  }
  return campaign;
}

export function hasCampaignParams(campaign: CampaignParams): boolean {
  return CAMPAIGN_KEYS.some((key) => campaign[key] !== "");
}

function hostnameKey(hostname: string): string {
  return hostname.replace(/^www\./i, "").toLowerCase();
}

export function isExternalReferrer(
  referrer: string,
  hostname: string,
): boolean {
  if (!referrer) return false;
  try {
    const url = new URL(referrer);
    if (url.protocol !== "http:" && url.protocol !== "https:") return false;
    return hostnameKey(url.hostname) !== hostnameKey(hostname);
  } catch {
    return false;
  }
}

function parseStored(raw: string | null): StoredAttribution | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<StoredAttribution>;
    if (!value || typeof value !== "object") return null;
    const stored = emptyStored();
    for (const key of CAMPAIGN_KEYS) {
      stored[key] = typeof value[key] === "string" ? value[key] : "";
    }
    stored.referrer = typeof value.referrer === "string" ? value.referrer : "";
    return stored;
  } catch {
    return null;
  }
}

function readStored(env: AttributionEnv): StoredAttribution | null {
  if (env.storage) {
    try {
      const parsed = parseStored(env.storage.getItem(LEAD_ATTRIBUTION_STORAGE_KEY));
      if (parsed) return parsed;
    } catch {
      // Fall through to the in-memory copy.
    }
  }
  return memoryStore;
}

function writeStored(env: AttributionEnv, stored: StoredAttribution): void {
  memoryStore = stored;
  if (!env.storage) return;
  try {
    env.storage.setItem(LEAD_ATTRIBUTION_STORAGE_KEY, JSON.stringify(stored));
  } catch {
    // Keep the in-memory copy; submission must still work.
  }
}

function browserStorage(): AttributionStorage | null {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export function browserAttributionEnv(): AttributionEnv | null {
  if (typeof window === "undefined") return null;
  return {
    pathname: window.location.pathname,
    search: window.location.search,
    referrer: document.referrer,
    origin: window.location.origin,
    hostname: window.location.hostname,
    storage: browserStorage(),
  };
}

// Record the current page's campaign set (replacing any earlier set as a
// whole) and keep an external referrer. Internal referrers never overwrite a
// stored external one.
export function captureLeadAttribution(
  env: AttributionEnv | null = browserAttributionEnv(),
): void {
  if (!env) return;

  const current = readCampaignParams(env.search);
  const stored = readStored(env) ?? emptyStored();
  const next: StoredAttribution = hasCampaignParams(current)
    ? { ...current, referrer: stored.referrer }
    : { ...stored };

  if (isExternalReferrer(env.referrer, env.hostname)) {
    next.referrer = env.referrer;
  }

  writeStored(env, next);
}

function referrerForSubmit(
  env: AttributionEnv,
  stored: StoredAttribution | null,
): string {
  if (isExternalReferrer(env.referrer, env.hostname)) return env.referrer;
  if (stored?.referrer) return stored.referrer;
  // No external referrer this visit: keep the previous document.referrer
  // behaviour (empty, or an internal URL after a full page load).
  return env.referrer;
}

// Source fields posted with the lead. Current-page campaign params win;
// otherwise the session landing set is used. pagePath is always the page
// the form was sent from.
export function readLeadSource(
  env: AttributionEnv | null = browserAttributionEnv(),
): LeadSource {
  if (!env) {
    return { pagePath: "", referrer: "", ...emptyCampaign() };
  }

  try {
    captureLeadAttribution(env);
  } catch {
    // Attribution must never block a booking request.
  }

  const current = readCampaignParams(env.search);
  const stored = readStored(env);
  const campaign = hasCampaignParams(current)
    ? current
    : stored
      ? {
          utm_source: stored.utm_source,
          utm_medium: stored.utm_medium,
          utm_campaign: stored.utm_campaign,
          gclid: stored.gclid,
          fbclid: stored.fbclid,
        }
      : emptyCampaign();

  return {
    pagePath: env.pathname,
    referrer: referrerForSubmit(env, stored),
    ...campaign,
  };
}
