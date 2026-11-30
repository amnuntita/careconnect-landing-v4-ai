"use client";

import { useId, useState, useSyncExternalStore } from "react";

import {
  CONDITION_OPTIONS,
  formatThaiFullDate,
  isIsoDate,
  isValidThaiPhone,
  minFirstSessionDate,
  OTHER_PROVINCE,
  PROVINCE_OPTIONS,
  TIME_OPTIONS,
} from "@/lib/lead-options";
import { EN_CONDITION, EN_TIME, LEAD_EN } from "@/lib/i18n/en/lead";
import type { Locale } from "@/lib/i18n/paths";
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

function formatEnglishDate(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

function validate(values: LeadValues, minDate: string, locale: Locale = "th"): FieldErrors {
  const en = locale === "en";
  const errors: FieldErrors = {};

  if (!values.condition) errors.condition = en ? LEAD_EN.errCondition : "กรุณาเลือกอาการหรือภาวะของคนไข้";
  if (!values.province) errors.province = en ? LEAD_EN.errProvince : "กรุณาเลือกจังหวัด";
  if (!values.district.trim()) errors.district = en ? LEAD_EN.errDistrict : "กรุณากรอกเขต / อำเภอ";
  if (!values.firstSessionDate) {
    errors.firstSessionDate = en ? LEAD_EN.errDate : "กรุณาเลือกวันที่ต้องการฝึกครั้งแรก";
  } else if (
    !isIsoDate(values.firstSessionDate) ||
    values.firstSessionDate < minDate
  ) {
    errors.firstSessionDate = en
      ? LEAD_EN.errDateMin(formatEnglishDate(minDate))
      : `กรุณาเลือกวันที่ตั้งแต่${formatThaiFullDate(minDate)}เป็นต้นไป`;
  }
  if (!values.firstSessionTime) errors.firstSessionTime = en ? LEAD_EN.errTime : "กรุณาเลือกช่วงเวลา";
  if (!values.name.trim()) errors.name = en ? LEAD_EN.errName : "กรุณากรอกชื่อผู้ติดต่อ";

  const tel = values.tel.trim();
  if (!tel) {
    errors.tel = en ? LEAD_EN.errTel : "กรุณากรอกเบอร์โทรศัพท์";
  } else if (!isValidThaiPhone(tel)) {
    errors.tel = en ? LEAD_EN.errTelBad : "เบอร์โทรศัพท์ไม่ถูกต้อง (เช่น 08X-XXX-XXXX)";
  }

  return errors;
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
  options: readonly (string | { value: string; label: string })[];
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
        {options.map((option) => {
          const optionValue = typeof option === "string" ? option : option.value;
          const optionLabel = typeof option === "string" ? option : option.label;
          return (
          <label className="chip" key={optionValue}>
            <input
              type="radio"
              name={name}
              value={optionValue}
              required={required}
              {...(onChange
                ? { checked: value === optionValue, onChange: () => onChange(optionValue) }
                : {})}
            />
            <span>{optionLabel}</span>
          </label>
          );
        })}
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
  locale = "th",
}: {
  date: string;
  time: string;
  district: string;
  province: string;
  live?: boolean;
  locale?: Locale;
}) {
  const en = locale === "en";
  const when = en ? formatEnglishDate(date) : formatThaiFullDate(date);
  const timeLabel = en ? (EN_TIME[time as keyof typeof EN_TIME] ?? time) : time;
  return (
    <div className="booking-summary" aria-live={live ? "polite" : undefined}>
      <p className="booking-summary-title">{en ? LEAD_EN.summaryTitle : "สรุปคำขอจอง"}</p>
      <p>
        {en ? LEAD_EN.summaryWhen(when, timeLabel) : `ฝึกครั้งแรก: ${when} ช่วง${timeLabel}`}
      </p>
      {district && province ? (
        <p>{en ? LEAD_EN.summaryWhere(district, province) : `สถานที่: ${district}, ${province}`}</p>
      ) : null}
    </div>
  );
}

