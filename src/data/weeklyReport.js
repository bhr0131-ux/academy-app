/* [브랜딩 3단계 2026-12-13] 마음 충전소 + 주간 성실도 리포트 & 강점 배지 — 문구·기준·계산.
   기준은 docs/BRANDING.md C절과 data/greetPick.js 와 같다.
   · 개수는 실제 체크 상태(dayCounts) 로 센다. 점수 기록(history)은 완료 시각을 찾는 데만 쓴다.
   · 다른 아이와 비교하거나 순위를 매기는 표현은 넣지 않는다 — '어제의 나 vs 오늘의 나'만. */
import { addDays } from "../utils/dates.js";
import { lastDoneTimeByDate, tsOf, QUEST_TYPES } from "./greetPick.js";

export const MIND_CHARGE_SEEN_KEY = "v6_mind_charge_seen";       // {아이: "YYYY-MM-DD"} 마음 충전소를 본 날
export const WEEKLY_REPORT_SEEN_KEY = "v6_weekly_report_seen";   // {아이: "YYYY-MM-DD"} 일요일 자동 리포트를 본 날

export const MIND_CHARGE_TITLE = "🌱 마음 충전 완료!";
export const MIND_CHARGE_LINES = [
  "어제는 조금 쉬어갔네! 오늘 다시 출발해 볼까?",
  "완벽하지 않아도 괜찮아. 쉬고 나서 다시 돌아온 게 진짜 대단한 거야!",
  "잠깐 쉬어도 탐험은 계속돼! 오늘 딱 1개부터 가볍게 다시 시작해 볼까?",
];
export const MIND_CHARGE_BUTTON = "오늘 다시 출발!";

export const REPORT_AUTO_DAY = 0;       // 일요일
export const REPORT_AUTO_HOUR = 18;     // 18시 이후 아이 화면에 들어오면 자동으로 한 번
export const POPUP_DELAY_MS = 700;      // 다른 팝업이 닫힌 뒤 잠깐 쉬고 띄운다

export const BADGE_RULES = {
  morningHour: 10, morningDays: 3, morningWords: ["아침", "기상", "세수", "등교"],
  tidyCount: 3, tidyWords: ["정리", "치우기", "청소", "책상", "이불"],   // 방·장난감은 사용자 요청으로 제외
  steadyDays: 5,
};
export const BADGES = {
  morning:  { emoji: "🌅", name: "아침을 여는 부지런한 탐험가", desc: "아침을 힘차게 여는 힘이 있어!" },
  tidy:     { emoji: "✨", name: "반짝반짝 공간 마법사",       desc: "내 자리를 반짝반짝 정리하는 솜씨가 최고야!" },
  grit:     { emoji: "💪", name: "포기하지 않는 끈기 대장",     desc: "어려워도 끝까지 버티는 힘이 있어!" },
  courage:  { emoji: "⚡", name: "마음을 이겨낸 용기 대장",     desc: "귀찮은 마음도 이겨 내는 용기가 있어!" },
  bounce:   { emoji: "🔥", name: "다시 일어나는 오뚝이 탐험가", desc: "쉬어도 다시 일어나 출발할 줄 알아!" },
  steady:   { emoji: "🌟", name: "매일 성장하는 성실 마법사",   desc: "날마다 조금씩 쌓아 가는 성실함이 빛나!" },
  rhythm:   { emoji: "🧭", name: "내 리듬을 찾는 탐험가",       desc: "조금씩 나만의 탐험 속도를 만들어 가는 중!" },
};
const BADGE_ORDER = ["grit", "courage", "bounce", "steady", "morning", "tidy"];   // 2개까지 고를 때 앞선 것 먼저
export const BADGE_MAX = 2;

const DAY_KO = ["일", "월", "화", "수", "목", "금", "토"];
const dow = (d) => new Date(d.replace(/-/g, "/")).getDay();
export const weekMonday = (d) => addDays(d, -((dow(d) + 6) % 7));

/* 마음 충전소 — 어제 미션이 있었는데 0개, 오늘은 아직 0개 */
export const needMindCharge = (dayCounts, today) => {
  const yc = dayCounts[addDays(today, -1)], tc = dayCounts[today];
  return !!(yc && yc.total > 0 && yc.done === 0) && !(tc && tc.done > 0);
};
const hashStr = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
export const pickMindLine = (cid, date) => MIND_CHARGE_LINES[hashStr(`${cid}|${date}`) % MIND_CHARGE_LINES.length];

