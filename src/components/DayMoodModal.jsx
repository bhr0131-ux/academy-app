import { useEffect, useRef, useState } from "react";
import { CAMP_SHEET } from "../data/tokens.js";
import { DAY_MOODS, DAY_MOOD_QUESTION, DAY_MOOD_CHEER_MS } from "../data/dayMood.js";
import { ExButton } from "./KidGameModals.jsx";

/* ── 오늘 하루 감정·난이도 스티커 (사용자 확정 2026-12-12) ──────────────────
   오늘 미션을 모두 끝냈을 때 하루 한 번 뜬다. 탐험 모드 톤(크림 종이 + 초록 머리띠).
   고르면 칭찬 문구를 잠깐 보여 주고 저절로 닫힌다(누르면 바로 닫힘).
   onPick(key) — 고른 순간 바로 저장한다(칭찬 문구 중 앱을 꺼도 기록은 남게).
   onSkip()     — 건너뛰기·✕
   onClose()    — 칭찬 문구가 끝나 창을 닫을 때 */
export default function DayMoodModal({ open, onPick, onSkip, onClose }) {
  const [picked, setPicked] = useState(null);
  const timer = useRef(null);
  useEffect(() => { if (open) setPicked(null); }, [open]);
  useEffect(() => () => clearTimeout(timer.current), []);
  if (!open) return null;

  const choose = (m) => {
    if (picked) return;
    setPicked(m);
    onPick && onPick(m.key);
    timer.current = setTimeout(() => onClose && onClose(), DAY_MOOD_CHEER_MS);
  };
  const finish = () => { clearTimeout(timer.current); onClose && onClose(); };

  return (
    <div role="dialog" aria-modal="true" aria-label="오늘 하루 어땠어?"
      onClick={picked ? finish : undefined}
      style={{ position: "fixed", inset: 0, zIndex: 10000, background: "rgba(40,30,15,0.55)",
        display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div onClick={(e) => e.stopPropagation()}
        style={{ width: "100%", maxWidth: 360, borderRadius: 22, overflow: "hidden", background: CAMP_SHEET.bodyBg,
          boxShadow: "0 18px 50px rgba(40,30,15,0.35)", animation: "popInUp .28s ease-out" }}>
        <div style={{ position: "relative", padding: "16px 48px 14px 20px", background: CAMP_SHEET.headerBg, color: CAMP_SHEET.headerText }}>
          <div style={{ fontSize: 17, fontWeight: 900, lineHeight: 1.35, wordBreak: "keep-all" }}>{DAY_MOOD_QUESTION}</div>
          {!picked && (
            <button type="button" aria-label="닫기" onClick={onSkip}
              style={{ position: "absolute", top: 8, right: 8, width: 40, height: 40, border: "none", background: "transparent",
                color: CAMP_SHEET.headerText, fontSize: 20, fontWeight: 900, cursor: "pointer" }}>✕</button>
          )}
        </div>

        {!picked ? (
          <div style={{ padding: "16px 16px 10px", display: "flex", flexDirection: "column", gap: 10 }}>
            {DAY_MOODS.map((m) => (
              <button key={m.key} type="button" onClick={() => choose(m)}
                style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "12px 14px",
                  borderRadius: 16, border: "1.5px solid rgba(180,150,90,0.35)", background: "#FFF9EC",
                  boxShadow: "0 2px 0 rgba(180,150,90,0.25)", cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}>
                <span style={{ fontSize: 34, lineHeight: 1 }}>{m.emoji}</span>
                <span style={{ fontSize: 16, fontWeight: 800, color: CAMP_SHEET.text, wordBreak: "keep-all" }}>{m.label}</span>
              </button>
            ))}
            <button type="button" onClick={onSkip}
              style={{ alignSelf: "center", marginTop: 2, padding: "8px 14px", border: "none", background: "transparent",
                color: CAMP_SHEET.textSub, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
              건너뛰기
            </button>
          </div>
        ) : (
          <div style={{ padding: "22px 20px 18px", textAlign: "center" }}>
            <div style={{ fontSize: 56, lineHeight: 1, animation: "popInUp .35s ease-out" }}>{picked.emoji}</div>
            <div style={{ marginTop: 12, fontSize: 18, fontWeight: 900, color: CAMP_SHEET.text, lineHeight: 1.45, wordBreak: "keep-all" }}>
              {picked.cheer}
            </div>
            <div style={{ marginTop: 16 }}>
              <ExButton tone="main" onClick={finish} style={{ width: "100%" }}>좋아!</ExButton>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