export function LeadForm({ locale = "th" }: { locale?: Locale } = {}) {
  const en = locale === "en";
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

  return (
    <section className="form-section" id="form">
      <div className="wrap">
        <div className="form-shell">
          <div className="form-head">
            <span className="eyebrow">{en ? LEAD_EN.eyebrow : "จองการประเมินและฝึกครั้งแรก"}</span>
            <h2 className="h2">{en ? LEAD_EN.heading : "จองวันทดลองทำกายภาพ"}</h2>
            <p className="lede form-lede">
              {en
                ? LEAD_EN.lede(formatPrice(DEPOSIT))
                : `ประเมินโดยแพทย์เวชศาสตร์ฟื้นฟูและฝึกครั้งแรกที่บ้าน ${formatPrice(DEPOSIT)} บาท ไม่มีข้อผูกมัดในการซื้อคอร์สต่อ`}
            </p>
            <p className="form-desc">
              {en
                ? LEAD_EN.desc
                : "เลือกวันและเวลาที่สะดวก ทีมงานจะติดต่อกลับเพื่อชำระเงินและยืนยันการจอง"}
            </p>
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
                // The optional fields (mobility, onset, contact preference,
                // note) were removed to shorten the form; they are sent empty
                // so the API and the sheet's columns stay unchanged.
                const payload: LeadValues = {
                  condition: get("condition"),
                  mobility: "",
                  onset: "",
                  province: get("province"),
                  district: get("district").trim(),
                  firstSessionDate: get("firstSessionDate"),
                  firstSessionTime: get("firstSessionTime"),
                  name: get("name").trim(),
                  tel: get("tel").trim(),
                  contactPref: "",
                  note: "",
                };

                const errors = validate(payload, minDate || minFirstSessionDate(), locale);
                if (Object.keys(errors).length > 0) {
                  setFieldErrors(errors);
                  setError(en ? LEAD_EN.check : "กรุณาตรวจสอบข้อมูลที่กรอกให้ครบถ้วนและถูกต้อง");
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
                <legend className="form-step-title">{en ? LEAD_EN.step1 : "1. ข้อมูลคนไข้"}</legend>

                <div className="field">
                  <label htmlFor={condId}>{en ? LEAD_EN.condition : "คนไข้มีอาการหรือภาวะใด"}</label>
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
                    <option value="">{en ? LEAD_EN.choose : "— เลือก —"}</option>
                    {CONDITION_OPTIONS.map((o) => (
                      <option key={o} value={o}>
                        {en ? EN_CONDITION[o] : o}
                      </option>
                    ))}
                  </select>
                  <FieldError id={`${condId}-err`} message={fieldErrors.condition} />
                </div>

              </fieldset>

              {/* Step 2 */}
              <fieldset className="form-step">
                <legend className="form-step-title">
                  {en ? LEAD_EN.step2 : "2. สถานที่และวันนัดฝึกครั้งแรก"}
                </legend>

                <div className="field-row">
                  <div className="field">
                    <label htmlFor={provId}>{en ? LEAD_EN.province : "จังหวัด"}</label>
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
                      <option value="">{en ? LEAD_EN.chooseProvince : "— เลือกจังหวัด —"}</option>
                      {PROVINCE_OPTIONS.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                    {province === OTHER_PROVINCE ? (
                      <p className="form-help" id={`${provId}-help`}>
                        {en
                          ? LEAD_EN.otherHelp
                          : "ทีมงานจะแจ้งให้ทราบว่าสามารถให้บริการในพื้นที่ของท่านได้หรือไม่"}
                      </p>
                    ) : null}
                    <FieldError id={`${provId}-err`} message={fieldErrors.province} />
                  </div>
                  <div className="field">
                    <label htmlFor={distId}>{en ? LEAD_EN.district : "เขต / อำเภอ"}</label>
                    <input
                      id={distId}
                      name="district"
                      type="text"
                      className={`ctrl${fieldErrors.district ? " invalid" : ""}`}
                      placeholder={en ? LEAD_EN.districtPlaceholder : "เช่น บางนา"}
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
                  <label htmlFor={dateId}>{en ? LEAD_EN.date : "วันที่ต้องการฝึกครั้งแรก"}</label>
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
                  legend={en ? LEAD_EN.time : "ช่วงเวลา"}
                  options={
                    en
                      ? TIME_OPTIONS.map((option) => ({ value: option, label: EN_TIME[option] }))
                      : TIME_OPTIONS
                  }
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
                  {en
                    ? LEAD_EN.scheduleHelp
                    : "ทีมงานจะติดต่อเพื่อชำระเงิน ยืนยันวันนัด และนัดเวลาประเมินกับแพทย์เวชศาสตร์ฟื้นฟูก่อนวันฝึกครั้งแรก"}
                </p>
              </fieldset>

              {/* Step 3 */}
              <fieldset className="form-step">
                <legend className="form-step-title">{en ? LEAD_EN.step3 : "3. ข้อมูลผู้ติดต่อ"}</legend>

                <div className="field-row">
                  <div className="field">
                    <label htmlFor={nameId}>{en ? LEAD_EN.name : "ชื่อผู้ติดต่อ"}</label>
                    <input
                      id={nameId}
                      name="name"
                      type="text"
                      className={`ctrl${fieldErrors.name ? " invalid" : ""}`}
                      placeholder={en ? LEAD_EN.namePlaceholder : "เช่น คุณสมศรี"}
                      autoComplete="name"
                      onChange={() => clearFieldError("name")}
                      aria-invalid={fieldErrors.name ? true : undefined}
                      aria-describedby={fieldErrors.name ? `${nameId}-err` : undefined}
                      required
                    />
                    <FieldError id={`${nameId}-err`} message={fieldErrors.name} />
                  </div>
                  <div className="field">
                    <label htmlFor={telId}>{en ? LEAD_EN.tel : "เบอร์โทรศัพท์"}</label>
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
                  locale={locale}
                />
              ) : null}

              {error || systemError ? (
                <p className="form-error" role="alert">
                  <AlertIcon className="form-error-icon" />
                  {systemError ? (
                    <span>
                      {en ? (
                        <>
                          {LEAD_EN.system}{" "}
                          <a href={`tel:${TELEPHONE_DISPLAY}`}>{TELEPHONE_DISPLAY}</a>{" "}
                          {LEAD_EN.systemOr}{" "}
                          <a href={LINE_URL}>{LEAD_EN.systemLine(LINE_ID)}</a>
                        </>
                      ) : (
                        <>
                          ระบบขัดข้องชั่วคราว กรุณาโทร{" "}
                          <a href={`tel:${TELEPHONE_DISPLAY}`}>{TELEPHONE_DISPLAY}</a> หรือ
                          <a href={LINE_URL}>ทักทาง LINE {LINE_ID}</a>
                        </>
                      )}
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
                  en ? LEAD_EN.sending : "กำลังส่ง…"
                ) : (
                  <>
                    {en ? LEAD_EN.submit : "จองวันนัดฝึกครั้งแรก"} <ArrowIcon />
                  </>
                )}
              </button>
              <p className="form-submit-note">
                {en
                  ? LEAD_EN.notePay("24")
                  : "ยังไม่ต้องชำระเงินตอนนี้ ทีมงานจะติดต่อภายใน 24 ชั่วโมงเพื่อแจ้งช่องทางชำระเงิน การจองจะยืนยันเมื่อชำระเงินเรียบร้อย"}
              </p>
            </form>
          ) : (
            <div className="form-success">
              <span className="success-mark" aria-hidden="true">
                <CheckIcon />
              </span>
              <h3 className="h2 success-title" tabIndex={-1}>
                {en ? LEAD_EN.success : "ได้รับคำขอจองของคุณแล้ว"}
              </h3>
              <BookingSummary
                date={submitted.firstSessionDate}
                time={submitted.firstSessionTime}
                district={submitted.district}
                province={submitted.province}
                locale={locale}
              />
              <p className="success-line">
                {en
                  ? LEAD_EN.successLine(formatPrice(DEPOSIT))
                  : `ทีมงานจะติดต่อกลับภายใน 24 ชั่วโมง เพื่อแจ้งช่องทางชำระเงิน ${formatPrice(DEPOSIT)} บาท การจองจะยืนยันเมื่อชำระเงินเรียบร้อย`}
              </p>
              <div className="success-next">
                <h4 className="success-next-title">{en ? LEAD_EN.next : "ขั้นตอนต่อไป"}</h4>
                <ol>
                  <li>
                    {en
                      ? LEAD_EN.next1
                      : "ทีมงานติดต่อเพื่อชำระเงินค่าประเมินและฝึกครั้งแรก ยืนยันวันนัด และนัดเวลาประเมินกับแพทย์"}
                  </li>
                  <li>
                    {en
                      ? LEAD_EN.next2
                      : "แพทย์เวชศาสตร์ฟื้นฟูประเมินผ่าน telemedicine และเลือกโปรแกรมร่วมกับครอบครัว"}
                  </li>
                  <li>
                    {en ? LEAD_EN.next3 : "นักกายภาพเข้าประเมินและฝึกครั้งแรกที่บ้านตามวันนัด"}
                  </li>
                </ol>
                <p>
                  {en
                    ? LEAD_EN.prepare
                    : "ระหว่างรอ ถ้ามี ให้เตรียมใบสรุปการรักษาจากโรงพยาบาล และรายการยาที่ใช้อยู่ เพื่อให้แพทย์ประเมินได้ละเอียดขึ้น"}
                </p>
              </div>
              {/* Ghost style: white on LINE green (#06C755) is only 2.26:1. */}
              <a href={LINE_URL} className="btn lg ghost form-full-btn">
                <LineIcon /> {en ? LEAD_EN.lineFollow : "แอด LINE เพื่อติดตามสถานะ"}
              </a>
              <button
                type="button"
                className="btn ghost form-back-btn"
                onClick={() => setSubmitted(null)}
              >
                {en ? LEAD_EN.again : "กรอกใหม่อีกครั้ง"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
