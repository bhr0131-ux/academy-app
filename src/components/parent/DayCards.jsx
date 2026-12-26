/* ════════════════════════════════════════════════════════════════════════
   DayCards — 엄마 홈 '일일' 화면의 카드 목록 (사용자 시안 2026-12-25)
   ────────────────────────────────────────────────────────────────────────
   [오늘의 메모] [보상] [알림] [내일 준비물] [학원 카드 …] [생활 미션]
   홈 화면과 공유 이미지가 이 컴포넌트 하나를 같이 그린다 — 공유 이미지는 늘 지금 홈 디자인 그대로.
     data : ParentHomeTab 의 buildDayData() 결과 (아래 모양)
     act  : 홈에서만 넘긴다 (누르면 체크·수정·이동). 공유 이미지에선 null → 그림만.

   시안 757px → 390 화면(×0.515) 수치:
     카드 흰 바탕 · 둥글기 16 · 카드 사이 13 · 안쪽 좌우 17
     머리 [색 점 21] 6 [제목 16.2px] [시간 11.2px] · 머리 줄 높이 48
     줄 [연한 학원색 알약 46×22 · 11.3px 학원색 글씨] 16 [내용 13.2px 검정] … [✓ 동그라미 23]
     줄 사이 연회색 선 · 줄 높이 48 (두 줄이면 늘어남)
   ════════════════════════════════════════════════════════════════════════ */
import { Fragment, useState } from "react";
import { C, RAD } from "../../data/tokens.js";
import HitArea from "./HitArea.jsx";
import { KidMark } from "./GlanceTable.jsx";

export const DAY_PAGE_BG = "#FAFBFD";
const SANS = "-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Pretendard','Noto Sans KR','Malgun Gothic',sans-serif";
const PURPLE = "#7E62D3";
const INK = "#111111";
const LINE = "#EEEFF2";
const GRAYTX = "#A3A8B2";
const STRIKE = { textDecoration: "line-through" };
/* [사용자 요청 2026-12-26] 한 것 — 검정 글씨에 검은 줄이 겹쳐 지저분했다 → 회색 글씨 + 연한 회색 줄 (준비물·미션·생활 미션·오늘만 준비물 모두) */
const DONE_STYLE = { color: "#8A8F99", textDecoration: "line-through", textDecorationColor: "#B8BDC7" };

/* 알약 색 — 시안: 학교 초록(#ECF7EF / #089F06) · 늘봄 노랑(#FFF8E5 / #D4AE01) · 피아노 파랑(#ECF6FF / #3271A4).
   학원색을 받아 같은 느낌(아주 연한 바탕 + 조금 진한 글씨)으로 만든다 */
