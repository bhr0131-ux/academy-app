/* ════════════════════════════════════════════════════════════════════════
   RegisteredAcademyList — 엄마용 홈 '전체 학원' 목록
   ────────────────────────────────────────────────────────────────────────
   [사용자 확정 2026-08-16] 홈의 '오늘 가는 학원' 자리에서 토글로 바꿔 보는 목록.
   생김새를 그쪽과 최대한 같게 맞춘다 — 접힌 줄도, 펼친 속도.
   [사용자 확정 2026-09-28] '등록 학원' → '전체 학원' 으로 이름이 바뀌었다.
   todayAcIds(그날 실제로 가는 학원 id 집합) · todayTag(짧은 날짜 표, 예: '오늘'·'9/30')를
   받으면 접힌 줄에 같은 표를 붙여 '오늘 가는 학원'과의 관계를 여기서도 보여 준다.

   접힌 줄  [종류(학원색)] [요일 시간범위] [오늘]                 ⌄
            '오늘 가는 학원'은 [종류][시간범위]인데, 여기는 날짜에 매이지 않으므로
            시간 앞에 요일을 붙인다 (매일 / 평일 / 주말 / 월·수·금).

   펼친 속  '오늘의 학원'과 같은 3단 + 나머지 등록 정보
            ① 🎹 학원 이름 · 40분 수업            ☎ 💬
            ② 🚌 08:30  아파트 정문
            ③ 준비물 [악보]      반복 숙제 [연습 20분]
            ④ 월 학원비 · 납부일 · 계좌 · 선생님 · 주소 · 연락처 · 비고 · 등록월
                                                    ✎ 수정

   ④의 표(Row)와 요일·일정 문구는 AcademyTab 것을 그대로 가져다 쓴다 —
   학원 탭과 홈이 다른 말을 쓰면 안 되기 때문이다.

   그리기만 하고 저장은 하지 않는다 — 추가·수정은 전부 위로 알린다.
   ════════════════════════════════════════════════════════════════════════ */

import { useState } from "react";
import { hasFeeSetup, feeTypeOf, feeLabel } from "../../data/feeCalc.js";
import { C, RAD, FW, FS, mixWhite, SOFT_BTN, SHADOW_PM } from "../../data/tokens.js";
import { getShuttleText, getShuttleArrive } from "../../data/sampleData.js";
import { TODAY } from "../../utils/dates.js";
import CareIcon from "./CareIcons.jsx";
import EmojiIcon from "../EmojiIcon.jsx";
import { dayGroupLabel, Row, RowAct } from "./AcademyTab.jsx";
import Chevron from "./Chevron.jsx";
import { getAcademyKindImg } from "../../data/gameData.jsx";

/* 학원 등록월 "YYYY-MM" → "2026년 3월" (형식이 아니면 빈 문자열) */
const enrolledText = (v) => /^\d{4}-\d{2}$/.test(v || "") ? `${v.slice(0, 4)}년 ${Number(v.slice(5, 7))}월` : "";
/* 다닌 기간 — 오늘 연·월 기준, 등록한 달이 1개월째. 12개월부터는 'N년 M개월째', 미래 월이면 빈 문자열 */
const enrolledPeriod = (v) => {
  if (!enrolledText(v)) return "";
  const ey = Number(v.slice(0, 4)), em = Number(v.slice(5, 7));
  const ty = Number(TODAY.slice(0, 4)), tm = Number(TODAY.slice(5, 7));
  const months = (ty - ey) * 12 + (tm - em) + 1;
  if (months < 1) return "";
  if (months < 12) return `${months}개월째`;
  const y = Math.floor(months / 12), m = months % 12;
  return m ? `${y}년 ${m}개월째` : `${y}년째`;
};

/* 홈 탭과 같은 중간 톤 — 보조 글자보다 진하고 본문보다 연하다 */
const SUBD = "#5F678C";
const chip = { fontSize: FS.sub, fontWeight: FW.normal, padding: "3px 9px", borderRadius: RAD.lg, lineHeight: 1.5 };

