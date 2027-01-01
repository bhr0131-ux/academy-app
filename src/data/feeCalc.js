/* ════════════════════════════════════════════════════════════════════════
   feeCalc — 학원비 계산 방식 (사용자 요청 2026-12-30)
   ────────────────────────────────────────────────────────────────────────
   학원 하나에 계산 방식을 고른다 (학원 객체의 새 칸 — 예전 학원은 칸이 없어 '매달 같은 금액'):
     · month : 매달 같은 금액        — 지금까지와 똑같이 a.fee
     · class : 수업 횟수로           — a.feePerClass × 그달 수업 횟수(시간표 기준, 방학·휴원 날 뺌)
     · vary  : 매달 달라요           — a.monthFees["YYYY-MM"] (그달 금액을 학원비 탭에서 넣는다)
   결석은 학원마다 셈법이 달라 횟수에서 빼지 않는다 — 실제 낸 금액은 납부 기록에서 고친다.
   ════════════════════════════════════════════════════════════════════════ */
import { hasClassOnDay, acActiveOn, acOnDate, feeDueDay } from "./sampleData.js";

export const FEE_TYPES = [
  { key: "month", label: "매달 같은 금액" },
  { key: "class", label: "수업 횟수로" },
  { key: "vary",  label: "매달 달라요" },
];
const DN = ["일", "월", "화", "수", "목", "금", "토"];
export const feeTypeOf = (a) => (a && (a.feeType === "class" || a.feeType === "vary")) ? a.feeType : "month";
export const monthKey = (y, m) => `${y}-${String(m).padStart(2, "0")}`;   // m: 1~12

/* 그달(y, m: 1~12) 수업 횟수 — isVac(ds) 가 참인 날(방학·공휴일 휴원)은 뺀다 */
export const countClassesInMonth = (ac, y, m, isVac = () => false) => {
  const last = new Date(y, m, 0).getDate();
  let n = 0;
  for (let d = 1; d <= last; d++) {
    const ds = `${monthKey(y, m)}-${String(d).padStart(2, "0")}`;
    if (hasClassOnDay(acOnDate(ac, ds), DN[new Date(y, m - 1, d).getDay()]) && !isVac(ds) && acActiveOn(ac, ds)) n++;
  }
  return n;
};

/* 시간표에 등록한 요일 (월~일 순) — '어느 요일 기준으로 셌는지' 화면에 보여 준다 */
const WEEK = ["월", "화", "수", "목", "금", "토", "일"];
export const classDaysOf = (ac) => WEEK.filter(d => hasClassOnDay(ac, d));

/* 그달 학원비 — {type, amount, count, rate, days, undecided} */
export const monthFeeOf = (ac, y, m, isVac) => {
  const type = feeTypeOf(ac);
  if (type === "class") {
    const rate = Number(ac.feePerClass || 0), count = countClassesInMonth(ac, y, m, isVac);
    return { type, rate, count, days: classDaysOf(ac), amount: rate * count, undecided: false };
  }
  if (type === "vary") {
    const v = Number((ac.monthFees || {})[monthKey(y, m)] || 0);
    return { type, amount: v, undecided: !(v > 0) };
  }
  return { type, amount: Number(ac.fee || 0), undecided: false };
};

/* 학원비를 적어 둔 학원인가 — 방식마다 기준이 다르다 (달력 납부일 표시·홈 알림·학원비 탭 '미등록' 구분) */
export const hasFeeSetup = (a) => {
  const t = feeTypeOf(a);
  if (t === "class") return Number(a.feePerClass || 0) > 0;
  if (t === "vary") return true;
  return Number(a.fee || 0) > 0;
};
/* 학원 정보에 보여 줄 한 줄 — '240,000원' / '1회 25,000원 · 월·수·금' / '매달 달라요' */
export const feeLabel = (a) => {
  const t = feeTypeOf(a);
  if (t === "class") { const ds = classDaysOf(a); return `1회 ${Number(a.feePerClass || 0).toLocaleString()}원${ds.length ? ` · ${ds.join("·")}` : ""}`; }
  if (t === "vary") return "매달 달라요";
  return `${Number(a.fee || 0).toLocaleString()}원`;
};

/* [사용자 요청 2026-12-31] 그만둔 학원 — 그달 납부일 전에 수업이 끝났으면 그달 학원비·납부 알림에서 뺀다 (m: 1~12) */
export const feeActiveIn = (a, y, m) => {
  if (!a || !a.endDate) return true;
  return a.endDate >= `${monthKey(y, m)}-${String(feeDueDay(a, y, m - 1)).padStart(2, "0")}`;
};
