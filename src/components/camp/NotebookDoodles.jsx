/* ════════════════════════════════════════════════════════════════════════
   NotebookDoodles — 보상 탭 '탐험 수첩' 꾸밈 (일러스트 메뉴판 느낌) [사용자 요청 2026-12-07]
   ────────────────────────────────────────────────────────────────────────
   · Doodle : 여백에 얹는 연한 손그림 낙서 (반짝이·나뭇잎·별·점선 화살표·발자국)
   장식이라 눌리지 않는다(pointerEvents: none). 낙서는 바닥 층(zIndex 0), 스티커가 zIndex 1.
   (뺐음 2026-12-07 사용자 확정) 손그림 이중 테두리·마스킹테이프 — 되돌릴 일은 git 히스토리에서 꺼낸다.
   ════════════════════════════════════════════════════════════════════════ */

const INK = "#9B724A";               // 연한 황토/갈색 선

const SHAPES = {
  // 네 갈래 반짝이 ✦
  sparkle: (
    <path d="M12 2.5 C12.8 8.4 14.2 10.6 21 12 C14.2 13.4 12.8 15.6 12 21.5 C11.2 15.6 9.8 13.4 3 12 C9.8 10.6 11.2 8.4 12 2.5 Z"
      fill={INK} />
  ),
  // 작은 나뭇잎 (잎맥 포함)
  leaf: (
    <g fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20 C4 10 10 4 20 4 C20 14 14 20 4 20 Z" />
      <path d="M4 20 L14.5 9.5" />
    </g>
  ),
  // 손그림 별 (윤곽만)
  star: (
    <path d="M12 3.2 L14.4 9 L20.6 9.3 L15.8 13.2 L17.4 19.4 L12 16 L6.6 19.4 L8.2 13.2 L3.4 9.3 L9.6 9 Z"
      fill="none" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
  ),
  // 점선 곡선 궤적 + 화살촉 (아래로 내려가는 길)
  trail: (
    <g fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2 C16 8 2 14 12 22" strokeDasharray="1.5 3.2" />
      <path d="M8.6 20.2 L12 22.4 L13.4 18.6" />
    </g>
  ),
  // 발자국 두 쌍
  paws: (
    <g fill={INK}>
      <ellipse cx="7" cy="17" rx="2.6" ry="3.4" transform="rotate(-12 7 17)" />
      <circle cx="4.4" cy="12.2" r="1" /><circle cx="7" cy="11.4" r="1" /><circle cx="9.6" cy="12.2" r="1" />
      <ellipse cx="17" cy="9" rx="2.6" ry="3.4" transform="rotate(12 17 9)" />
      <circle cx="14.4" cy="4.2" r="1" /><circle cx="17" cy="3.4" r="1" /><circle cx="19.6" cy="4.2" r="1" />
    </g>
  ),
};

/* 낙서 하나 — 자리(style: top/left/right/bottom)와 크기·기울기·진하기만 받는다 */
export function Doodle({ kind, size = 20, rotate = 0, opacity = 0.3, style }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      style={{ position: "absolute", zIndex: 0, pointerEvents: "none", opacity,
        transform: rotate ? `rotate(${rotate}deg)` : undefined, overflow: "visible", ...style }}>
      {SHAPES[kind]}
    </svg>
  );
}
