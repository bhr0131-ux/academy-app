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
import { useState, useEffect } from "react";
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

export default function MemoSheet({ dateStr: dateProp, dn: dnProp, memo = null, th, CT, onSave, onDelete, onClose, academies = [], acKindLabel, defaultAcademyId = "", onChangeDate }) {
  /* onChangeDate: [사용자 요청 2026-12-27] 메모 관리의 '＋ 메모 추가'로 열면 맨 위에서 날짜를 고른다 */
  const editing = !!memo;
  /* [사용자 요청 2026-12-27] 새 메모는 어디서 열든 맨 위에서 날짜를 고른다 (처음 값 = 창을 연 날짜) */
  const [selD, setSelD] = useState(dateProp);
  const dateStr = editing ? dateProp : (onChangeDate ? dateProp : selD);
  const pickDay = editing ? null : (v) => { if (!v) return; onChangeDate ? onChangeDate(v) : setSelD(v); };
  const dn = editing ? dnProp : ["일", "월", "화", "수", "목", "금", "토"][new Date(dateStr.replace(/-/g, "/")).getDay()];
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
  /* 위에서 날짜를 바꾸면(새 메모일 때만) 여러 날·요일·며칠 기본값도 그 날짜로 */
  useEffect(() => {
    if (editing) return;
    const b = new Date(y, m - 1, d);
    setPickDates([dateStr]); setCalYM({ y, m }); setDays([b.getDay()]); setMday(d); setYmd({ m, d });
  }, [dateStr]);   // eslint-disable-line react-hooks/exhaustive-deps
  const opts = [{ k: "dates", l: "여러 날" }, { k: "weekly", l: "매주" }, { k: "monthly", l: "매월" }, { k: "yearly", l: "매년" }];
  const maxDayOf = (mm) => [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mm - 1];
  const toggleDay = (x) => setDays(p => p.includes(x) ? p.filter(v => v !== x) : [...p, x]);
  const fieldBox = { width: "100%", boxSizing: "border-box", background: CT.faint, border: `1px solid ${CT.faintB}`, borderRadius: RAD.sm,
    padding: "11px 12px", color: C.text, fontSize: FS.cardTitle, outline: "none", fontFamily: "inherit" };
  const isRepeat = memo && memo.repeat && memo.repeat !== "none";
  const canSave = text.trim().length > 0 && (repeat !== "weekly" || days.length > 0) && (repeat !== "dates" || pickDates.length > 0);
  const lbl = { fontSize: FS.body, color: C.sub, display: "block", marginBottom: 7, fontWeight: FW.normal };

  /* body 바로 아래로 — 캘린더 안에 두면 하단 메뉴가 창 아래쪽(저장 버튼)을 덮었다 */
  return createPortal(
    /* body 로 빼서 그리므로 엄마 모드 글씨(.pm-type)를 여기서 다시 단다 (2026-12-05) */
    <div className="pm-type" onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(20,20,40,0.5)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 1000 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: "22px 22px 0 0", padding: "24px 20px 40px",
        width: "100%", maxWidth: 430, margin: "0 auto", boxSizing: "border-box", fontFamily: F }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 18 }}>
          <div style={{ minWidth: 0 }}>
            <h3 style={{ margin: 0, fontSize: 17, fontWeight: 900, color: C.text }}>{editing ? "메모 수정" : "메모 추가"}</h3>
            {editing && <p style={{ margin: "3px 0 0", fontSize: 12, fontWeight: 600, color: C.sub }}>{m}월 {d}일 {dn}요일</p>}
          </div>
          <button onClick={onClose} aria-label="닫기" className="jelly-tap" style={CLOSE_BTN}>✕</button>
        </div>

        {pickDay && (<>
          <label style={lbl}>날짜</label>
          <label style={{ ...fieldBox, display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative", marginBottom: 16, cursor: "pointer" }}>
            <span style={{ fontWeight: FW.semi }}>{y}년 {m}월 {d}일 ({dn})</span>
            <span aria-hidden="true" style={{ color: C.sub, fontSize: 12 }}>▼</span>
            <input type="date" value={dateStr} onChange={e => pickDay(e.target.value)} aria-label="메모 날짜"
              style={{ position: "absolute", inset: 0, opacity: 0, width: "100%", height: "100%", cursor: "pointer" }} />
          </label>
        </>)}
        <label style={lbl}>메모</label>
        <textarea autoFocus={!editing} value={text} maxLength={MEMO_TEXT_MAX} onChange={e => setText(e.target.value)} rows={3}
          placeholder="이 날 기억할 일 (예: 준비물 사기, 상담 전화)"
          className="memo-faint-ph"
          style={{ width: "100%", boxSizing: "border-box", background: CT.faint, border: `1px solid ${CT.faintB}`, borderRadius: RAD.sm,
            padding: "12px 14px", color: C.text, fontSize: FS.cardTitle, outline: "none", fontFamily: "inherit", resize: "none",
            lineHeight: 1.5, marginBottom: 16 }} />
        <style>{`.memo-faint-ph::placeholder{color:#C4C9D4;opacity:1}`}</style>

        {academies.length > 0 && (<>
          <label style={lbl}>학원 (선택)</label>
          <select value={academyId} onChange={e => setAcademyId(e.target.value)} aria-label="학원 선택" style={{ ...fieldBox, marginBottom: 16 }}>
            <option value="">공통 (전체)</option>
            {academies.map(a => <option key={a.id} value={String(a.id)}>{acKindLabel ? acKindLabel(a) : a.name}</option>)}
          </select>
        </>)}

        <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 7 }}>
          <span style={{ ...lbl, marginBottom: 0 }}>반복</span>
          <span style={{ fontSize: FS.tag, color: "#9CA3AF", fontWeight: FW.normal }}>선택하지 않으면 이 날만 반영</span>
        </div>
        <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
          {opts.map(o => {
            const on = repeat === o.k;
            return (
              <button key={o.k} onClick={() => setRepeat(r => r === o.k ? null : o.k)} className="jelly-tap" aria-pressed={on}
                style={{ flex: "1 1 0", minWidth: 0, padding: "9px 6px", borderRadius: RAD.pill, cursor: "pointer", fontFamily: "inherit",
                  border: `1.5px solid ${on ? th.main : C.border}`, background: on ? `${th.main}14` : "#fff",
                  color: on ? th.main : C.sub, fontSize: FS.sub, fontWeight: FW.semi, whiteSpace: "nowrap" }}>
                {o.l}
              </button>
            );
          })}
        </div>
        {/* 주기별 날짜·요일 */}
        <div style={{ marginBottom: repeat ? 22 : 12 }}>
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
                  <span style={{ marginLeft: "auto", fontSize: FS.tag, fontWeight: FW.semi, color: pickDates.length ? th.main : C.red, paddingRight: 4 }}>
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
                          background: on ? th.main : "transparent", color: on ? "#fff" : C.text, fontSize: FS.sub, fontWeight: on ? FW.bold : FW.normal,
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
                      border: `1.5px solid ${on ? th.main : C.border}`, background: on ? th.main : "#fff",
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

        <button onClick={() => canSave && onSave({ text, repeat: repeat || "none", date: editing ? undefined : dateStr, dates: pickDates, days, mday,
            md: `${String(ymd.m).padStart(2, "0")}-${String(ymd.d).padStart(2, "0")}`, academyId: academyId || undefined })} className="jelly-tap" aria-disabled={!canSave}
          style={{ width: "100%", padding: 15, borderRadius: 14, border: "none", background: th.grad || th.main, color: "#fff",
            fontSize: 17, fontWeight: 700, cursor: canSave ? "pointer" : "default", opacity: canSave ? 1 : 0.45, fontFamily: "inherit" }}>
          저장하기
        </button>

        {editing && !askDel && (
          <button onClick={() => (isRepeat ? setAskDel(true) : onDelete("all"))} className="jelly-tap"
            style={{ width: "100%", marginTop: 10, padding: 12, borderRadius: 14, border: `1px solid ${C.red}44`, background: "#fff",
              color: C.red, fontSize: FS.body, fontWeight: FW.semi, cursor: "pointer", fontFamily: "inherit" }}>
            메모 삭제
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
    </div>,
    document.body
  );
}
