/* ════════════════════════════════════════════════════════════════════════
   MemoSheet — 캘린더 날짜 메모 추가·수정 창
   ────────────────────────────────────────────────────────────────────────
   [사용자 확정 2026-11-27] 날짜마다 메모를 여러 개, 반복(매주 그 요일 / 매월 그 날)도.
     · 흰 바닥 시트 + 동그란 회색 ✕ + 테마색 저장 버튼 (다른 모달과 같은 모양)
     · 수정일 때만 '삭제' — 반복 메모면 '이 날짜만 삭제' / '전체 반복 삭제' 를 고른다
   저장·삭제는 App(saveMemo / deleteMemo)이 한다 — 여기는 입력만 받는다.

   props
     dateStr("YYYY-MM-DD"), dn("금"), memo(수정할 메모 | null), th, CT
     onSave({text, repeat, ..., academyId}), onDelete(scope:"one"|"all"), onClose
     academies, acKindLabel, defaultAcademyId  [2026-12-09] 학원 (선택) — 고르면 그 학원 메모로 저장
   ════════════════════════════════════════════════════════════════════════ */

import { MEMO_TEXT_MAX } from "../../data/inputLimits.js";
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { C, FS, FW, RAD, CLOSE_BTN } from "../../data/tokens.js";

const F = "'Cafe24Ssurround','Apple SD Gothic Neo','Noto Sans KR',sans-serif";

const DN = ["일", "월", "화", "수", "목", "금", "토"];
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];   // 칩은 월~일 순서 (값은 getDay: 일=0)
export const memoRepeatLabel = (memo) => {
  if (!memo || !memo.repeat || memo.repeat === "none") return "";
  const d = new Date(String(memo.date).replace(/-/g, "/"));
  const N = Math.max(1, Number(memo.interval) || 1);   // [2026-12-27] N일·N주·N개월·N년마다
  if (memo.repeat === "daily") return N > 1 ? `${N}일마다` : "매일";
  if (memo.repeat === "weekly") {
    const days = (memo.days && memo.days.length) ? memo.days : [d.getDay()];
    return `${N > 1 ? `${N}주마다` : "매주"} ${WEEK_ORDER.filter(x => days.includes(x)).map(x => DN[x]).join("·")}`;
  }
  if (memo.repeat === "monthly") return `${N > 1 ? `${N}개월마다` : "매월"} ${Number(memo.mday) || d.getDate()}일`;
  if (memo.repeat === "yearly") { const [mm, dd] = (memo.md || String(memo.date).slice(5)).split("-").map(Number); return `${N > 1 ? `${N}년마다` : "매년"} ${mm}월 ${dd}일`; }
  if (memo.repeat === "dates") return `여러 날 ${(memo.dates || []).length}일`;
  return "";
};

/* [사용자 확정 2026-12-09] 학원 메모 — 목록·요약에서 글 앞에 '(학원명) '을 붙인다. 학원이 지워졌으면 붙이지 않는다 */
export const memoAcPrefix = (m, academies = [], acKindLabel) => {
  if (!m || !m.academyId) return "";
  const a = (academies || []).find(x => String(x.id) === String(m.academyId));
  return a ? `(${acKindLabel ? acKindLabel(a) : a.name}) ` : "";
};

/* [사용자 요청 2026-12-27] 시간 고르기 바퀴 — 휴대폰 달력처럼 위아래로 굴려 고른다 (가운데 줄이 고른 값) */
const WH = 42;
function Wheel({ items, value, onChange, width = 72 }) {
  const ref = useRef(null), tm = useRef(0);
  useEffect(() => {
    const i = Math.max(0, items.findIndex(x => x.v === value));
    if (ref.current) ref.current.scrollTop = i * WH;
  }, []);   // 처음 열 때만 맞춘다 (굴리는 동안 되돌리지 않게)
  const settle = (el) => {
    clearTimeout(tm.current);
    tm.current = setTimeout(() => {
      const i = Math.max(0, Math.min(items.length - 1, Math.round(el.scrollTop / WH)));
      if (items[i].v !== value) onChange(items[i].v);
    }, 110);
  };
  return (
    <div ref={ref} className="memo-wheel" onScroll={e => settle(e.currentTarget)}
      style={{ height: WH * 3, width, overflowY: "auto", scrollSnapType: "y mandatory", padding: `${WH}px 0`, boxSizing: "border-box", scrollbarWidth: "none" }}>
      {items.map((it, i) => {
        const on = it.v === value;
        return (
          <div key={it.v} onClick={() => ref.current && ref.current.scrollTo({ top: i * WH, behavior: "smooth" })}
            style={{ height: WH, lineHeight: `${WH}px`, textAlign: "center", scrollSnapAlign: "center", cursor: "pointer",
              fontSize: on ? "27.2px" : "22.2px", fontWeight: on ? 600 : 400, color: on ? "#1F2024" : "#C4C8D0", fontVariantNumeric: "tabular-nums" }}>{it.l}</div>
        );
      })}
    </div>
  );
}

