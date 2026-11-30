"use client";

import { useId, useState, useSyncExternalStore } from "react";

import {
  EN_CONDITION,
  EN_CONTACT,
  EN_MOBILITY,
  EN_ONSET,
  EN_TIME,
  LEAD_EN,
} from "@/lib/i18n/en/lead";
import { EN_PROVINCE_LABEL } from "@/lib/i18n/en/places";
import type { Locale } from "@/lib/i18n/paths";
import {
  CONDITION_OPTIONS,
  CONTACT_OPTIONS,
  formatThaiFullDate,
  isIsoDate,
  isValidThaiPhone,
  minFirstSessionDate,
  MOBILITY_OPTIONS,
  ONSET_OPTIONS,
  OTHER_PROVINCE,
  PROVINCE_OPTIONS,
  TIME_OPTIONS,
} from "@/lib/lead-options";
import { DEPOSIT, formatPrice } from "@/lib/packages";
import { LINE_ID, LINE_URL, TELEPHONE_DISPLAY } from "@/lib/public-facts";

import { AlertIcon, ArrowIcon, CheckIcon, LineIcon } from "./Icons";

type FieldErrors = Partial<
  Record<
    | "condition"
    | "province"
    | "district"
    | "firstSessionDate"
    | "firstSessionTime"
    | "name"
    | "tel",
    string
  >
>;

export type LeadValues = {
  condition: string;
  mobility: string;
  onset: string;
  province: string;
  district: string;
  firstSessionDate: string;
  firstSessionTime: string;
  name: string;
  tel: string;
  contactPref: string;
  note: string;
};

// Where the lead came from. Sent to the Google Sheet only, never to analytics.
export type LeadSource = {
  pagePath: string;
  referrer: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  gclid: string;
  fbclid: string;
};

function readSource(): LeadSource {
  const q = new URLSearchParams(window.location.search);
  const get = (k: string) => q.get(k) ?? "";
  return {
    pagePath: window.location.pathname,
    referrer: document.referrer,
    utm_source: get("utm_source"),
    utm_medium: get("utm_medium"),
    utm_campaign: get("utm_campaign"),
    gclid: get("gclid"),
    fbclid: get("fbclid"),
  };
}

type LeadCopy = typeof LEAD_EN;

