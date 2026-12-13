/* [브랜딩 2단계 2026-12-13] 아이 메인 큰 문구 — 데이터 조건에 맞는 후보를 모아 섞어 고른다.
   문구는 gameData.jsx SKINS.adventure.greet 에 있고, 여기는 계산·선택 규칙만 둔다.
   기준은 docs/BRANDING.md C절 (일찍 끝낸 날 = 그날 마지막 미션 19:00 전 완료,
   완료 시각 = doneAt, 없으면 Number(id)). */
import { addDays } from "../utils/dates.js";

export const EARLY_HOUR = 19;          // 이 시각 전에 그날 마지막 미션을 끝내면 '일찍 끝낸 날'
export const GREET_STREAK_MIN = 3;     // '{streak}일째 꾸준히' 후보가 들어가는 최소 연속일
export const GREET_EARLY_MIN = 2;      // '일찍 끝낸 날 {n}일째' 후보가 들어가는 최소 일수
export const GREET_FONT_MAX = 22;      // 큰 문구 기본 글자 크기(px)
export const GREET_FONT_MIN = 19;      // 줄이 넘칠 때 줄여 맞추는 최소 크기(px)
export const GREET_FONT_3LINE = 20;    // 2줄에 안 맞아 3줄로 쓸 때 크기(px)

export const QUEST_TYPES = new Set(["homework", "todo", "quest"]);
export const tsOf = (h) => Number(h?.doneAt) || Number(h?.id) || 0;

/* 날짜별 '그날 마지막 미션 완료 시각' — 점수 기록에서 같은 날짜의 플러스 미션 기록 중 가장 늦은 것 */
export const lastDoneTimeByDate = (history) => {
  const m = {};
  for (const h of history || []) {
    if (!QUEST_TYPES.has(h?.type) || !(Number(h?.point) > 0 || Number(h?.coin) > 0 || Number(h?.xp) > 0)) continue;
    const t = tsOf(h); if (!t || !h.date) continue;
    if (!m[h.date] || t > m[h.date]) m[h.date] = t;
  }
  return m;
};

/* dayCounts: {날짜:{total,done}} (실제 체크 상태 기준), states: buildDayStates().states */
export function computeGreetMetrics({ date, dayCounts = {}, states = {}, history = [], moods = {}, streak = 0 }) {
  const y = addDays(date, -1);
  const yc = dayCounts[y];
  const tc = dayCounts[date];
  const yesterdayZero = !!(yc && yc.total > 0 && yc.done === 0) && !(tc && tc.done > 0);

  let hardDaysCount = 0, reluctantTodayOrWeek = false;
  for (let i = 0; i < 7; i++) {
    const v = moods[addDays(date, -i)];
    if (v === "hard") hardDaysCount++;
    if (v === "reluctant") reluctantTodayOrWeek = true;
  }

  let thisWeek = 0, lastWeek = 0;
  for (let i = 0; i < 7; i++) thisWeek += dayCounts[addDays(date, -i)]?.done || 0;
  for (let i = 7; i < 14; i++) lastWeek += dayCounts[addDays(date, -i)]?.done || 0;
  const weekDiff = lastWeek > 0 ? thisWeek - lastWeek : 0;   // 지난주 기록이 없으면 비교하지 않는다

  /* 일찍 끝낸 날 연속 — 오늘이 다 끝났으면 오늘부터, 아니면 어제부터 거슬러 센다.
     미션 없는 날은 건너뛰고, 못 끝냈거나 19시 이후에 끝낸 날에서 멈춘다. */
  const lastT = lastDoneTimeByDate(history);
  let earlyStreakDays = 0;
  let d = states[date] === "ok" ? date : y;
  for (let guard = 0; guard < 60; guard++, d = addDays(d, -1)) {
    const st = states[d];
    if (!st) { if (!dayCounts[d]) { if (guard > 14) break; continue; } }
    if (st !== "ok") break;
    const t = lastT[d];
    if (!t || new Date(t).getHours() >= EARLY_HOUR) break;
    earlyStreakDays++;
  }

  return { yesterdayZero, streak, hardDaysCount, reluctantTodayOrWeek, weekDiff, earlyStreakDays };
}

const COND = {
  streak: (m) => m.streak >= GREET_STREAK_MIN,
  hard: (m) => m.hardDaysCount > 0,
  weekUp: (m) => m.weekDiff > 0,
  early: (m) => m.earlyStreakDays >= GREET_EARLY_MIN,
  tough: (m) => m.reluctantTodayOrWeek || m.hardDaysCount > 0,
};

/* 같은 seed 면 늘 같은 후보 — 리렌더링마다 글자가 바뀌지 않게 */
const hashStr = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

export function pickGreet(pool, metrics, vars, seed) {
  const list = (Array.isArray(pool) ? pool : [pool]).filter(Boolean)
    .map((c) => (typeof c === "string" ? { t: c } : c))
    .filter((c) => !c.if || (COND[c.if] && COND[c.if](metrics)));
  if (!list.length) return "";
  const c = list[hashStr(String(seed)) % list.length];
  return c.t.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? metrics[k] ?? ""));
}
