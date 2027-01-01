/* ════════════════════════════════════════════════════════════════════════
   VacOverlapSheet — 개학 일주일 전 '수업이 겹쳐요' 팝업 (사용자 요청 2026-12-31)
   ────────────────────────────────────────────────────────────────────────
   학교·어린이집·유치원 방학 중 등록한 학원이 개학 뒤 그 기관 수업과 시간이 겹칠 때 —
   학원 종료일(endDate)을 바로 넣게 한다.
   props
     schoolName, acName, acColor
     gaehak   : 개학일 'YYYY-MM-DD'
     hits     : ['월 09:00~12:50', …] 겹치는 요일·시간(기관 쪽)
     onEditSchedule() : 학원 일정 수정 창 열기 (사용자 확정 2026-12-31 — 보통은 그만두지 않고 시간을 바꾼다)
     onEnd(date) : 종료일 저장   onKeep() : 그대로 둘게요(다시 안 물음)   onLater() : 나중에(이번만 닫기)
   ════════════════════════════════════════════════════════════════════════ */
import { useState } from "react";
import { C, FS, FW, CLOSE_BTN } from "../../data/tokens.js";

const shift = (ds, n) => { const d = new Date(ds.replace(/-/g, "/")); d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const md = (ds) => { const d = new Date(ds.replace(/-/g, "/")); return `${d.getMonth() + 1}월 ${d.getDate()}일(${"일월화수목금토"[d.getDay()]})`; };

export default function VacOverlapSheet({ schoolName, acName, acColor, gaehak, hits = [], today, onEditSchedule, onEnd, onKeep, onLater, th }) {
  const main = (th && th.main) || "#7A63CC";
  const dayBefore = shift(gaehak, -1);
  const [pick, setPick] = useState(false);
  const [date, setDate] = useState(dayBefore);
  const btn = { width: "100%", border: "none", borderRadius: 14, padding: "13px 0", fontSize: 15, fontWeight: FW.bold, fontFamily: "inherit", cursor: "pointer" };
  return (
    <div onClick={onLater} style={{ position: "fixed", inset: 0, background: "rgba(20,20,40,0.55)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 1000 }}>
      <div role="dialog" aria-label="개학 후 수업 겹침" onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: "22px 22px 0 0",
        padding: "10px 18px calc(22px + env(safe-area-inset-bottom))", width: "100%", maxWidth: 430, boxSizing: "border-box" }}>
        <div aria-hidden="true" style={{ width: 38, height: 4, borderRadius: 999, background: C.border, margin: "0 auto 12px" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 8 }}>
          <span aria-hidden="true" style={{ fontSize: 20 }}>⚠️</span>
          <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: C.text }}>개학하면 수업 시간이 겹쳐요</h3>
          <button onClick={onLater} aria-label="닫기" className="jelly-tap" style={{ ...CLOSE_BTN, marginLeft: "auto" }}>✕</button>
        </div>
        <p style={{ margin: "0 0 10px", fontSize: FS.sub, color: "#4B5160", lineHeight: 1.55, wordBreak: "keep-all" }}>
          <b style={{ color: C.text }}>{schoolName}</b> 개학일은 <b style={{ color: C.text }}>{md(gaehak)}</b>이에요.
          그날부터 <b style={{ color: acColor || C.text }}>{acName}</b> 수업 시간이 겹쳐요.
        </p>
        {hits.length > 0 && (
          <div style={{ background: "#FFF7ED", border: "1px solid #FED7AA", borderRadius: 10, padding: "8px 11px", margin: "0 0 14px", fontSize: FS.tag, color: "#C2410C", lineHeight: 1.6 }}>
            {hits.slice(0, 4).map((h, i) => <div key={i}>{h}</div>)}
          </div>
        )}
        <p style={{ margin: "0 0 10px", fontSize: FS.tag, color: C.sub, wordBreak: "keep-all" }}>개학 뒤 바뀌는 요일·시간으로 학원 일정을 고쳐 주세요.</p>
        {!pick ? (<>
          <button onClick={onEditSchedule} className="jelly-tap" style={{ ...btn, background: main, color: "#fff" }}>학원 일정 수정하기</button>
          <button onClick={() => setPick(true)} className="jelly-tap" style={{ ...btn, marginTop: 8, background: "#fff", color: main, border: `1.5px solid ${main}55` }}>방학 동안만 다녀요 (종료일 넣기)</button>
        </>) : (<>
          <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
            <button onClick={() => setDate(dayBefore)} className="jelly-tap" style={{ border: `1px solid ${date === dayBefore ? main : C.border}`, background: date === dayBefore ? `${main}12` : "#fff",
              color: date === dayBefore ? main : "#4B5160", borderRadius: 999, padding: "6px 12px", fontSize: FS.tag, fontWeight: FW.semi, fontFamily: "inherit", cursor: "pointer" }}>개학 전날 ({md(dayBefore)})</button>
          </div>
          <input type="date" value={date} min={today} onChange={e => setDate(e.target.value)}
            style={{ width: "100%", boxSizing: "border-box", border: `1px solid ${C.border}`, borderRadius: 12, padding: "11px 13px", fontSize: 16, fontFamily: "inherit", color: C.text, background: "#F7F8FA" }} />
          <button disabled={!date} onClick={() => date && onEnd(date)} className="jelly-tap" style={{ ...btn, marginTop: 8, background: date ? main : "#E3E5EA", color: "#fff" }}>이날까지 다녀요</button>
        </>)}
        <button onClick={onKeep} className="jelly-tap" style={{ ...btn, marginTop: 8, background: "#F3F4F6", color: "#4B5160", fontWeight: FW.semi }}>그대로 둘게요</button>
      </div>
    </div>
  );
}
