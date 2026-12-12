/* 휴대폰 달력 바로 열기 — [사용자 확정 2026-12-05]
   반복 설정에서 '특정 날짜'를 누르면 '날짜 고르기'를 한 번 더 누를 필요 없이 곧바로 달력이 뜬다.
   btn: 누른 칩. 같은 [data-date-pick] 묶음 안의 숨은 <input type="date"> 를 연다.
   showPicker 는 사용자 탭 안에서만 되므로 onClick 에서 바로 부른다. 안 되는 브라우저는 focus+click 로 대신. */
/* [버그 수정 2026-12-12] 아이폰(사파리)은 showPicker 가 있어도 날짜 달력을 띄우지 않고 조용히 넘어간다.
   → 아이폰에서는 showPicker 를 건너뛰고 focus 로 연다. 홈 날짜처럼 버튼 하나뿐인 곳은 아예 투명한 입력칸을
   버튼 위에 덮어(DATE_OVERLAY_INPUT) 손가락이 입력칸을 직접 누르게 한다 — 아이폰에서 가장 확실한 방법. */
export const IS_IOS = typeof navigator !== "undefined" &&
  (/iPad|iPhone|iPod/.test(navigator.userAgent || "") || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));

export function openDatePicker(btn) {
  const box = btn && btn.closest && btn.closest("[data-date-pick]");
  const el = box && box.querySelector("input[data-date-pick-input]");
  if (!el) return;
  if (!IS_IOS) {
    try {
      if (typeof el.showPicker === "function") { el.showPicker(); return; }
    } catch (e) { /* 아래 방식으로 */ }
  }
  try { el.focus(); el.click(); } catch (e) { /* 무시 — '날짜 고르기' 칩으로도 고를 수 있다 */ }
}

/* 숨은 달력 입력칸 스타일 — 화면에는 안 보이지만 그려져는 있어야 showPicker 가 된다 */
export const HIDDEN_DATE_INPUT = { position: "absolute", left: 0, bottom: 0, width: 1, height: 1, opacity: 0, pointerEvents: "none", border: "none", padding: 0 };

/* 아이폰용 — 버튼 위를 덮는 투명 입력칸. 누르면 휴대폰 달력이 바로 뜬다(글자 16px: 아이폰 자동 확대 방지) */
export const DATE_OVERLAY_INPUT = { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.011, fontSize: 16,
  border: "none", padding: 0, margin: 0, background: "transparent", color: "transparent", cursor: "pointer", zIndex: 2,
  WebkitAppearance: "none", appearance: "none", boxSizing: "border-box" };