/* 시작~끝 시각 — '오늘의 학원'이 쓰는 계산과 같다 (시작 + 수업 길이) */
function timeRange(time, duration) {
  if (!time) return "";
  const [h, m] = String(time).split(":").map(Number);
  if (Number.isNaN(h)) return time;
  const t = h * 60 + m + Number(duration || 0);
  const end = `${String(Math.floor(t / 60) % 24).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
  return `${time}–${end}`;
}

/* 정렬 — 월요일부터. 같은 요일에 시작하면 이른 시간이 먼저.
   [사용자 확정 2026-08-16] '오늘의 학원'은 그날 시간순인데(getDayPlan 이 정렬한다),
   등록 학원은 날짜가 없으므로 '언제 가는 학원인가'를 주 초부터 늘어놓는다.
   요일마다 시간이 다른 학원은 그중 가장 이른 요일·시간을 기준으로 잡는다. */
const DAY_ORDER = ["월", "화", "수", "목", "금", "토", "일"];
function sortKey(ac) {
  const slots = ac.useCustomSchedule
    ? (ac.schedules || []).map(s => ({ day: s.day, time: s.time || ac.time }))
    : (ac.days || []).map(d => ({ day: d, time: ac.time }));
  const ranked = slots
    .map(s => ({ d: DAY_ORDER.indexOf(s.day), m: minutesOf(s.time) }))
    .filter(x => x.d >= 0)
    .sort((a, b) => a.d - b.d || a.m - b.m);
  return ranked[0] || { d: 99, m: 0 };   // 요일이 하나도 없는 학원은 맨 뒤
}
function minutesOf(t) {
  const [h, m] = String(t || "").split(":").map(Number);
  return Number.isNaN(h) ? 0 : h * 60 + (m || 0);
}

/* 셔틀도 같은 규칙으로 묶는다 (사용자 확정 2026-08-17).
   묶는 기준은 '시각 + 장소 + 메모'가 통째로 같은지 — 장소가 다르면 따로 보여야 한다.
     목 16:45 후문
     월화수금토일 16:00 아파트 정문
   줄 사이는 이른 시각이 위. 시각이 없는 줄(장소만 적은 경우)은 맨 뒤로 보낸다. */
function groupedShuttleRows(ac) {
  const byText = new Map();
  [...new Set((ac.shuttleSchedules || []).map(s => s.day))].forEach(d => {
    const text = getShuttleText(ac, d);
    if (!text) return;
    const arrive = getShuttleArrive(ac, d);   // 도착 시각이 다르면 따로 묶는다 (2026-12-09)
    const key = text + "\u0000" + arrive;
    if (!byText.has(key)) byText.set(key, []);
    byText.get(key).push(d);
  });
  return [...byText.entries()]
    .map(([key, days]) => {
      /* [버그 수정 2026-12-09] 묶는 열쇠를 '글 + 도착'으로 바꾸면서 아래 시작 시각 계산에 옛 변수(text)가 남아
         요일별 셔틀이 있는 학원을 저장하면 화면이 하얗게 멈췄다 */
      const text = key.split("\u0000")[0];
      const m = text.match(/^(\d{1,2}:\d{2})/);
      return {
        text, arrive: key.split("\u0000")[1] || "",
        d: days.filter(x => DAY_ORDER.includes(x))
               .sort((a, b) => DAY_ORDER.indexOf(a) - DAY_ORDER.indexOf(b)).join(""),
        start: m ? minutesOf(m[1]) : 99999,
      };
    })
    .filter(r => r.d)
    .sort((a, b) => a.start - b.start);
}

/* [사용자 확정 2026-08-17] 요일마다 시간이 다른 학원의 시간표를 '같은 시간끼리' 묶는다.
   전에는 요일 하나하나를 그대로 늘어놓아 일곱 줄이 됐다 —
     목 08:45–09:25 · 금 10:45–11:25 · 토 08:45–09:25 · 일 08:45–09:25 · …
   같은 시간을 쓰는 요일을 한 줄로 모으면 두 줄로 줄고, 무엇이 다른지가 바로 보인다.
     화수목토일 08:45–09:25
     월금 10:45–11:25
   · 한 줄 안의 요일은 월화수목금토일 순
   · 줄 사이는 이른 시간이 위 (하루를 시간 순으로 읽는 것과 같다) */
function groupedScheduleLines(ac) {
  const byRange = new Map();
  (ac.schedules || []).forEach(s => {
    const range = timeRange(s.time, s.duration ?? ac.duration);
    if (!range) return;
    if (!byRange.has(range)) byRange.set(range, { days: [], start: minutesOf(s.time) });
    byRange.get(range).days.push(s.day);
  });
  return [...byRange.entries()]
    .map(([range, v]) => ({
      range, start: v.start,
      days: v.days.filter(d => DAY_ORDER.includes(d))
                  .sort((a, b) => DAY_ORDER.indexOf(a) - DAY_ORDER.indexOf(b)).join(""),
    }))
    .filter(g => g.days)
    .sort((a, b) => a.start - b.start)
    .map(g => `${g.days} ${g.range}`);
}

/* 접힌 줄에 쓸 '요일 + 시간'.
   요일마다 시간이 다른 학원은 한 줄에 다 못 담으므로 요일만 쓰고 시간은 펼쳐서 본다. */
function whenLabel(ac) {
  const day = dayGroupLabel(ac);
  if (ac.useCustomSchedule) {
    const list = ac.schedules || [];
    return list.length ? `${day} · 요일마다 다름` : day;
  }
  const t = timeRange(ac.time, ac.duration);
  return [day, t].filter(Boolean).join(" ");
}

export default function RegisteredAcademyList({
  th, CT, curAc = [], acKindLabel, getAcademyTheme, kidSkin,
  open = {}, setOpen, onEdit, onSms, onCopyAccount, onOpenMap,
  todayAcIds, todayTag, onCancelNext, today = TODAY,
}) {
  /* [사용자 요청 2026-12-31] 날짜 정해 바꿀 일정 — '월·수 14:00~15:00' */
  const nsText = (ns) => {
    const hm = (t) => { const m = /^(\d{1,2}):(\d{2})/.exec(String(t || "")); return m ? Number(m[1]) * 60 + Number(m[2]) : null; };
    const f = (v) => `${String(Math.floor(v / 60) % 24).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`;
    const list = ns.useCustomSchedule ? (ns.schedules || []) : (ns.days || []).map(d => ({ day: d, time: ns.time, duration: ns.duration }));
    const g = {}; list.forEach(s => { const a = hm(s.time); const k = a == null ? "시간 미정" : `${f(a)}~${f(a + (Number(s.duration) || 40))}`; (g[k] = g[k] || []).push(s.day); });
    return Object.entries(g).map(([k, ds]) => `${ds.join("·")} ${k}`).join(" / ");
  };
  /* [사용자 요청 2026-12-31] 수업 종료일이 지난 학원은 '그만둔 학원'으로 따로 */
  const liveAc = curAc.filter(a => !(a.endDate && today && a.endDate < today));
  const endedAc = curAc.filter(a => a.endDate && today && a.endDate < today);
  const [endedOpen, setEndedOpen] = useState(false);
  if (curAc.length === 0) {
    return (
      /* [사용자 확정 2026-08-16] 배경을 학원 카드와 같은 흰색으로 — 빈 칸만 색이 달라 튀었다.
         '아직 없다'는 신호인 점선 테두리는 그대로 둔다. */
      <div style={{ textAlign: "center", padding: "26px 20px", color: C.sub,
        background: "#fff", borderRadius: RAD.lg, border: `1.5px dashed ${th.main}40` }}>
        <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 52, height: 52,
          borderRadius: "50%", background: mixWhite(th.main, 0.82), color: th.main }}>
          <CareIcon name="school" size={26} />
        </span>
        <p style={{ fontSize: FS.cardTitle, fontWeight: FW.normal, margin: "8px 0 0" }}>아래 버튼으로 학원을 등록하세요</p>
      </div>
    );
  }

  const renderCard = (ac) => {
        const isOpen = !!open[ac.id];
        const supplies = ac.baseSupplies || [];
        const themeIcon = getAcademyTheme ? getAcademyTheme(ac.name, kidSkin, ac.kind).icon : "";
        /* 셔틀 — 요일마다 다른 학원은 요일별로 한 줄씩, 아니면 한 줄만 */
        /* [사용자 확정 2026-08-17] 셔틀도 시간표와 같은 규칙 —
           같은 시각·같은 장소를 쓰는 요일은 한 줄로 묶고, 요일은 월화수목금토일 순.
           전에는 요일마다 한 줄이라 매일 다니는 학원이면 일곱 줄이 됐다. */
        const shuttleRows = ac.useCustomShuttle
          ? groupedShuttleRows(ac)
          : ((ac.shuttleInfo || ac.shuttleArrive) ? [{ d: "", text: ac.shuttleInfo || "", arrive: ac.shuttleArrive || "" }] : []);
        const hasDetail = hasFeeSetup(ac) || ac.teacher || ac.address
          || ac.phone || (ac.account || "").trim() || !!ac.enrolledMonth || !!(ac.memo || "").trim();

        return (
          /* 카드 껍데기는 홈 학원 카드와 같은 값 — 흰 바탕, 테두리 없이 그림자 (2026-12-27 왼쪽 학원색 세로선 → 홈처럼 과목 그림) */
          <div key={ac.id} style={{ background: "#fff", borderRadius:16, marginBottom: 14,
            border:"none", boxShadow: SHADOW_PM.sm,
            overflow: "hidden", display: "flex" }}>
            <div style={{ flex: 1, minWidth: 0 }}>

              {/* 접힌 줄 — '오늘의 학원'과 같은 자리·같은 크기. 시간 앞에 요일만 더 붙는다. */}
              <button onClick={() => setOpen(p => { if (!p[ac.id]) return { [ac.id]: true };   /* 펼칠 땐 이 학원만 (아코디언) */
                const n = { ...p }; delete n[ac.id]; return n; })}   /* 접을 땐 이 학원만 — '모두 펼치기' 뒤에도 하나씩 접힌다 */ className="jelly-tap"
                aria-expanded={isOpen} aria-label={`${ac.name} 상세보기`}
                style={{ width: "100%", border: "none", background: "transparent", padding: "2px 14px 0 17px", minHeight: 48, boxSizing: "border-box",
                  display: "flex", alignItems: "center", gap: 9, cursor: "pointer", textAlign: "left", fontFamily: "inherit",
                  touchAction: "manipulation", userSelect: "none", WebkitUserSelect: "none" }}>
                {/* [사용자 요청 2026-12-27] 제목줄은 홈 학원 카드 머리와 같은 디자인 — 과목 그림(없으면 색 점) · 검정 16.2/600 · 옅은 시간 11.2 */}
                {getAcademyKindImg(ac)
                  ? <img src={getAcademyKindImg(ac)} alt="" aria-hidden="true" draggable={false} style={{ flexShrink: 0, width: 25, height: 25, objectFit: "contain", margin: "0 -3px 0 -2px" }} />
                  : <span aria-hidden="true" style={{ flexShrink: 0, width: 21, height: 21, borderRadius: "50%", background: ac.color, marginRight: -3 }} />}
                <span style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", gap: 7,
                  overflow: "hidden", whiteSpace: "nowrap" }}>
                  {/* [버그 수정 2026-11-30] '오늘' 표까지 붙으면 과목 이름이 'I' 한 글자로 눌렸다 —
                      과목 이름은 줄이지 않고, 긴 요일·시간 쪽이 '…'로 줄어든다 */}
                  <span className="pm-plain" style={{ fontSize: "16.2px", fontWeight: 600, color: "#111111", letterSpacing: "-0.3px", flexShrink: 0, maxWidth: "45%",
                    overflow: "hidden", textOverflow: "ellipsis" }}>{acKindLabel(ac)}</span>
                  <span style={{ fontSize: "11.2px", fontWeight: 400, flexShrink: 1, minWidth: 0, color: "#3A3C42", fontVariantNumeric: "tabular-nums",
                    overflow: "hidden", textOverflow: "ellipsis" }}>{whenLabel(ac)}</span>
                  {/* [사용자 확정 2026-09-28] 지금 보고 있는 날짜에 가는 학원임을 여기서도
                      바로 알 수 있게 — '오늘 가는 학원' 쪽과 같은 짧은 날짜 표(todayTag)를 붙인다. */}
                  {todayAcIds?.has(String(ac.id)) && todayTag && (
                    <span style={{ ...chip, flexShrink: 0, background: `${th.main}16`, color: th.main, fontWeight: FW.bold }}>{todayTag}</span>
                  )}
                  {ac.endDate && ac.endDate < today && (
                    <span style={{ ...chip, flexShrink: 0, background: "#F1F2F4", color: "#6B7280", fontWeight: FW.semi }}>{Number(ac.endDate.slice(5, 7))}/{Number(ac.endDate.slice(8, 10))} 종료</span>
                  )}
                  {ac.nextSchedule && ac.nextSchedule.from > today && (
                    <span style={{ ...chip, flexShrink: 0, background: "#EEF4FF", color: "#35579A", fontWeight: FW.semi }}>{Number(ac.nextSchedule.from.slice(5, 7))}/{Number(ac.nextSchedule.from.slice(8, 10))} 변경</span>
                  )}
                </span>
                {/* 화살표는 카드 오른쪽 끝에서 안쪽으로 들여 놓는다 — 가장자리 제스처 구역과
                    겹치면 눌림 표시만 나고 클릭이 취소된다 (실기기에서 재현·해결 확인).
                    오른쪽 여백을 줄이면 증상이 돌아온다. 자세한 내력은 ParentHomeTab 의 같은 줄. */}
                <span aria-hidden style={{ flexShrink: 0, width: 24, height: 24, display: "flex",
                  alignItems: "center", justifyContent: "center", color: "#B9B3AD" }}><Chevron open={isOpen} size={13}/></span>
              </button>

              {isOpen && (
                <div style={{ padding: "14px 16px 10px" }}>
                  {/* ① 학원 이름 · 수업 길이 — 전화·문자는 아래 '학원 수정'과 같은 줄로 옮겼다
                      (사용자 확정 2026-08-16). 이름 줄에 있으니 긴 학원 이름과 자리를 다퉜고,
                      누르는 것끼리 한 줄에 모이는 편이 찾기 쉽다. */}
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <p style={{ flex: 1, minWidth: 0, margin: 0, display: "flex", alignItems: "baseline", gap: 5 }}>
                      <span style={{ minWidth: 0, fontSize: FS.cardTitle, fontWeight: FW.bold, color: C.text,
                        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        <EmojiIcon emoji={themeIcon} size={FS.cardTitle}
                          style={{verticalAlign:"-0.18em",marginRight:4}}/>{ac.name}
                      </span>
                      {!ac.useCustomSchedule && ac.duration && (
                        <span style={{ flexShrink: 0, fontSize: FS.sub, fontWeight: FW.normal, color: SUBD, whiteSpace: "nowrap" }}>
                          · {ac.duration}분 수업</span>
                      )}
                    </p>
                  </div>

                  {/* ①-2 요일마다 시간이 다른 학원만 — 접힌 줄에 못 담은 시간표를 여기서 편다 */}
                  {ac.useCustomSchedule && (ac.schedules || []).length > 0 && (
                    <p style={{ margin: "0 0 10px", display: "flex", alignItems: "flex-start", gap: 5,
                      fontSize: FS.sub, fontWeight: FW.normal, color: SUBD, lineHeight: 1.4 }}>
                      <span style={{ marginTop: 1, flexShrink: 0 }}><CareIcon name="calendar" size={13} /></span>
                      <span style={{ minWidth: 0 }}>
                        {groupedScheduleLines(ac).map((line, i) => (
                          <span key={line} style={{ display: "block", marginTop: i ? 2 : 0 }}>{line}</span>
                        ))}
                      </span>
                    </p>
                  )}

                  {/* ② 셔틀 — 시각은 진하게, 장소는 보통 굵기 ('오늘의 학원'과 같은 규칙) */}
                  {shuttleRows.map((row, i) => {
                    const m = row.text.match(/^(\d{1,2}:\d{2})\s+([\s\S]+)$/);
                    return (
                      <p key={i} style={{ margin: i === shuttleRows.length - 1 ? "0 0 16px" : "0 0 6px",
                        display: "flex", alignItems: "flex-start", gap: 5, fontSize: FS.sub,
                        fontWeight: FW.normal, color: SUBD, lineHeight: 1.35 }}>
                        <span style={{ marginTop: 1, flexShrink: 0 }}><CareIcon name="shuttle" size={13} /></span>
                        <span style={{ minWidth: 0, whiteSpace: "pre-wrap" }}>
                          {row.d && <span style={{ fontWeight: FW.semi }}>{row.d}  </span>}
                          {m ? <><span style={{ fontWeight: FW.bold, color: C.text }}>{m[1]} 출발</span>{row.arrive && <span style={{ fontWeight: FW.bold, color: C.text }}> · {row.arrive} 도착</span>}{"  "}{m[2]}</> : <>{row.text}{row.arrive && <span style={{ fontWeight: FW.bold, color: C.text }}>{row.text ? " · " : ""}{row.arrive} 도착</span>}</>}
                        </span>
                      </p>
                    );
                  })}

                  {/* ③ 준비물 — (뺐음 2026-11-30) 옆에 있던 '숙제 즐겨찾기' 줄은 개념을 앱에서 없앴다 */}
                  <div style={{ display: "flex", alignItems: "flex-start", flexWrap: "wrap",
                    gap: "10px 14px", marginBottom: 14 }}>
                    {[{ k: "bag", label: "준비물", items: supplies }].map((row) => (
                      <div key={row.k} style={{ flex: "1 1 auto", minWidth: "max-content", maxWidth: "100%",
                        display: "flex", alignItems: "center", flexWrap: "wrap", gap: 6 }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, flexShrink: 0, color: SUBD }}>
                          <CareIcon name={row.k} size={14} />
                          <span style={{ fontSize: FS.sub, fontWeight: FW.normal }}>{row.label}</span>
                        </span>
                        {row.items.length
                          ? row.items.map((s, i) => (
                              <span key={i} style={{ ...chip, background: `${ac.color}18`, color: ac.color }}>{s}</span>
                            ))
                          : <span style={{ ...chip, background: CT.faint, color: SUBD }}>없음</span>}
                      </div>
                    ))}
                  </div>

                  {ac.nextSchedule && ac.nextSchedule.from && ac.nextSchedule.from > today && (
                    <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#EEF4FF", border: "1px solid #C9DAFB", borderRadius: 10, padding: "8px 11px", margin: "2px 0 10px" }}>
                      <span style={{ flex: 1, minWidth: 0, fontSize: FS.sub, color: "#35579A", lineHeight: 1.5, wordBreak: "keep-all" }}>
                        📅 <b>{Number(ac.nextSchedule.from.slice(5, 7))}월 {Number(ac.nextSchedule.from.slice(8, 10))}일부터</b> {nsText(ac.nextSchedule)}
                      </span>
                      {onCancelNext && <button onClick={() => onCancelNext(ac)} className="jelly-tap" style={{ flexShrink: 0, border: "1px solid #C9DAFB", background: "#fff", color: "#35579A",
                        borderRadius: 999, padding: "5px 11px", fontSize: FS.tag, fontWeight: FW.semi, fontFamily: "inherit", cursor: "pointer" }}>취소</button>}
                    </div>
                  )}
                  {/* (뺐음 2026-12-08 사용자 확정) ④ 주황 비고 상자 — 비고는 아래 ⑤ 표의 한 줄로 옮겼다 */}

                  {/* ⑤ 매일 확인하지 않는 값들 — 학원 탭과 같은 표(Row)를 그대로 쓴다.
                         '오늘의 학원'에는 없는 줄이지만, 등록 정보를 빠짐없이 담아야 해서 넣는다. */}
                  <div style={{ paddingTop: 4, paddingBottom: 8, borderTop: `1px solid ${C.border}` }}>
                    {!hasDetail && (
                      <p style={{ margin: "4px 0 2px", fontSize: FS.sub, fontWeight: FW.normal, color: C.sub, opacity: 0.75 }}>
                        더 등록된 정보가 없어요
                      </p>
                    )}
                    {hasDetail && (<>
                      {hasFeeSetup(ac) && <Row icon="fee" label={feeTypeOf(ac) === "month" ? "월 학원비" : "학원비"} value={feeLabel(ac)} />}
                      {hasFeeSetup(ac) && <Row icon="calendar" label="납부일" value={`매월 ${ac.payDay}일`} />}
                      {ac.endDate && <Row icon="calendar" label="수업 종료일" value={`${Number(ac.endDate.slice(5, 7))}월 ${Number(ac.endDate.slice(8, 10))}일까지`} />}
                      {(ac.account || "").trim() && <Row icon="bank" label="입금 계좌" value={ac.account}
                        action={onCopyAccount && <RowAct label="복사" color={ac.color} onPress={() => onCopyAccount(ac.account)} />} />}
                      {ac.teacher && <Row icon="teacher" label="선생님" value={ac.teacher} />}
                      {/* [사용자 확정 2026-08-17] 주소도 연락처와 같은 톤으로 — 둘 다 soft */}
                      {ac.address && <Row icon="pin" label="주소" value={ac.address} soft
                        action={onOpenMap && <RowAct label="지도" color={ac.color} onPress={() => onOpenMap(ac.address)} />} />}
                      {ac.phone && <Row icon="phone" label="연락처" value={ac.phone} soft />}
                      {(ac.memo || "").trim() && <Row icon="memo" label="비고" value={ac.memo} />}
                      {/* [사용자 확정 2026-12-08] 학원 등록월 + 다닌 기간 */}
                      {enrolledText(ac.enrolledMonth) && <Row icon="calendar" label="등록월" value={<>
                        {enrolledText(ac.enrolledMonth)}
                        {enrolledPeriod(ac.enrolledMonth) && <span style={{ fontSize: FS.tag, color: C.sub, fontWeight: FW.normal, marginLeft: 4 }}>{enrolledPeriod(ac.enrolledMonth)}</span>}
                      </>} />}
                    </>)}
                  </div>

                  {/* ⑥ 맨 아랫줄 — 왼쪽 끝에 전화·문자, 오른쪽 끝에 수정 ('오늘의 학원'과 같은 배치) */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                    {/* 전화·문자 — 계좌 '복사' · 주소 '지도' 와 같은 생김새(RowAct)로 통일한다
                        (사용자 확정 2026-08-16). 아이콘만 있던 원형 버튼은 무엇을 누르는지
                        한 번 생각해야 했고, 같은 카드 안에 버튼 모양이 두 가지였다. */}
                    <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
                      {ac.phone && <RowAct label="전화" color={ac.color} big icon={<svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg>}
                        href={`tel:${ac.phone}`} title={`${ac.name} 전화`} />}
                      {ac.phone && <RowAct label="문자" color={ac.color} big icon={<svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v10.5H9.5L5.5 19v-3H4Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg>}
                        onPress={() => onSms(ac)} title={`${ac.name} 문자`} />}
                    </div>
                    {onEdit && <button onClick={() => onEdit(ac)} className="jelly-tap" aria-label={`${ac.name} 수정·삭제`}
                      style={SOFT_BTN}>
                      {/* [사용자 확정 2026-08-16] '오늘의 학원'의 수정은 그날 미션·준비물을
                          고치는 것이고, 여기는 학원 정보 자체를 고친다 → 이름으로 구분한다.
                          [사용자 확정 2026-11-21] 삭제도 이 버튼으로 여는 창 안에 있어 '학원 수정·삭제'로 */}
                      <CareIcon name="pencil" size={13} />학원 수정·삭제
                    </button>}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      };
  return (
    <div>
      {[...liveAc].sort((a, b) => {
        const ka = sortKey(a), kb = sortKey(b);
        return ka.d - kb.d || ka.m - kb.m;
      }).map(renderCard)}
      {/* [사용자 요청 2026-12-31] 그만둔 학원(수업 종료일이 지난 학원) — 맨 아래에 접어 두고, 열면 참고용으로 보인다 */}
      {endedAc.length > 0 && (<>
        <button onClick={() => setEndedOpen(v => !v)} aria-expanded={endedOpen} className="jelly-tap"
          style={{ width: "100%", display: "flex", alignItems: "center", gap: 8, margin: "4px 0 10px", padding: "10px 4px", border: "none", borderTop: `1px solid ${C.border}`,
            background: "none", cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}>
          <span style={{ fontSize: FS.body, fontWeight: FW.semi, color: "#6B7280" }}>그만둔 학원</span>
          <span style={{ fontSize: FS.sub, color: "#9AA0AA" }}>{endedAc.length}곳</span>
          <span style={{ marginLeft: "auto", fontSize: FS.tag, color: "#9AA0AA" }}>{endedOpen ? "접기" : "펼쳐 보기"}</span>
          <span aria-hidden="true" style={{ color: "#9AA0AA", transform: endedOpen ? "rotate(180deg)" : "none", transition: "transform .15s" }}>⌄</span>
        </button>
        {endedOpen && <div style={{ opacity: 0.72 }}>
          {[...endedAc].sort((a, b) => String(b.endDate).localeCompare(String(a.endDate))).map(renderCard)}
        </div>}
      </>)}
    </div>
  );
}
