/* 휴대폰 달력 바로 열기 — [사용자 확정 2026-12-05]
   반복 설정에서 '특정 날짜'를 누르면 '날짜 고르기'를 한 번 더 누를 필요 없이 곧바로 달력이 뜬다.
   btn: 누른 칩. 같은 [data-date-pick] 묶음 안의 숨은 <input type="date"> 를 연다.
   showPicker 는 사용자 탭 안에서만 되므로 onClick 에서 바로 부른다. 안 되는 브라우저는 focus+click 로 대신. */
export function openDatePicker(btn) {
  const box = btn && btn.closest && btn.closest("[data-date-pick]");
  const el = box && box.querySelector("input[data-date-pick-input]");
  if (!el) return;
  try {
    if (typeof el.showPicker === "function") { el.showPicker(); return; }
  } catch (e) { /* 아래 방식으로 */ }
  try { el.focus(); el.click(); } catch (e) { /* 무시 — '날짜 고르기' 칩으로도 고를 수 있다 */ }
}

/* 숨은 달력 입력칸 스타일 — 화면에는 안 보이지만 그려져는 있어야 showPicker 가 된다 */
export const HIDDEN_DATE_INPUT = { position: "absolute", left: 0, bottom: 0, width: 1, height: 1, opacity: 0, pointerEvents: "none", border: "none", padding: 0 };
