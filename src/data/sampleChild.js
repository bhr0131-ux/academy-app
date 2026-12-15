import { addDays } from "../utils/dates.js";
import { EMPTY_AC } from "./sampleData.js";
import { EXTRA_QUEST_ID } from "./tokens.js";
import { getHolidayName } from "./holidays.js";

/* ════════════════════════════════════════════════════════════════════════
   샘플 아이 (사용자 확정 2026-11-27 · 2026-12-15 개편)
   ────────────────────────────────────────────────────────────────────────
   처음 가이드(온보딩)를 마치면 만든 아이 옆에 '샘플' 아이를 하나 더 넣어,
   처음 쓰는 사람이 앱의 기능을 골고루 눌러 볼 수 있게 한다.
   샘플은 엄마용 화면 아이 칩 옆 ＋(아이 관리)에서 지울 수 있다.

   [사용자 확정 2026-12-15] '엄마가 매일 가족에게 카톡으로 설명해야 하는 일이 많은 집' 시나리오
     · 아이: 샘플 도윤 (8세 남아, 초1) — 엄마(워킹맘)·아빠(월·목 하원)·외할머니(월·수·금 돌봄)
     · 기관 10곳: 학교 · 늘봄 · 방과후(창의로봇 월/생명과학 수/축구 금) · 영어(월수금) · 수학(화목)
                  · 피아노(화목) · 태권도(월수목, 목만 1시간 늦게) · 한글 방문학습(화)
     · 셔틀: 탑승 → 하차 장소를 한 줄에 ('학교 후문 → 102동 앞'), 요일마다 다르면 요일별
     · 하원 담당·가족 전달은 요일별 매주 메모 (앱에 '돌봄 담당' 칸이 없어 메모로 — 사용자 선택)
     · 특별 상황(3주에 나눠): 대신 픽업 · 하차 장소 변경 · 피아노 보강 · 영어 휴강 · 승급심사로 늦은 하원 ·
       페트병 준비물 · 상담 예약 · 발표회 회신 · 재량휴업일(학교·늘봄·로봇 휴원) · 우천 시 체육관 ·
       치과로 태권도 결석 · 물통 분실 · 할머니 병원(엄마 반차) · 영어 교재 교체
     · 학원비: 8곳 월 822,000원 — 방과후 3곳·수학·방문학습 납부, 영어·피아노·태권도 미납. 추가 비용은 학원 메모에
   모두 기존 저장 형식 그대로 — 새 키는 만들지 않는다. 날짜는 만드는 날(today) 기준으로 계산한다.
   ════════════════════════════════════════════════════════════════════════ */

export const SAMPLE_CHILD_ID = "child_sample";
export const SAMPLE_HINT_KEY = "v6_sample_hint_seen";   // '샘플은 ＋에서 지울 수 있어요' 안내를 봤는지 (1회)
export const isSampleChild = (c) => !!c && (c.sample === true || c.id === SAMPLE_CHILD_ID);

const DN7 = ["일", "월", "화", "수", "목", "금", "토"];
const dnOf = (d) => DN7[new Date(d.replace(/-/g, "/")).getDay()];

/**
 * @param today       "YYYY-MM-DD"
 * @param rewards     보상 목록(첫 아이와 같은 연령대 세트) — 구매 요청에 쓴다
 * @param petStageOf  (best)=>stage  (gameData.petStageForStreak)
 */
