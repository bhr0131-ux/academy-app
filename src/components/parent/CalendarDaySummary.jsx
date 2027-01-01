import { useEffect, useRef, useState } from "react";
import { hasFeeSetup, feeActiveIn } from "../../data/feeCalc.js";
import { C, FS, FW, RAD, SHADOW, SHADOW_PM, CLOSE_BTN, EXTRA_QUEST_ID, SUB_LABEL, mixWhite, MEMO_INLINE_MAX } from "../../data/tokens.js";
import { TODAY, parseLocal } from "../../utils/dates.js";
import { getDayPlan, feeDueDay, getScheduleForDay, makeupTimeText } from "../../data/sampleData.js";
import { getHolidayName } from "../../data/characters.js";
import CareIcon from "./CareIcons.jsx";
import HitArea from "./HitArea.jsx";
import { memoRepeatLabel, memoAcPrefix } from "./MemoSheet.jsx";
import { MARK_COLORS } from "./CalendarMarks.jsx";

/* ════════════════════════════════════════════════════════════════════════
   CalendarDaySummary — 캘린더 탭 '선택한 날짜' 요약 카드 (사용자 확정 2026-11-30)
   ────────────────────────────────────────────────────────────────────────
   예전 '고른 날 상세'(학원 아코디언 카드 + 알림 줄 + 메모 줄)를 한 장의 요약으로 바꿨다.
     머리 : 선택한 날짜 : M월 D일 요일 [오늘]           [↩ 오늘로]
     ① 스케줄      학원 HH:MM~HH:MM / 학원(보충) … (M/D 결석분) / 학원 결석 / 학원 방학
     ② 숙제·미션   준비물 · 학원 미션 · 생활 미션  (빈 줄은 생략)
     ③ 메모·기타   메모 · 기타(공휴일 · 학원비 내는 날 …)  (둘 다 없으면 박스째 숨김)
   그리기만 한다 — 값은 App 이 넘긴 함수로 읽어서, 메모·방학·결석을 고치면 바로 다시 그려진다.

   props
     date, dn, childId, curAc, curAbs, th
     isVacationDay(cid,acId,date), getDailyEntry(cid,acId,date), getMemosForDate(date)
     acKindLabel(ac), isFeePaidOn(acId,month,year), onToday(), onOpenMemos()
     onAcAction(kind, ac, date)  [2026-12-05] 학원 줄 ⋮ 메뉴 — kind: "absent" | "makeup" | "supply" | "memo"
     onAddMemo()                 [2026-12-05] 메모·기타 칸의 [＋ 메모 추가] — 학원이 없는 날에도 바로 메모

   MemoManageSheet — [메모 관리 >] : 그날 메모 목록(누르면 수정) + [＋ 메모 추가]
     props: open, date, dn, memos, onAdd(), onEdit(memo), onClose, th
   ════════════════════════════════════════════════════════════════════════ */
