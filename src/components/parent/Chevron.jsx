/* [사용자 확정 2026-12-15] 펼치기/접기 화살표 — 접혀 있으면 아래(⌄), 펼쳐져 있으면 위(⌃).
   글자 ⌄ 를 180° 돌리면 글자 상자 안에서 위치가 틀어져 비뚤게 보여서 선 그림으로 통일한다. */
export default function Chevron({ open = false, size = 14, color = "currentColor", strokeWidth = 1.9, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true"
      style={{ display: "block", flexShrink: 0, transition: "transform .2s", transform: open ? "rotate(180deg)" : "none", ...style }}>
      <path d="M3 5.2 L7 9.2 L11 5.2" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
