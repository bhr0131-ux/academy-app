import { useEffect, useRef, useState } from "react";
import { CLOSE_BTN, C, FS, FW, RAD, SUB_LABEL } from "../../data/tokens.js";
import CareIcon from "./CareIcons.jsx";
import CoinStepper from "./CoinStepper.jsx";

/* ════════════════════════════════════════════════════════════════════════
   ManageItemModal — [미션·준비물 관리] 탭의 추가·수정 창 (사용자 확정 2026-11-30)
   ────────────────────────────────────────────────────────────────────────
   미션·준비물 공용. 내용 · 학원 · 날짜/반복 · (미션이면) 코인을 고치거나 지운다.
   준비물 추가('학원별 준비물')도 이 창을 쓴다.
   그리기만 한다 — 저장 규칙은 App(saveManageItem / deleteManageItem).

   props
     item : { mode:"add"|"edit", kind:"mission"|"supply", text, acId, sched, days:[], date, coin,
              schedOptions:["class","daily","days","date","dates"], datesText, done, title }
     academies : [{id,name,color}]   고를 수 있는 학원 (미션이면 맨 앞에 '생활 미션'이 들어 있다)
     onSave(form) · onDelete() · onClose · th · inp · coinLabel
   ════════════════════════════════════════════════════════════════════════ */
/* [사용자 확정 2026-12-05] 미션 반복 이름은 등록 창과 같게 — 이날만 · 매일 · 매주 요일 선택 · 날짜 선택 · 수업일마다 */
const MISSION_SCHED_LABEL = { class: "수업일마다", daily: "매일", days: "매주 요일 선택", date: "이날만", dates: "날짜 선택" };
const SCHED_LABEL = { today: "오늘", class: "학원 가는 날마다", daily: "매일", days: "요일 고르기", date: "특정 날짜", dates: "정한 날짜들" };
const DAYS = ["월", "화", "수", "목", "금", "토", "일"];

