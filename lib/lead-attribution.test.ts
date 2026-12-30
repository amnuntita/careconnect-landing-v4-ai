import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";

import {
  captureLeadAttribution,
  readLeadSource,
  resetLeadAttributionMemoryForTests,
  type AttributionEnv,
  type AttributionStorage,
} from "./lead-attribution.ts";

function memoryStorage(
  initial: Record<string, string> = {},
): AttributionStorage & { data: Record<string, string> } {
  const data = { ...initial };
  return {
    data,
    getItem(key) {
      return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
    },
    setItem(key, value) {
      data[key] = value;
    },
  };
}

function throwingStorage(): AttributionStorage {
  return {
    getItem() {
      throw new Error("blocked");
    },
    setItem() {
      throw new Error("blocked");
    },
  };
}

function env(partial: Partial<AttributionEnv> = {}): AttributionEnv {
  return {
    pathname: "/",
    search: "",
    referrer: "",
    origin: "https://www.careconnectth.org",
    hostname: "www.careconnectth.org",
    storage: memoryStorage(),
    ...partial,
  };
}

describe("lead attribution", () => {
  beforeEach(() => {
    resetLeadAttributionMemoryForTests();
  });

  it("sends landing campaign values after navigating to another page", () => {
    const storage = memoryStorage();
    captureLeadAttribution(
      env({
        pathname: "/blog/stroke-warning-signs",
        search:
          "?utm_source=facebook&utm_medium=social&utm_campaign=stroke-jan&fbclid=fb.123",
        referrer: "https://l.facebook.com/",
        storage,
      }),
    );

    const source = readLeadSource(
      env({
        pathname: "/stroke-rehab-at-home",
        search: "",
        referrer: "https://www.careconnectth.org/blog/stroke-warning-signs",
        storage,
      }),
    );

    assert.equal(source.pagePath, "/stroke-rehab-at-home");
    assert.equal(source.utm_source, "facebook");
    assert.equal(source.utm_medium, "social");
    assert.equal(source.utm_campaign, "stroke-jan");
    assert.equal(source.gclid, "");
    assert.equal(source.fbclid, "fb.123");
    assert.equal(source.referrer, "https://l.facebook.com/");
  });

  it("still records campaign values when the form is submitted on the landing page", () => {
    const source = readLeadSource(
      env({
        pathname: "/",
        search: "?utm_source=line&utm_medium=social&utm_campaign=home&gclid=g.9",
        referrer: "https://www.google.com/",
      }),
    );

    assert.equal(source.pagePath, "/");
    assert.equal(source.utm_source, "line");
    assert.equal(source.utm_medium, "social");
    assert.equal(source.utm_campaign, "home");
    assert.equal(source.gclid, "g.9");
    assert.equal(source.fbclid, "");
    assert.equal(source.referrer, "https://www.google.com/");
  });

  it("sends empty campaign values when the visitor has no campaign data", () => {
    const source = readLeadSource(
      env({
        pathname: "/",
        search: "",
        referrer: "",
      }),
    );

    assert.equal(source.utm_source, "");
    assert.equal(source.utm_medium, "");
    assert.equal(source.utm_campaign, "");
    assert.equal(source.gclid, "");
    assert.equal(source.fbclid, "");
    assert.equal(source.referrer, "");
  });

  it("replaces the earlier campaign set as a whole on a later campaign visit", () => {
    const storage = memoryStorage();
    captureLeadAttribution(
      env({
        pathname: "/blog/a",
        search:
          "?utm_source=facebook&utm_medium=social&utm_campaign=first&fbclid=old",
        referrer: "https://l.facebook.com/",
        storage,
      }),
    );
    captureLeadAttribution(
      env({
        pathname: "/pricing",
        search: "?utm_source=google&utm_medium=organic&utm_campaign=second",
        referrer: "https://www.google.com/",
        storage,
      }),
    );

    const source = readLeadSource(
      env({
        pathname: "/",
        search: "",
        referrer: "https://www.careconnectth.org/pricing",
        storage,
      }),
    );

    assert.equal(source.utm_source, "google");
    assert.equal(source.utm_medium, "organic");
    assert.equal(source.utm_campaign, "second");
    assert.equal(source.gclid, "");
    assert.equal(source.fbclid, "");
    assert.equal(source.referrer, "https://www.google.com/");
  });

  it("lets current-page campaign params take precedence over the stored set", () => {
    const storage = memoryStorage();
    captureLeadAttribution(
      env({
        search: "?utm_source=facebook&utm_campaign=old",
        storage,
      }),
    );

    const source = readLeadSource(
      env({
        pathname: "/",
        search: "?utm_source=gbp&utm_medium=maps&utm_campaign=new",
        storage,
      }),
    );

    assert.equal(source.utm_source, "gbp");
    assert.equal(source.utm_medium, "maps");
    assert.equal(source.utm_campaign, "new");
    assert.equal(source.fbclid, "");
  });

  it("does not replace a stored external referrer with an internal page", () => {
    const storage = memoryStorage();
    captureLeadAttribution(
      env({
        pathname: "/blog/a",
        search: "?utm_source=line",
        referrer: "https://line.me/",
        storage,
      }),
    );
    captureLeadAttribution(
      env({
        pathname: "/",
        search: "",
        referrer: "https://www.careconnectth.org/blog/a",
        storage,
      }),
    );

    const source = readLeadSource(
      env({
        pathname: "/",
        search: "",
        referrer: "https://careconnectth.org/blog/a",
        storage,
      }),
    );

    assert.equal(source.referrer, "https://line.me/");
    assert.equal(source.utm_source, "line");
  });

  it("still returns a source object when storage throws", () => {
    const source = readLeadSource(
      env({
        pathname: "/",
        search: "?utm_source=facebook&utm_campaign=blocked",
        referrer: "https://l.facebook.com/",
        storage: throwingStorage(),
      }),
    );

    assert.equal(source.utm_source, "facebook");
    assert.equal(source.utm_campaign, "blocked");
    assert.equal(source.referrer, "https://l.facebook.com/");
  });

  it("keeps the landing campaign in memory when storage throws, then the visitor navigates", () => {
    const storage = throwingStorage();
    captureLeadAttribution(
      env({
        pathname: "/blog/a",
        search: "?utm_source=facebook&utm_medium=social&utm_campaign=mem",
        referrer: "https://l.facebook.com/",
        storage,
      }),
    );

    const source = readLeadSource(
      env({
        pathname: "/",
        search: "",
        referrer: "https://www.careconnectth.org/blog/a",
        storage,
      }),
    );

    assert.equal(source.utm_source, "facebook");
    assert.equal(source.utm_medium, "social");
    assert.equal(source.utm_campaign, "mem");
    assert.equal(source.referrer, "https://l.facebook.com/");
  });
});
