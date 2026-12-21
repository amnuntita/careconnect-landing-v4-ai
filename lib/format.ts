// Format an ISO date string as a Thai-locale date, e.g. "14 มิถุนายน 2569".
export function formatThaiDate(iso: string): string {
  return new Intl.DateTimeFormat("th-TH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}

const ICT_OFFSET_MS = 7 * 60 * 60 * 1000;

// The same instant, written as ISO-8601 in Asia/Bangkok (+07:00), to the second.
// Used for JSON-LD dates. Returns the input unchanged when it is not a date.
export function toIctIso(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const shifted = new Date(date.getTime() + ICT_OFFSET_MS);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    `${shifted.getUTCFullYear()}-${pad(shifted.getUTCMonth() + 1)}-${pad(shifted.getUTCDate())}` +
    `T${pad(shifted.getUTCHours())}:${pad(shifted.getUTCMinutes())}:${pad(shifted.getUTCSeconds())}+07:00`
  );
}
