/* ════════════════════════════════════════════════════════════════════════
   MonthGrid — 캘린더 '월간' 달력 (사용자 요청 2026-12-26, 휴대폰 달력 위젯처럼)
   ────────────────────────────────────────────────────────────────────────
   흔한 달력 구성만 따르고 세부는 미션팡 것으로 (글꼴 Pretendard · 미션팡 보라 · 학원색):
     · 7칸 격자, 주마다 얇은 가로선, 지난달·다음달 날짜는 흐리게
     · 일요일·공휴일 빨강 / 토요일 파랑
     · 칸 안에 일정 글자 — 왼쪽 색 막대 한 줄짜리(결석·보충·학원비·메모),
       색 칠한 띠(공휴일·방학·휴원 — 이어지는 날은 띠만 이어 붙는다)
     · 오늘은 칸 테두리 + 숫자 진한 네모, 고른 날은 연보라 바탕
     · 숫자 아래 작은 학원색 점 — 그날 가는 학원 (예전 달력 그대로)
   그리기만 한다 — 저장 키는 건드리지 않는다.
   ════════════════════════════════════════════════════════════════════════ */
import { hasFeeSetup, feeActiveIn } from "../../data/feeCalc.js";
import { getDayPlan, feeDueDay } from "../../data/sampleData.js";
import { getHolidayName } from "../../data/characters.js";

