/* ════════════════════════════════════════════════════════════════════════
   NotebookDoodles — 보상 탭 '탐험 수첩' 꾸밈 (일러스트 메뉴판 느낌) [사용자 요청 2026-12-07]
   ────────────────────────────────────────────────────────────────────────
   · NotebookFrame : 수첩 바탕 둘레의 손그림 이중 테두리 (바깥 실선 + 안쪽 점선, 살짝 삐뚤한 모서리)
   · Doodle        : 여백에 얹는 연한 손그림 낙서 (반짝이·나뭇잎·별·점선 화살표·발자국)
   · Tape          : 스티커 위에 살짝 붙인 반투명 마스킹테이프
   모두 장식이라 눌리지 않는다(pointerEvents: none). 낙서·테두리는 바닥 층(zIndex 0),
   스티커가 zIndex 1, 테이프는 스티커 위(zIndex 2)에 얹는다.
   ════════════════════════════════════════════════════════════════════════ */

const INK = "#9B724A";               // 연한 황토/갈색 선
const LINE = "rgba(155, 114, 74, 0.35)";

/* 살짝 불규칙한 모서리 — 손으로 오려 그린 수첩 느낌 */
export const NOTEBOOK_RADIUS = "22px 17px 24px 15px / 16px 23px 15px 21px";

export function NotebookFrame() {
  return (
    <>
      {/* 바깥 실선 — 크레용처럼 조금 굵고 연하게 */}
      <span aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
        border: `1.6px solid ${LINE}`, borderRadius: NOTEBOOK_RADIUS }} />
      {/* 안쪽 점선 — 바깥선과 모서리 모양을 조금 다르게 해 손그림처럼 어긋나 보이게 */}
      <span aria-hidden="true" style={{ position: "absolute", inset: 5, zIndex: 0, pointerEvents: "none",
        border: "1.3px dashed rgba(155, 114, 74, 0.28)", borderRadius: "17px 21px 15px 19px / 20px 15px 19px 16px" }} />
    </>
  );
}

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

/* 반투명 마스킹테이프 — 스티커 윗변에 걸쳐 붙인다. 가는 사선 무늬 + 양끝을 톱니처럼 */
export function Tape({ rotate = -6, width = 38, top = -7, tint = "rgba(236, 196, 132, 0.5)" }) {
  return (
    <span aria-hidden="true" style={{ position: "absolute", zIndex: 2, pointerEvents: "none",
      top, left: "50%", width, height: 13, marginLeft: -width / 2, transform: `rotate(${rotate}deg)`,
      background: `repeating-linear-gradient(135deg, ${tint} 0 4px, rgba(255, 255, 255, 0.35) 4px 6px)`,
      boxShadow: "0 1px 1.5px rgba(120, 90, 50, 0.12)",
      clipPath: "polygon(3% 0, 97% 0, 100% 20%, 97% 45%, 100% 70%, 97% 100%, 3% 100%, 0 75%, 3% 50%, 0 25%)" }} />
  );
}
