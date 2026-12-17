import { useEffect, useState } from "react";
import { MISSION_TEXT_MAX } from "../../data/inputLimits.js";
import { CLOSE_BTN, C, FS, FW, RAD, SUB_LABEL } from "../../data/tokens.js";
import CareIcon from "./CareIcons.jsx";

/* ════════════════════════════════════════════════════════════════════════
   DayItemsSheet — 홈 학원 카드·생활 미션 카드의 [준비물 수정] / [미션 수정] 공용 시트
   ────────────────────────────────────────────────────────────────────────
   [사용자 확정 2026-11-30] 두 시트를 같은 모양으로:
     머리   : 학원 색 점 + 이름 / 날짜 · 닫기
     제목   : '준비물 추가/삭제 하기' · '미션 추가/삭제 하기'
     [기존] : 항목마다 한 줄 — (항상) 이름 · [수정] [삭제]
              수정은 그 줄에서 바로 입력칸 + [저장] [취소]
     [신규] : 입력칸 + [추가] (글자가 있을 때만)
     안내   : '* {날짜}만 적용돼요. 다른 날·반복 설정은 [미션 관리] 탭에서 관리해요'
     [완료] : 닫기 (넣고 빼는 건 누를 때마다 바로 저장된다)
   [사용자 확정 2026-12-08] 미션은 꼬리표를 '반복'(반복 미션에서 온 것) · '이번만'(그날 한 번)으로 단다.
     반복 미션을 여기서 고치면 그날 것만 반복에서 떨어져 '이번만'이 된다(App onEdit). 준비물은 '항상' 그대로.
   여기서 바꾸는 건 **그 날짜에만** 적용된다 — '항상'(학원의 항상 챙길 준비물·반복 미션)
   원본은 건드리지 않고 그날 예외로 처리한다(App 의 onEdit/onDelete 가 맡는다).
   그리기만 한다. 저장·규칙은 App.

   props
     kind      : "supply" | "mission"
     name, color, dateText, dateLabel("오늘"·"내일"·"11/30")
     items     : [{ key, text, always, done }]
     onAdd(text) · onEdit(item, text) · onDelete(item) · onClose · th · inp
   ════════════════════════════════════════════════════════════════════════ */