const LEAD_TH: LeadCopy = {
  eyebrow: "จองการประเมินและฝึกครั้งแรก",
  heading: "จองวันทดลองทำกายภาพ",
  lede: (price) =>
    `ประเมินโดยแพทย์เวชศาสตร์ฟื้นฟูและฝึกครั้งแรกที่บ้าน ${price} บาท ไม่มีข้อผูกมัดในการซื้อคอร์สต่อ`,
  desc: "เลือกวันและเวลาที่สะดวก ทีมงานจะติดต่อกลับเพื่อชำระเงินและยืนยันการจอง",
  step1: "1. ข้อมูลคนไข้",
  condition: "คนไข้มีอาการหรือภาวะใด",
  choose: "— เลือก —",
  mobility: "ตอนนี้คนไข้เคลื่อนไหวได้แค่ไหน (ไม่บังคับ)",
  onset: "เป็นมานานเท่าไร (ไม่บังคับ)",
  step2: "2. สถานที่และวันนัดฝึกครั้งแรก",
  province: "จังหวัด",
  chooseProvince: "— เลือกจังหวัด —",
  otherHelp: "ทีมงานจะแจ้งให้ทราบว่าสามารถให้บริการในพื้นที่ของท่านได้หรือไม่",
  district: "เขต / อำเภอ",
  districtPlaceholder: "เช่น บางนา",
  date: "วันที่ต้องการฝึกครั้งแรก",
  time: "ช่วงเวลา",
  scheduleHelp:
    "ทีมงานจะติดต่อเพื่อชำระเงิน ยืนยันวันนัด และนัดเวลาประเมินกับแพทย์เวชศาสตร์ฟื้นฟูก่อนวันฝึกครั้งแรก",
  step3: "3. ข้อมูลผู้ติดต่อ",
  name: "ชื่อผู้ติดต่อ",
  namePlaceholder: "เช่น คุณสมศรี",
  tel: "เบอร์โทรศัพท์",
  contactPref: "สะดวกให้ติดต่อกลับทาง (ไม่บังคับ)",
  note: "เล่าอาการเพิ่มเติม (ไม่บังคับ)",
  notePlaceholder: "เช่น อ่อนแรงครึ่งซีกหลัง stroke 3 เดือน ฝึกเดินด้วย walker",
  summaryTitle: "สรุปคำขอจอง",
  summaryWhen: (date, time) => `ฝึกครั้งแรก: ${date} ช่วง${time}`,
  summaryWhere: (district, province) => `สถานที่: ${district}, ${province}`,
  check: "กรุณาตรวจสอบข้อมูลที่กรอกให้ครบถ้วนและถูกต้อง",
  errCondition: "กรุณาเลือกอาการหรือภาวะของคนไข้",
  errProvince: "กรุณาเลือกจังหวัด",
  errDistrict: "กรุณากรอกเขต / อำเภอ",
  errDate: "กรุณาเลือกวันที่ต้องการฝึกครั้งแรก",
  errDateMin: (date) => `กรุณาเลือกวันที่ตั้งแต่${date}เป็นต้นไป`,
  errTime: "กรุณาเลือกช่วงเวลา",
  errName: "กรุณากรอกชื่อผู้ติดต่อ",
  errTel: "กรุณากรอกเบอร์โทรศัพท์",
  errTelBad: "เบอร์โทรศัพท์ไม่ถูกต้อง (เช่น 08X-XXX-XXXX)",
  sending: "กำลังส่ง…",
  submit: "จองวันนัดฝึกครั้งแรก",
  notePay: () =>
    "ยังไม่ต้องชำระเงินตอนนี้ ทีมงานจะติดต่อภายใน 24 ชั่วโมงเพื่อแจ้งช่องทางชำระเงิน การจองจะยืนยันเมื่อชำระเงินเรียบร้อย",
  system: "ระบบขัดข้องชั่วคราว กรุณาโทร",
  systemOr: "หรือ",
  systemLine: (id) => `ทักทาง LINE ${id}`,
  success: "ได้รับคำขอจองของคุณแล้ว",
  successLine: (price) =>
    `ทีมงานจะติดต่อกลับภายใน 24 ชั่วโมง เพื่อแจ้งช่องทางชำระเงิน ${price} บาท การจองจะยืนยันเมื่อชำระเงินเรียบร้อย`,
  next: "ขั้นตอนต่อไป",
  next1:
    "ทีมงานติดต่อเพื่อชำระเงินค่าประเมินและฝึกครั้งแรก ยืนยันวันนัด และนัดเวลาประเมินกับแพทย์",
  next2: "แพทย์เวชศาสตร์ฟื้นฟูประเมินผ่าน telemedicine และเลือกโปรแกรมร่วมกับครอบครัว",
  next3: "นักกายภาพเข้าประเมินและฝึกครั้งแรกที่บ้านตามวันนัด",
  prepare:
    "ระหว่างรอ ถ้ามี ให้เตรียมใบสรุปการรักษาจากโรงพยาบาล และรายการยาที่ใช้อยู่ เพื่อให้แพทย์ประเมินได้ละเอียดขึ้น",
  lineFollow: "แอด LINE เพื่อติดตามสถานะ",
  again: "กรอกใหม่อีกครั้ง",
};

function validate(values: LeadValues, minDate: string, m: LeadCopy, formatDate: (iso: string) => string): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.condition) errors.condition = m.errCondition;
  if (!values.province) errors.province = m.errProvince;
  if (!values.district.trim()) errors.district = m.errDistrict;
  if (!values.firstSessionDate) {
    errors.firstSessionDate = m.errDate;
  } else if (!isIsoDate(values.firstSessionDate) || values.firstSessionDate < minDate) {
    errors.firstSessionDate = m.errDateMin(formatDate(minDate));
  }
  if (!values.firstSessionTime) errors.firstSessionTime = m.errTime;
  if (!values.name.trim()) errors.name = m.errName;

  const tel = values.tel.trim();
  if (!tel) {
    errors.tel = m.errTel;
  } else if (!isValidThaiPhone(tel)) {
    errors.tel = m.errTelBad;
  }

  return errors;
}

