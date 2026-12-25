import { C, FS, FW } from "../../data/tokens.js";

/* ════════════════════════════════════════════════════════════════════════
   SegmentTabs — 엄마 모드 화면 맨 위 2~3단 세그먼트 탭 (사용자 확정 2026-12-05)
   연한 바탕 바 안에서 고른 탭만 흰 바탕 + 테마색 굵은 글씨.
   학원 관리(학원 목록 | 학원비) · 미션(미션 | 준비물 | 보상)에서 같이 쓴다.
   [사용자 요청 2026-12-25] 학원 관리·미션도 홈과 같은 밑줄 탭(variant="underline")으로 통일.
     items : [{ key, label, badge? }]   badge: 숫자(>0이면 작은 주황 동그라미)
     value · onChange(key) · th(예전 호출부 호환용, 지금은 안 씀) · label(접근성 이름)
   ════════════════════════════════════════════════════════════════════════ */
/* [사용자 요청 2026-12-18] variant="underline" — 홈·캘린더 [일일 | 주간 | 월간] 시안:
   글자 15px(시안 18pt) 가운데 · 고른 탭 #000 굵게 / 나머지 #AAAAAA · 글자 아래 13px(시안 30) 에
   두께 3px(시안 8) 선 — 전체 #DDDDDD, 고른 칸만 #7A63CC */
const SANS = "-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Pretendard','Noto Sans KR','Malgun Gothic',sans-serif";
export default function SegmentTabs({ items = [], value, onChange, th, label, style, variant }) {
  if (variant === "underline") return (
    <div role="tablist" aria-label={label} style={{ display: "flex", fontFamily: SANS, ...style }}>
      {items.map(({ key, label: lb, badge }) => {
        const on = value === key;
        return (
          <button key={key} role="tab" aria-selected={on} onClick={() => onChange && onChange(key)}
            style={{ flex: 1, padding: "0 0 8px", border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit",
              fontSize: 15, lineHeight: "20px", fontWeight: on ? 700 : 500, color: on ? "#000000" : "#AAAAAA",
              borderBottom: `3px solid ${on ? "#7A63CC" : "#DDDDDD"}`,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>{lb}
            {/* [2026-12-25] 학원 관리·미션 탭도 밑줄 탭으로 통일 — 보상 승인 대기 개수 배지 유지 */}
            {badge > 0 && (
              <span aria-label={`${badge}건`} style={{ fontSize: 11, fontWeight: 700, color: "#fff", background: C.orange, borderRadius: 20, padding: "1px 6px", lineHeight: 1.3 }}>{badge}</span>
            )}</button>
        );
      })}
    </div>
  );
  return (
    /* [사용자 요청 2026-12-10] 시안처럼 둥근 캡슐 — 연한 회색 바 안에서 고른 탭만 흰 캡슐 + 진한 굵은 글씨.
       홈·캘린더의 [일일 | 주간 | 월간]도 이 모양으로 통일했다. */
    <div role="tablist" aria-label={label} style={{ display: "flex", gap: 2, padding: 4, marginBottom: 14, background: "#F2F2F4", borderRadius: 999, ...style }}>
      {items.map(({ key, label: lb, badge }) => {
        const on = value === key;
        return (
          <button key={key} role="tab" aria-selected={on} onClick={() => onChange && onChange(key)} className="jelly-tap"
            style={{ flex: 1, padding: "8px 0", border: "none", borderRadius: 999, cursor: "pointer", fontFamily: "inherit",
              fontSize: FS.body, fontWeight: on ? FW.bold : 500, background: on ? "#fff" : "transparent",
              color: on ? C.text : C.sub, boxShadow: on ? "0 1px 4px rgba(30,30,50,0.12)" : "none",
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
