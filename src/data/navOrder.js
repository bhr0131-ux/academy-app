/* ════════════════════════════════════════════════════════════════════════
   하단 탭 순서 (사용자 확정 2026-11-30)
   ────────────────────────────────────────────────────────────────────────
   기본: [홈] [학원 관리] [미션] [캘린더] [기타]  — 세팅하는 순서대로.
   홈(맨 왼쪽)·기타(맨 오른쪽)는 고정, 가운데 셋만 엄마가 순서를 바꾼다.
   저장 키(새 키 — 기존 키는 건드리지 않는다)
     v6_nav_order : ["academy","mission","calendar"]  가운데 셋의 순서
     v6_nav_hint  : { visits, done }  '탭 순서 바꿀 수 있어요' 1회 안내 (앱 실행 횟수 · 다 봤는지)
   ════════════════════════════════════════════════════════════════════════ */
export const NAV_ORDER_KEY = "v6_nav_order";
export const NAV_HINT_KEY = "v6_nav_hint";
export const NAV_MID_DEFAULT = ["academy", "mission", "calendar"];
export const NAV_LABEL = { home: "홈", academy: "학원 관리", mission: "미션", calendar: "캘린더", etc: "설정" };
export const NAV_ICON = { home: "home", academy: "academy", mission: "mission", calendar: "calendar", etc: "settings" };
export const NAV_HINT_MIN_VISITS = 3;   // 앱을 세 번째 열 때부터

/* 저장값이 깨졌거나 옛 값이면 기본 순서로 — 빠진 칸은 뒤에 붙이고, 모르는 칸·중복은 버린다 */
export const normalizeNavOrder = (v) => {
  const arr = Array.isArray(v) ? v.filter((k, i) => NAV_MID_DEFAULT.includes(k) && v.indexOf(k) === i) : [];
  return [...arr, ...NAV_MID_DEFAULT.filter(k => !arr.includes(k))];
};
export const isDefaultNavOrder = (o) => normalizeNavOrder(o).join() === NAV_MID_DEFAULT.join();
export const fullNavOrder = (mid) => ["home", ...normalizeNavOrder(mid), "etc"];