export default function ManageItemModal({ item, academies = [], onSave, onDelete, onClose, th, inp, coinLabel = "코인", coinEmoji = "💎", xpEmoji = "⭐", xpLabel = "10점" }) {
  const [f, setF] = useState(null);
  /* 연타로 같은 항목이 두 번 저장되지 않게 — 창이 새로 열릴 때(item 바뀜)만 다시 풀린다 (2026-12-04) */
  const savingRef = useRef(false);
  useEffect(() => { setF(item ? { ...item, days: [...(item.days || [])] } : null); savingRef.current = false; }, [item]);
  if (!item || !f) return null;
  const main = th?.main || "#E8669A";
  const isM = f.kind === "mission";
  const opts = f.schedOptions || [];
  const set = (k, v) => setF(p => ({ ...p, [k]: v }));
  /* [사용자 확정 2026-12-04] 저장 버튼이 흐린 이유를 버튼 아래에 한 줄로 알려 준다 */
  const why = !f.text.trim() ? (f.kind === "mission" ? "미션 내용을 입력해 주세요" : "준비물 이름을 입력해 주세요")
    : (f.acId == null || f.acId === "") ? "학원을 골라 주세요"
    : (f.sched === "days" && !f.days.length) ? "요일을 골라 주세요"
    : (f.sched === "date" && !f.date) ? "날짜를 골라 주세요" : "";
  const canSave = !why;
  const save = () => { if (!canSave || !onSave || savingRef.current) return; savingRef.current = true; const r = onSave(f); if (r === false) savingRef.current = false; setTimeout(() => { savingRef.current = false; }, 600); };
  const lbl = { fontSize: FS.sub, ...SUB_LABEL, margin: "14px 0 6px", display: "block" };
  const pill = (on) => ({ padding: "7px 12px", borderRadius: 999, fontSize: FS.sub, fontWeight: FW.bold, cursor: "pointer", fontFamily: "inherit",
    border: `1.5px solid ${on ? main : C.border}`, background: on ? `${main}16` : "#fff", color: on ? main : "#5F678C" });

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(20,20,40,0.5)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 320 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: "22px 22px 0 0", padding: "22px 20px 30px",
        width: "100%", maxWidth: 430, margin: "0 auto", maxHeight: "calc(var(--am-vh, 100vh) * 0.9)", overflowY: "auto", boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <span style={{ color: main, display: "flex" }}><CareIcon name={isM ? "mission" : "bag"} size={17} /></span>
          <p style={{ flex: 1, margin: 0, fontSize: FS.modalTitle, fontWeight: FW.bold, color: C.text }}>
            {f.title || (f.mode === "add" ? (isM ? "미션 추가" : "준비물 추가") : (isM ? "미션 수정" : "준비물 수정"))}
          </p>
          <button onClick={onClose} aria-label="닫기" style={CLOSE_BTN}>✕</button>
        </div>

        <label style={lbl}>{isM ? "미션 내용" : "준비물 이름"}</label>
        <input autoFocus={f.mode === "add"} value={f.text} onChange={e => set("text", e.target.value)} placeholder={isM ? "예: 문제집 5쪽" : "예: 줄넘기"}
          style={{ ...inp, width: "100%", boxSizing: "border-box", fontSize: FS.title, marginBottom: 0 }} />

        <label style={lbl}>학원</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {academies.map(a => (
            <button key={a.id} onClick={() => set("acId", a.id)} style={{ ...pill(String(f.acId) === String(a.id)), display: "inline-flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: a.color || main }} />{a.name}
            </button>
          ))}
        </div>

        {opts.length > 0 && (<>
          <label style={lbl}>{isM && opts.length > 1 ? "반복 설정" : opts.length > 1 ? "언제" : opts[0] === "date" ? "날짜" : "반복"}</label>
          {opts.length > 1 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
              {opts.map(o => <button key={o} onClick={() => set("sched", o)} style={pill(f.sched === o)}>{(isM ? MISSION_SCHED_LABEL : SCHED_LABEL)[o]}</button>)}
            </div>
          )}
          {f.sched === "days" && (
            <div style={{ display: "flex", gap: 5 }}>
              {DAYS.map(d => {
                const on = f.days.includes(d);
                return <button key={d} onClick={() => set("days", on ? f.days.filter(x => x !== d) : [...f.days, d])}
                  style={{ ...pill(on), flex: 1, padding: "7px 0" }}>{d}</button>;
              })}
            </div>
          )}
          {f.sched === "date" && (
            <input type="date" min={f.minDate || undefined} value={f.date || ""} onChange={e => set("date", e.target.value)}
              style={{ ...inp, width: "100%", boxSizing: "border-box", fontSize: FS.title, marginBottom: 0 }} />
          )}
          {f.sched === "dates" && <p style={{ margin: 0, fontSize: FS.sub, color: C.text }}>{f.datesText || "-"}</p>}
          {f.sched === "class" && <p style={{ margin: 0, fontSize: FS.tag, ...SUB_LABEL }}>고른 학원에 가는 날마다 보여요</p>}
          {f.sched === "today" && <p style={{ margin: 0, fontSize: FS.tag, ...SUB_LABEL }}>오늘 하루만 챙길 준비물이에요</p>}
        </>)}

        {isM && (<>
          <label style={lbl}>보상({coinLabel})</label>
          {/* [사용자 요청 2026-12-11] [💎 숫자]  ⭐ 10점 — 미션 추가 팝업과 같은 모양. 완료한 미션은 잠금 */}
          <CoinStepper value={f.coin} onChange={v => set("coin", v)} max={f.coinMax || 999} disabled={!!f.done} label=""
            coinEmoji={coinEmoji} xpEmoji={xpEmoji} xpLabel={xpLabel} ariaLabel={`보상 ${coinLabel}`} />
          {f.done && <p style={{ margin: "4px 0 0", fontSize: FS.tag, ...SUB_LABEL }}>완료한 미션은 {coinLabel}·학원·날짜를 바꿀 수 없어요</p>}
        </>)}

        <div style={{ display: "flex", gap: 8, marginTop: 22 }}>
          {f.mode === "edit" && onDelete && (
            <button onClick={onDelete} style={{ flexShrink: 0, padding: "14px 18px", borderRadius: RAD.md, border: `1px solid ${C.red}55`, background: "#fff",
              color: C.red, fontSize: FS.title, fontWeight: FW.bold, cursor: "pointer", fontFamily: "inherit" }}>삭제</button>
          )}
          <button onClick={save} disabled={!canSave}
            style={{ flex: 1, padding: 14, borderRadius: RAD.md, border: "none", background: th?.grad || main, color: "#fff", fontSize: FS.title, fontWeight: FW.bold,
              cursor: canSave ? "pointer" : "default", opacity: canSave ? 1 : 0.5, fontFamily: "inherit" }}>{f.mode === "add" ? "추가" : "저장"}</button>
        </div>
        {why && <p style={{ margin: "8px 0 0", textAlign: "right", fontSize: FS.tag, ...SUB_LABEL }}>{why}</p>}
      </div>
    </div>
  );
}
