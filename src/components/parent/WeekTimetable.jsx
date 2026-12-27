/* ════════════════════════════════════════════════════════════════════════
   WeekTimetable — 주간 캘린더 시간표형 (사용자 요청 2026-12-27)
   · 요일 칸: 기본 월~금 5칸, 그 주 토·일에 수업·보충이 있으면 월~일 7칸
   · 시간축: 기본 13~20시(더 이르거나 늦은 일정이 있으면 넓힘), 시작·끝이 없는 긴 중간 구간(2시간 이상)은 26px로 접고 ⋮
   · 3시간 이상 정규 일정(어린이집·학교 등)은 연한 틴트 + 테두리로 톤다운
   · 시각이 없거나 00:00 인 수업, 시각 없는 보충은 맨 위 '시간 미정' 줄에 칩으로
   · 정규 수업 = 학원 색 블록, 보충 = 연한 바탕 + 점선, 결석·휴원·방학 = 연회색 + 작은 상태 글자
   · 오늘 칸 연한 테마색 바탕 + 현재 시각 빨간 선(1분마다)
   · 어디를 눌러도 pickWeekDay(그 날짜) — 아래 '선택한 날짜' 카드가 그날로
   데이터·저장은 건드리지 않는다 — CalendarTab 이 넘겨 주는 헬퍼만 쓴다.
   ════════════════════════════════════════════════════════════════════════ */
import { useEffect, useState } from "react";

const HOUR_H = 68;                         // 1시간 높이 — [사용자 요청 2026-12-27] 위아래로 길게(과목·시간 다 보이게)
const FOLD_H = 26;                         // [사용자 요청 2026-12-27] 아무 시작·끝도 없는 긴 중간 구간(2시간 이상)은 이 높이로 접는다
const LONG_MIN = 180;                      // 3시간 이상 정규 일정(어린이집·학교 등)은 연한 톤
const TIME_COL = 34;                       // 왼쪽 시각 칸 폭
const RED = "#E74C3C", BLUE = "#3498DB";
const OFF_BG = "#F1F5F9", OFF_TX = "#94A3B8";

const toMin = (t) => { const m = /^(\d{1,2}):(\d{2})/.exec(t || ""); return m ? Number(m[1]) * 60 + Number(m[2]) : null; };
const fmt = (min) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

/* 같은 날 겹치는 블록 — 겹치는 묶음마다 칸을 나눠 나란히 (1/N) */
function layoutDay(blocks) {
  const sorted = [...blocks].sort((a, b) => a.start - b.start || b.end - a.end);
  const out = []; let group = [], groupEnd = -1;
  const flush = () => {
    const cols = [];
    group.forEach(b => { let c = cols.findIndex(end => end <= b.start); if (c < 0) { c = cols.length; cols.push(0); } cols[c] = b.end; b.col = c; });
    group.forEach(b => { b.cols = cols.length; out.push(b); });
    group = []; groupEnd = -1;
  };
  sorted.forEach(b => { if (group.length && b.start >= groupEnd) flush(); group.push(b); groupEnd = Math.max(groupEnd, b.end); });
  if (group.length) flush();
  return out;
}

