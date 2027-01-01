/* ════════════════════════════════════════════════════════════════════════
   MonthFeeSheet — '매달 달라요' 학원의 그달 학원비 넣기 (사용자 요청 2026-12-30)
   ────────────────────────────────────────────────────────────────────────
   props
     ac       : 학원 { name, color }
     year, month : 넣을 달 (month 1~12)
     value    : 이미 넣은 금액 (없으면 0)
     onSave(n) / onClose()
     onSaveAndPay(n) : [사용자 요청 2027-01-01] 저장하고 바로 납부 처리 창으로 (없거나 이미 낸 달이면 버튼 숨김)
   ════════════════════════════════════════════════════════════════════════ */
import { useState } from "react";
import { C, FS, FW, CLOSE_BTN } from "../../data/tokens.js";

export default function MonthFeeSheet({ ac, year, month, value = 0, onSave, onSaveAndPay, onClose, th }) {
  const [v, setV] = useState(Number(value) > 0 ? String(value) : "");
  const n = Number(v || 0);
  const main = (th && th.main) || "#7A63CC";
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(20,20,40,0.55)",
      display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 1000 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: "22px 22px 0 0",
        padding: "10px 18px calc(22px + env(safe-area-inset-bottom))", width: "100%", maxWidth: 430, boxSizing: "border-box" }}>
        <div aria-hidden="true" style={{ width: 38, height: 4, borderRadius: 999, background: C.border, margin: "0 auto 12px" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 4 }}>
          <div style={{ width: 4, height: 20, borderRadius: 10, background: ac.color, flexShrink: 0 }} />
          <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: C.text, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {ac.name} · {month}월 학원비</h3>
          <button onClick={onClose} aria-label="닫기" className="jelly-tap" style={{ ...CLOSE_BTN, marginLeft: "auto" }}>✕</button>
        </div>
        <p style={{ fontSize: FS.tag, color: C.sub, margin: "0 0 14px" }}>매달 금액이 다른 학원이에요. 이번 달 안내받은 금액을 적어 주세요.</p>
        <div style={{ position: "relative" }}>
          <input autoFocus inputMode="numeric" value={n > 0 ? n.toLocaleString() : ""}
            onChange={e => setV(String(e.target.value).replace(/[^0-9]/g, ""))} placeholder="예: 320,000"
            style={{ width: "100%", boxSizing: "border-box", border: `1px solid ${C.border}`, borderRadius: 12, padding: "12px 40px 12px 13px",
              fontSize: 17, fontWeight: 600, color: C.text, outline: "none", fontFamily: "inherit", background: "#F7F8FA" }} />
          <span style={{ position: "absolute", right: 13, top: "50%", transform: "translateY(-50%)", fontSize: FS.sub, color: C.sub }}>원</span>
        </div>
        {/* [사용자 요청 2027-01-01] 버튼 두 개 — 저장하고 나가기 / 납부 처리하기(저장 후 바로 납부 처리 창) */}
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          <button disabled={!(n > 0)} onClick={() => onSave(n)} className="jelly-tap"
            style={{ flex: 1, borderRadius: 14, padding: "13px 0", fontSize: 15, fontWeight: FW.bold, fontFamily: "inherit",
              border: onSaveAndPay ? `1.5px solid ${n > 0 ? main + "66" : C.border}` : "none",
              background: onSaveAndPay ? "#fff" : (n > 0 ? main : "#E3E5EA"), color: onSaveAndPay ? (n > 0 ? main : "#B4B8C0") : "#fff", cursor: n > 0 ? "pointer" : "default" }}>
            {onSaveAndPay ? "저장하고 나가기" : "저장"}</button>
          {onSaveAndPay && <button disabled={!(n > 0)} onClick={() => onSaveAndPay(n)} className="jelly-tap"
            style={{ flex: 1, border: "none", borderRadius: 14, padding: "13px 0", fontSize: 15, fontWeight: FW.bold, fontFamily: "inherit",
              background: n > 0 ? main : "#E3E5EA", color: "#fff", cursor: n > 0 ? "pointer" : "default" }}>납부 처리하기</button>}
        </div>
      </div>
    </div>
  );
}
