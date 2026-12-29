"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

import { ArrowIcon, CheckIcon, LineIcon } from "@/components/Icons";
import {
  CHECKLIST_ITEMS,
  CHECKLIST_STEPS,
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

type Answer = "yes" | "no";

export function StrokeHomeReadinessTool({
  pageUrl,
  disclaimer,
}: {
  pageUrl: string;
  disclaimer: string;
}) {
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [stepIndex, setStepIndex] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [plan, setPlan] = useState<PlanKind>("first");
  const [sessionsPerWeek, setSessionsPerWeek] = useState<SessionsPerWeek>(3);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  const checkedIds = useMemo(() => {
    const ids = new Set<string>();
    for (const item of CHECKLIST_ITEMS) {
      if (answers[item.id] === "yes") ids.add(item.id);
    }
    return ids;
  }, [answers]);

  const checkedCount = checkedIds.size;
  const pendingItems = useMemo(
    () => CHECKLIST_ITEMS.filter((item) => !checkedIds.has(item.id)),
    [checkedIds],
  );
  const tips = pendingItems.slice(0, 3);
  const weeks = weeksForCourse(sessionsPerWeek);
  const scoreWidth = `${(checkedCount / CHECKLIST_TOTAL) * 100}%`;
  const step = CHECKLIST_STEPS[stepIndex];
  const currentAnswer = step ? answers[step.id] : undefined;
  const isLastStep = stepIndex === CHECKLIST_TOTAL - 1;
  const skipInitialScroll = useRef(true);

  useEffect(() => {
    if (skipInitialScroll.current) {
      skipInitialScroll.current = false;
      return;
    }
    const targetId = showSummary ? "shr-score" : "shr-wizard";
    document.getElementById(targetId)?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [stepIndex, showSummary]);

  function setAnswer(id: string, value: Answer) {
    setAnswers((current) => ({ ...current, [id]: value }));
  }

  function goNext() {
    if (!step || !answers[step.id]) return;
    if (isLastStep) {
      setShowSummary(true);
      return;
    }
    setStepIndex((index) => Math.min(index + 1, CHECKLIST_TOTAL - 1));
  }

  function goPrev() {
    if (showSummary) {
      setShowSummary(false);
      setStepIndex(CHECKLIST_TOTAL - 1);
      return;
    }
    setStepIndex((index) => Math.max(index - 1, 0));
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
      <section
        id="shr-wizard"
        className="shr-wizard card"
        hidden={showSummary}
        aria-labelledby="shr-question-heading"
      >
        {CHECKLIST_STEPS.map((item, index) => {
          const answer = answers[item.id];
          const active = index === stepIndex;
          return (
            <div
              key={item.id}
              className="shr-step"
              hidden={!active}
              aria-hidden={!active}
            >
              <div className="shr-wizard-progress">
                <p className="shr-kicker">{item.groupTitle}</p>
                <p className="shr-step-count">
                  ข้อ {index + 1} จาก {CHECKLIST_TOTAL}
                </p>
              </div>
              <div
                className="shr-meter"
                role="progressbar"
                aria-valuemin={1}
                aria-valuemax={CHECKLIST_TOTAL}
                aria-valuenow={index + 1}
                aria-label={`ข้อ ${index + 1} จาก ${CHECKLIST_TOTAL}`}
              >
                <span style={{ width: `${((index + 1) / CHECKLIST_TOTAL) * 100}%` }} />
              </div>
              <h2
                id={active ? "shr-question-heading" : undefined}
                className="shr-question"
              >
                {item.label}
              </h2>
              <p className="shr-answer-help">เลือกคำตอบที่ตรงกับบ้านตอนนี้ แล้วกดถัดไป</p>
              <div className="shr-answer-grid" role="group" aria-label={`คำตอบข้อ ${index + 1}`}>
                <button
                  type="button"
                  className={`shr-answer${answer === "yes" ? " is-selected" : ""}`}
                  aria-pressed={answer === "yes"}
                  onClick={() => setAnswer(item.id, "yes")}
                >
                  <CheckIcon />
                  ใช่
                </button>
                <button
                  type="button"
                  className={`shr-answer shr-answer--no${answer === "no" ? " is-selected" : ""}`}
                  aria-pressed={answer === "no"}
                  onClick={() => setAnswer(item.id, "no")}
                >
                  ยังไม่ใช่
                </button>
              </div>
            </div>
          );
        })}
        <div className="shr-wizard-nav">
          <button
            type="button"
            className="btn ghost shr-nav-btn"
            onClick={goPrev}
            disabled={stepIndex === 0}
          >
            ย้อนกลับ
          </button>
          <button
            type="button"
            className="btn shr-nav-btn"
            onClick={goNext}
            disabled={!currentAnswer}
          >
            {isLastStep ? "ดูสรุป" : "ถัดไป"}
          </button>
        </div>
      </section>

      <section
        id="shr-score"
        className="shr-score card"
        hidden={!showSummary}
        aria-labelledby="shr-score-heading"
      >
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
        <button type="button" className="btn ghost shr-copy-btn shr-review-btn" onClick={goPrev}>
          กลับไปแก้คำตอบ
        </button>
      </section>

      <section
        className="shr-estimator card"
        hidden={!showSummary}
        aria-labelledby="shr-estimator-heading"
      >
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

        <button type="button" className="btn shr-copy-btn" onClick={copySummary}>
          {copyState === "copied"
            ? "คัดลอกแล้ว วางใน LINE ได้เลย"
            : copyState === "error"
              ? "คัดลอกไม่สำเร็จ ลองอีกครั้ง"
              : "คัดลอกสรุปส่งใน LINE ครอบครัว"}
        </button>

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

      <p className="small shr-disclaimer">{disclaimer}</p>
    </div>
  );
}