export default function WeekTimetable({ weekMon, weekDays, byDay, addDays, childId, curAc = [], curAbs = [], getHolidayName, feeDueDay,
  getMemosForDate, getEventsForDate, isVacationDay, isHolidayRestDay, acKindLabel, pickWeekDay, effSelDate, TODAY, th, markColors = {}, dayOk = () => true }) {
  const main = th?.main || "#7E62D3";
  const [now, setNow] = useState(() => new Date());
  /* 현재 시각 선 — 다음 정각 분에 맞춰 1분마다 (최대 59초 늦던 것 보정) */
  useEffect(() => {
    let iv = null;
    const to = setTimeout(() => { setNow(new Date()); iv = setInterval(() => setNow(new Date()), 60000); }, 60000 - (Date.now() % 60000) + 50);
    return () => { clearTimeout(to); if (iv) clearInterval(iv); };
  }, []);

  /* 요일마다 블록·미정 칩·머리 점 만들기 */
  const days = weekDays.map((day, i) => {
    const date = addDays(weekMon, i);
    const ok = dayOk(date);   // [사용자 요청 2026-12-27] 요일 제한 — 고르지 않은 요일은 막힌 티 없이 빈 날처럼
    const items = ok ? (byDay[day] || []) : [];
    const absOn = curAbs.filter(x => x.date === date);
    const mkOn = ok ? curAbs.filter(x => x.makeupDate === date) : [];
    const ids = new Set(items.map(it => String(it.id)));
    const blocks = [], untimed = [];
    items.forEach(ac => {
      const vac = isVacationDay(childId, ac.id, date);
      const off = absOn.some(x => String(x.academyId) === String(ac.id)) ? "결석"
        : vac ? (isHolidayRestDay(childId, ac.id, date) ? "휴원" : "방학") : null;
      const s = toMin(ac.classTime);
      const b = { key: `c${ac.id}`, ac, kind: "class", off, label: acKindLabel(ac) };
      if (s == null || s === 0) { untimed.push(b); return; }
      blocks.push({ ...b, start: s, end: Math.min(24 * 60, s + (Number(ac.duration) > 0 ? Number(ac.duration) : 60)) });   // 자정 넘는 수업은 24:00에서 자른다
    });
    /* 보충 — 정규 수업이 없는 학원의 보충만 따로 블록(정규 수업이 있는 날의 보충은 기존 주간처럼 그 수업에 붙는 표시라 블록을 겹쳐 그리지 않는다) */
    mkOn.filter(x => !ids.has(String(x.academyId))).forEach(x => {
      const ac = curAc.find(a => String(a.id) === String(x.academyId)); if (!ac) return;
      const s = toMin(x.makeupStart);
      const b = { key: `m${x.id}`, ac, kind: "makeup", off: null, label: acKindLabel(ac), done: !!x.makeupDone };
      if (s == null) { untimed.push(b); return; }
      const e = toMin(x.makeupEnd);
      blocks.push({ ...b, start: s, end: Math.min(24 * 60, e && e > s ? e : s + (Number(ac.duration) > 0 ? Number(ac.duration) : 60)) });
    });
    const [y, m, d] = date.split("-").map(Number);
    const hol = getHolidayName(date);
    const dots = [];
    if (hol) dots.push(RED);
    if (ok && curAc.some(a => Number(a.fee || 0) > 0 && feeDueDay(a, y, m - 1) === d)) dots.push(markColors.fee || "#3B82F6");
    if (ok && (getMemosForDate ? getMemosForDate(date) : []).length) dots.push(markColors.memo || "#D97706");
    (ok && getEventsForDate ? getEventsForDate(date) : []).slice(0, 2).forEach(ev => dots.push(ev.color || "#7E62D3"));
    return { day, date, d, hol, ok, blocks: layoutDay(blocks), untimed, dots, weekend: i >= 5 };
  });

  /* 토·일에 수업·보충이 있을 때만 7칸 */
  const showWeekend = days.slice(5).some(x => x.blocks.length || x.untimed.length);
  const cols = showWeekend ? days : days.slice(0, 5);

  /* 시간축 압축 */
  const all = cols.flatMap(x => x.blocks);
  const empty = all.length === 0;
  /* [사용자 요청 2026-12-27] 기본 13~20시 — 그보다 이르거나 늦은 일정이 있을 때만 넓힌다 */
  const h0 = empty ? 13 : Math.min(13, Math.floor(Math.min(...all.map(b => b.start)) / 60));
  const h1 = empty ? 20 : Math.max(20, Math.ceil(Math.max(...all.map(b => b.end)) / 60));
  /* ── 중간 구간 접기 — 1시간 슬롯마다 '접기 가능'(어느 요일에도 그 안에서 시작·끝나는 블록이 없고,
        긴 일정이 지나가는 중간) 이면 연속 2시간 이상을 FOLD_H 한 줄로. 시작·끝이 든 칸은 열려 있어 시각이 보인다. */
  const timed = cols.flatMap(x => x.blocks);
  const foldable = (t) => !timed.some(b => (b.start >= t && b.start < t + 60) || (b.end > t && b.end <= t + 60))
    && timed.some(b => b.start < t && b.end > t + 60);
  const segs = [];
  { let y = 0, hh = h0;
    while (hh < h1) {
      let k = hh; while (k < h1 && foldable(k * 60)) k++;
      if (k - hh >= 2) { segs.push({ start: hh * 60, end: k * 60, fold: true, y, h: FOLD_H }); y += FOLD_H; hh = k; }
      else { segs.push({ start: hh * 60, end: hh * 60 + 60, fold: false, y, h: HOUR_H }); y += HOUR_H; hh++; }
    } }
  const minToY = (min) => {
    const sg = segs.find(g => min >= g.start && min < g.end) || (min >= h1 * 60 ? segs[segs.length - 1] : segs[0]);
    return sg.y + Math.max(0, Math.min(1, (min - sg.start) / (sg.end - sg.start))) * sg.h;
  };
  const gridH = segs.reduce((a, g) => a + g.h, 0);
  const hasUntimed = cols.some(x => x.untimed.length);

  const nowMin = now.getHours() * 60 + now.getMinutes();
  const todayIdx = cols.findIndex(x => x.date === TODAY);
  const showNow = todayIdx >= 0 && cols[todayIdx].ok && nowMin >= h0 * 60 && nowMin <= h1 * 60;

  const colStyle = (x) => ({ flex: 1, minWidth: 0, position: "relative", cursor: x.ok ? "pointer" : "default",
    background: x.date === TODAY && x.ok ? `${main}0D` : "transparent" });   // 정하지 않은 요일도 빗금 없이 — 그냥 빈 날처럼
  const dayColor = (x) => (x.hol || x.day === "일") ? RED : x.day === "토" ? BLUE : "#1F2024";

  const Chip = ({ b }) => {
    const off = !!b.off, mk = b.kind === "makeup";
    return (
      <span style={{ display: "block", margin: "0 1.5px 2px", padding: "1px 3px", borderRadius: 5, fontSize: "9.6px", fontWeight: 600, lineHeight: "13px",
        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "clip", textAlign: "center",
        background: off ? OFF_BG : mk ? `${b.ac.color}18` : b.ac.color, color: off ? OFF_TX : mk ? b.ac.color : "#fff",
        border: mk ? `1px dashed ${b.ac.color}` : "1px solid transparent" }}>{b.label}{off ? ` ${b.off}` : ""}</span>
    );
  };

  return (
    <div style={{ userSelect: "none" }}>
      {/* 요일 머리 */}
      <div style={{ display: "flex", paddingLeft: TIME_COL, borderBottom: "1px solid #ECEEF2" }}>
        {cols.map(x => {
          const sel = x.date === effSelDate;
          return (
            <div key={x.date} onClick={x.ok ? () => pickWeekDay(x.date) : undefined} role={x.ok ? "button" : undefined} aria-disabled={x.ok ? undefined : true}
              aria-label={`${x.d}일 ${x.day}요일`} aria-pressed={x.ok ? sel : undefined}
              style={{ ...colStyle(x), textAlign: "center", padding: "2px 0 6px", borderRadius: "10px 10px 0 0" }}>
              <div style={{ fontSize: "11.2px", fontWeight: 500, color: x.ok ? dayColor(x) : "#D3D6DC", opacity: 0.85 }}>{x.day}</div>
              <div style={{ margin: "2px auto 0", width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                background: sel ? main : "transparent", color: sel ? "#fff" : x.ok ? dayColor(x) : "#D3D6DC", fontSize: "16.2px", fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{x.d}</div>
              <div style={{ height: 6, marginTop: 2, display: "flex", justifyContent: "center", gap: 2 }}>
                {x.dots.slice(0, 4).map((c, i) => <span key={i} aria-hidden="true" style={{ width: 4.5, height: 4.5, borderRadius: "50%", background: c }} />)}
              </div>
            </div>
          );
        })}
      </div>

      {/* 시간 미정 줄 */}
      {hasUntimed && (
        <div style={{ display: "flex", alignItems: "flex-start", borderBottom: "1px solid #ECEEF2", padding: "4px 0 2px" }}>
          <span style={{ width: TIME_COL, flexShrink: 0, fontSize: "9.2px", color: "#9AA0AA", lineHeight: "12px", paddingTop: 1 }}>시간<br />미정</span>
          {cols.map(x => (
            <div key={x.date} onClick={x.ok ? () => pickWeekDay(x.date) : undefined} style={colStyle(x)}>
              {x.untimed.map(b => <Chip key={b.key} b={b} />)}
            </div>
          ))}
        </div>
      )}

      {/* 시간 그리드 */}
      <div style={{ position: "relative", display: "flex", height: gridH + 8, paddingTop: 8 }}>
        {/* 시각 칸 */}
        <div style={{ width: TIME_COL, flexShrink: 0, position: "relative" }}>
          {segs.map((g, i) => g.fold
            ? <span key={i} aria-hidden="true" style={{ position: "absolute", top: g.y + g.h / 2 - 7, left: 12, fontSize: "9.8px", lineHeight: "14px", color: "#B8BDC7" }}>⋮</span>
            : <span key={i} style={{ position: "absolute", top: g.y - 6, left: 0, fontSize: "9.8px", color: "#9AA0AA", fontVariantNumeric: "tabular-nums" }}>{fmt(g.start)}</span>)}
          {!segs[segs.length - 1].fold && <span style={{ position: "absolute", top: gridH - 6, left: 0, fontSize: "9.8px", color: "#9AA0AA", fontVariantNumeric: "tabular-nums" }}>{fmt(h1 * 60)}</span>}
        </div>
        {/* 가로 눈금 — 정각 실선, 30분 점선 */}
        <div aria-hidden="true" style={{ position: "absolute", left: TIME_COL, right: 0, top: 8, height: gridH, pointerEvents: "none" }}>
          {segs.map((g, i) => g.fold
            ? <div key={i} style={{ position: "absolute", left: 0, right: 0, top: g.y, height: g.h, boxSizing: "border-box", background: "#FAFBFD", borderTop: "1px dashed #E2E5EC", borderBottom: "1px dashed #E2E5EC" }} />
            : <div key={i}>
                {!(i > 0 && segs[i - 1].fold) && <div style={{ position: "absolute", left: 0, right: 0, top: g.y, borderTop: "1px solid #ECEEF2" }} />}
                <div style={{ position: "absolute", left: 0, right: 0, top: g.y + g.h / 2, borderTop: "1px dashed #F2F3F6" }} />
              </div>)}
          {!segs[segs.length - 1].fold && <div style={{ position: "absolute", left: 0, right: 0, top: gridH, borderTop: "1px solid #ECEEF2" }} />}
        </div>
        {/* 요일 칸 */}
        {cols.map((x, ci) => (
          <div key={x.date} onClick={x.ok ? () => pickWeekDay(x.date) : undefined} role={x.ok ? "button" : undefined} aria-label={`${x.d}일 시간표`}
            style={{ ...colStyle(x), height: gridH, borderLeft: ci ? "1px solid #F4F5F8" : "none" }}>
            {x.blocks.map(b => {
              const top = minToY(b.start), h = Math.max(16, minToY(b.end) - minToY(b.start) - 2);
              const w = 100 / b.cols, off = !!b.off, mk = b.kind === "makeup";
              const isLong = (b.end - b.start) >= LONG_MIN, soft = isLong && !off && !mk;   // 3시간 이상 정규 일정 = 연한 톤
              const folds = isLong ? segs.filter(g => g.fold && g.start >= b.start && g.end <= b.end) : [];
              const long4 = String(b.label || "").length >= 4;
              return (
                <div key={b.key} title={`${b.label} ${fmt(b.start)}~${fmt(b.end)}${b.off ? ` (${b.off})` : mk ? " (보충)" : ""}`}
                  style={{ position: "absolute", top: top + 1, height: h, left: `calc(${w * b.col}% + 1.5px)`, width: `calc(${w}% - 3px)`, boxSizing: "border-box",
                    borderRadius: 7, padding: "3px 2px 2px", overflow: "hidden",
                    background: off ? OFF_BG : mk ? `${b.ac.color}18` : soft ? `${b.ac.color}1C` : b.ac.color,
                    border: mk ? `1px dashed ${b.ac.color}` : soft ? `1px solid ${b.ac.color}4D` : "none",
                    color: off ? OFF_TX : (mk || soft) ? b.ac.color : "#fff" }}>
                  {/* 접힌 구간을 지나는 긴 일정 — 그 자리 가운데 작은 ⋮ (줄여진 구간 표시) */}
                  {folds.map(g => <span key={g.start} aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: g.y + g.h / 2 - top - 1 - 7, textAlign: "center", fontSize: "10px", lineHeight: "14px", opacity: 0.45 }}>⋮</span>)}
                  {(off || mk) && h >= 30 && (b.end - b.start) < 40 && <span style={{ position: "absolute", top: 2, right: 3, fontSize: "8.6px", fontWeight: 600, color: off ? OFF_TX : undefined }}>{off ? b.off : b.done ? "보충✓" : "보충"}</span>}
                  <div style={{ fontSize: long4 ? "10.2px" : "11.2px", letterSpacing: long4 ? "-0.3px" : undefined, fontWeight: 700, lineHeight: "14px", wordBreak: "keep-all", overflowWrap: "anywhere", marginTop: (off || mk) && h >= 30 && (b.end - b.start) < 40 ? 9 : 0,
                    /* [사용자 요청 2026-12-27] 40분 이상 수업은 3줄 — 이름 한 줄 + '시작~' + '끝 (결석·휴원·보충)' */
                    ...((b.end - b.start) >= 40 ? { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "clip" } : {}),
                    ...(h < 30 ? { whiteSpace: "nowrap" } : {}) }}>{b.label}{(off || mk) && h < 30 && <span style={{ fontSize: "8.6px", fontWeight: 600, marginLeft: 2 }}>{off ? b.off : "보충"}</span>}</div>
                  {/* 자리가 넉넉하면 끝나는 시각까지 '10:00~10:40', 좁으면 시작 시각만 */}
                  {h >= 30 && <div style={{ fontSize: "9.4px", fontWeight: 500, opacity: 0.9, marginTop: 1, lineHeight: "12px", fontVariantNumeric: "tabular-nums", wordBreak: "keep-all", overflowWrap: "normal" }}>
                    {(b.end - b.start) >= 40 ? <>{fmt(b.start)}~<wbr /><span style={{ whiteSpace: "nowrap" }}>{fmt(b.end)}</span></> : fmt(b.start)}</div>}
                  {/* 40분 이상 결석·휴원·보충 — 자리가 있으면 시간 아래 한 줄 더 (좁으면 회색·점선 모양으로만) */}
                  {(off || mk) && (b.end - b.start) >= 40 && h >= 54 && <div style={{ fontSize: "8.6px", fontWeight: 700, lineHeight: "11px", marginTop: 1 }}>{off ? b.off : b.done ? "보충✓" : "보충"}</div>}
                </div>
              );
            })}
            {/* 현재 시각 선 — 오늘 칸 */}
            {showNow && ci === todayIdx && (
              <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: minToY(nowMin), height: 0, borderTop: `1px solid ${RED}`, boxShadow: "0 0 0 0.75px rgba(255,255,255,0.85)", zIndex: 3, pointerEvents: "none" }}>
                <span style={{ position: "absolute", left: -3, top: -3.5, width: 6, height: 6, borderRadius: "50%", background: RED, boxShadow: "0 0 0 1px #fff" }} />
              </div>
            )}
          </div>
        ))}
        {empty && (
          <p style={{ position: "absolute", left: TIME_COL, right: 0, top: "42%", margin: 0, textAlign: "center", fontSize: "12.2px", color: "#9AA0AA", pointerEvents: "none" }}>이번 주에는 정해진 수업 시간이 없어요</p>
        )}
      </div>
    </div>
  );
}
