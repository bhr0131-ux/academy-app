/* ════════════════════════════════════════════════════════════════════════
   AcAccordion — 학원 추가/수정 창의 '추가 정보 (선택)' 한 줄 [사용자 확정 2026-12-07]
   ────────────────────────────────────────────────────────────────────────
   예전엔 '상세 정보 추가' 점선 버튼을 한 번 펼치고, 그 안의 묶음을 또 펼쳐야 했다(이중 접기).
   → 다섯 줄(준비물·셔틀·학원비·선생님·메모)을 처음부터 보여 주고, 각 줄만 접었다 편다.
   · 접혀 있어도 이미 적힌 내용이 있으면 오른쪽에 짧은 요약(예: '교재 외 2개')을 보여 준다.
   · 화면 상태만 다룬다 — 저장 데이터·saveAcademy 와는 무관하다.
   ════════════════════════════════════════════════════════════════════════ */

const LINE = "#EEF0F3";
const TITLE_INK = "#202338";
const SUM_INK = "#727888";   // 접힌 줄 요약 = 보조 설명 색 (2026-12-07 보충)

export default function AcAccordion({ icon, title, summary, open, onToggle, children, first }) {
  return (
    <div style={{ borderTop: first ? "none" : `1px solid ${LINE}`, background: "#fff" }}>
      <button type="button" onClick={onToggle} aria-expanded={open}
        style={{ width: "100%", display: "flex", alignItems: "center", gap: 8, padding: "14px 2px",
          border: "none", background: "none", cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 7, flexShrink: 0, color: TITLE_INK, fontSize: 15, fontWeight: 800 }}>
          {icon}{title}
        </span>
        <span style={{ flex: 1, minWidth: 0, textAlign: "right", color: SUM_INK, fontSize: 13.5, fontWeight: 600,
          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {!open && summary ? summary : ""}
        </span>
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"
          style={{ flexShrink: 0, transform: open ? "rotate(180deg)" : "none", transition: "transform .18s ease" }}>
          <path d="M6 9l6 6 6-6" fill="none" stroke="#9AA0AE" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && <div style={{ padding: "0 2px 16px" }}>{children}</div>}
    </div>
  );
}