export default function MemoSheet({ dateStr, dn, memo = null, th, CT, onSave, onDelete, onClose, academies = [], acKindLabel, defaultAcademyId = "" }) {
  const editing = !!memo;
  const [text, setText] = useState(memo ? memo.text : "");
  const [academyId, setAcademyId] = useState(memo?.academyId ? String(memo.academyId) : String(defaultAcademyId || ""));
  /* [사용자 확정 2026-11-27] 기본은 아무것도 안 고른 상태(null) = 이 날만. 고른 버튼을 다시 누르면 해제 */
  const [repeat, setRepeat] = useState(memo && memo.repeat && memo.repeat !== "none" ? memo.repeat : null);
  const [askDel, setAskDel] = useState(false);
  const [y, m, d] = dateStr.split("-").map(Number);
  /* [사용자 확정 2026-11-27] 주기 4가지 + 주기별 날짜·요일 고르기. 기본값은 창을 연 날짜.
     수정할 때는 그 메모에 저장된 값을 먼저 채운다(예전 메모는 시작일에서 계산). */
  const base = memo && memo.date ? new Date(memo.date.replace(/-/g, "/")) : new Date(y, m - 1, d);
  // 여러 날 — 미니 달력에서 고른 날짜들 (처음엔 창을 연 날짜 하나)
  const [pickDates, setPickDates] = useState(memo && memo.repeat === "dates" && memo.dates && memo.dates.length ? memo.dates : [dateStr]);
  const [calYM, setCalYM] = useState({ y, m });   // 미니 달력이 보여 주는 달
  const togglePick = (ds) => setPickDates(p => p.includes(ds) ? p.filter(x => x !== ds) : [...p, ds]);
  const [days, setDays] = useState(memo && memo.days && memo.days.length ? memo.days : [base.getDay()]);
  const [mday, setMday] = useState(memo && memo.mday ? Number(memo.mday) : base.getDate());
  const [ymd, setYmd] = useState(() => {
    const [mm, dd] = (memo && memo.md ? memo.md : `${String(base.getMonth() + 1).padStart(2, "0")}-${String(base.getDate()).padStart(2, "0")}`).split("-").map(Number);
    return { m: mm, d: dd };
  });
  const opts = [{ k: "dates", l: "여러 날" }, { k: "weekly", l: "매주" }, { k: "monthly", l: "매월" }, { k: "yearly", l: "매년" }];
  const maxDayOf = (mm) => [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mm - 1];
  const toggleDay = (x) => setDays(p => p.includes(x) ? p.filter(v => v !== x) : [...p, x]);
  const fieldBox = { width: "100%", boxSizing: "border-box", background: CT.faint, border: `1px solid ${CT.faintB}`, borderRadius: RAD.sm,
    padding: "11px 12px", color: C.text, fontSize: FS.cardTitle, outline: "none", fontFamily: "inherit" };
  const isRepeat = memo && memo.repeat && memo.repeat !== "none";
  const canSave = text.trim().length > 0 && (repeat !== "weekly" || days.length > 0) && (repeat !== "dates" || pickDates.length > 0);
  /* ── [사용자 요청 2026-12-27] 휴대폰 달력 '일정 추가' 창처럼 — 제목·색 · 하루 종일 · 시작→끝 · 장소 · 학원 · 반복 · 메모 ──
     새 칸(color · allDay · time · endTime · place · detail)은 같은 메모 항목 안에 선택값으로만 붙는다 (예전 메모는 없으면 기본값) */
  const pad2 = (n) => String(n).padStart(2, "0");
  const addD = (s, k) => { const t = new Date(s.replace(/-/g, "/")); t.setDate(t.getDate() + k); return `${t.getFullYear()}-${pad2(t.getMonth() + 1)}-${pad2(t.getDate())}`; };
  const isRange = (arr) => arr && arr.length > 1 && [...arr].sort().every((x, i, a) => i === 0 || addD(a[i - 1], 1) === x);
  const initRange = memo && memo.repeat === "dates" && isRange(memo.dates) ? [...memo.dates].sort() : null;
  const [startD, setStartD] = useState(initRange ? initRange[0] : (memo && memo.repeat !== "dates" && memo.date) ? memo.date : dateStr);
  const [endD, setEndD] = useState(initRange ? initRange[initRange.length - 1] : (memo && memo.repeat !== "dates" && memo.date) ? memo.date : dateStr);
  const [allDay, setAllDay] = useState(!(memo && memo.allDay === false));
  const [time, setTime] = useState(memo?.time || "09:00");
  const [endTime, setEndTime] = useState(memo?.endTime || "10:00");
  const [place, setPlace] = useState(memo?.place || "");
  const [detail, setDetail] = useState(memo?.detail || "");
  const [color, setColor] = useState(memo?.color || "#7E62D3");
  const [colorOpen, setColorOpen] = useState(false);
  const [repOpen, setRepOpen] = useState(false);
  /* 반복 간격 — 줄마다 숫자 칸 (N일·N주·N개월·N년마다). 저장한 메모는 그 주기에 저장 값 */
  const [every, setEvery] = useState(() => { const e = { daily: "1", weekly: "1", monthly: "1", yearly: "1" }; if (memo && e[memo.repeat] && memo.interval) e[memo.repeat] = String(memo.interval); return e; });
  const everyN = (k) => Math.max(1, Math.min(99, parseInt(every[k], 10) || 1));
  const [timeEdit, setTimeEdit] = useState(null);   // null | "start" | "end" — 아래에 시간 바퀴
  const addMin = (t, k) => { const [h, mi] = t.split(":").map(Number); const v = Math.min(23 * 60 + 55, Math.max(0, h * 60 + mi + k)); return `${pad2(Math.floor(v / 60))}:${pad2(v % 60)}`; };
  const setStartTime = (v) => { setTime(v); if (!multiDay && endTime <= v) setEndTime(addMin(v, 60)); };
  const multiDay = endD > startD;
  const rangeDates = (() => { const out = []; for (let x = startD; x <= endD && out.length < 370; x = addD(x, 1)) out.push(x); return out; })();
  const okSave = text.trim().length > 0 && (multiDay || ((repeat !== "weekly" || days.length > 0) && (repeat !== "dates" || pickDates.length > 0)));
  const doSave = () => {
    if (!okSave) return;
    const timeFields = { color, allDay: allDay ? undefined : false, time: allDay ? undefined : time, endTime: allDay ? undefined : endTime,
      place: place.trim() || undefined, detail: detail.trim() || undefined };
    if (multiDay) return onSave({ text, repeat: "dates", dates: rangeDates, academyId: academyId || undefined, ...timeFields });
    onSave({ text, repeat: repeat || "none", date: startD, dates: pickDates, days, mday, interval: repeat && every[repeat] !== undefined ? everyN(repeat) : undefined,
      md: `${pad2(ymd.m)}-${pad2(ymd.d)}`, academyId: academyId || undefined, ...timeFields });
  };
  const fmtD = (s) => { const t = new Date(s.replace(/-/g, "/")); return `${t.getMonth() + 1}월 ${t.getDate()}일 (${DN[t.getDay()]})`; };
  const fmtT = (t) => { const [h, mi] = String(t || "00:00").split(":").map(Number); return `${h < 12 ? "오전" : "오후"} ${((h + 11) % 12) + 1}:${pad2(mi)}`; };
  const dayNames = WEEK_ORDER.filter(x => days.includes(x)).map(x => DN[x]).join("·");
  const pre = (k, one, unit) => everyN(k) > 1 ? `${everyN(k)}${unit}` : one;
  const repLabel = multiDay ? `기간 ${rangeDates.length}일` : !repeat ? "반복 안 함" : repeat === "dates" ? `여러 날 ${pickDates.length}일`
    : repeat === "daily" ? pre("daily", "매일", "일마다")
    : repeat === "weekly" ? `${pre("weekly", "매주", "주마다")} ${dayNames}` : repeat === "monthly" ? `${pre("monthly", "매월", "개월마다")} ${mday}일` : `${pre("yearly", "매년", "년마다")} ${ymd.m}월 ${ymd.d}일`;
  const repDesc = !repeat ? "반복되지 않는 일정입니다." : repeat === "dates" ? (pickDates.length ? `고른 ${pickDates.length}일에 표시됩니다.` : "날짜를 골라 주세요.")
    : repeat === "daily" ? `${pre("daily", "매일", "일마다")} 반복됩니다.`
    : repeat === "weekly" ? (days.length ? `${pre("weekly", "매주", "주마다")} ${dayNames}요일에 반복됩니다.` : "요일을 하나 이상 골라 주세요.")
    : repeat === "monthly" ? `${pre("monthly", "매월", "개월마다")} ${mday}일에 반복됩니다.` : `${pre("yearly", "매년", "년마다")} ${ymd.m}월 ${ymd.d}일에 반복됩니다.`;
  const REP_OPTS = [{ k: null, l: "반복 안 함" }, { k: "daily", u: "일마다" }, { k: "weekly", u: "주마다" }, { k: "monthly", u: "개월마다" }, { k: "yearly", u: "년마다" }, { k: "dates", l: "여러 날 고르기" }];
  const tParts = (t) => { const [h, mi] = t.split(":").map(Number); return { ap: h < 12 ? "am" : "pm", h: ((h + 11) % 12) + 1, mi }; };
  const tJoin = ({ ap, h, mi }) => `${pad2((h % 12) + (ap === "pm" ? 12 : 0))}:${pad2(mi)}`;
  const COLORS = ["#4AB3E0", "#E5484D", "#EC6FA9", "#F08C00", "#F2B705", "#1FBF7A", "#5BBE2A", "#2CC7C9", "#6FA3F2", "#3466E0", "#7E62D3", "#A3A8B2"];
  const SANS = "-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Pretendard','Noto Sans KR','Malgun Gothic',sans-serif";
  const ROW = { display: "flex", alignItems: "center", gap: 14, minHeight: 56, borderTop: "1px solid #EEEFF2", padding: "6px 0" };
  const ICO = { flexShrink: 0, width: 24, display: "flex", justifyContent: "center", color: "#3A3C42" };
  const TX = { fontSize: "16.2px", fontWeight: 400, color: "#1F2024" };
  const PH = { ...TX, color: "#A3A8B2" };
  const plain = { border: "none", outline: "none", background: "transparent", fontFamily: "inherit", padding: 0, minWidth: 0 };
  const Ic = ({ d }) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{d}</svg>;
  /* 날짜·시간 — 글자를 누르면 휴대폰 날짜/시간 고르기 창 (투명 입력칸을 글자 위에 겹친다) */
  const TimeBtn = ({ which, t }) => {
    const on = timeEdit === which;
    return (
      <button type="button" onClick={() => setTimeEdit(v => v === which ? null : which)} aria-label={which === "start" ? "시작 시간" : "끝 시간"} aria-expanded={on}
        style={{ ...plain, alignSelf: "center", padding: "5px 12px", borderRadius: 999, cursor: "pointer", background: on ? "#EEEFF3" : "transparent", ...TX, fontWeight: on ? 600 : 400 }}>{fmtT(t)}</button>
    );
  };
  const Pick = ({ type, value, onChange, children }) => (
    <label style={{ position: "relative", display: "block", cursor: "pointer" }}>
      {children}
      <input type={type} value={value} onChange={e => e.target.value && onChange(e.target.value)} aria-label={type === "date" ? "날짜" : "시간"}
        style={{ position: "absolute", inset: 0, opacity: 0, width: "100%", height: "100%", cursor: "pointer", border: "none" }} />
    </label>
  );

  const lbl = { fontSize: FS.body, color: C.sub, display: "block", marginBottom: 7, fontWeight: FW.normal };

  /* body 바로 아래로 — 캘린더 안에 두면 하단 메뉴가 창 아래쪽(저장 버튼)을 덮었다 */
  return createPortal(
    <div className="pm-type" onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(20,20,40,0.45)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 1000 }}>
      <div onClick={e => e.stopPropagation()} style={{ width: "100%", maxWidth: 430, maxHeight: "94vh", display: "flex", flexDirection: "column", background: "#F4F5F8",
        borderRadius: "24px 24px 0 0", boxSizing: "border-box", fontFamily: SANS }}>
        <div style={{ overflowY: "auto", padding: "16px 14px 8px" }}>
        {repOpen ? (
          /* ── 반복 화면 (휴대폰 달력처럼 따로 한 장) — ‹ 로 돌아간다 ── */
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "4px 0 8px" }}>
              <button type="button" onClick={() => setRepOpen(false)} aria-label="뒤로" className="jelly-tap"
                style={{ ...plain, width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", color: "#1F2024", cursor: "pointer" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <span style={{ fontSize: "21.2px", fontWeight: 600, color: "#1F2024" }}>반복</span>
            </div>
            <p style={{ margin: "0 10px 14px", fontSize: "14.6px", color: repDesc.includes("골라") ? C.red : "#4A4E56" }}>{repDesc}</p>
            <div style={{ background: "#fff", borderRadius: 22, padding: "2px 18px", boxShadow: "0 2px 10px rgba(40,50,90,0.05)" }}>
              {REP_OPTS.map((o, i) => {
                const on = repeat === o.k;
                return (
                  <div key={String(o.k)} role="radio" aria-checked={on} aria-label={o.l || o.u} onClick={() => setRepeat(o.k)}
                    style={{ display: "flex", alignItems: "center", gap: 16, minHeight: 60, cursor: "pointer" }}>
                    <span style={{ flexShrink: 0, width: 24, height: 24, borderRadius: "50%", boxSizing: "border-box", border: `2px solid ${on ? "#7E62D3" : "#C4C8D0"}`,
                      display: "flex", alignItems: "center", justifyContent: "center" }}>{on && <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#7E62D3" }} />}</span>
                    <span style={{ flex: 1, alignSelf: "stretch", display: "flex", alignItems: "center", gap: 6, borderTop: i ? "1px solid #EEEFF2" : "none" }}>
                      {o.u ? (<>
                        <input type="number" inputMode="numeric" min={1} max={99} value={every[o.k]} aria-label={`몇 ${o.u}`}
                          onFocus={() => setRepeat(o.k)} onChange={e => setEvery(v => ({ ...v, [o.k]: e.target.value.replace(/\D/g, "").slice(0, 2) }))}
                          onBlur={() => setEvery(v => ({ ...v, [o.k]: String(everyN(o.k)) }))}
                          style={{ ...plain, width: 34, textAlign: "center", borderBottom: "1.5px solid #C9CCD2", ...TX, color: on ? "#1F2024" : "#A3A8B2", MozAppearance: "textfield" }} />
                        <span style={TX}>{o.u}</span>
                      </>) : <span style={TX}>{o.l}</span>}
                    </span>
                  </div>
                );
              })}
            </div>
            <style>{`.memo-rep input::-webkit-outer-spin-button,.memo-rep input::-webkit-inner-spin-button,input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}`}</style>
            {repeat && repeat !== "daily" && (
              <div style={{ marginTop: 12, background: "#fff", borderRadius: 22, padding: "16px 16px", boxShadow: "0 2px 10px rgba(40,50,90,0.05)" }}>
        {/* 주기별 날짜·요일 */}
        <div>
          {repeat === "dates" && (() => {
            /* 미니 달력 — 여러 날짜를 눌러 고르고 다시 눌러 뺀다 */
            const first = new Date(calYM.y, calYM.m - 1, 1).getDay();
            const last = new Date(calYM.y, calYM.m, 0).getDate();
            const cells = [...Array(first).fill(null), ...Array.from({ length: last }, (_, i) => i + 1)];
            const ds = (dd) => `${calYM.y}-${String(calYM.m).padStart(2, "0")}-${String(dd).padStart(2, "0")}`;
            const move = (k) => setCalYM(v => { const t = new Date(v.y, v.m - 1 + k, 1); return { y: t.getFullYear(), m: t.getMonth() + 1 }; });
            const navB = { border: "none", background: "none", width: 30, height: 28, fontSize: 17, color: C.sub, cursor: "pointer", fontFamily: "inherit", padding: 0 };
            return (
              <div style={{ border: `1px solid ${C.border}`, borderRadius: RAD.md, padding: "8px 8px 6px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 2, marginBottom: 4 }}>
                  <button onClick={() => move(-1)} aria-label="이전 달" className="jelly-tap" style={navB}>‹</button>
                  <span style={{ fontSize: FS.body, fontWeight: FW.bold, color: C.text }}>{calYM.y}년 {calYM.m}월</span>
                  <button onClick={() => move(1)} aria-label="다음 달" className="jelly-tap" style={navB}>›</button>
                  <span style={{ marginLeft: "auto", fontSize: FS.tag, fontWeight: FW.semi, color: pickDates.length ? "#7E62D3" : C.red, paddingRight: 4 }}>
                    {pickDates.length ? `${pickDates.length}일 선택됨` : "날짜를 골라 주세요"}
                  </span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", textAlign: "center", rowGap: 2 }}>
                  {DN.map((w, i) => <span key={w} style={{ fontSize: 11, color: i === 0 ? C.red : i === 6 ? "#3498DB" : C.sub, padding: "2px 0" }}>{w}</span>)}
                  {cells.map((dd, i) => {
                    if (!dd) return <span key={`e${i}`} />;
                    const on = pickDates.includes(ds(dd));
                    return (
                      <button key={dd} onClick={() => togglePick(ds(dd))} aria-pressed={on} aria-label={`${calYM.m}월 ${dd}일`}
                        style={{ justifySelf: "center", width: 30, height: 30, borderRadius: "50%", border: on ? "none" : "1px solid transparent", cursor: "pointer",
                          background: on ? "#7E62D3" : "transparent", color: on ? "#fff" : C.text, fontSize: FS.sub, fontWeight: on ? FW.bold : FW.normal,
                          fontFamily: "inherit", padding: 0 }}>{dd}</button>
                    );
                  })}
                </div>
              </div>
            );
          })()}
          {repeat === "weekly" && (<>
            <div style={{ display: "flex", gap: 5 }}>
              {WEEK_ORDER.map(x => {
                const on = days.includes(x);
                return (
                  <button key={x} onClick={() => toggleDay(x)} className="jelly-tap" aria-pressed={on} aria-label={`${DN[x]}요일`}
                    style={{ flex: 1, minWidth: 0, height: 38, borderRadius: 999, cursor: "pointer", fontFamily: "inherit", padding: 0,
                      border: `1.5px solid ${on ? "#7E62D3" : C.border}`, background: on ? "#7E62D3" : "#fff",
                      color: on ? "#fff" : x === 0 ? C.red : x === 6 ? "#3498DB" : C.sub, fontSize: FS.body, fontWeight: FW.semi }}>
                    {DN[x]}
                  </button>
                );
              })}
            </div>
            <p style={{ margin: "7px 0 0", fontSize: FS.tag, color: days.length ? C.sub : C.red, fontWeight: FW.semi }}>
              {days.length ? "여러 요일을 고를 수 있어요" : "요일을 하나 이상 골라 주세요"}
            </p>
          </>)}
          {repeat === "monthly" && (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: FS.body, color: C.sub, fontWeight: FW.semi, flexShrink: 0 }}>매월</span>
              <select value={mday} onChange={e => setMday(Number(e.target.value))} aria-label="매월 며칠" style={{ ...fieldBox, width: "auto", flex: 1 }}>
                {Array.from({ length: 31 }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n}일</option>)}
              </select>
            </div>
          )}
          {repeat === "monthly" && mday > 28 && (
            <p style={{ margin: "7px 0 0", fontSize: FS.tag, color: C.sub, fontWeight: FW.semi }}>{mday}일이 없는 달은 그달 마지막 날에 보여요</p>
          )}
          {repeat === "yearly" && (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: FS.body, color: C.sub, fontWeight: FW.semi, flexShrink: 0 }}>매년</span>
              <select value={ymd.m} onChange={e => { const mm = Number(e.target.value); setYmd(p => ({ m: mm, d: Math.min(p.d, maxDayOf(mm)) })); }} aria-label="매년 몇 월" style={{ ...fieldBox, width: "auto", flex: 1 }}>
                {Array.from({ length: 12 }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n}월</option>)}
              </select>
              <select value={ymd.d} onChange={e => setYmd(p => ({ ...p, d: Number(e.target.value) }))} aria-label="매년 며칠" style={{ ...fieldBox, width: "auto", flex: 1 }}>
                {Array.from({ length: maxDayOf(ymd.m) }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n}일</option>)}
              </select>
            </div>
          )}
        </div>

              </div>
            )}
          </div>
        ) : (
        <div style={{ background: "#fff", borderRadius: 22, padding: "4px 20px 6px", boxShadow: "0 2px 10px rgba(40,50,90,0.05)" }}>
          {/* 제목 + 색 */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 64 }}>
            <input autoFocus={!editing} value={text} maxLength={MEMO_TEXT_MAX} onChange={e => setText(e.target.value)} placeholder="제목" aria-label="제목"
              className="memo-faint-ph" style={{ ...plain, flex: 1, fontSize: "21.2px", fontWeight: 500, color: "#1F2024" }} />
            <span style={{ position: "relative", flexShrink: 0 }}>
              <button type="button" onClick={() => setColorOpen(v => !v)} aria-label="색 고르기" className="jelly-tap"
                style={{ width: 26, height: 26, borderRadius: "50%", border: "none", background: color, cursor: "pointer", padding: 0 }} />
              {colorOpen && (
                <span style={{ position: "absolute", right: -6, top: 36, zIndex: 5, display: "grid", gridTemplateColumns: "repeat(6,30px)", gap: 12, padding: "16px 16px",
                  background: "#fff", borderRadius: 20, boxShadow: "0 10px 30px rgba(20,24,60,0.18)" }}>
                  {COLORS.map(c => <button key={c} type="button" onClick={() => { setColor(c); setColorOpen(false); }} aria-label="색" aria-pressed={c.toLowerCase() === color.toLowerCase()}
                    style={{ width: 30, height: 30, borderRadius: "50%", border: "none", background: c, cursor: "pointer", padding: 0, boxSizing: "border-box",
                      boxShadow: c.toLowerCase() === color.toLowerCase() ? `0 0 0 2.5px #fff, 0 0 0 4.5px ${c}` : "none" }} />)}
                  {/* 원하는 색 직접 고르기 — 무지개 동그라미 */}
                  <label aria-label="다른 색" style={{ position: "relative", width: 30, height: 30, borderRadius: "50%", cursor: "pointer",
                    background: "conic-gradient(#ff4d4d,#ffb84d,#fff24d,#5be36b,#4dd8ff,#5b6cff,#c44dff,#ff4d4d)",
                    boxShadow: !COLORS.some(c => c.toLowerCase() === color.toLowerCase()) ? `0 0 0 2.5px #fff, 0 0 0 4.5px ${color}` : "none" }}>
                    <span style={{ position: "absolute", inset: 7, borderRadius: "50%", background: "radial-gradient(#fff,rgba(255,255,255,0.4))" }} />
                    <input type="color" value={color} onChange={e => setColor(e.target.value)} style={{ position: "absolute", inset: 0, opacity: 0, width: "100%", height: "100%", cursor: "pointer", border: "none", padding: 0 }} />
                  </label>
                </span>
              )}
            </span>
          </div>
          <style>{`.memo-faint-ph::placeholder{color:#A3A8B2;opacity:1}`}</style>

          {/* 하루 종일 */}
          <div style={ROW}>
            <span style={ICO}><Ic d={<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>} /></span>
            <span style={{ ...TX, flex: 1 }}>하루 종일</span>
            <button type="button" role="switch" aria-checked={allDay} onClick={() => setAllDay(v => !v)} aria-label="하루 종일"
              style={{ width: 46, height: 26, borderRadius: 999, border: "none", padding: 3, cursor: "pointer", background: allDay ? "#7E62D3" : "#D5D7DD", display: "flex", justifyContent: allDay ? "flex-end" : "flex-start", transition: "background .15s" }}>
              <span style={{ width: 20, height: 20, borderRadius: "50%", background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
            </button>
          </div>
          {/* 시작 → 끝 */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 28px 1fr", alignItems: "center", textAlign: "center", padding: "6px 0 18px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Pick type="date" value={startD} onChange={v => { setStartD(v); if (endD < v) setEndD(v); }}><span style={TX}>{fmtD(startD)}</span></Pick>
              {!allDay && <TimeBtn which="start" t={time} />}
            </div>
            <span style={{ color: "#A3A8B2", display: "flex", justifyContent: "center" }}><Ic d={<path d="M5 12h14M13 6l6 6-6 6" />} /></span>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Pick type="date" value={endD} onChange={v => setEndD(v < startD ? startD : v)}><span style={TX}>{fmtD(endD)}</span></Pick>
              {!allDay && <TimeBtn which="end" t={endTime} />}
            </div>
          </div>

          {!allDay && timeEdit && (() => {
            /* 시간 바퀴 — 오전/오후 · 시 · 분(5분 단위) */
            const cur = timeEdit === "start" ? time : endTime, set = timeEdit === "start" ? setStartTime : setEndTime;
            const p = tParts(cur);
            const mins = [...new Set([...Array.from({ length: 12 }, (_, i) => i * 5), p.mi])].sort((a, b) => a - b);
            return (
              <div key={timeEdit} style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center", gap: 18, borderTop: "1px solid #EEEFF2", padding: "10px 0 14px" }}>
                <Wheel width={70} items={[{ v: "am", l: "오전" }, { v: "pm", l: "오후" }]} value={p.ap} onChange={v => set(tJoin({ ...tParts(cur), ap: v }))} />
                <Wheel width={60} items={Array.from({ length: 12 }, (_, i) => ({ v: i + 1, l: String(i + 1) }))} value={p.h} onChange={v => set(tJoin({ ...tParts(cur), h: v }))} />
                <span style={{ fontSize: "27.2px", fontWeight: 600, color: "#1F2024", marginTop: -4 }}>:</span>
                <Wheel width={60} items={mins.map(m => ({ v: m, l: pad2(m) }))} value={p.mi} onChange={v => set(tJoin({ ...tParts(cur), mi: v }))} />
              </div>
            );
          })()}
          <style>{`.memo-wheel::-webkit-scrollbar{display:none}`}</style>

          {/* 장소 */}
          <div style={ROW}>
            <span style={ICO}><Ic d={<><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></>} /></span>
            <input value={place} onChange={e => setPlace(e.target.value)} placeholder="장소" aria-label="장소" className="memo-faint-ph" style={{ ...plain, ...TX, flex: 1 }} />
          </div>
          {/* 학원 (공통 / 학원별) */}
          {academies.length > 0 && (
            <div style={ROW}>
              <span style={ICO}><Ic d={<><rect x="4" y="5.5" width="16" height="14" rx="2.5" /><path d="M8 3.5v4M16 3.5v4M4 10h16" /></>} /></span>
              <select value={academyId} onChange={e => setAcademyId(e.target.value)} aria-label="학원 선택" style={{ ...plain, ...TX, flex: 1, appearance: "none", WebkitAppearance: "none", cursor: "pointer" }}>
                <option value="">공통 (전체)</option>
                {academies.map(a => <option key={a.id} value={String(a.id)}>{acKindLabel ? acKindLabel(a) : a.name}</option>)}
              </select>
            </div>
          )}
          {/* 반복 — 누르면 아래에 주기 고르기가 펼쳐진다 (기간을 고르면 '기간 N일') */}
          <div style={{ ...ROW, cursor: multiDay ? "default" : "pointer" }} onClick={() => !multiDay && setRepOpen(true)} role="button" aria-label="반복">
            <span style={ICO}><Ic d={<><path d="M17 3.5l3 3-3 3" /><path d="M4 11.5v-1a4 4 0 0 1 4-4h12" /><path d="M7 20.5l-3-3 3-3" /><path d="M20 12.5v1a4 4 0 0 1-4 4H4" /></>} /></span>
            <span style={{ ...(repeat || multiDay ? TX : PH), flex: 1 }}>{repLabel}</span>
          </div>
          {/* 메모 */}
          <div style={{ ...ROW, alignItems: "flex-start", paddingTop: 16 }}>
            <span style={{ ...ICO, paddingTop: 1 }}><Ic d={<><rect x="5" y="3.5" width="14" height="17" rx="2.5" /><path d="M9 9h6M9 13h6M9 17h3" /></>} /></span>
            <textarea value={detail} onChange={e => setDetail(e.target.value)} placeholder="메모" aria-label="메모" rows={2} className="memo-faint-ph"
              style={{ ...plain, ...TX, flex: 1, resize: "none", lineHeight: 1.5 }} />
          </div>
          {editing && (
            <div style={{ borderTop: "1px solid #EEEFF2", padding: "10px 0 6px" }}>
        {editing && !askDel && (
          <button onClick={() => (isRepeat ? setAskDel(true) : onDelete("all"))} className="jelly-tap"
            style={{ width: "100%", marginTop: 0, padding: 10, borderRadius: 12, border: "none", background: "transparent",
              color: C.red, fontSize: FS.body, fontWeight: FW.semi, cursor: "pointer", fontFamily: "inherit" }}>
            삭제
          </button>
        )}
        {editing && askDel && (
          /* 반복 메모 — 어디까지 지울지 고른다 */
          <div style={{ marginTop: 10, padding: "12px", borderRadius: 14, background: "#F9FAFB", border: "1px solid #E5E7EB" }}>
            <p style={{ margin: "0 0 10px", fontSize: FS.sub, fontWeight: FW.semi, color: C.text, textAlign: "center" }}>
              반복 메모를 어떻게 지울까요?
            </p>
            <div style={{ display: "flex", gap: 6 }}>
              <button onClick={() => onDelete("one")} className="jelly-tap"
                style={{ flex: 1, padding: "10px 6px", borderRadius: 12, border: `1px solid ${C.red}44`, background: "#fff", color: C.red,
                  fontSize: FS.sub, fontWeight: FW.semi, cursor: "pointer", fontFamily: "inherit" }}>이 날짜만 삭제</button>
              <button onClick={() => onDelete("all")} className="jelly-tap"
                style={{ flex: 1, padding: "10px 6px", borderRadius: 12, border: "none", background: C.red, color: "#fff",
                  fontSize: FS.sub, fontWeight: FW.semi, cursor: "pointer", fontFamily: "inherit" }}>전체 반복 삭제</button>
            </div>
            <button onClick={() => setAskDel(false)} className="jelly-tap"
              style={{ width: "100%", marginTop: 6, padding: 8, border: "none", background: "none", color: C.sub, fontSize: FS.sub,
                fontWeight: FW.semi, cursor: "pointer", fontFamily: "inherit" }}>취소</button>
          </div>
        )}
            </div>
          )}
        </div>)}
        </div>
        {/* 아래 [취소 | 저장] 알약 — 반복 화면에선 숨긴다 (‹ 로 돌아가서 저장) */}
        {!repOpen && (
        <div style={{ display: "flex", justifyContent: "center", padding: "10px 0 calc(18px + env(safe-area-inset-bottom))" }}>
          <div style={{ display: "flex", alignItems: "center", height: 52, borderRadius: 999, background: "#fff", boxShadow: "0 4px 16px rgba(30,40,90,0.12)", overflow: "hidden" }}>
            <button type="button" onClick={onClose} className="jelly-tap" style={{ ...plain, width: 112, height: "100%", fontSize: "16.2px", fontWeight: 600, color: "#1F2024", cursor: "pointer" }}>취소</button>
            <span aria-hidden="true" style={{ width: 1, height: 20, background: "#E1E3E8" }} />
            <button type="button" onClick={doSave} aria-disabled={!okSave} className="jelly-tap" style={{ ...plain, width: 112, height: "100%", fontSize: "16.2px", fontWeight: 600, color: okSave ? "#7E62D3" : "#C4C8D0", cursor: okSave ? "pointer" : "default" }}>저장</button>
          </div>
        </div>)}
      </div>
    </div>,
    document.body
  );
}
