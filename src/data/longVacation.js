/* ════════════════════════════════════════════════════════════════════════
   longVacation — 학교·어린이집·유치원처럼 방학이 긴 기관 (사용자 요청 2026-12-31)
   ────────────────────────────────────────────────────────────────────────
   · 방학 중에는 홈에 '방학' 카드를 매일 띄우지 않고, 개학 일주일 전부터 '개학 D-n' 으로 알린다
   · 방학 중 그 시간에 다른 학원(방학특강 등)을 등록해도 겹침 경고를 하지 않는다
   · 개학 일주일 전, 방학 중 등록한 학원이 개학 후 수업과 겹치면 팝업 → 학원 종료일(endDate) 넣기
   수치는 여기서만 고친다.
   ════════════════════════════════════════════════════════════════════════ */
export const LONG_VAC_KINDS = ["school", "daycare", "kindergarten"];
export const GAEHAK_NOTICE_DAYS = 7;          // 개학 며칠 전부터 알리나
export const VAC_OVERLAP_SEEN_KEY = "v6_vac_overlap_seen";   // 팝업을 본(닫은) 기록 {`${아이}|${학원}|${개학일}`: true} — 새 키

export const isLongVacKind = (a) => !!a && LONG_VAC_KINDS.includes(a.kind);

const shift = (ds, n) => { const d = new Date(ds.replace(/-/g, "/")); d.setDate(d.getDate() + n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
export const daysBetween = (a, b) => Math.round((new Date(b.replace(/-/g, "/")) - new Date(a.replace(/-/g, "/"))) / 86400000);
const DN = ["일", "월", "화", "수", "목", "금", "토"];
export const dnOf = (ds) => DN[new Date(ds.replace(/-/g, "/")).getDay()];

/* 그날이 든 '여러 날짜 방학'의 끝 다음 첫 수업일(개학일). 하루짜리 휴원이면 null.
   isVac(ds), hasClass(dn) 은 그 학원 기준 */
export const gaehakOf = (ds, isVac, hasClass) => {
  if (!isVac(ds)) return null;
  let st = ds; for (let i = 0; i < 400 && isVac(shift(st, -1)); i++) st = shift(st, -1);
  let en = ds; for (let i = 0; i < 400 && isVac(shift(en, 1)); i++) en = shift(en, 1);
  if (st === en) return null;
  let g = shift(en, 1); for (let i = 0; i < 21 && !hasClass(dnOf(g)); i++) g = shift(g, 1);
  return { start: st, end: en, gaehak: g };
};