/* dayCounts: {날짜:{total,done,texts:[완료한 미션 이름]}}, history: 점수 기록, moods: {날짜:값} */
export function computeWeeklyReport({ today, dayCounts = {}, history = [], moods = {} }) {
  const mon = weekMonday(today);
  const lastMon = addDays(mon, -7);
  const lastT = lastDoneTimeByDate(history);
  // 날짜별 가장 이른 완료 시각 (아침 배지)
  const firstT = {};
  for (const h of history) {
    if (!QUEST_TYPES.has(h?.type) || !(Number(h?.point) > 0 || Number(h?.coin) > 0 || Number(h?.xp) > 0)) continue;
    const t = tsOf(h); if (!t || !h.date) continue;
    if (!firstT[h.date] || t < firstT[h.date]) firstT[h.date] = t;
  }
  const days = [];
  for (let i = 0; i < 7; i++) {
    const date = addDays(mon, i);
    const c = dayCounts[date] || { total: 0, done: 0, texts: [] };
    days.push({ date, label: DAY_KO[dow(date)], done: date <= today ? c.done : 0, total: c.total, future: date > today, texts: c.texts || [] });
  }
  const past = days.filter((d) => !d.future);
  const total = past.reduce((a, d) => a + d.done, 0);
  let lastTotal = 0;
  for (let i = 0; i < 7; i++) lastTotal += dayCounts[addDays(lastMon, i)]?.done || 0;
  const diff = lastTotal > 0 && total > lastTotal ? total - lastTotal : 0;
  const activeDays = past.filter((d) => d.done > 0).length;

  const busiest = past.reduce((m, d) => (d.done > (m?.done || 0) ? d : m), null);
  // 가장 일찍 끝낸 요일 — 그날 미션을 다 끝낸 날 중 마지막 완료 시각(시:분)이 가장 이른 날
  let earliest = null;
  for (const d of past) {
    if (!(d.total > 0 && d.done >= d.total) || !lastT[d.date]) continue;
    const t = new Date(lastT[d.date]); const m = t.getHours() * 60 + t.getMinutes();
    if (!earliest || m < earliest.min) earliest = { ...d, min: m };
  }

  let hard = 0, reluctant = 0, easy = 0;
  for (const d of past) { const v = moods[d.date]; if (v === "hard") hard++; else if (v === "reluctant") reluctant++; else if (v === "easy") easy++; }

  const R = BADGE_RULES;
  const hasWord = (txt, words) => words.some((w) => String(txt || "").includes(w));
  const morningDays = past.filter((d) => d.done > 0 && (
    (firstT[d.date] && new Date(firstT[d.date]).getHours() < R.morningHour) || d.texts.some((t) => hasWord(t, R.morningWords)))).length;
  const tidyCount = past.reduce((a, d) => a + d.texts.filter((t) => hasWord(t, R.tidyWords)).length, 0);
  let bounce = 0;
  for (const d of past) { const p = dayCounts[addDays(d.date, -1)]; if (d.done > 0 && p && p.total > 0 && p.done === 0) bounce++; }

  const hit = {
    morning: morningDays >= R.morningDays, tidy: tidyCount >= R.tidyCount, grit: hard >= 1,
    courage: reluctant >= 1, bounce: bounce >= 1, steady: activeDays >= R.steadyDays,
  };
  let badges = BADGE_ORDER.filter((k) => hit[k]).slice(0, BADGE_MAX).map((k) => ({ key: k, ...BADGES[k] }));
  if (!badges.length) badges = [{ key: "rhythm", ...BADGES.rhythm }];

  const story = [];
  if (total > 0) story.push(`이번 주에 미션 ${total}개를 끝냈어!` + (diff > 0 ? ` 지난주보다 ${diff}개 더 많네?` : ""));
  else story.push("이번 주 탐험은 이제 시작이야! 오늘 1개부터 가볍게 해 볼까?");
  if (activeDays >= 1) story.push(`7일 중 ${activeDays}일이나 해냈어! 쉰 날이 있어도 다시 돌아온 게 진짜 대단한 거야`);
  if (earliest) story.push(`가장 일찍 끝낸 요일은 ${earliest.label}요일이야!`);
  else if (busiest && busiest.done > 0) story.push(`가장 부지런했던 날은 ${busiest.label}요일! (총 ${busiest.done}개 완료)`);
  if (hard >= 1) story.push(`이번 주에 '어려웠지만 버틴 날'이 ${hard}번이나 있었어!`);
  if (reluctant >= 1) story.push(`귀찮은 마음을 이겨낸 날이 ${reluctant}번이나 있었어!`);

  return { mon, days, total, lastTotal, diff, activeDays, busiest, earliest, hard, reluctant, easy, morningDays, tidyCount, bounce, badges, story };
}