const hex = (c) => { const m = String(c || "").replace("#", ""); const v = m.length === 3 ? m.split("").map(x => x + x).join("") : m;
  const n = parseInt(v || "9CA3AF", 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const toHex = (a) => "#" + a.map(x => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, "0")).join("");
const tint = (c, w) => toHex(hex(c).map(x => x + (255 - x) * w));
const shade = (c, k) => toHex(hex(c).map(x => x * (1 - k)));

const Dot = ({ color }) => <span aria-hidden="true" style={{ flexShrink: 0, width: 21, height: 21, borderRadius: "50%", background: color }} />;

/* [사용자 시안 2026-12-27] 카드 머리 그림 — public/assets/dayicons/*.webp (없는 학원은 예전처럼 색 점) */
const ICON = (k) => `assets/dayicons/${k}.webp`;
/* 학원 그림은 과목(종류)별 — data.academies[].icon (gameData 의 ACADEMY_KINDS img) */
const Ico = ({ src, color }) => src
  ? <img src={src} alt="" aria-hidden="true" draggable={false} style={{ flexShrink: 0, width: 25, height: 25, objectFit: "contain", margin: "0 0 0 -2px" }} />
  : <Dot color={color} />;

/* ✓ 동그라미 — 한 것: 보라 테두리 + 보라 체크 · 아직: 연회색 */
function Check({ on, onClick, label }) {
  const col = on ? PURPLE : "#D9DCE3";
  const svg = (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10.6" stroke={col} strokeWidth="1.7" />
      <path d="M7.4 12.3l3.1 3.1 6.1-6.3" stroke={col} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  if (!onClick) return <span style={{ flexShrink: 0, display: "flex" }}>{svg}</span>;
  return (
    <button type="button" onClick={e => { e.stopPropagation(); onClick(); }} aria-label={label} aria-pressed={!!on} className="jelly-tap"
      style={{ flexShrink: 0, position: "relative", border: "none", background: "none", padding: 0, display: "flex", cursor: "pointer" }}>
      {svg}<HitArea />
    </button>
  );
}

const cardStyle = { background: "#fff", borderRadius: 16, marginBottom: 13, padding: "0 17px", boxShadow: "0 2px 10px rgba(40,50,90,0.05)", fontFamily: SANS };

/* 카드 머리 — [점] [제목] [시간] … [오른쪽] */
function Head({ color, icon, title, time, timeColor, right, onClick }) {
  const inner = (<>
    <Ico src={icon} color={color} />
    <span style={{ marginLeft: 6, display: "flex", alignItems: "baseline", gap: 7, minWidth: 0, flex: 1, whiteSpace: "nowrap", overflow: "hidden" }}>
      <span style={{ fontSize: "16.2px", fontWeight: 600, color: INK, letterSpacing: "-0.3px", overflow: "hidden", textOverflow: "ellipsis" }}>{title}</span>
      {time && <span style={{ flexShrink: 0, fontSize: "11.2px", fontWeight: 400, color: timeColor || "#3A3C42", fontVariantNumeric: "tabular-nums" }}>{time}</span>}
    </span>
    {right}
  </>);
  const st = { boxSizing: "border-box", display: "flex", alignItems: "center", minHeight: 48, paddingTop: 2 };
  return onClick
    ? <div role="button" tabIndex={0} onClick={onClick} className="jelly-tap" style={{ ...st, cursor: "pointer" }}>{inner}</div>
    : <div style={st}>{inner}</div>;
}

/* 한 줄 — [알약] [내용] … [오른쪽]. 줄 위에 연회색 선(첫 줄 제외) */
function Row({ pill, pillBg, pillTx, onPill, children, right, first, last }) {
  const P = pill && (onPill
    ? <button type="button" onClick={e => { e.stopPropagation(); onPill(); }} className="jelly-tap" aria-label={`${pill} 수정`}
        style={{ position: "relative", flexShrink: 0, width: 46, height: 22, borderRadius: 6, border: "none", background: pillBg, color: pillTx, fontFamily: "inherit",
          fontSize: "11.3px", fontWeight: 500, padding: 0, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>{pill}<HitArea /></button>
    : <span style={{ flexShrink: 0, width: 46, height: 22, borderRadius: 6, background: pillBg, color: pillTx, fontSize: "11.3px", fontWeight: 500,
        display: "flex", alignItems: "center", justifyContent: "center" }}>{pill}</span>);
  return (
    <div style={{ boxSizing: "border-box", display: "flex", alignItems: "center", gap: 16, minHeight: first ? 40 : 48, padding: first ? "2px 0 11px" : "11px 0", paddingBottom: last ? 14 : 11,
      borderTop: first ? "none" : `1px solid ${LINE}` }}>
      {P}
      <div style={{ flex: 1, minWidth: 0, fontSize: "13.2px", fontWeight: 400, color: INK, lineHeight: "21px", letterSpacing: "-0.2px", overflowWrap: "anywhere", wordBreak: "keep-all", whiteSpace: "pre-wrap" }}>{children}</div>
      {right}
    </div>
  );
}

/* 글자 버튼 — 누르면 바로 체크 (홈만) */
const Tap = ({ on, children, style, label }) => on
  ? <button type="button" onClick={e => { e.stopPropagation(); on(); }} aria-label={label} className="jelly-tap"
      style={{ display: "inline", border: "none", background: "none", padding: 0, margin: 0, font: "inherit", color: "inherit", cursor: "pointer", textAlign: "left", ...style }}>{children}</button>
  : <span style={style}>{children}</span>;

/* 줄 위 '⋯' 메뉴 (학원 카드 머리 오른쪽) */
function Menu({ items, onTap, label }) {
  const [open, setOpen] = useState(false);
  if (onTap) return (   // 바로 실행하는 ⋯ (오늘의 메모 · 생활 미션)
    <button type="button" onClick={e => { e.stopPropagation(); onTap(); }} aria-label={label} className="jelly-tap"
      style={{ position: "relative", flexShrink: 0, border: "none", background: "none", width: 26, height: 26, padding: 0, color: PURPLE, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" /></svg><HitArea />
    </button>);
  if (!items || !items.length) return null;
  return (
    <span style={{ position: "relative", display: "inline-flex", flexShrink: 0 }} onClick={e => e.stopPropagation()}>
      <button type="button" onClick={() => setOpen(v => !v)} aria-haspopup="menu" aria-expanded={open} aria-label="수정·출결 메뉴" className="jelly-tap"
        style={{ position: "relative", border: "none", background: "none", width: 26, height: 26, padding: 0, color: PURPLE, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" /></svg><HitArea />
      </button>
      {open && (<>
        <span onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 40 }} />
        <span role="menu" style={{ position: "absolute", right: 0, top: "calc(100% + 4px)", zIndex: 41, minWidth: 150, background: "#fff", border: `1px solid ${C.border}`,
          borderRadius: RAD.md, boxShadow: "0 8px 24px rgba(20,24,60,0.14)", padding: 4, display: "flex", flexDirection: "column" }}>
          {items.map(it => (
            <button key={it.k} role="menuitem" type="button" onClick={() => { setOpen(false); it.go(); }}
              style={{ display: "flex", alignItems: "center", minHeight: 40, padding: "0 12px", border: "none", borderRadius: RAD.sm, background: "transparent",
                cursor: "pointer", fontFamily: SANS, fontSize: "14.2px", fontWeight: 500, color: INK, textAlign: "left", whiteSpace: "nowrap" }}>{it.l}</button>
          ))}
        </span>
      </>)}
    </span>
  );
}

/* 한 줄짜리 카드 — [점] [이름] | [보라 값] … [✓] (보상 · 알림 · 내일 준비물) */
function LineCard({ title, icon, value, valueColor, onClick, check, checkOn }) {
  const body = (<>
    <Ico src={icon} color={PURPLE} />
    <span style={{ marginLeft: 6, fontSize: "16.2px", fontWeight: 600, color: INK, letterSpacing: "-0.3px", whiteSpace: "nowrap" }}>{title}</span>
    <span aria-hidden="true" style={{ flexShrink: 0, width: 1, height: 17, background: "#DCDDE2", margin: "0 12px" }} />
    <span style={{ flex: 1, minWidth: 0, fontSize: "13.2px", fontWeight: 500, color: valueColor || "#675BA7", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{value}</span>
    {check && <span style={{ marginLeft: 8 }}><Check on={checkOn} /></span>}
  </>);
  const st = { ...cardStyle, boxSizing: "border-box", display: "flex", alignItems: "center", minHeight: 48 };
  return onClick
    ? <div role="button" tabIndex={0} onClick={onClick} onKeyDown={e => { if (e.key === "Enter") onClick(); }} className="jelly-tap" style={{ ...st, cursor: "pointer" }}>{body}</div>
    : <div style={st}>{body}</div>;
}

export default function DayCards({ data = {}, act = null }) {
  const { events = [], memos = [], rewards = [], notices = [], tomorrow = [], academies = [], life = [], extraFees = [], isToday = true, emptyBox = null } = data;
  const live = !!act;
  const renderAc = (ac) => {
        /* [사용자 확정 2026-12-27] 알약 색은 늘 학원 등록에서 고른 색 (그림이 있어도) */
        const pillBg = tint(ac.color, 0.9), pillTx = shade(ac.color, 0.28);
        const rows = [];
        if (ac.shuttle) rows.push({ k: "shuttle", pill: "셔틀", body: ac.shuttle });
        if (ac.supplies.length) {
          const allOn = ac.supplies.every(s => s.on);
          rows.push({ k: "sup", pill: "준비물", onPill: live && act.editSupply ? () => act.editSupply(ac) : null,
            body: ac.supplies.map((s, i) => (
              <Fragment key={s.key}>{i > 0 ? ", " : ""}<Tap on={live && act.toggleSupply ? () => act.toggleSupply(ac, s.key) : null} label={`${s.label} ${s.on ? "챙김 취소" : "챙김"}`}
                style={s.on ? DONE_STYLE : undefined}>{s.label}{s.dayOnly && (isToday ? " (오늘만)" : " (이날만)")}</Tap></Fragment>)),
            right: <Check on={allOn} label={allOn ? "준비물 모두 챙김 취소" : "준비물 모두 챙김"} onClick={live && act.toggleAllSupplies ? () => act.toggleAllSupplies(ac, allOn) : null} /> });
        }
        if (ac.missions.length) rows.push({ k: "mis", pill: "미션", onPill: live && act.editMission ? () => act.editMission(ac) : null,
          body: <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>{ac.missions.map((m, i) => {
            const can = live && act.toggleQuest && !m.failed;
            const st = m.failed ? { color: GRAYTX, ...STRIKE } : m.done ? DONE_STYLE : undefined;
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, minHeight: 24 }}>
                <span style={{ flex: 1, minWidth: 0 }}><Tap on={can ? () => act.toggleQuest(m.raw, ac) : null} label={`${m.text} ${m.done ? "완료 취소" : "완료"}`} style={st}>{m.text}</Tap>{m.kid && <KidMark />}</span>
                <Check on={m.done} label={`${m.text} ${m.done ? "완료 취소" : "완료"}`} onClick={can ? () => act.toggleQuest(m.raw, ac) : null} />
              </div>);
          })}</div> });
        if (ac.vacRange) rows.push({ k: "vac", pill: ac.vacLabel || "방학", body: ac.vacRange });
        if (ac.fee) rows.push({ k: "fee", pill: "학원비", onPill: live && act.goFee ? () => act.goFee() : null,
          body: <>
            {ac.fee.amount > 0 && <span style={{ fontVariantNumeric: "tabular-nums" }}>{ac.fee.amount.toLocaleString()}원</span>}
            {ac.fee.amount > 0 && ac.fee.account && <span style={{ color: "#C9CCD2", margin: "0 8px" }}>|</span>}
            {ac.fee.account && <span>{ac.fee.account}</span>}
            {ac.fee.account && live && act.copy && (
              <button type="button" onClick={e => { e.stopPropagation(); act.copy(ac.fee.account); }} className="jelly-tap" aria-label="계좌 복사"
                style={{ position: "relative", marginLeft: 6, height: 17, padding: "0 6px", borderRadius: 999, border: "1px solid #DADCE0", background: "#fff", color: "#9A9EA6",
                  fontFamily: "inherit", fontSize: "10.2px", lineHeight: "15px", verticalAlign: "1px", cursor: "pointer" }}>복사<HitArea /></button>)}
            {!ac.fee.amount && !ac.fee.account && <>{isToday ? "오늘" : "이날"} 납부일</>}
          </> });
        if (ac.absentReason !== undefined && ac.absentReason !== null) rows.push({ k: "abs", pill: "결석", body: ac.absentReason || "결석" });
        if (ac.makeupNote) rows.push({ k: "mk", pill: "보충", body: ac.makeupNote });
        if (ac.memos.length) rows.push({ k: "memo", pill: "메모", onPill: live && act.goMemo ? () => act.goMemo(ac.id) : null, body: ac.memos.join("\n") });
        return (
          <div key={ac.key} style={{ ...cardStyle, paddingBottom: rows.length ? 0 : 2 }}>
            <Head color={ac.color} icon={ac.icon} title={ac.label} time={ac.time} timeColor={ac.timeColor} right={live && act.menu ? <Menu items={act.menu(ac)} /> : null} />
            {rows.map((r, i) => <Row key={r.k} first={i === 0} last={i === rows.length - 1} pill={r.pill} pillBg={pillBg} pillTx={pillTx} onPill={r.onPill} right={r.right}>{r.body}</Row>)}
          </div>
        );
  };
  return (
    <div style={{ fontFamily: SANS }}>
      {/* 오늘의 메모 — 학원에 딸리지 않은 그날 메모 */}
      {memos.length > 0 && (
        <div style={{ ...cardStyle, paddingBottom: 15 }} {...(live && act.goMemo ? { role: "button", tabIndex: 0, onClick: () => act.goMemo(), className: "jelly-tap" } : {})}>
          <Head color={PURPLE} icon={ICON("memo")} title={isToday ? "오늘의 메모" : "이 날의 메모"} right={live && act.goMemo ? <Menu onTap={() => act.goMemo()} label="메모 보기·추가" /> : null} />
          <div style={{ fontSize: "13.2px", fontWeight: 400, color: INK, lineHeight: "21px", letterSpacing: "-0.2px", whiteSpace: "pre-wrap", overflowWrap: "anywhere", wordBreak: "keep-all", marginTop: -4 }}>
            {/* [2026-12-26] 메모마다 따로 — 사이에 6px 숨 */}
            {memos.map((m, i) => <div key={i} style={{ marginTop: i ? 6 : 0 }}>{m}</div>)}
          </div>
        </div>
      )}
      {/* [사용자 확정 2026-12-27] 캘린더 일정 — 색 점 · 시각 · 제목 · 장소 (누르면 캘린더) */}
      {events.length > 0 && (
        <div style={{ ...cardStyle, paddingBottom: 13 }} {...(live && act.goCalendar ? { role: "button", tabIndex: 0, onClick: () => act.goCalendar(), className: "jelly-tap" } : {})}>
          <Head color={PURPLE} title={isToday ? "오늘 일정" : "이 날 일정"} />
          <div style={{ display: "flex", flexDirection: "column", gap: 7, marginTop: -4 }}>
            {events.map((e, i) => (
              <div key={i} style={{ display: "flex", alignItems: "baseline", gap: 8, fontSize: "13.2px", lineHeight: "20px", color: INK, letterSpacing: "-0.2px", minWidth: 0 }}>
                <span aria-hidden="true" style={{ flexShrink: 0, width: 8, height: 8, borderRadius: "50%", background: e.color, alignSelf: "center" }} />
                {e.time && <span style={{ flexShrink: 0, fontVariantNumeric: "tabular-nums", color: "#3A3C42" }}>{e.time}</span>}
                <span style={{ minWidth: 0, wordBreak: "keep-all", overflowWrap: "anywhere" }}>{e.text}{e.place && <span style={{ color: "#8A8F99" }}> · {e.place}</span>}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {rewards.length > 0 && <LineCard title="보상" icon={ICON("star")} value={rewards.join(", ")} onClick={live ? act.goReward : null} check checkOn={false} />}
      {notices.length > 0 && <LineCard title="알림" icon={ICON("bell")} valueColor={INK} value={notices.join(", ")} onClick={live ? act.goFamily : null} check checkOn={false} />}
      {extraFees.map((f, i) => <LineCard key={"fee" + i} title="학원비" value={`${f.label}${f.amount > 0 ? ` ${f.amount.toLocaleString()}원` : ""} · ${isToday ? "오늘" : "이날"} 납부일`} onClick={live ? act.goFee : null} />)}
      {/* [사용자 요청 2026-12-27] '내일 준비물' 카드는 뺐다 (data.tomorrow 는 그대로 두되 그리지 않는다) */}

      {emptyBox}

      {/* [사용자 요청 2026-12-27] 휴원(방학·공휴일 쉼) 학원 카드는 맨 아래로 — 생활 미션 뒤 */}
      {academies.filter(ac => !ac.closed).map(ac => renderAc(ac))}

      {/* 생활 미션 — 항목마다 한 줄 + ✓ */}
      <div style={{ ...cardStyle, paddingBottom: life.length ? 0 : 2 }}>
        <Head color={PURPLE} icon={ICON("heart")} title="생활 미션"
          right={live && act.editLife ? <Menu onTap={() => act.editLife()} label={life.length ? "생활 미션 수정" : "생활 미션 추가"} /> : null} />
        {life.map((m, i) => {
          const can = live && act.toggleQuest && !m.failed;
          const st = m.failed ? { color: GRAYTX, ...STRIKE } : m.done ? DONE_STYLE : undefined;
          return (
            <Row key={i} first={i === 0} last={i === life.length - 1}
              right={<Check on={m.done} label={`${m.text} ${m.done ? "완료 취소" : "완료"}`} onClick={can ? () => act.toggleQuest(m.raw, m.ac || null) : null} />}>
              <Tap on={can ? () => act.toggleQuest(m.raw, m.ac || null) : null} label={`${m.text} ${m.done ? "완료 취소" : "완료"}`} style={st}>{m.text}</Tap>{m.kid && <KidMark />}
            </Row>);
        })}
      </div>
      {academies.filter(ac => ac.closed).map(ac => renderAc(ac))}
    </div>
  );
}
