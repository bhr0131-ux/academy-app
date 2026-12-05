import { C, FS, FW, RAD, SHADOW_PM } from "../../data/tokens.js";

/* ════════════════════════════════════════════════════════════════════════
   SegmentTabs — 엄마 모드 화면 맨 위 2~3단 세그먼트 탭 (사용자 확정 2026-12-05)
   연한 바탕 바 안에서 고른 탭만 흰 바탕 + 테마색 굵은 글씨.
   학원 관리(학원 목록 | 학원비) · 미션(미션 | 준비물 | 보상)에서 같이 쓴다.
     items : [{ key, label, badge? }]   badge: 숫자(>0이면 작은 주황 동그라미)
     value · onChange(key) · th · label(접근성 이름)
   ════════════════════════════════════════════════════════════════════════ */
export default function SegmentTabs({ items = [], value, onChange, th, label, style }) {
  const main = th?.main || "#E8669A";
  return (
    <div role="tablist" aria-label={label} style={{ display: "flex", gap: 4, padding: 4, marginBottom: 18, background: C.faint, borderRadius: RAD.md, ...style }}>
      {items.map(({ key, label: lb, badge }) => {
        const on = value === key;
        return (
          <button key={key} role="tab" aria-selected={on} onClick={() => onChange && onChange(key)} className="jelly-tap"
            style={{ flex: 1, padding: "9px 0", border: "none", borderRadius: RAD.sm, cursor: "pointer", fontFamily: "inherit",
              fontSize: FS.body, fontWeight: on ? FW.bold : FW.semi, background: on ? "#fff" : "transparent",
              color: on ? main : "#8A90A8", boxShadow: on ? SHADOW_PM.sm : "none",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
            {lb}
            {badge > 0 && (
              <span aria-label={`${badge}건`} style={{ fontSize: 11, fontWeight: 700, color: "#fff", background: C.orange, borderRadius: 20, padding: "1px 6px", lineHeight: 1.3 }}>{badge}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
