/* ════════════════════════════════════════════════════════════════════════
   메모 · 방학 · 결석 보관 기간 (사용자 확정 2026-11-30 — "2년에 한 번 지우자")
   ────────────────────────────────────────────────────────────────────────
   앱을 켤 때마다 '오늘에서 2년(24개월) 전'보다 오래된 기록만 지운다.
   그보다 최근 기록은 그대로 둔다 (일별 미션 1년 보관 — utils/dailyStore.js 와 같은 방식).
   저장 키(v6_memos · v6_dm · v6_vac · v6_abs)와 형식은 그대로 — 오래된 항목만 빠진다.

   [지우는 것]
     메모  : 한 번 메모(날짜가 2년 지남), 여러 날 메모(마지막 날이 2년 지남), 옛 한 줄 메모(v6_dm)
     방학  : 끝난 날이 2년 지남
     결석  : 결석일이 2년 지났고, 보충 예정일도 없거나 2년 지남
   [남기는 것] 매주·매월·매년 반복 메모 — 끝이 없는 메모라 지금도 쓰인다
   기간을 바꾸려면 이 숫자 하나만 고치면 된다(0이면 정리 안 함).
   ════════════════════════════════════════════════════════════════════════ */
export const KEEP_MONTHS_MEMO_VAC_ABS = 24;

/** 남겨 둘 가장 오래된 날짜(YYYY-MM-DD). 이보다 앞선 기록은 지운다. */
export const retentionCutoff = (today, months = KEEP_MONTHS_MEMO_VAC_ABS) => {
  const [y, m, d] = String(today).split("-").map(Number);
  const dt = new Date(y, m - 1 - months, d);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
};

/* 아래 함수들은 지운 게 없으면 받은 객체를 그대로 돌려준다(쓸데없는 저장·다시 그리기 방지) */

const memoLast = (m) => {
  const rep = m.repeat || "none";
  if (rep === "none") return m.date || null;
  if (rep === "dates") { const ds = (m.dates || []).slice().sort(); return ds[ds.length - 1] || m.date || null; }
  return null;   // 반복 메모 — 지우지 않는다
};

/** memoList { cid: [memo] } */
export const pruneMemoList = (memoList, cut) => {
  if (!memoList || !cut) return memoList;
  let changed = false; const next = {};
  for (const [cid, arr] of Object.entries(memoList)) {
    const keep = (arr || []).filter(m => { const last = m && memoLast(m); return !(last && last < cut); });
    if (keep.length !== (arr || []).length) changed = true;
    next[cid] = keep;
  }
  return changed ? next : memoList;
};

/** 옛 한 줄 메모 dayMemos { "cid-YYYY-M0-D": text } (M0 은 0부터 시작하는 달) */
export const pruneDayMemos = (dayMemos, cut) => {
  if (!dayMemos || !cut) return dayMemos;
  let changed = false; const next = {};
  for (const [k, v] of Object.entries(dayMemos)) {
    const m = /-(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(k);
    if (m) {
      const ds = `${m[1]}-${String(Number(m[2]) + 1).padStart(2, "0")}-${String(m[3]).padStart(2, "0")}`;
      if (ds < cut) { changed = true; continue; }
    }
    next[k] = v;
  }
  return changed ? next : dayMemos;
};

/** vacations { "cid-acId": [{start,end}] } */
export const pruneVacations = (vacations, cut) => {
  if (!vacations || !cut) return vacations;
  let changed = false; const next = {};
  for (const [k, arr] of Object.entries(vacations)) {
    const keep = (arr || []).filter(v => !(v && v.end && v.end < cut));
    if (keep.length !== (arr || []).length) changed = true;
    next[k] = keep;
  }
  return changed ? next : vacations;
};

/** absences { cid: [{date, makeupDate}] } */
export const pruneAbsences = (absences, cut) => {
  if (!absences || !cut) return absences;
  let changed = false; const next = {};
  for (const [cid, arr] of Object.entries(absences)) {
    /* [2026-12-05] 결석일 없이 보충만 넣은 기록은 보충 날짜로 판단한다 (예전 기록은 결석일이 늘 있어 결과가 같다) */
    const keep = (arr || []).filter(a => { const d = a && (a.date || a.makeupDate); return !(d && d < cut && (!a.makeupDate || a.makeupDate < cut)); });
    if (keep.length !== (arr || []).length) changed = true;
    next[cid] = keep;
  }
  return changed ? next : absences;
};