function chips(options: readonly string[], labels?: Record<string, string>) {
  return options.map((value) => ({ value, label: labels?.[value] ?? value }));
}

function formatEnglishDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Bangkok",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${isoDate}T12:00:00+07:00`));
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p className="field-error" id={id}>
      <AlertIcon className="field-error-icon" />
      {message}
    </p>
  );
}

// Single-select chips: real radio inputs in a fieldset, so Tab enters the group
// once, arrow keys move the selection and Space selects (native behaviour).
function ChipGroup({
  name,
  legend,
  options,
  value,
  onChange,
  error,
  errorId,
  required,
  describedBy,
}: {
  name: string;
  legend: string;
  options: readonly { value: string; label: string }[];
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  errorId?: string;
  required?: boolean;
  describedBy?: string;
}) {
  return (
    <fieldset
      role="radiogroup"
      className={`field chip-field${error ? " has-error" : ""}`}
      aria-invalid={error ? true : undefined}
      aria-describedby={[error ? errorId : null, describedBy].filter(Boolean).join(" ") || undefined}
    >
      <legend className="field-legend">{legend}</legend>
      <div className="chips">
        {options.map((option) => (
          <label className="chip" key={option.value}>
            <input
              type="radio"
              name={name}
              value={option.value}
              required={required}
              {...(onChange
                ? { checked: value === option.value, onChange: () => onChange(option.value) }
                : {})}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      {errorId ? <FieldError id={errorId} message={error} /> : null}
    </fieldset>
  );
}

const noopSubscribe = () => () => {};

// "สรุปคำขอจอง": shown above the submit button once date + time are chosen
// (updates live), and repeated on the success screen.
function BookingSummary({
  date,
  time,
  district,
  province,
  live,
  copy,
  locale,
}: {
  date: string;
  time: string;
  district: string;
  province: string;
  live?: boolean;
  copy: LeadCopy;
  locale: Locale;
}) {
  const when = locale === "en" ? formatEnglishDate(date) : formatThaiFullDate(date);
  const timeLabel = locale === "en" ? (EN_TIME[time as keyof typeof EN_TIME] ?? time) : time;
  const provinceLabel =
    locale === "en" ? (EN_PROVINCE_LABEL[province] ?? province) : province;
  return (
    <div className="booking-summary" aria-live={live ? "polite" : undefined}>
      <p className="booking-summary-title">{copy.summaryTitle}</p>
      <p>{copy.summaryWhen(when, timeLabel)}</p>
      {district && province ? <p>{copy.summaryWhere(district, provinceLabel)}</p> : null}
    </div>
  );
}

export function LeadForm({ locale = "th" }: { locale?: Locale } = {}) {
  const copy = locale === "en" ? LEAD_EN : LEAD_TH;
  const formatDate = locale === "en" ? formatEnglishDate : formatThaiFullDate;
  const price = formatPrice(DEPOSIT);
  // The request as sent, for the success screen's summary (null = form shown).
  const [submitted, setSubmitted] = useState<LeadValues | null>(null);
  const [systemError, setSystemError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [condition, setCondition] = useState("");
  const [province, setProvince] = useState("");
  const [district, setDistrict] = useState("");
  const [firstSessionDate, setFirstSessionDate] = useState("");
  const [firstSessionTime, setFirstSessionTime] = useState("");
  // Earliest bookable date (Bangkok today + 2). Read on the client only: the
  // page is statically rendered, so a build-time value would go stale. The
  // server snapshot is "" (no min) to keep hydration consistent.
  const minDate = useSyncExternalStore(
    noopSubscribe,
    minFirstSessionDate,
    () => "",
  );

  const clearFieldError = (key: keyof FieldErrors) => {
    if (!fieldErrors[key]) return;
    const next = { ...fieldErrors };
    delete next[key];
    setFieldErrors(next);
    // Last field error fixed: drop the "please check the form" banner too.
    if (Object.keys(next).length === 0) setError("");
  };

  const condId = useId();
  const provId = useId();
  const distId = useId();
  const dateId = useId();
  const timeErrId = useId();
  const scheduleHelpId = useId();
  const nameId = useId();
  const telId = useId();
  const noteId = useId();

  return (
    <section className="form-section" id="form">
      <div className="wrap">
        <div className="form-shell">
          <div className="form-head">
            <span className="eyebrow">{copy.eyebrow}</span>
            <h2 className="h2">{copy.heading}</h2>
            <p className="lede form-lede">{copy.lede(price)}</p>
            <p className="form-desc">{copy.desc}</p>
          </div>

          {!submitted ? (
            <form
              noValidate
              onSubmit={async (e) => {
                e.preventDefault();
                if (submitting) return;

                const form = e.currentTarget;
                const data = new FormData(form);
                const get = (k: string) => String(data.get(k) ?? "");
                const payload: LeadValues = {
                  condition: get("condition"),
                  mobility: get("mobility"),
                  onset: get("onset"),
                  province: get("province"),
                  district: get("district").trim(),
                  firstSessionDate: get("firstSessionDate"),
                  firstSessionTime: get("firstSessionTime"),
                  name: get("name").trim(),
                  tel: get("tel").trim(),
                  contactPref: get("contactPref"),
                  note: get("note").trim(),
                };

                const errors = validate(payload, minDate || minFirstSessionDate(), copy, formatDate);
                if (Object.keys(errors).length > 0) {
                  setFieldErrors(errors);
                  setError(copy.check);
                  // First invalid control; for a chip group, its first radio.
                  const first = form.querySelector<HTMLElement>(
                    "[aria-invalid='true']",
                  );
                  (first?.tagName === "FIELDSET"
                    ? first.querySelector<HTMLElement>("input")
                    : first
                  )?.focus();
                  return;
                }

                setFieldErrors({});
                setError("");
                setSystemError(false);
                setSubmitting(true);

                try {
                  const res = await fetch("/api/lead", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      ...payload,
                      ...readSource(),
                      // Honeypot: empty for people; bots that fill it are dropped.
                      company: get("company"),
                    }),
                  });
                  if (!res.ok) throw new Error("Request failed");
                  setSubmitted(payload);
                  // Conversion event for GTM. Page path only: never any health,
                  // location or contact details from the form.
                  window.dataLayer?.push({
                    event: "generate_lead",
                    lead_page: window.location.pathname,
                  });
                } catch {
                  setSystemError(true);
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              {/* Step 1 */}
              <fieldset className="form-step">
                <legend className="form-step-title">{copy.step1}</legend>

                <div className="field">
                  <label htmlFor={condId}>{copy.condition}</label>
                  <select
                    id={condId}
                    name="condition"
                    className={`ctrl${fieldErrors.condition ? " invalid" : ""}`}
                    value={condition}
                    onChange={(e) => {
                      setCondition(e.target.value);
                      clearFieldError("condition");
                    }}
                    aria-invalid={fieldErrors.condition ? true : undefined}
                    aria-describedby={fieldErrors.condition ? `${condId}-err` : undefined}
                    required
                  >
                    <option value="">{copy.choose}</option>
                    {CONDITION_OPTIONS.map((o) => (
                      <option key={o} value={o}>
                        {locale === "en" ? EN_CONDITION[o] : o}
                      </option>
                    ))}
                  </select>
                  <FieldError id={`${condId}-err`} message={fieldErrors.condition} />
                </div>

                <ChipGroup
                  name="mobility"
                  legend={copy.mobility}
                  options={chips(MOBILITY_OPTIONS, locale === "en" ? EN_MOBILITY : undefined)}
                />
                <ChipGroup
                  name="onset"
                  legend={copy.onset}
                  options={chips(ONSET_OPTIONS, locale === "en" ? EN_ONSET : undefined)}
                />
              </fieldset>

              {/* Step 2 */}
              <fieldset className="form-step">
                <legend className="form-step-title">{copy.step2}</legend>

                <div className="field-row">
                  <div className="field">
                    <label htmlFor={provId}>{copy.province}</label>
                    <select
                      id={provId}
                      name="province"
                      className={`ctrl${fieldErrors.province ? " invalid" : ""}`}
                      value={province}
                      onChange={(e) => {
                        setProvince(e.target.value);
                        clearFieldError("province");
                      }}
                      aria-invalid={fieldErrors.province ? true : undefined}
                      aria-describedby={
                        [
                          fieldErrors.province ? `${provId}-err` : null,
                          province === OTHER_PROVINCE ? `${provId}-help` : null,
                        ]
                          .filter(Boolean)
                          .join(" ") || undefined
                      }
                      required
                    >
                      <option value="">{copy.chooseProvince}</option>
                      {PROVINCE_OPTIONS.map((o) => (
                        <option key={o} value={o}>
                          {locale === "en" ? (EN_PROVINCE_LABEL[o] ?? o) : o}
                        </option>
                      ))}
                    </select>
                    {province === OTHER_PROVINCE ? (
                      <p className="form-help" id={`${provId}-help`}>
                        {copy.otherHelp}
                      </p>
                    ) : null}
                    <FieldError id={`${provId}-err`} message={fieldErrors.province} />
                  </div>
                  <div className="field">
                    <label htmlFor={distId}>{copy.district}</label>
                    <input
                      id={distId}
                      name="district"
                      type="text"
                      className={`ctrl${fieldErrors.district ? " invalid" : ""}`}
                      placeholder={copy.districtPlaceholder}
                      autoComplete="address-level2"
                      value={district}
                      onChange={(e) => {
                        setDistrict(e.target.value);
                        clearFieldError("district");
                      }}
                      aria-invalid={fieldErrors.district ? true : undefined}
                      aria-describedby={fieldErrors.district ? `${distId}-err` : undefined}
                      required
                    />
                    <FieldError id={`${distId}-err`} message={fieldErrors.district} />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor={dateId}>{copy.date}</label>
                  <input
                    id={dateId}
                    name="firstSessionDate"
                    type="date"
                    className={`ctrl${fieldErrors.firstSessionDate ? " invalid" : ""}`}
                    min={minDate || undefined}
                    value={firstSessionDate}
                    onChange={(e) => {
                      setFirstSessionDate(e.target.value);
                      clearFieldError("firstSessionDate");
                    }}
                    aria-invalid={fieldErrors.firstSessionDate ? true : undefined}
                    aria-describedby={
                      [fieldErrors.firstSessionDate ? `${dateId}-err` : null, scheduleHelpId]
                        .filter(Boolean)
                        .join(" ")
                    }
                    required
                  />
                  <FieldError id={`${dateId}-err`} message={fieldErrors.firstSessionDate} />
                </div>

                <ChipGroup
                  name="firstSessionTime"
                  legend={copy.time}
                  options={chips(TIME_OPTIONS, locale === "en" ? EN_TIME : undefined)}
                  value={firstSessionTime}
                  onChange={(v) => {
                    setFirstSessionTime(v);
                    clearFieldError("firstSessionTime");
                  }}
                  error={fieldErrors.firstSessionTime}
                  errorId={timeErrId}
                  describedBy={scheduleHelpId}
                  required
                />
                <p className="form-help" id={scheduleHelpId}>
                  {copy.scheduleHelp}
                </p>
              </fieldset>

              {/* Step 3 */}
              <fieldset className="form-step">
                <legend className="form-step-title">{copy.step3}</legend>

                <div className="field-row">
                  <div className="field">
                    <label htmlFor={nameId}>{copy.name}</label>
                    <input
                      id={nameId}
                      name="name"
                      type="text"
                      className={`ctrl${fieldErrors.name ? " invalid" : ""}`}
                      placeholder={copy.namePlaceholder}
                      autoComplete="name"
                      onChange={() => clearFieldError("name")}
                      aria-invalid={fieldErrors.name ? true : undefined}
                      aria-describedby={fieldErrors.name ? `${nameId}-err` : undefined}
                      required
                    />
                    <FieldError id={`${nameId}-err`} message={fieldErrors.name} />
                  </div>
                  <div className="field">
                    <label htmlFor={telId}>{copy.tel}</label>
                    <input
                      id={telId}
                      name="tel"
                      type="tel"
                      className={`ctrl${fieldErrors.tel ? " invalid" : ""}`}
                      placeholder="08X-XXX-XXXX"
                      autoComplete="tel"
                      inputMode="tel"
                      onChange={() => clearFieldError("tel")}
                      aria-invalid={fieldErrors.tel ? true : undefined}
                      aria-describedby={fieldErrors.tel ? `${telId}-err` : undefined}
                      required
                    />
                    <FieldError id={`${telId}-err`} message={fieldErrors.tel} />
                  </div>
                </div>

                <ChipGroup
                  name="contactPref"
                  legend={copy.contactPref}
                  options={chips(CONTACT_OPTIONS, locale === "en" ? EN_CONTACT : undefined)}
                />

                <div className="field">
                  <label htmlFor={noteId}>{copy.note}</label>
                  <textarea
                    id={noteId}
                    name="note"
                    className="ctrl"
                    placeholder={copy.notePlaceholder}
                  />
                </div>
              </fieldset>

              {/* Honeypot (spam trap): hidden from people and assistive tech. */}
              <div className="hp-field" aria-hidden="true">
                <label>
                  Company
                  <input
                    type="text"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    defaultValue=""
                  />
                </label>
              </div>

              {/* TODO: PDPA consent checkbox — handled separately */}

              {firstSessionDate && firstSessionTime && isIsoDate(firstSessionDate) ? (
                <BookingSummary
                  date={firstSessionDate}
                  time={firstSessionTime}
                  district={district.trim()}
                  province={province}
                  live
                  copy={copy}
                  locale={locale}
                />
              ) : null}

              {error || systemError ? (
                <p className="form-error" role="alert">
                  <AlertIcon className="form-error-icon" />
                  {systemError ? (
                    <span>
                      {copy.system}{" "}
                      <a href={`tel:${TELEPHONE_DISPLAY}`}>{TELEPHONE_DISPLAY}</a>{" "}
                      {copy.systemOr} <a href={LINE_URL}>{copy.systemLine(LINE_ID)}</a>
                    </span>
                  ) : (
                    <span>{error}</span>
                  )}
                </p>
              ) : null}

              <button
                type="submit"
                className="btn lg form-full-btn"
                style={{ marginTop: 8 }}
                disabled={submitting}
              >
                {submitting ? (
                  copy.sending
                ) : (
                  <>
                    {copy.submit} <ArrowIcon />
                  </>
                )}
              </button>
              <p className="form-submit-note">
                {copy.notePay("24")}
              </p>
            </form>
          ) : (
            <div className="form-success">
              <span className="success-mark" aria-hidden="true">
                <CheckIcon />
              </span>
              <h3 className="h2 success-title" tabIndex={-1}>
                {copy.success}
              </h3>
              <BookingSummary
                date={submitted.firstSessionDate}
                time={submitted.firstSessionTime}
                district={submitted.district}
                province={submitted.province}
                copy={copy}
                locale={locale}
              />
              <p className="success-line">{copy.successLine(price)}</p>
              <div className="success-next">
                <h4 className="success-next-title">{copy.next}</h4>
                <ol>
                  <li>{copy.next1}</li>
                  <li>{copy.next2}</li>
                  <li>{copy.next3}</li>
                </ol>
                <p>{copy.prepare}</p>
              </div>
              {/* Ghost style: white on LINE green (#06C755) is only 2.26:1. */}
              <a href={LINE_URL} className="btn lg ghost form-full-btn">
                <LineIcon /> {copy.lineFollow}
              </a>
              <button
                type="button"
                className="btn ghost form-back-btn"
                onClick={() => setSubmitted(null)}
              >
                {copy.again}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