const SANS = "-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Pretendard','Noto Sans KR','Malgun Gothic',sans-serif";
const RED = "#E5484D", BLUE = "#3E7BE0", INK = "#1F2024", LINE = "#E8E9ED";
const DAYS = ["일", "월", "화", "수", "목", "금", "토"];
const pad = (n) => String(n).padStart(2, "0");
const ds = (y, m, d) => { const x = new Date(y, m, d); return `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`; };
const hex = (c) => { const v = String(c || "#9CA3AF").replace("#", ""); const n = parseInt(v.length === 3 ? v.split("").map(x => x + x).join("") : v, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const tint = (c, w) => "#" + hex(c).map(x => Math.round(x + (255 - x) * w).toString(16).padStart(2, "0")).join("");
const shade = (c, k) => "#" + hex(c).map(x => Math.round(x * (1 - k)).toString(16).padStart(2, "0")).join("");

export default function MonthGrid({ year, month, todayStr, selStr, onPick, childId, curAc = [], curAbs = [],
  isVacationDay = () => false, isHolidayRestDay = () => false, getMemosForDate, getEventsForDate, onEventTap, acKindLabel = (a) => a.name, th, dayOk = () => true }) {
  const first = new Date(year, month, 1).getDay();
  const last = new Date(year, month + 1, 0).getDate();
  const cells = Math.ceil((first + last) / 7) * 7;
  const acName = (id) => { const a = curAc.find(x => String(x.id) === String(id)); return a ? acKindLabel(a) : ""; };

  /* 그날 칸에 쓸 것들 */
  const vacSig = (s) => {
    const on = curAc.filter(a => isVacationDay(childId, a.id, s));
    if (!on.length) return null;
    const rest = on.every(a => isHolidayRestDay(childId, a.id, s));
    return { rest, list: on, key: (rest ? "r" : "v") + on.map(a => a.id).join(",") };
  };
  const itemsOf = (s, dow) => {
    const out = [];
    const hol = getHolidayName(s);
    if (hol) out.push({ k: "hol", block: true, bg: "#FBE3E5", tx: "#B4232A", text: hol });
    const v = vacSig(s);
    if (v) {
      const [py, pm, pd] = s.split("-").map(Number);
      const prev = vacSig(ds(py, pm - 1, pd - 1));
      const start = !prev || prev.key !== v.key || dow === 0;
      const c = v.list.length === 1 ? v.list[0].color : "#F2B705";
      const label = v.rest ? "휴원" : "방학";
      out.push({ k: "vac", block: true, bg: tint(c, 0.78), tx: shade(c, 0.35),
        text: start ? (v.list.length === 1 ? `${acKindLabel(v.list[0])} ${label}` : `${label} ${v.list.length}곳`) : "" });
    }
    curAbs.filter(a => a.date === s).forEach(a => out.push({ k: "abs" + a.id, bar: RED, text: `${acName(a.academyId)} 결석` }));
    curAbs.filter(a => a.makeupDate === s).forEach(a => out.push({ k: "mk" + a.id, bar: "#F08C00", text: `${acName(a.academyId)} 보충${a.makeupDone ? " ✓" : ""}` }));
    const [yy, mm, dd] = s.split("-").map(Number);
    curAc.filter(a => hasFeeSetup(a) && feeActiveIn(a, yy, mm) && feeDueDay(a, yy, mm - 1) === dd).forEach(a => out.push({ k: "fee" + a.id, bar: BLUE, text: `${acKindLabel(a)} 학원비` }));
    /* [사용자 확정 2026-12-27] ＋ 로 만든 일정은 구글 캘린더처럼 — 하루 종일·기간 = 색 칠한 띠(흰 글씨), 시간 있는 일정 = 색 점 + 시각 + 제목.
       메모 관리로 넣은 메모는 하나하나 늘어놓지 않고 '메모 N개' 한 줄로 */
    const evs = getEventsForDate ? getEventsForDate(s) : [];   // 캘린더 ＋ 로 넣은 일정 (v6_events)
    const plain = getMemosForDate ? getMemosForDate(s) : [];   // 메모 관리 메모
    const title = (m) => String(m.text || "").split("\n")[0];
    const prevOf = (x) => { const t = new Date(x.replace(/-/g, "/")); t.setDate(t.getDate() - 1); return ds(t.getFullYear(), t.getMonth(), t.getDate()); };
    const allDayEv = evs.filter(m => m.allDay !== false), timedEv = evs.filter(m => m.allDay === false)
      .sort((a, b) => String(a.time || "").localeCompare(String(b.time || "")));
    allDayEv.forEach((m, i) => {
      const cont = m.repeat === "dates" && (m.dates || []).includes(prevOf(s)) && dow !== 0;   // 기간 일정 — 이어지는 날은 글자 없이 띠만
      out.splice(out.findIndex(x => !x.block) < 0 ? out.length : out.findIndex(x => !x.block), 0,
        { k: "evd" + i + m.id, block: true, ev: true, evObj: m, bg: m.color || "#7E62D3", tx: "#fff", text: cont ? "" : title(m) });
    });
    timedEv.forEach((m, i) => out.push({ k: "evt" + i + m.id, evObj: m, dot: m.color || "#7E62D3", text: `${m.time ? m.time.replace(/^0/, "") + " " : ""}${title(m)}` }));
    /* [사용자 요청 2026-12-27] '메모 N개'는 달력에 너무 반복돼서 그리지 않는다 (메모는 선택한 날짜 카드에서) */
    void plain;
    return out;
  };

  const rows = [];
  for (let r = 0; r < cells / 7; r++) {
    const row = [];
    for (let c = 0; c < 7; c++) {
      const idx = r * 7 + c, day = idx - first + 1;
      const s = ds(year, month, day);
      const inMonth = day >= 1 && day <= last;
      const d = new Date(year, month, day);
      const dn = DAYS[d.getDay()];
      const hol = getHolidayName(s);
      /* [사용자 요청 2026-12-27] 요일 제한 — 고르지 않은 요일 칸은 일정 없는 날처럼 (공휴일 이름만) */
      const ok = inMonth && dayOk(s);
      const items = ok ? itemsOf(s, c) : (inMonth && hol ? [{ k: "hol", block: true, bg: "#FBE3E5", tx: "#B4232A", text: hol }] : []);
      const dots = ok ? [...getDayPlan(curAc, curAbs, s, dn, (acId) => isVacationDay(childId, acId, s)).filter(a => !a._absent)
        .reduce((m, a) => m.set(String(a.id), a), new Map()).values()] : [];
      const isToday = s === todayStr, isSel = inMonth && s === selStr;
      const numColor = !inMonth ? "#C9CCD2" : (hol || c === 0) ? RED : c === 6 ? BLUE : INK;
      const MAX = 3, shown = items.slice(0, MAX), more = items.length - shown.length;
      row.push(
        <div key={s} onClick={ok ? () => onPick(s) : undefined} role={ok ? "button" : undefined} aria-label={ok ? `${d.getMonth() + 1}월 ${d.getDate()}일` : undefined}
          aria-disabled={inMonth && !ok ? true : undefined}
          style={{ minWidth: 0, minHeight: 84, padding: "5px 0 4px", cursor: ok ? "pointer" : "default", position: "relative",
            background: isSel && !isToday ? "#F1EDFB" : "transparent", borderRadius: 8,
            boxShadow: isToday && (ok || !inMonth) ? "inset 0 0 0 1.5px #6B6F78" : "none" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 2 }}>
            <span style={{ minWidth: 22, height: 22, padding: "0 3px", boxSizing: "border-box", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center",
              /* [2026-12-27] 고를 수 없는 요일(요일 제한) — 숫자를 연하게 */
              background: isToday && (ok || !inMonth) ? "#1F2024" : "transparent", color: isToday && (ok || !inMonth) ? "#fff" : inMonth && !ok ? "#D3D6DC" : numColor,
              fontSize: "14.6px", fontWeight: isToday ? 700 : 500, fontVariantNumeric: "tabular-nums" }}>{d.getDate()}</span>
          </div>
          {dots.length > 0 && (
            <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 2, margin: "0 2px 3px" }}>
              {dots.map(a => <span key={a.id} aria-hidden="true" style={{ width: 4.5, height: 4.5, borderRadius: "50%", background: a.color || (th && th.main) }} />)}
            </div>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {shown.map(it0 => { const it = it0;
              /* [사용자 요청 2026-12-27] 일정을 누르면 그 일정 창(수정·삭제)을 연다 */
              const tap = onEventTap && it.evObj ? { role: "button", "aria-label": `일정: ${it.evObj.text}`, onClick: (e) => { e.stopPropagation(); onEventTap(it.evObj, s); } } : {};
              const el = it.dot ? (
              /* 시간 있는 일정 — 색 점 · 시각 · 제목 (한 줄) */
              <span key={it.k} {...tap} style={{ display: "flex", alignItems: "center", gap: 2.5, margin: "0 2px", minWidth: 0 }}>
                <span aria-hidden="true" style={{ flexShrink: 0, width: 5, height: 5, borderRadius: "50%", background: it.dot }} />
                <span style={{ minWidth: 0, fontSize: "10.2px", lineHeight: "13px", color: "#3A3C42", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "clip" }}>{it.text}</span>
              </span>
            ) : it.block ? (
              <span key={it.k} {...tap} style={{ display: "block", height: 15, lineHeight: "15px", background: it.bg, color: it.tx, fontSize: "10.2px", fontWeight: 500,
                padding: "0 3px", margin: "0 -0.5px", borderRadius: it.ev ? 3 : 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "clip" }}>{it.text || "\u00a0"}</span>
            ) : (
              <span key={it.k} style={{ display: "flex", alignItems: "stretch", gap: 3, margin: "0 2px", minWidth: 0 }}>
                <span aria-hidden="true" style={{ flexShrink: 0, width: 2.5, borderRadius: 2, background: it.bar }} />
                <span style={{ minWidth: 0, fontSize: "10.2px", lineHeight: "13px", color: "#3A3C42", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", wordBreak: "break-all" }}>{it.text}</span>
              </span>
            ); return el; })}
            {more > 0 && <span style={{ fontSize: "9.6px", color: "#9A9EA6", textAlign: "center" }}>+{more}</span>}
          </div>
        </div>
      );
    }
    rows.push(<div key={r} style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0,1fr))", borderTop: `1px solid ${LINE}`, padding: "2px 0" }}>{row}</div>);
  }

  return (
    <div style={{ fontFamily: SANS }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0,1fr))", textAlign: "center", padding: "6px 0 8px" }}>
        {DAYS.map((d, i) => <span key={d} style={{ fontSize: "13.2px", fontWeight: 500, color: i === 0 ? RED : i === 6 ? BLUE : "#3A3C42" }}>{d}</span>)}
      </div>
      {rows}
    </div>
  );
}
