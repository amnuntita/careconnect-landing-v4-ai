# Leads (booking requests)

The lead form ([components/LeadForm.tsx](../components/LeadForm.tsx)) posts to
[app/api/lead/route.ts](../app/api/lead/route.ts), which appends one row per
request to a Google Sheet. Allowed option values and the date rule live in
[lib/lead-options.ts](../lib/lead-options.ts) and are shared by the form and the API.

## Sheet columns (A–S)

Columns A–I keep their original positions, so existing rows and formulas keep
working. **Update the sheet's header row** to these labels:

| Col | Header | Content |
|---|---|---|
| A | timestamp | Submission time (ISO 8601, UTC) |
| B | condition | อาการหรือภาวะ (required) |
| C | province | จังหวัด, or "จังหวัดอื่น" (required) |
| D | district | เขต / อำเภอ (required) |
| E | name | ชื่อผู้ติดต่อ (required) |
| F | tel | เบอร์โทรศัพท์ (required) |
| G | firstSessionTime | ช่วงเวลาฝึกครั้งแรก (required). *Previously: preferred doctor-consult time.* |
| H | note | เล่าอาการเพิ่มเติม (optional). *Previously: symptoms.* |
| I | onset | เป็นมานานเท่าไร (optional option). *Previously: free-text duration.* |
| J | mobility | การเคลื่อนไหวของคนไข้ (optional) |
| K | firstSessionDate | วันที่ต้องการฝึกครั้งแรก, YYYY-MM-DD (required, ≥ today + 2 days, Asia/Bangkok) |
| L | contactPref | สะดวกให้ติดต่อกลับทาง: โทรศัพท์ / LINE (optional) |
| M | pagePath | Page the form was sent from |
| N | referrer | External landing referrer for this browser tab, when one was seen; otherwise `document.referrer` |
| O | utm_source | Campaign `utm_source` from this visit (see below) |
| P | utm_medium | Campaign `utm_medium` from this visit |
| Q | utm_campaign | Campaign `utm_campaign` from this visit |
| R | gclid | Google Ads click ID from this visit |
| S | fbclid | Facebook click ID from this visit |

Rows written before this change have the old meaning in G, H and I.

## Campaign attribution (columns N–S)

The form still posts the same fields. Capture lives in
[lib/lead-attribution.ts](../lib/lead-attribution.ts) and runs on every page
through [components/LeadAttributionCapture.tsx](../components/LeadAttributionCapture.tsx)
in the root layout, including article pages that do not show the form.

- Only `utm_source`, `utm_medium`, `utm_campaign`, `gclid` and `fbclid` are
  kept, plus an external referrer. No personal or health information is stored.
- Values last for the current browser tab (`sessionStorage`). There is no
  cookie and no long-term tracking. Closing the tab clears them.
- If the current page URL itself has any of those campaign parameters, that
  set is used and replaces any earlier set as a whole. A later campaign visit
  does the same, so values from two campaigns are never mixed.
- If the visitor lands with campaign parameters and later submits the form on
  another page in the same tab, columns O–S still receive the landing values.
- An external referrer is kept for the tab. An internal page URL never
  replaces a stored external referrer.
- If `sessionStorage` is unavailable or throws, the form still submits. The
  current page URL is used when it has campaign parameters. During the same
  JavaScript session an in-memory copy can still carry the landing values
  across client-side navigation; a full reload with storage blocked falls
  back to the current URL only.

The site has no cookie or analytics consent banner, and the lead form has no
consent checkbox yet (`TODO` in `LeadForm.tsx`). Campaign capture does not
wait on a consent choice. Google Tag Manager (`GTM-T99F9GMH`) still loads
from the root layout as before.

Unit checks for this logic: `node --experimental-strip-types --test lib/lead-attribution.test.ts`.

## Range env var

The API appends to `Leads!A:S` by default. **If `GOOGLE_SHEET_RANGE` is set in
the hosting environment (e.g. `Leads!A:I`), update it to cover `A:S`**, or the
new columns may be dropped.

## Spam and privacy

- A hidden honeypot field (`company`) is included; if a bot fills it, the API
  answers `{ ok: true }` but writes nothing.
- The only analytics event is `generate_lead` with `lead_page` (the page path).
  No form contents (condition, mobility, province, name, phone, …) ever go to
  analytics. Source fields (M–S) go to the sheet only. Campaign values kept
  for the tab are not copied into that event.