const SUBD = "#5F678C";
const OFF = "#B4BAC6";
const hm = (t) => { const [h, m] = String(t || "0:0").split(":").map(Number); return (h || 0) * 60 + (m || 0); };
const fmt = (min) => `${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
const md = (s) => `${Number(s.slice(5, 7))}/${Number(s.slice(8))}`;

const Badge = ({ children, color }) => (
  <span style={{ display: "inline-block", fontSize: FS.tag, fontWeight: FW.bold, color, background: `${color}16`, borderRadius: RAD.sm, padding: "1px 7px", whiteSpace: "nowrap" }}>{children}</span>
);
const Dot = " · ";

/* [사용자 확정 2026-12-05] 스케줄 학원 줄 오른쪽 ⋮ — 그 학원·그 날짜로 바로 관리 */
const AC_ACTIONS = [
  /* [사용자 요청 2026-12-09] 결석·보충은 한 창(결석·보충 등록)으로 합쳤다 */
  { k: "absent", l: "결석·보충 등록", icon: "absent" },
  { k: "supply", l: "준비물 추가", icon: "bag" },
  { k: "memo", l: "메모 추가", icon: "memo" },
];
function AcMenu({ ac, label, open, onToggle, onPick, main }) {
  /* 화면 아래쪽 줄에서 열면 메뉴가 하단 탭에 가린다 → 열 때 메뉴가 다 보이게 살짝 내려 준다 */
  const menuRef = useRef(null);
  useEffect(() => { if (open && menuRef.current && menuRef.current.scrollIntoView) menuRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, [open]);
  return (
    <span style={{ position: "relative", alignSelf: "center", display: "inline-flex" }}>
      <button onClick={onToggle} aria-label={`${label} 관리 메뉴`} aria-expanded={open} aria-haspopup="menu" className="jelly-tap"
        style={{ width: 28, height: 28, margin: "-4px -6px -4px 0", border: "none", borderRadius: RAD.sm, background: open ? `${main}18` : "transparent",
          color: open ? main : SUBD, fontSize: 17, fontWeight: FW.bold, lineHeight: 1, cursor: "pointer", fontFamily: "inherit",
          display: "flex", alignItems: "center", justifyContent: "center", position: "relative", padding: 0 }}>
        ⋮<HitArea />
      </button>
      {open && (<>
        {/* 바깥을 누르면 닫힌다 */}
        <span onClick={onToggle} style={{ position: "fixed", inset: 0, zIndex: 40 }} />
        <span ref={menuRef} role="menu" style={{ position: "absolute", right: -6, top: "calc(100% + 6px)", zIndex: 41, scrollMarginBottom: 96, minWidth: 150, background: "#fff",
          border: `1px solid ${C.border}`, borderRadius: RAD.md, boxShadow: "0 8px 24px rgba(20,24,60,0.14)", padding: 4, display: "flex", flexDirection: "column" }}>
          <span style={{ padding: "6px 10px 4px", fontSize: FS.tag, ...SUB_LABEL, whiteSpace: "nowrap" }}>
            <span style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", background: ac.color || main, marginRight: 5 }} />{label}
          </span>
          {AC_ACTIONS.map(a => (
            <button key={a.k} role="menuitem" onClick={() => onPick(a.k)}
              style={{ display: "flex", alignItems: "center", gap: 8, minHeight: 40, padding: "0 10px", border: "none", borderRadius: RAD.sm, background: "transparent",
                cursor: "pointer", fontFamily: "inherit", fontSize: FS.body, fontWeight: FW.semi, color: C.text, textAlign: "left", whiteSpace: "nowrap" }}>
              <span style={{ color: main, display: "flex" }}><CareIcon name={a.icon} size={14} /></span>{a.l}
            </button>
          ))}
        </span>
      </>)}
    </span>
  );
}

export default function CalendarDaySummary({ date, dn, childId, curAc = [], curAbs = [], th,
  isVacationDay, isHolidayRestDay = () => false, getDailyEntry, getMemosForDate, getEventsForDate, onEditEvent, acKindLabel, isFeePaidOn, onToday, onOpenMemos, onAcAction, onAddMemo }) {
  const main = th?.main || "#E8669A";
  const [menuKey, setMenuKey] = useState(null);   // ⋮ 메뉴를 연 줄
  useEffect(() => { setMenuKey(null); }, [date]);
  const isToday = date === TODAY;
  const d = parseLocal(date), y = d.getFullYear(), m0 = d.getMonth(), day = d.getDate();
  const kind = (a) => (acKindLabel ? acKindLabel(a) : a.name);
  const isVac = (acId) => isVacationDay(childId, acId, date);

  /* ① 스케줄 — 홈·달력 점과 같은 목록(getDayPlan) + 그날 방학인 학원 */
  const plan = getDayPlan(curAc, curAbs, date, dn, isVac);
  const sched = plan.map(a => {
    if (a._makeup) {
      const ab = curAbs.find(x => String(x.id) === String(a._abId)) || curAbs.find(x => x.makeupDate === date && String(x.academyId) === String(a.id));
      /* [사용자 요청 2026-12-09] 학원 일정 줄은 '시작 시각 + 과목명'만 — 16:00 피아노 */
      const t = makeupTimeText(ab || {}).replace("–", "~").split("~")[0].trim();
      const st = ab?.makeupStatus === "absent" ? "불참" : ab?.makeupDone ? "완료" : "";
      return { key: a._key, ac: a, name: `${kind(a)}(보충)`, sort: hm(a._time),
        val: <>{t || "시간 미정"}{ab?.date && <span style={{ fontSize: FS.sub, ...SUB_LABEL }}> ({md(ab.date)} 결석분)</span>}
          {st && <> <Badge color={st === "완료" ? C.green : C.sub}>{st === "완료" ? "✓ 완료" : "✕ 불참"}</Badge></>}</> };
    }
    if (a._absent) return { key: a._key, ac: a, name: kind(a), off: true, sort: hm(a._time), val: <Badge color={C.red}>결석</Badge> };
    const s = hm(a._time);
    return { key: a._key, ac: a, name: kind(a), sort: s, val: fmt(s) };
  });
  curAc.filter(a => isVac(a.id) && (getScheduleForDay(a, dn))).forEach(a => {
    sched.push({ key: `vac${a.id}`, ac: a, name: kind(a), off: true, sort: hm(getScheduleForDay(a, dn)?.time), val: isHolidayRestDay(childId, a.id, date) ? <Badge color={MARK_COLORS.rest}>휴원</Badge> : <Badge color={MARK_COLORS.vacation}>방학</Badge> });
  });
  sched.sort((p, q) => p.sort - q.sort);

  /* ② 숙제·미션 — 준비물은 그날 실제로 가는 학원만, 미션은 그날 날짜에 들어 있는 것 전부 */
  const goIds = new Set(plan.filter(a => !a._absent).map(a => String(a.id)));
  const sup = [], removed = [], acadM = [], seen = new Set();
  plan.filter(a => !a._absent).forEach(a => {
    if (seen.has(String(a.id))) return; seen.add(String(a.id));
    const e = getDailyEntry(childId, a.id, date);
    const hidden = e.hiddenBase || [];
    /* [사용자 요청 2026-12-10] 늘 챙기는 준비물과 이날만 챙기는 준비물을 색으로 구분 */
    (a.baseSupplies || []).filter(s => !hidden.includes(s)).forEach(s => sup.push({ k: kind(a), s }));
    (e.supplies || []).forEach(s => sup.push({ k: kind(a), s, only: true }));
    hidden.forEach(s => removed.push(`${kind(a)} ${s}`));
  });
  curAc.forEach(a => {
    const e = getDailyEntry(childId, a.id, date);
    /* [2026-12-03] 방학인 날은 그 학원 미션을 빼다 — 홈(B7)과 같은 규칙 */
    if (!isVac(a.id)) [...(e.homeworks || []), ...(e.todos || [])].forEach(h => acadM.push({ k: kind(a), t: h.text, done: h.done }));
    if (!goIds.has(String(a.id)) && !isVac(a.id)) (e.supplies || []).forEach(s => { if (!sup.some(x => x.k === kind(a) && x.s === s)) sup.push({ k: kind(a), s, only: true }); });
  });
  const le = getDailyEntry(childId, EXTRA_QUEST_ID, date);
  const lifeM = [...(le.homeworks || []), ...(le.todos || [])].map(h => ({ t: h.text, done: h.done }));
  const ONLY_COLOR = "#EA580C";   /* 이날만 준비물 — 주황 (늘 챙기는 건 기본 글자색) */
  const mText = (it, i) => (
    <span key={i}>{i ? Dot : ""}{it.k && <span style={{ fontSize: FS.sub, ...SUB_LABEL, color: SUBD, marginRight: 3 }}>{it.k}</span>}
      <span style={{ color: it.done ? C.sub : it.only ? ONLY_COLOR : C.text, textDecoration: it.done ? "line-through" : "none" }}>{it.t}</span>
      {it.only && <span style={{ color: ONLY_COLOR, fontSize: FS.tag, fontWeight: 600, marginLeft: 2 }}>{isToday ? "(오늘만)" : "(이날만)"}</span>}</span>
  );

  /* ③ 메모·기타 */
  const memos = getMemosForDate ? getMemosForDate(date) : [];
  /* [사용자 확정 2026-12-27] 캘린더 일정 (＋ 로 넣은 것) — 메모와 따로 '일정' 줄. 누르면 수정 */
  const events = getEventsForDate ? getEventsForDate(date) : [];
  const evBody = (
    <span style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
      {events.map(ev => (
        <button key={ev.id} type="button" onClick={onEditEvent ? () => onEditEvent(ev) : undefined} disabled={!onEditEvent}
          style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0, border: "none", background: "none", padding: 0, textAlign: "left",
            cursor: onEditEvent ? "pointer" : "default", fontFamily: "inherit", fontSize: "inherit", color: C.text }}>
          <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: "50%", background: ev.color || "#7E62D3", flexShrink: 0 }} />
          {ev.allDay === false && ev.time && <span style={{ flexShrink: 0, fontWeight: FW.bold, fontVariantNumeric: "tabular-nums" }}>{ev.time}{ev.endTime ? `~${ev.endTime}` : ""}</span>}
          <span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{ev.text}{ev.place ? <span style={{ color: C.sub }}> · {ev.place}</span> : null}</span>
        </button>
      ))}
    </span>
  );
  const etc = [];
  const hol = getHolidayName(date);
  if (hol) etc.push(<span key="hol" style={{ color: C.red }}>{hol}</span>);
  curAc.filter(a => hasFeeSetup(a) && feeActiveIn(a, y, m0 + 1) && feeDueDay(a, y, m0) === day).forEach(a => {
    const paid = isFeePaidOn && isFeePaidOn(a.id, m0 + 1, y);
    etc.push(<span key={`fee${a.id}`}>{kind(a)} 학원비 내는 날 <span style={{ fontSize: FS.sub, color: paid ? C.green : C.orange, fontWeight: FW.bold }}>{paid ? "납부 완료" : "미납"}</span></span>);
  });
  if (removed.length) etc.push(<span key="rm">이날은 안 챙겨요: {removed.join(", ")}</span>);

  /* [사용자 요청 2026-12-09] 홈 '오늘 챙길 일' 카드와 같은 모양 — 흰 카드 한 장, 왼쪽 색 동그라미 아이콘 + 라벨, 오른쪽 내용.
     성격이 바뀌는 곳(일정·준비 → 미션 → 메모·기타)에만 구분선. 데이터·동작은 예전 그대로. */
  const schedBody = sched.length === 0 ? (
    <span style={{ ...SUB_LABEL, fontWeight: 500 }}>예정된 학원이 없어요</span>
  ) : (
    <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      {sched.map(r => (
        <span key={r.key} style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: r.ac.color || main, opacity: r.off ? 0.45 : 1, flexShrink: 0 }} />
          <span style={{ flexShrink: 0, fontWeight: FW.bold, color: r.off ? OFF : C.text, whiteSpace: "nowrap" }}>{r.val}</span>
          <span style={{ flex: 1, minWidth: 0, color: r.off ? OFF : C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.name}</span>
          {onAcAction && <AcMenu ac={r.ac} label={r.name} main={main} open={menuKey === r.key}
            onToggle={() => setMenuKey(k => k === r.key ? null : r.key)}
            onPick={(k) => { setMenuKey(null); onAcAction(k, r.ac, date); }} />}
        </span>
      ))}
    </span>
  );
  const memoBody = (
    <span style={{ minWidth: 0, display: "flex", flexWrap: "wrap", alignItems: "baseline", columnGap: 8, rowGap: 4 }}>
      {memos.length > 0 && (
        <button onClick={onOpenMemos} style={{ border: "none", background: "none", padding: 0, textAlign: "left", cursor: "pointer", fontFamily: "inherit",
          minWidth: 0, fontSize: "inherit", fontWeight: "inherit", color: "inherit", lineHeight: "inherit", overflowWrap: "anywhere" }}>
          {memos.map((mm, i) => <span key={mm.id || i}>{i ? Dot : ""}<span style={{ whiteSpace: "pre-wrap" }}>{memoAcPrefix(mm, curAc, acKindLabel)}{mm.text}</span></span>)}
        </button>
      )}
      {onAddMemo && (
        <button onClick={onAddMemo} className="jelly-tap"
          style={{ border: "none", background: "none", padding: "2px 0", cursor: "pointer", fontFamily: "inherit", fontSize: FS.sub, fontWeight: FW.semi,
            color: main, whiteSpace: "nowrap", position: "relative" }}>
          ＋ 메모 추가<HitArea />
        </button>
      )}
    </span>
  );
  const rows = [
    { g: "schedule", icon: "school", color: "#3B82F6", label: "학원 일정", body: schedBody },
    /* [사용자 요청 2026-12-27] 일정은 학원 일정 바로 아래 */
    events.length > 0 && { g: "schedule", icon: "calendar", color: "#7E62D3", label: "일정", body: evBody },
    sup.length > 0 && { g: "schedule", icon: "bag", color: "#3B82F6", label: "준비물", body: sup.map((x, i) => mText({ k: x.k, t: x.s, only: x.only }, i)) },
    /* [사용자 요청 2026-12-09] 학원 미션은 한 미션당 한 줄 — '·' 로 잇지 않는다 */
    acadM.length > 0 && { g: "mission", icon: "guide", color: "#7C6CF6", label: "학원 미션",
      body: <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>{acadM.map((it, i) => <span key={i}>{mText(it, 0)}</span>)}</span> },
    lifeM.length > 0 && { g: "mission", icon: "mission", color: "#7C6CF6", label: "생활 미션", body: lifeM.map(mText) },
    /* [사용자 확정 2026-12-05] 메모 줄은 늘 둔다 — 학원이 없는 날에도 [＋ 메모 추가]로 바로 쓴다 */
    (memos.length > 0 || onAddMemo) && { g: "etc", icon: "memo", color: "#D97706", label: "메모", body: memoBody,
      /* [사용자 요청 2026-12-15] 한 줄을 넘으면 '메모' 아래 줄부터 가로 꽉 채워 */
      stack: memos.length > 1 || memos.some(mm => String(mm.text || "").includes("\n") || (memoAcPrefix(mm, curAc, acKindLabel) + (mm.text || "")).length > MEMO_INLINE_MAX) },
    etc.length > 0 && { g: "etc", icon: "info", color: "#64748B", label: "기타", body: etc.map((x, i) => <span key={i}>{i ? Dot : ""}{x}</span>) },
  ].filter(Boolean);

  return (
    <div style={{ marginTop: 14, background: mixWhite(main, 0.94), border:"none", borderRadius:16, padding: "12px 15px 8px", boxShadow: SHADOW_PM.sm }}>{/* [사용자 요청 2026-12-10] 은은한 테마색 바탕 (6%) */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0, marginBottom: 6 }}>
        <p className="pm-title" style={{ margin: 0, fontSize: FS.title, fontWeight: FW.bold, color: C.text, whiteSpace: "nowrap", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>
          <span style={{ fontSize: FS.sub, ...SUB_LABEL }}>선택한 날짜 · </span>{m0 + 1}월 {day}일 <span style={{ fontSize: FS.body, ...SUB_LABEL }}>{dn}요일</span>
        </p>
        {/* [사용자 요청 2026-12-11] '오늘' 배지와 '↩ 오늘로' 버튼은 뺐다 */}
      </div>

      {rows.map((r, i) => (
        <div key={r.label} style={{ display: "flex", flexWrap: r.stack ? "wrap" : "nowrap", alignItems: "flex-start", gap: 10, rowGap: 4, padding: "6px 0",
          ...(i > 0 && rows[i - 1].g !== r.g ? { borderTop: `1px solid ${main}18`, marginTop: 4, paddingTop: 9 } : { borderTop: "none", marginTop: 0 }) }}>
          <span style={{ width: 92, flexShrink: 0, display: "inline-flex", alignItems: "center", gap: 6, fontSize: FS.sub, fontWeight: 500, color: C.sub }}>
            <span style={{ width: 22, height: 22, borderRadius: "50%", background: `${r.color}16`, color: r.color, flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center" }}><CareIcon name={r.icon} size={12} /></span>
            {r.label}
          </span>
          <div style={{ flex: r.stack ? "1 0 100%" : 1, minWidth: 0, fontSize: FS.body, fontWeight: 600, color: C.text, lineHeight: 1.5, paddingTop: 1, overflowWrap: "anywhere" }}>{r.body}</div>
        </div>
      ))}
    </div>
  );
}

export function ManageMenuButton({ label, icon, onClick, open, arrow = ">", th, bare = false }) {
  const main = th?.main || "#E8669A";
  return (
    <button onClick={onClick} className="jelly-tap" aria-expanded={arrow === "v" ? !!open : undefined}
      /* bare: 바깥 카드가 테두리·그림자를 가질 때 (결석·보충 관리 — 같은 카드 안에서 펼친다, 2026-11-30) */
      style={{ width: "100%", display: "flex", alignItems: "center", gap: 8, padding: "13px 14px", borderRadius:16,
        border: "none", background: bare ? "transparent" : "#fff", boxShadow: bare ? "none" : SHADOW_PM.sm,
        cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}>
      <span style={{ color: main, display: "flex" }}><CareIcon name={icon} size={15} /></span>
      <span className="pm-title" style={{ flex: 1, fontSize: FS.title, fontWeight: FW.bold, color: C.text }}>{label}</span>
      <span aria-hidden="true" style={{ color: "#9CA3AF", fontSize: arrow === "v" ? 15 : 17, fontWeight: FW.bold, display: "inline-block",
        transition: "transform .2s", transform: arrow === "v" && open ? "rotate(180deg)" : "none" }}>{arrow === "v" ? "⌄" : "›"}</span>
    </button>
  );
}

/* [사용자 확정 2026-11-30] 메모 관리 — 그 아이의 메모를 전부 목록으로.
   · 지금·앞으로 쓸 메모(반복 메모, 오늘 이후 날짜)는 다 보이고
   · 날짜가 지난 메모는 아래 [▽ 지난 메모 더보기]로 10개씩 (기록은 지우지 않는다 — 보이기만 나눈다) */
const PAST_STEP = 10;
const DN = ["일", "월", "화", "수", "목", "금", "토"];
const dLabel = (ds) => { const d = parseLocal(ds); return `${d.getMonth() + 1}월 ${d.getDate()}일 (${DN[d.getDay()]})`; };
/* 메모의 '마지막 날' — 이 날이 오늘보다 앞이면 지난 메모. 반복(매주·매월·매년)은 끝이 없으니 null */
const memoLastDay = (m) => {
  const rep = m.repeat || "none";
  if (rep === "none") return m.date;
  if (rep === "dates") { const ds = (m.dates || []).slice().sort(); return ds[ds.length - 1] || m.date; }
  return null;
};
const memoNextDay = (m) => {
  const rep = m.repeat || "none";
  if (rep === "none") return m.date;
  if (rep === "dates") return (m.dates || []).slice().sort().find(d => d >= TODAY) || m.date;
  return null;
};

export function MemoManageSheet({ open, date, dn, memos = [], onAdd, onEdit, onClose, th, prefixOf }) {
  const [pastN, setPastN] = useState(0);   // [사용자 요청 2026-12-27] 지난 메모는 기본으로 접어 둔다
  useEffect(() => { if (open) setPastN(0); }, [open]);
  if (!open) return null;
  const main = th?.main || "#E8669A";
  const [, mm, dd] = date.split("-").map(Number);
  const live = [], past = [];
  memos.forEach(m => { const last = memoLastDay(m); (last && last < TODAY ? past : live).push(m); });
  // [사용자 요청 2026-12-27] 날짜 메모를 가까운 날짜 순으로 먼저, 반복 메모는 아래쪽 / 지난 메모는 최근 것부터
  const isRep = (m) => !!memoRepeatLabel(m);
  live.sort((a, b) => { if (isRep(a) !== isRep(b)) return isRep(a) ? 1 : -1;
    const x = memoNextDay(a), y = memoNextDay(b); if (!x && !y) return 0; if (!x) return 1; if (!y) return -1; return x.localeCompare(y); });
  past.sort((a, b) => String(memoLastDay(b)).localeCompare(String(memoLastDay(a))));
  const Row = ({ m }) => {
    const rl = memoRepeatLabel(m), nd = memoNextDay(m), isPast = past.includes(m);
    return (
      <button onClick={() => onEdit(m)} className="jelly-tap" aria-label={`메모 수정: ${m.text}`}
        style={{ width: "100%", display: "flex", alignItems: "flex-start", gap: 8, textAlign: "left", background: isPast ? "#FAFAFB" : "#F9FAFB", border: "1px solid #E5E7EB",
          borderRadius: RAD.md, padding: "10px 11px", cursor: "pointer", fontFamily: "inherit" }}>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: "block", fontSize: FS.tag, ...SUB_LABEL, marginBottom: 2 }}>
            {rl ? <span style={{ fontWeight: 600, color: main }}>{rl}</span>
              : (m.repeat === "dates" ? `${dLabel(nd)} 외 ${Math.max(0, (m.dates || []).length - 1)}일` : dLabel(m.date))}
          </span>
          <span style={{ fontSize: FS.body, color: isPast ? C.sub : C.text, lineHeight: 1.45, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{prefixOf ? prefixOf(m) : ""}{m.text}</span>
        </span>
        <span aria-hidden="true" style={{ flexShrink: 0, color: "#9CA3AF", marginTop: 2, display: "flex" }}><CareIcon name="pencil" size={13} /></span>
      </button>
    );
  };
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(20,20,40,0.5)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 990 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: "22px 22px 0 0", padding: "22px 20px calc(26px + env(safe-area-inset-bottom))",
        width: "100%", maxWidth: 430, margin: "0 auto", boxSizing: "border-box", maxHeight: "80vh", overflowY: "auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <span style={{ color: main, display: "flex" }}><CareIcon name="memo" size={17} /></span>
          <p style={{ flex: 1, margin: 0, fontSize: FS.modalTitle, fontWeight: FW.bold, color: C.text }}>메모 관리 <span style={{ fontSize: FS.body, ...SUB_LABEL }}>{live.length + past.length}개</span></p>
          <button onClick={onClose} aria-label="닫기" style={CLOSE_BTN}>✕</button>
        </div>
        {live.length === 0 && <p style={{ margin: "0 0 4px", padding: "12px", borderRadius: RAD.md, background: "#F7F8FB", fontSize: FS.body, ...SUB_LABEL, textAlign: "center" }}>앞으로 볼 메모가 없어요</p>}
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          {live.map(m => <Row key={m.id} m={m} />)}
        </div>
        {past.length > 0 && (<>
          <button type="button" onClick={() => setPastN(n => n > 0 ? 0 : PAST_STEP)} aria-expanded={pastN > 0}
            style={{ display: "flex", alignItems: "center", gap: 4, margin: "16px 0 8px", padding: 0, border: "none", background: "none", cursor: "pointer", fontFamily: "inherit", fontSize: FS.sub, ...SUB_LABEL }}>
            지난 메모 {past.length}개 <span aria-hidden="true" style={{ fontSize: 10 }}>{pastN > 0 ? "▲" : "▼"}</span>
          </button>
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            {past.slice(0, pastN).map(m => <Row key={m.id} m={m} />)}
          </div>
          {pastN > 0 && past.length > pastN && (
            <button onClick={() => setPastN(n => n + PAST_STEP)}
              style={{ width: "100%", marginTop: 8, padding: "8px", borderRadius: 10, border: `1px solid ${C.border}`, background: "#F7F8FB", fontSize: FS.sub, ...SUB_LABEL, cursor: "pointer" }}>
              ▽ 지난 메모 더보기 ({Math.min(PAST_STEP, past.length - pastN)}개 더)
            </button>
          )}
        </>)}
        <button onClick={onAdd} style={{ width: "100%", marginTop: 14, padding: 14, borderRadius: RAD.md, border: "none", background: th?.grad || main, color: "#fff",
          fontSize: FS.title, fontWeight: FW.bold, cursor: "pointer", fontFamily: "inherit" }}>＋ 메모 추가</button>
      </div>
    </div>
  );
}