export const buildSampleChild = (today, rewards = [], petStageOf = () => 0) => {
  const cid = SAMPLE_CHILD_ID;
  const stamp = Date.now();
  let seq = 0;
  const nid = () => stamp + (seq++);
  const todayDn = dnOf(today);
  const [ty, tm] = today.split("-").map(Number);
  const monthsAgo = (n) => { const t = ty * 12 + (tm - 1) - n;
    return `${Math.floor(t / 12)}-${String(t % 12 + 1).padStart(2, "0")}`; };
  /* today 다음(포함 안 함) n번째 해당 요일 */
  const nextDow = (dn, n = 1, from = today) => { let d = from, k = 0;
    for (let i = 0; i < 60; i++) { d = addDays(d, 1); if (dnOf(d) === dn && ++k === n) return d; } return d; };
  const prevDow = (dns) => { for (let i = 1; i <= 7; i++) { const d = addDays(today, -i); if (dns.includes(dnOf(d))) return d; } return null; };
  const created = new Date(stamp).toISOString();
  const WEEK = ["월", "화", "수", "목", "금"];
  const sched = (list) => list.map(([day, time, duration]) => ({ day, time, duration }));
  const shut = (list) => list.map(([day, time, place, arrive]) => ({ day, time, place, arrive, memo: "" }));

  const ID = { school: "ac_sample_school", care: "ac_sample_care", robot: "ac_sample_robot", sci: "ac_sample_science",
    soccer: "ac_sample_soccer", eng: "ac_sample_english", math: "ac_sample_math", piano: "ac_sample_piano",
    tkd: "ac_sample_taekwondo", visit: "ac_sample_visit" };
  const A = (o) => ({ ...EMPTY_AC, createdAt: created, ...o });
  const academies = [
    A({ id: ID.school, name: "새봄초등학교", kind: "school", kindLabel: "학교", color: "#8E7CC3",
      days: WEEK, useCustomSchedule: true,
      schedules: sched([["월", "08:40", 250], ["화", "08:40", 300], ["수", "08:40", 250], ["목", "08:40", 300], ["금", "08:40", 250]]),
      teacher: "1학년 3반 담임 정선생님", phone: "02-123-4567", address: "새봄초 본관 2층 1학년 3반",
      memo: "월·수·금 12:50 하교 후 방과후 / 화·목 13:40 하교", enrolledMonth: monthsAgo(9) }),
    A({ id: ID.care, name: "햇살 늘봄교실", kind: "custom", kindLabel: "늘봄", color: "#F4B400",
      days: WEEK, useCustomSchedule: true,
      schedules: sched([["월", "13:50", 25], ["화", "13:40", 35], ["수", "13:50", 25], ["목", "13:40", 35], ["금", "13:50", 25]]),
      teacher: "햇살반 이선생님", phone: "02-123-4570", address: "새봄초 별관 1층 햇살반",
      memo: "간식 제공 · 14:15 학원 선생님께 인계", enrolledMonth: monthsAgo(9) }),
    A({ id: ID.robot, name: "방과후 창의로봇", kind: "robot", kindLabel: "창의로봇", color: "#5C6BC0",
      days: ["월"], time: "13:00", duration: 50, fee: 35000, payDay: 5,
      address: "새봄초 본관 3층 과학실", baseSupplies: ["로봇 교구 가방"],
      memo: "이번 달 교구비 55,000원 별도", enrolledMonth: monthsAgo(3) }),
    A({ id: ID.sci, name: "방과후 생명과학", kind: "science", kindLabel: "생명과학", color: "#43A047",
      days: ["수"], time: "13:00", duration: 50, fee: 32000, payDay: 5,
      address: "새봄초 본관 3층 과학실", baseSupplies: ["관찰일지", "작은 에코백"],
      memo: "이번 달 재료비 20,000원 별도", enrolledMonth: monthsAgo(3) }),
    A({ id: ID.soccer, name: "방과후 어린이 축구", kind: "soccer", kindLabel: "축구", color: "#26A69A",
      days: ["금"], time: "13:00", duration: 50, fee: 30000, payDay: 5,
      address: "새봄초 운동장", baseSupplies: ["축구 운동복", "여벌 티셔츠", "큰 물통"],
      memo: "우천 시 체육관으로 장소 변경", enrolledMonth: monthsAgo(3) }),
    A({ id: ID.eng, name: "리틀브릿지 영어학원", kind: "english", kindLabel: "영어", color: "#4E7BFF",
      days: ["월", "수", "금"], time: "14:30", duration: 60, fee: 240000, payDay: 20,
      teacher: "에밀리 선생님", phone: "010-2345-6789", address: "새봄로 21 리틀브릿지빌딩 2층",
      account: "신한 110-123-456789 (리틀브릿지)",
      shuttleInfo: "14:15 학교 후문 → 해솔아파트 102동 앞", shuttleArrive: "15:40",
      baseSupplies: ["영어 교재", "단어장"],
      memo: "다음 수업부터 교재 2권으로 변경 · 교재비 38,000원", enrolledMonth: monthsAgo(8) }),
    A({ id: ID.math, name: "생각나무 수학학원", kind: "math", kindLabel: "수학", color: "#FF7043",
      days: ["화", "목"], useCustomSchedule: true, schedules: sched([["화", "16:00", 60], ["목", "16:00", 50]]),
      fee: 160000, payDay: 10, teacher: "최선생님", phone: "010-3456-7890", address: "해솔상가 3층",
      useCustomShuttle: true, shuttleSchedules: shut([["화", "", "엄마가 직접 등원 → 아파트 정문 하차", "17:10"],
        ["목", "15:30", "피아노학원 건물 앞 (선생님 인계)", ""]]),
      baseSupplies: ["수학 연산교재"], memo: "다음 달 교재비 18,000원 입금", enrolledMonth: monthsAgo(6) }),
    A({ id: ID.piano, name: "소리숲 피아노", kind: "piano", kindLabel: "피아노", color: "#00B8A9",
      days: ["화", "목"], time: "14:30", duration: 50, fee: 130000, payDay: 15,
      teacher: "김선생님", phone: "010-1234-5678", address: "해솔상가 2층 (1층 약국)",
      shuttleInfo: "14:15 학교 정문 (선생님 인솔)",
      baseSupplies: ["피아노 가방", "바이엘 2권"], memo: "보강은 토요일 오전만 가능", enrolledMonth: monthsAgo(14) }),
    A({ id: ID.tkd, name: "자신감 태권도", kind: "taekwondo", kindLabel: "태권도", color: "#E53935",
      days: ["월", "수", "목"], useCustomSchedule: true,
      schedules: sched([["월", "16:00", 60], ["수", "16:00", 60], ["목", "17:00", 60]]),
      fee: 150000, payDay: 25, teacher: "박관장님", phone: "010-4567-8901", address: "새봄로 35 2층",
      useCustomShuttle: true, shuttleSchedules: shut([
        ["월", "15:50", "정문 경비실 앞 → 105동 놀이터 앞", "17:15"],
        ["수", "15:50", "정문 경비실 앞 → 105동 놀이터 앞", "17:15"],
        ["목", "16:50", "수학학원 앞 (관장님 인솔) → 105동 놀이터 앞", "18:15"]]),
      baseSupplies: ["태권도 도복", "물통"], memo: "승급심사비 25,000원", enrolledMonth: monthsAgo(11) }),
    A({ id: ID.visit, name: "한글쑥쑥 방문학습", kind: "worksheet", kindLabel: "방문학습", color: "#AB47BC",
      days: ["화"], time: "18:00", duration: 20, fee: 45000, payDay: 12,
      teacher: "윤선생님", phone: "010-5678-9012", address: "자택 방문",
      baseSupplies: ["지난주 방문학습 교재"], memo: "자동이체", enrolledMonth: monthsAgo(5) }),
  ];
  const acById = Object.fromEntries(academies.map(a => [a.id, a]));
  const goesOn = (aId, dn) => (acById[aId].days || []).includes(dn);

  /* 요일 반복 준비물 (그 요일에만) */
  const supplyRules = [
    ["sr_eng_file", ID.eng, "영어 숙제 파일", ["월"]],
    ["sr_tkd_rope", ID.tkd, "개인 줄넘기", ["수"]],
    ["sr_tkd_socks", ID.tkd, "여벌 양말", ["목"]],
    ["sr_piano_note", ID.piano, "음악이론 공책", ["화"]],
    ["sr_math_wrong", ID.math, "수학 오답노트", ["목"]],
    ["sr_school_rope", ID.school, "체육용 줄넘기", ["목"]],
  ].map(([id, acId, text, days]) => ({ id: `${id}_${stamp}`, acId, text, days, start: today }));

  /* 요일별 숙제 — 그 요일 그 학원에 '매주 요일' 반복으로 (첫 번째 숙제가 그날 대표) */
  const HW = {
    "월": [[ID.eng, "파닉스 워크북 12~13쪽"], [ID.eng, "영어 음원 2회 듣기"], [ID.school, "독서기록장 1권 쓰기"]],
    "화": [[ID.piano, "24번 곡 3회 연습"], [ID.math, "연산 2장 풀기"], [ID.visit, "한글 4쪽 풀기"]],
    "수": [[ID.eng, "틀린 단어 3번씩 쓰기"], [ID.sci, "관찰일지 쓰기"], [ID.school, "받아쓰기 5급 한 번 읽기"]],
    "목": [[ID.math, "오답노트 3문제"], [ID.piano, "왼손 연습 5분"]],
    "금": [[ID.eng, "영어 그림책 1권 읽기"], [ID.eng, "영어 독서 녹음 제출"]],
  };
  const missionRules = [];
  Object.entries(HW).forEach(([dn, list]) => list.forEach(([acId, text], k) =>
    missionRules.push({ id: `rule_sample_${dn}${k}_${stamp}`, acId, text, point: 10, type: "days", days: [dn], start: today, _dn: dn })));
  /* 생활 미션 — 스스로 챙기는 연습 (매일) + 목 영어 단어 복습 · 주말 숙제(금) */
  const LIFE = [
    ["daily", [], "내일 가방 스스로 싸기"],
    ["daily", [], "책상 정리하기"],
    ["days", ["목"], "내일 영어 단어 10개 복습"],
    ["days", ["금"], "주말 수학 연산 4쪽"],
    ["days", ["금"], "그림일기 1편 쓰기"],
  ];
  LIFE.forEach(([type, days, text], k) => missionRules.push({ id: `rule_sample_life${k}_${stamp}`, acId: EXTRA_QUEST_ID,
    text, point: 10, type, days, start: today, _life: true }));
  const ruleOn = (r, dn) => r.type === "daily" || (r.days || []).includes(dn);

  /* 결석·보강 — 지난주 피아노 감기 결석 → 이번 토요일 10시 보강 / 다다음 주 목요일 치과로 태권도 결석 예정 */
  const pianoAbs = prevDow(["화", "목"]);
  const sat = nextDow("토");
  const dentist = nextDow("목", 2);
  const absences = [
    ...(pianoAbs ? [{ id: nid(), academyId: ID.piano, date: pianoAbs, reason: "감기로 결석",
      makeupDate: sat, makeupStart: "10:00", makeupEnd: "10:50", makeupDone: false, makeupStatus: "" }] : []),
    { id: nid(), academyId: ID.tkd, date: dentist, reason: "치과 예약 (17:00)", makeupDate: "", makeupStart: "", makeupEnd: "", makeupDone: false, makeupStatus: "" },
  ];

  /* 휴원 — 다음 주 월요일 학교 재량휴업일(학교·늘봄·창의로봇) / 가장 가까운 금요일 영어 선생님 연수 휴강 */
  const offMon = nextDow("월");
  const engOff = nextDow("금");   // 이번 주(또는 다음) 금요일 — 곧 보이게
  const vacations = {
    [`${cid}-${ID.school}`]: [{ id: nid(), start: offMon, end: offMon }],
    [`${cid}-${ID.care}`]: [{ id: nid(), start: offMon, end: offMon }],
    [`${cid}-${ID.robot}`]: [{ id: nid(), start: offMon, end: offMon }],
    [`${cid}-${ID.eng}`]: [{ id: nid(), start: engOff, end: engOff }],
  };
  /* [버그점검 2026-12-15] 공휴일(신정·설날 등)에 학교·늘봄·방과후가 정상 수업으로 나왔다 →
     샘플이 보이는 기간(지난 1주 ~ 앞으로 6주)의 공휴일은 학교 쪽만 쉬는 날로 둔다 (학원은 그대로) */
  for (let i = -7; i <= 42; i++) {
    const d = addDays(today, i);
    if (!getHolidayName(d)) continue;
    [ID.school, ID.care, ID.robot, ID.sci, ID.soccer].forEach(aId => {
      const k = `${cid}-${aId}`;
      if (!(vacations[k] || []).some(v => v.start <= d && d <= v.end)) (vacations[k] = vacations[k] || []).push({ id: nid(), start: d, end: d });
    });
  }
  const isOff = (aId, d) => (vacations[`${cid}-${aId}`] || []).some(v => v.start <= d && d <= v.end);

  /* 지난 7일 — 수업 있던 날은 대표 숙제 1개 + 생활 미션 1개 완료 (연속 달성) */
  const dailyData = {};
  const history = [];
  let doneCount = 0, streak = 0;
  for (let i = 7; i >= 1; i--) {
    const d = addDays(today, -i), dn = dnOf(d);
    let any = false;
    const first = missionRules.find(r => !r._life && r._dn === dn && !(r.acId === ID.piano && d === pianoAbs));
    if (first) {
      dailyData[`${cid}-${first.acId}-${d}`] = { homeworks: [{ id: nid(), text: first.text, done: true, point: 10 }], todos: [], supplies: [] };
      any = true; doneCount += 1;
    }
    dailyData[`${cid}-${EXTRA_QUEST_ID}-${d}`] = { homeworks: [], supplies: [], todos: [{ id: nid(), text: "내일 가방 스스로 싸기", done: true, point: 10 }] };
    any = true; doneCount += 1;
    if (any) { streak += 1; history.push({ id: nid(), point: 10, xp: 10, coin: 15, date: d, type: "quest", memo: "미션 완료" }); }
  }

  /* 오늘 — 반복 규칙이 만들 미션을 미리 넣어 두되(ruleId 로 중복 방지), 학원 숙제 1개·생활 미션 1개는 완료 */
  let hwDone = false, lifeDone = false;
  for (const r of missionRules) {
    if (!ruleOn(r, todayDn)) continue;
    if (!r._life && (!goesOn(r.acId, todayDn) || isOff(r.acId, today))) continue;
    const k = `${cid}-${r.acId}-${today}`;
    const e = dailyData[k] || (dailyData[k] = { homeworks: [], todos: [], supplies: [] });
    if (r._life) { e.todos.push({ id: nid(), text: r.text, done: !lifeDone, point: 10, coin: 15, ruleId: r.id }); lifeDone = true; }
    else { e.homeworks.push({ id: nid(), text: r.text, done: !hwDone, point: 10, coin: 15, ruleId: r.id }); hwDone = true; }
  }
  /* 오늘 가는 첫 학원의 기본 준비물 하나는 챙김 표시 */
  const firstAc = academies.find(a => a.baseSupplies.length && goesOn(a.id, todayDn) && !isOff(a.id, today));
  if (firstAc) { const k = `${cid}-${firstAc.id}-${today}`;
    const e = dailyData[k] || (dailyData[k] = { homeworks: [], todos: [], supplies: [] });
    e.checkedSupplies = [firstAc.baseSupplies[0]]; }
  /* 특별 준비물 — 다음 생명과학 수업에 빈 페트병 */
  const nextSci = nextDow("수");
  { const k = `${cid}-${ID.sci}-${nextSci}`; const e = dailyData[k] || (dailyData[k] = { homeworks: [], todos: [], supplies: [] });
    e.supplies = [...(e.supplies || []), "빈 페트병 1개"]; }
  missionRules.forEach(r => { delete r._dn; delete r._life; });

  /* 메모 — 요일별 하원 담당·가족 전달(매주) + 특별 상황(한 번) */
  const W = { "월": 1, "화": 2, "수": 3, "목": 4, "금": 5 };
  let mk = 0;
  const weekly = (dn, text, academyId) => ({ id: `memo_sample_w${mk++}_${stamp}`, text, date: today, repeat: "weekly", days: [W[dn]], skip: [],
    ...(academyId ? { academyId } : {}) });
  const once = (date, text, academyId) => ({ id: `memo_sample_o${mk++}_${stamp}`, text, date, repeat: "none", skip: [],
    ...(academyId ? { academyId } : {}) });
  const memoList = [
    weekly("월", "👵→👨 하원: 할머니(15:40 102동 앞) → 아빠(17:15 105동 놀이터 앞)"),
    weekly("월", "할머니, 영어차는 102동 앞 하차 · 태권도차는 정문 경비실 앞 탑승이에요. 도복은 가방 안에 있어요. 아빠는 영어 숙제 부탁해요."),
    weekly("화", "👩 하원: 엄마(재택) — 15:25 피아노학원 1층 약국 앞, 수학은 엄마가 직접 등원"),
    weekly("화", "방문학습 선생님 오시기 전에 지난주 교재 식탁에 꺼내 두기 · 15:25부터 외출이라 회의 잡지 않기"),
    weekly("수", "👵 하원: 할머니 — 17:15 105동 놀이터 앞 → 할머니 댁 저녁, 19:30 엄마가 데리러 가요"),
    weekly("수", "할머니, 생명과학 화분은 흙이 쏟아지지 않게 따로 들어 주세요. 숙제는 제가 데려와서 할게요."),
    weekly("목", "👨 하원: 아빠 — 18:15 105동 놀이터 앞 (태권도가 월요일보다 1시간 늦게 끝나요)"),
    weekly("목", "아빠, 피아노 가방·학교 가방 두 개 다 있는지 확인해 주세요. 내일 축구라 운동복 세탁도 부탁해요."),
    weekly("금", "👵→👩 하원: 할머니(15:40 102동 앞) → 엄마(17:00 아파트 중앙놀이터) · 18:00 가족 외식"),
    weekly("금", "할머니, 축구 끝나고 땀을 많이 흘렸으면 가방에 있는 여벌 옷으로 갈아입혀 주세요."),
    once(today, "영어학원에 두고 온 물통 찾아오기", ID.eng),
    once(today, "피아노 발표회 참석 여부 회신하기", ID.piano),
    once(today, "아파트 도로 공사로 이번 주는 103동 앞에서 하차해요", ID.eng),
    once(nextDow("목"), "피아노 발표회 참가 신청 마감일", ID.piano),
    once(nextDow("수"), "12:30 수학 선생님 전화 상담", ID.math),
    once(nextDow("목"), "아빠 야근 — 오늘은 할머니가 대신 18:15 픽업", ID.tkd),
    once(offMon, "학교 재량휴업일 — 늘봄·창의로봇도 쉬어요 (영어·태권도는 정상)", ID.school),
    once(nextDow("수", 2), "태권도 승급심사로 30분 늦게 하원 (17:45)", ID.tkd),
    once(engOff, "영어 선생님 연수로 휴강", ID.eng),
    once(nextDow("수", 3), "할머니 병원 예약 — 엄마 반차, 15:40 엄마가 102동 앞 픽업"),
  ];
  const repeatMissions = [];

  /* 학원비 — 방과후 3곳·수학·방문학습은 이번 달 납부(방문학습은 자동이체), 영어·피아노·태권도는 아직 */
  const feeKey = (aId) => `${cid}-${ty}-${tm}-${aId}`;
  const paidStatus = {}, payInfo = {};
  const dayStr = (n) => `${ty}-${String(tm).padStart(2, "0")}-${String(n).padStart(2, "0")}`;
  for (const [aId, note] of [[ID.robot, ""], [ID.sci, ""], [ID.soccer, ""], [ID.math, ""], [ID.visit, "자동이체"]]) {
    const a = acById[aId]; const pd = dayStr(a.payDay);
    paidStatus[feeKey(aId)] = true;
    payInfo[feeKey(aId)] = { date: pd < today ? pd : today, amount: a.fee, method: "transfer", memo: note, fee: a.fee };
  }

  /* 점수·코인 — [사용자 확정 2026-12-08] 아이 화면에서 260점(Lv.4) · 130코인 (처음 상장 보상 +60점·+30코인을 빼고 넣는다) */
  const xp = 200, coin = 100;
  history.push({ id: nid(), point: 0, xp: 0, coin: 0, date: today, type: "sample", memo: "샘플 아이 시작" });
  const scoreData = { xp, coin, history };
  /* 보상 — 대기 1 · 승인 1 (코인은 이미 빠진 것으로 본다) */
  const rq = (r, status, ago) => r ? ({ id: nid(), rewardId: r.id, title: r.title, point: r.point, emoji: r.emoji, status,
    requestedAt: new Date(Date.now() - ago * 86400000).toISOString(), ...(status === "approved" ? { approvedAt: new Date(Date.now() - (ago - 1) * 86400000).toISOString() } : {}) }) : null;
  /* [사용자 확정 2026-12-08] 대기 중인 요청은 '용돈 1,000원' — 그 연령 세트에 없으면 가장 싼 '용돈', 그것도 없으면 두 번째 보상 */
  const cash = rewards.filter(r => /^용돈/.test(r.title)).sort((p, q) => p.point - q.point);
  const pendR = rewards.find(r => r.title === "용돈 1,000원") || cash[0] || rewards[1];
  const apprR = rewards.find(r => r !== pendR);
  const rewardRequests = [rq(apprR, "approved", 3), rq(pendR, "pending", 0)].filter(Boolean);

  const best = streak;
  return {
    child: { id: cid, name: "샘플 도윤", gender: "boy", sample: true },
    academies, absences, dailyData, missionRules, supplyRules, vacations, memoList, repeatMissions, paidStatus, payInfo,
    scoreData, rewardRequests,
    treasure: { completedQuestCount: doneCount, normalBox: 1, rareBox: 1, legendBox: 0 },
    petStage: petStageOf(best), bestStreak: best,
    shield: { count: 0, protected: [], checkedThrough: addDays(today, -1), pending: [] },   // [사용자 확정 2026-11-28] 보호권은 미리 사 두지 않는다
    /* [사용자 확정 2026-12-15] 축구 좋아하는 남아 — 번개 스케이터 + 번개 운동화 */
    avatarOwnedExtra: ["top_board_boy", "shoes_lightning"], avatarEquipExtra: { top: "top_board_boy", shoes: "shoes_lightning" },
  };
};
