/* ════════════════════════════════════════════════════════════════════════
   MonthPickerSheet — 월간 달력 '12월'을 누르면 뜨는 연·월 고르기 (사용자 요청 2026-12-27)
   휴대폰 달력처럼 위아래로 굴려 고르는 바퀴(EventSheet 의 Wheel) — 연·월만.
   props: year, month(0~11), onPick(year, month), onClose
   ════════════════════════════════════════════════════════════════════════ */
import { useState } from "react";
import { createPortal } from "react-dom";
import { Wheel } from "./EventSheet.jsx";

const PURPLE = "#7E62D3";

export default function MonthPickerSheet({ year, month, onPick, onClose }) {
  const [y, setY] = useState(year);
  const [m, setM] = useState(month);
  const years = Array.from({ length: 11 }, (_, i) => year - 5 + i).map(v => ({ v, l: `${v}년` }));
  const months = Array.from({ length: 12 }, (_, i) => ({ v: i, l: `${i + 1}월` }));
  return createPortal(
    <div className="pm-type" onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(20,20,40,0.45)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 1000 }}>
      <style>{`.memo-wheel::-webkit-scrollbar{display:none}`}</style>
      <div onClick={e => e.stopPropagation()} style={{ width: "100%", maxWidth: 430, boxSizing: "border-box", background: "#F4F5F8", borderRadius: "24px 24px 0 0",
        padding: "18px 14px calc(16px + env(safe-area-inset-bottom))", fontFamily: "Pretendard, -apple-system, sans-serif" }}>
        <div style={{ background: "#fff", borderRadius: 20, padding: "18px 12px 14px" }}>
          <p style={{ margin: "0 0 10px", textAlign: "center", fontSize: "15.2px", fontWeight: 600, color: "#1F2024" }}>{y}년 {m + 1}월</p>
          <div style={{ position: "relative", display: "flex", justifyContent: "center", gap: 18 }}>
            {/* 가운데 고른 줄 — 연보라 띠 */}
            <div aria-hidden="true" style={{ position: "absolute", left: 12, right: 12, top: 42, height: 42, borderRadius: 12, background: `${PURPLE}12`, pointerEvents: "none" }} />
            <Wheel items={years} value={y} onChange={setY} width={110} />
            <Wheel items={months} value={m} onChange={setM} width={90} />
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", margin: "12px auto 0", width: "fit-content", minWidth: 240, background: "#fff", borderRadius: 999, boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
          <button type="button" onClick={onClose} className="jelly-tap"
            style={{ flex: 1, height: 48, border: "none", background: "none", fontFamily: "inherit", fontSize: "15.2px", fontWeight: 600, color: "#1F2024", cursor: "pointer" }}>취소</button>
          <span aria-hidden="true" style={{ width: 1, height: 20, background: "#E2E4EA" }} />
          <button type="button" onClick={() => onPick(y, m)} className="jelly-tap"
            style={{ flex: 1, height: 48, border: "none", background: "none", fontFamily: "inherit", fontSize: "15.2px", fontWeight: 600, color: PURPLE, cursor: "pointer" }}>완료</button>
        </div>
      </div>
    </div>,
    document.body
  );
}
