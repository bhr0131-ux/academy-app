/* ════════════════════════════════════════════════════════════════════════
   familyRoles — 가족 공유 역할·권한 데이터 (사용자 요청 2026-12-16)
   ────────────────────────────────────────────────────────────────────────
   members/{uid} 문서
     role            : "owner"(방장) | "parent"(엄마·아빠, 전체) | "child"(아이 화면만) | "guest"(허용한 곳만)
                       예전 문서의 "member" 는 "parent" 로 읽는다 (그때는 모두 전체 권한이었다)
     allowedChildIds : null(전체) | ["childId", ...]
     permissions     : { tabs:["home","calendar",...], calendarManage:false }   (guest 만 쓴다)
   화면 코드는 여기 값만 본다 — 역할 이름·탭 목록·기본값을 화면에 하드코딩하지 않는다 (CLAUDE.md 7)
   ════════════════════════════════════════════════════════════════════════ */

/* 참여할 때 고르는 '나는 누구인가요?' — wish 는 방장에게 추천할 역할 */
export const JOIN_WHO = [
  { k: "mom",   label: "엄마",           wish: "parent" },
  { k: "dad",   label: "아빠",           wish: "parent" },
  { k: "child", label: "아이",           wish: "child" },
  { k: "grand", label: "할머니·할아버지", wish: "guest" },
  { k: "aunt",  label: "이모·삼촌",       wish: "guest" },   // [사용자 요청 2026-12-27]
  { k: "sitter", label: "돌봄선생님",     wish: "guest" },   // [사용자 요청 2026-12-27]
  { k: "etc",   label: "기타",           wish: "guest" },   // 늘 맨 마지막
];
/* [사용자 요청 2026-12-27] 요일도 고를 수 있는 사람 — 해당 없는 요일은 그 기기에 보이지 않게 (기본은 모든 요일) */
export const DAY_LIMIT_WHO = ["aunt", "sitter", "etc"];
export const WEEK_DAYS_KO = ["월", "화", "수", "목", "금", "토", "일"];
/* permissions.days — 고른 요일 배열. 없거나 7요일 다면 null(제한 없음) */
export const normDays = (d) => {
  if (!Array.isArray(d)) return null;
  const v = WEEK_DAYS_KO.filter((k) => d.includes(k));
  return v.length && v.length < 7 ? v : null;
};
export const whoLabel = (k) => (JOIN_WHO.find((w) => w.k === k) || {}).label || "";

/* 방장이 고르는 역할 */
export const ROLE_OPTS = [
  { k: "parent", label: "엄마·아빠", sub: "전체 화면" },
  { k: "child",  label: "아이",      sub: "아이 화면만" },
  { k: "guest",  label: "할머니·할아버지 등", sub: "허용한 곳만" },
];
export const roleLabel = (r) => r === "owner" ? "방장" : (ROLE_OPTS.find((o) => o.k === normRole(r)) || {}).label || "";

/* 예전 "member" → "parent", 모르는 값도 "parent" (예전 구성원은 모두 전체 권한이었다) */
export const normRole = (r) => (r === "owner" || r === "child" || r === "guest") ? r : "parent";

/* 제한 보호자(guest)가 볼 수 있는 화면 — 하단 탭 키와 같다 */
export const GUEST_TABS = [
  { k: "home",     label: "홈",       icon: "home" },
  { k: "calendar", label: "캘린더",   icon: "calendar" },
  { k: "academy",  label: "학원 관리", icon: "academy" },
  { k: "mission",  label: "미션·보상", icon: "mission" },
  { k: "etc",      label: "설정",     icon: "settings" },
];
export const DEFAULT_GUEST_PERMS = { tabs: ["home", "calendar"], calendarManage: false };

/* 기기에 적용할 권한 — 연결 안 됨·방장·엄마아빠는 제한 없음 */
export const FULL_ACCESS = { role: "owner", allowedChildIds: null, permissions: null, limited: false };
export const accessOf = (member) => {
  if (!member) return FULL_ACCESS;
  const role = normRole(member.role);
  const ids = Array.isArray(member.allowedChildIds) && member.allowedChildIds.length ? member.allowedChildIds.map(String) : null;
  if (role === "owner" || role === "parent") return { role, allowedChildIds: null, permissions: null, limited: false };
  const p = member.permissions && typeof member.permissions === "object" ? member.permissions : DEFAULT_GUEST_PERMS;
  const tabs = Array.isArray(p.tabs) && p.tabs.length ? p.tabs.filter((t) => GUEST_TABS.some((g) => g.k === t)) : DEFAULT_GUEST_PERMS.tabs;
  return { role, allowedChildIds: ids, limited: true,
    permissions: role === "guest" ? { tabs: tabs.includes("home") ? tabs : ["home", ...tabs], calendarManage: !!p.calendarManage, days: normDays(p.days) } : null };
};
/* 이 날짜(YYYY-MM-DD)를 이 기기에 보여 줄까 — 요일 제한이 있는 제한 보호자만 가린다 */
export const dayAllowed = (access, dateStr) => {
  const days = access && access.limited && access.permissions ? access.permissions.days : null;
  if (!days || !dateStr) return true;
  const dow = new Date(String(dateStr).replace(/-/g, "/")).getDay();
  return days.includes(["일", "월", "화", "수", "목", "금", "토"][dow]);
};
/* 이 탭을 열 수 있나 (guest 만 제한, child 는 엄마 화면 자체가 없다) */
export const canOpenTab = (access, tab) => {
  if (!access || !access.limited) return true;
  if (access.role === "child") return false;
  const t = tab === "absence" ? "calendar" : tab;   // 결석·보충은 캘린더 안
  return (access.permissions?.tabs || []).includes(t);
};
