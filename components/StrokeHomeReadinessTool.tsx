"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { ArrowIcon, LineIcon } from "@/components/Icons";
import {
  CHECKLIST_GROUPS,
  CHECKLIST_ITEMS,
  CHECKLIST_TOTAL,
  COURSE_PRICE_LABEL,
  COURSE_SESSIONS,
  FIRST_SESSION_PRICE_LABEL,
  FREQUENCY_OPTIONS,
  buildLineSummary,
  readinessLabel,
  weeksForCourse,
  type PlanKind,
  type SessionsPerWeek,
} from "@/lib/stroke-home-readiness";
import { LINE_ID, LINE_URL } from "@/lib/public-facts";

export function StrokeHomeReadinessTool({ pageUrl }: { pageUrl: string }) {
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set());
  const [plan, setPlan] = useState<PlanKind>("first");
  const [sessionsPerWeek, setSessionsPerWeek] = useState<SessionsPerWeek>(3);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  const checkedCount = checkedIds.size;
  const pendingItems = useMemo(
    () => CHECKLIST_ITEMS.filter((item) => !checkedIds.has(item.id)),
    [checkedIds],
  );
  const tips = pendingItems.slice(0, 3);
  const weeks = weeksForCourse(sessionsPerWeek);
  const scoreWidth = `${(checkedCount / CHECKLIST_TOTAL) * 100}%`;

  function toggleItem(id: string) {
    setCheckedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function copySummary() {
    const text = buildLineSummary({
      checkedIds,
      pageUrl,
      plan,
      sessionsPerWeek,
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopyState("copied");
    } catch {
      try {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.left = "-9999px";
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(area);
        setCopyState(ok ? "copied" : "error");
      } catch {
        setCopyState("error");
      }
    }
    window.setTimeout(() => setCopyState("idle"), 2400);
  }

  return (
    <div className="shr-tool">
      <section className="shr-score card" aria-labelledby="shr-score-heading">
        <div className="shr-score-top">
          <div>
            <p className="shr-kicker">ความพร้อมของบ้านตอนนี้</p>
            <h2 id="shr-score-heading" className="h3">
              พร้อมแล้ว {checkedCount} จาก {CHECKLIST_TOTAL} ข้อ
            </h2>
            <p className="shr-score-label">{readinessLabel(checkedCount)}</p>
          </div>
          <p className="shr-score-count" aria-hidden="true">
            {checkedCount}/{CHECKLIST_TOTAL}
          </p>
        </div>
        <div
          className="shr-meter"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={CHECKLIST_TOTAL}
          aria-valuenow={checkedCount}
          aria-label={`พร้อมแล้ว ${checkedCount} จาก ${CHECKLIST_TOTAL} ข้อ`}
        >
          <span style={{ width: scoreWidth }} />
        </div>
        <div className="shr-tips" aria-live="polite">
          {tips.length ? (
            <>
              <p className="shr-tips-title">ถ้ายังไม่ครบ เริ่มจากข้อเหล่านี้ได้ครับ</p>
              <ul>
                {tips.map((item) => (
                  <li key={item.id}>{item.tip}</li>
                ))}
              </ul>
            </>
          ) : (
            <p>
              ข้อในเช็กลิสต์ครบแล้วครับ ยังควรให้แพทย์ประเมินก่อนเริ่มฝึกต่อเนื่อง
              เพราะบ้านที่ดูพร้อมไม่ได้แทนการประเมินอาการของคนไข้
            </p>
          )}
        </div>
        <button type="button" className="btn shr-copy-btn" onClick={copySummary}>
          {copyState === "copied"
            ? "คัดลอกแล้ว วางใน LINE ได้เลย"
            : copyState === "error"
              ? "คัดลอกไม่สำเร็จ ลองอีกครั้ง"
              : "คัดลอกสรุปส่งใน LINE ครอบครัว"}
        </button>
      </section>

      {CHECKLIST_GROUPS.map((group) => (
        <section key={group.id} className="shr-group" aria-labelledby={`shr-${group.id}`}>
          <h2 id={`shr-${group.id}`} className="h3">
            {group.title}
          </h2>
          <ul className="shr-list">
            {group.items.map((item) => {
              const checked = checkedIds.has(item.id);
              return (
                <li key={item.id}>
                  <label className={`shr-item${checked ? " is-checked" : ""}`}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleItem(item.id)}
                    />
                    <span>{item.label}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <section className="shr-estimator card" aria-labelledby="shr-estimator-heading">
        <p className="shr-kicker">ประเมินแผนกายภาพเบื้องต้น</p>
        <h2 id="shr-estimator-heading" className="h3">
          ประเมินค่าใช้จ่ายเบื้องต้น
        </h2>
        <p className="shr-estimator-lede">
          หลายครอบครัวอยากรู้คร่าว ๆ ก่อนคุยกันในบ้าน ตัวเลขด้านล่างเป็นราคาปัจจุบันของ CareConnect
          ใช้วางแผนได้ แต่ยังไม่ใช่แผนรักษาของคนไข้ครับ
        </p>

        <fieldset className="shr-fieldset">
          <legend>เลือกจุดเริ่มต้น</legend>
          <div className="shr-plan-grid">
            <label className={`shr-plan${plan === "first" ? " is-selected" : ""}`}>
              <input
                type="radio"
                name="plan"
                checked={plan === "first"}
                onChange={() => setPlan("first")}
              />
              <span className="shr-plan-name">เริ่มต้นประเมิน + ฝึกครั้งแรกที่บ้าน</span>
              <span className="shr-plan-price">{FIRST_SESSION_PRICE_LABEL} บาท</span>
              <span className="shr-plan-note">
                แพทย์เวชศาสตร์ฟื้นฟูประเมินทาง telemedicine และนักกายภาพมาฝึกที่บ้านครั้งแรก
              </span>
            </label>
            <label className={`shr-plan${plan === "course" ? " is-selected" : ""}`}>
              <input
                type="radio"
                name="plan"
                checked={plan === "course"}
                onChange={() => setPlan("course")}
              />
              <span className="shr-plan-name">คอร์สฟื้นฟูต่อเนื่อง {COURSE_SESSIONS} ครั้ง</span>
              <span className="shr-plan-price">{COURSE_PRICE_LABEL} บาท</span>
              <span className="shr-plan-note">
                สำหรับครอบครัวที่คุยกันแล้วว่าจะฝึกต่อหลังครั้งแรก รวมค่าเดินทางและอุปกรณ์
              </span>
            </label>
          </div>
        </fieldset>

        {plan === "course" ? (
          <fieldset className="shr-fieldset">
            <legend>ถ้าฝึกต่อเนื่อง จะใช้เวลากี่สัปดาห์</legend>
            <div className="shr-freq" role="radiogroup" aria-label="จำนวนครั้งต่อสัปดาห์">
              {FREQUENCY_OPTIONS.map((option) => (
                <label
                  key={option}
                  className={`shr-freq-chip${sessionsPerWeek === option ? " is-selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="frequency"
                    checked={sessionsPerWeek === option}
                    onChange={() => setSessionsPerWeek(option)}
                  />
                  <span>สัปดาห์ละ {option} ครั้ง</span>
                </label>
              ))}
            </div>
            <p className="shr-weeks" aria-live="polite">
              คอร์ส {COURSE_SESSIONS} ครั้ง ถ้าฝึกสัปดาห์ละ {sessionsPerWeek} ครั้ง
              จะใช้เวลาประมาณ {weeks} สัปดาห์
            </p>
          </fieldset>
        ) : (
          <p className="shr-weeks">
            เริ่มจากครั้งแรกก่อนได้ ถ้ายังไม่แน่ใจว่าจะฝึกต่อทั้งคอร์สหรือยัง
            จบหลังครั้งแรกได้โดยไม่มีข้อผูกมัดครับ
          </p>
        )}

        <p className="shr-plan-disclaimer">
          แผนสุดท้ายแพทย์เวชศาสตร์ฟื้นฟูจะปรับให้เหมาะกับคนไข้หลังการประเมินครั้งแรก
          ความถี่และเป้าหมายจึงอาจไม่เท่ากับตัวเลขประมาณการนี้
        </p>

        <div className="hero-cta-row shr-cta-row">
          <Link className="btn" href="/#form">
            เริ่มประเมินและฝึกครั้งแรก {FIRST_SESSION_PRICE_LABEL} บาท <ArrowIcon />
          </Link>
          <a className="btn ghost" href={LINE_URL}>
            <LineIcon /> สอบถามทีมผ่าน LINE {LINE_ID}
          </a>
          <Link className="btn ghost" href="/stroke-rehab-at-home">
            อ่านเรื่องฟื้นฟู Stroke ที่บ้าน
          </Link>
        </div>
      </section>
    </div>
  );
}