/* [사용자 요청 2026-12-17] 준비물 시트 — 신규 칸 아래 '언제' (미션 관리 준비물 추가 창과 같은 칩) + 맨 앞 '오늘만' */
const DAYS = ["월", "화", "수", "목", "금", "토", "일"];
export default function DayItemsSheet({ kind = "supply", name, color, dateText, dateLabel = "오늘", items = [], onAdd, onEdit, onDelete, onClose, th, inp, minDate }) {
  const [text, setText] = useState("");
  const [when, setWhen] = useState("once");   // once · class · days · date (준비물만)
  const [days, setDays] = useState([]);
  const [pickDate, setPickDate] = useState("");
  const [editKey, setEditKey] = useState(null);
  const [editText, setEditText] = useState("");
  useEffect(() => { setText(""); setEditKey(null); setWhen("once"); setDays([]); setPickDate(""); }, [name, dateText]);

  const isM = kind === "mission";
  const word = isM ? "미션" : "준비물";
  const main = th?.main || "#E8669A";
  const lbl = { flexShrink: 0, width: 40, height: 30, borderRadius: 8, background: "#F1F2F6", fontSize: FS.tag, ...SUB_LABEL,
    display: "flex", alignItems: "center", justifyContent: "center" };
  const btn = (tone) => ({ flexShrink: 0, height: 30, padding: "0 10px", borderRadius: 9, cursor: "pointer", fontFamily: "inherit", fontSize: FS.sub, fontWeight: FW.bold,
    ...(tone === "main" ? { border: "none", background: main, color: "#fff" }
      : tone === "soft" ? { border: `1px solid ${main}55`, background: `${main}12`, color: main }
        : { border: `1px solid ${C.border}`, background: "#fff", color: C.sub }) });
  const add = () => { const v = text.trim(); if (!v) return;
    const ok = onAdd && (isM ? onAdd(v) : onAdd(v, when, { days, date: pickDate }));
    if (ok !== false) setText(""); };
  const pill = (on) => ({ padding: "7px 12px", borderRadius: 999, fontSize: FS.sub, fontWeight: FW.bold, cursor: "pointer", fontFamily: "inherit",
    border: `1.5px solid ${on ? main : C.border}`, background: on ? `${main}16` : "#fff", color: on ? main : "#5F678C" });
  const WHEN = [{ k: "once", l: `${dateLabel}만` }, { k: "class", l: "학원 가는 날마다" }, { k: "days", l: "요일 고르기" }, { k: "date", l: "특정 날짜" }];
  const save = (it) => { const v = editText.trim(); if (!v) return; if (v !== it.text) onEdit && onEdit(it, v); setEditKey(null); };

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(20,20,40,0.5)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 300 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: "22px 22px 0 0", padding: "22px 20px 30px",
        width: "100%", maxWidth: 430, margin: "0 auto", maxHeight: "calc(var(--am-vh, 100vh) * 0.88)", overflowY: "auto", boxSizing: "border-box" }}>
        {/* 머리 */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
          <div style={{ width: 14, height: 14, borderRadius: "50%", background: color || main, flexShrink: 0 }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ margin: 0, fontSize: FS.modalTitle, fontWeight: FW.bold, color: C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{name}</p>
            <p style={{ margin: "3px 0 0", fontSize: FS.sub, ...SUB_LABEL }}>{dateText}</p>
          </div>
          <button onClick={onClose} aria-label="닫기" style={CLOSE_BTN}>✕</button>
        </div>

        {/* 제목 */}
        <p style={{ margin: "0 0 12px", display: "flex", alignItems: "center", gap: 6, fontSize: FS.cardTitle, fontWeight: FW.bold, color: main }}>
          <CareIcon name={isM ? "mission" : "bag"} size={15} />{word} 추가/삭제 하기
        </p>

        {/* 기존 */}
        <div style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 10 }}>
          <span style={lbl}>기존</span>
          <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 7 }}>
            {items.length === 0 && (
              <p style={{ margin: 0, minHeight: 30, display: "flex", alignItems: "center", fontSize: FS.sub, ...SUB_LABEL }}>등록된 {word}이 없어요</p>
            )}
            {items.map(it => editKey === it.key ? (
              <div key={it.key} style={{ display: "flex", gap: 5, alignItems: "center" }}>
                <input autoFocus value={editText} onChange={e => setEditText(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter") save(it); if (e.key === "Escape") setEditKey(null); }}
                  style={{ ...inp, flex: 1, width: "auto", minWidth: 0, height: 32, padding: "4px 10px", fontSize: FS.body, marginBottom: 0 }} />
                <button onClick={() => save(it)} disabled={!editText.trim()} style={{ ...btn("main"), opacity: editText.trim() ? 1 : 0.5 }}>저장</button>
                <button onClick={() => setEditKey(null)} style={btn("ghost")}>취소</button>
              </div>
            ) : (
              <div key={it.key} style={{ display: "flex", gap: 5, alignItems: "center" }}>
                <span style={{ flex: 1, minWidth: 0, minHeight: 30, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 6, padding: "4px 10px",
                  borderRadius: 9, background: it.always ? `${main}12` : "#F7F8FB", border: `1px solid ${it.always ? `${main}33` : C.border}` }}>
                  {it.always ? <span style={{ flexShrink: 0, fontSize: 10.5, fontWeight: 900, padding: "1px 6px", borderRadius: 7, background: main, color: "#fff" }}>{isM ? "반복" : "항상"}</span>
                    : isM && <span style={{ flexShrink: 0, fontSize: 10.5, fontWeight: 900, padding: "0px 5px", borderRadius: 7, background: "#fff", color: main, border: `1px solid ${main}66` }}>이번만</span>}
                  <span style={{ minWidth: 0, fontSize: FS.body, fontWeight: FW.semi, color: it.done ? C.sub : C.text, textDecoration: it.done ? "line-through" : "none",
                    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{it.text}</span>
                  {it.done && <span style={{ flexShrink: 0, fontSize: 10.5, fontWeight: 800, color: C.green }}>완료</span>}
                </span>
                <button onClick={() => { setEditKey(it.key); setEditText(it.text); }} style={btn("soft")}>수정</button>
                <button onClick={() => onDelete && onDelete(it)} style={btn("soft")}>삭제</button>
              </div>
            ))}
          </div>
        </div>

        {/* 신규 */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={lbl}>신규</span>
          <input value={text} maxLength={kind === "mission" ? MISSION_TEXT_MAX : undefined} onChange={e => setText(e.target.value)} onKeyDown={e => e.key === "Enter" && add()}
            placeholder={`추가할 ${word} 입력`} style={{ ...inp, flex: 1, width: "auto", minWidth: 0, height: 36, padding: "6px 11px", fontSize: FS.body, marginBottom: 0 }} />
          <button onClick={add} disabled={!text.trim()} style={{ ...btn("main"), height: 36, padding: "0 14px", opacity: text.trim() ? 1 : 0.45, cursor: text.trim() ? "pointer" : "default" }}>추가</button>
        </div>

        {/* [사용자 요청 2026-12-17] 준비물은 '언제' 칩 — 오늘만(기본) · 학원 가는 날마다 · 요일 고르기 · 특정 날짜.
            '* 오늘만 적용돼요…' 안내는 준비물에서 뺐다(미션은 그대로) */}
        {!isM && (<>
          <p style={{ margin: "14px 0 6px", fontSize: FS.sub, ...SUB_LABEL }}>언제</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {WHEN.map(o => <button key={o.k} onClick={() => setWhen(o.k)} style={pill(when === o.k)}>{o.l}</button>)}
          </div>
          {when === "days" && (
            <div style={{ display: "flex", gap: 5, marginTop: 8 }}>
              {DAYS.map(d => { const on = days.includes(d);
                return <button key={d} onClick={() => setDays(on ? days.filter(x => x !== d) : [...days, d])} style={{ ...pill(on), flex: 1, padding: "7px 0" }}>{d}</button>; })}
            </div>
          )}
          {when === "date" && (
            <input type="date" min={minDate || undefined} value={pickDate} onChange={e => setPickDate(e.target.value)} aria-label="특정 날짜"
              style={{ ...inp, width: "100%", boxSizing: "border-box", marginTop: 8, fontSize: FS.body, marginBottom: 0 }} />
          )}
          {when === "class" && <p style={{ margin: "6px 0 0", fontSize: FS.tag, ...SUB_LABEL }}>고른 학원에 가는 날마다 보여요</p>}
          <div style={{ height: 18 }} />
        </>)}
        {isM && (
          <p style={{ margin: "12px 0 18px", fontSize: FS.tag, ...SUB_LABEL, color: C.red, lineHeight: 1.5 }}>
            * {dateLabel}만 적용돼요. 다른 날·반복 설정은 [미션 관리] 탭에서 관리해요
          </p>
        )}
        <button onClick={onClose} style={{ width: "100%", padding: 14, borderRadius: RAD.md, border: "none", background: th?.grad || main, color: "#fff",
          fontSize: FS.title, fontWeight: FW.bold, cursor: "pointer", fontFamily: "inherit" }}>완료</button>
      </div>
    </div>
  );
}
