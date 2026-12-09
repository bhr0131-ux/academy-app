/* ════════════════════════════════════════════════════════════════════════
   ParentHomeTab — 엄마용 '홈' 화면
   ────────────────────────────────────────────────────────────────────────
   App.jsx 안에 있던 홈 탭을 그대로 옮겼다 (CLAUDE.md 규칙 3 — 화면을 고칠 때
   그 화면을 컴포넌트로 뺀다). 그리기만 하고 저장은 하지 않는다 —
   학원·결석·미션 데이터는 전부 App이 들고 있고, 여기는 받은 값을 늘어놓고
   눌림만 위로 알린다. 그래서 저장 키(v6_ac / v6_abs / v6_daily)는 손대지 않는다.

   화면 순서 (사용자 확정 2026-08-09)
     날짜 이동 → 오늘 챙길 일 → 그날 가는 학원(펼침) → 생활 미션 (전체 학원·학원비는 하단 [학원 관리] 탭, 2026-11-30)

   props
     th, CT                : 아이 테마색 / 그 테마에 맞춘 박스색 세트
     TM                    : 아이모드 용어 세트 (코인/쿠키 등 모드별 이름. 점수는 두 모드 공통)
     childId, childGender, kidSkin, curAc, curAbs
     homeDate, setHomeDate : 보고 있는 날짜
     homeAcOpen, setHomeAcOpen : 펼친 학원 카드 {학원id:true}
     navH                  : 하단 고정바 높이 (본문 아래 여백 계산용)
     isVacationDay, getDailyEntry, getQuestItemsForDate, getChildRewardRequests,
     acKindLabel, getAcademyTheme  : App이 들고 있는 판단·조회 함수
     onGoTab(key)          : 다른 탭으로 이동 (보상 잠금 해제 포함)
     onOpenSupplyCheck() / onOpenMissionCheck()  : 오늘 챙길 일 칩
     onGoReward()          : 보상 탭으로 (PIN 확인 포함)
     onSms(ac)             : 학원에 문자 보내기
     onEditDaily(ac, date) : 준비물 편집 팝업 열기
     onEditMission(ac, date): 미션 편집 팝업 열기 (ac.id === EXTRA_QUEST_ID 면 생활 미션)
     onHolidayRest(name)   : 공휴일에만 나오는 '공휴일엔 쉬어요' 시트 열기
   ════════════════════════════════════════════════════════════════════════ */

import HitArea from "./HitArea.jsx";
import { openDatePicker, HIDDEN_DATE_INPUT } from "../../utils/datePicker.js";
import { Fragment, useEffect, useRef, useState } from "react";
import { C, FS, FW, RAD, mixWhite, mixBlack, SHADOW, SHADOW_PM, DEFAULT_HOMEWORK_SCORE, SUB_LABEL, EXTRA_QUEST_ID } from "../../data/tokens.js";
import { TODAY, addDays } from "../../utils/dates.js";
import { hasClassOnDay, getScheduleForDay, getShuttleText, getShuttleArrive, makeupTimeText, getDayPlan, feeDueDay } from "../../data/sampleData.js";
import { ADV_SIT_IMG, getHolidayName } from "../../data/characters.js";
import CareIcon from "./CareIcons.jsx";
import EmojiIcon from "../EmojiIcon.jsx";
import ShareTodaySheet, { KidMark } from "./ShareTodaySheet.jsx";
import SectionHead from "./SectionHead.jsx";

/* [사용자 확정 2026-08-10] 카드 안 보조 글자가 너무 연해 잘 안 읽혔다 →
   C.sub(#8890B0)보다 한 단계 진한 청회색. 칩은 펼친 카드에서 한 모양으로 쓴다. */
/* [사용자 요청 2026-12-07] 완료 배지 글자색 — 민트 배경 위에서 또렷하게 한 톤 진한 초록 */
const DONE_INK = "#149A79";
const SUBD="#5F678C";
const chip={fontSize:FS.sub,fontWeight:FW.normal,padding:"3px 9px",borderRadius:RAD.lg,lineHeight:1.5};
/* 학원 카드 '준비물'·'오늘 미션' 줄 — 라벨 고정폭(두 줄 칩 시작선 맞춤) + 칩 묶음 (2026-11-27) */
const rowLabel={display:"inline-flex",alignItems:"center",gap:5,flexShrink:0,color:SUBD,minWidth:72,minHeight:30};
/* [사용자 확정 2026-12-02] 카드 아래 '미션 수정 · 준비물 수정 · ＋ 미션 추가' — 칩 버튼 한 벌.
   색은 예전 전화·문자 버튼(RowAct)과 같다: 흰 바탕 + 카드 색 글자 + 옅은 카드 색 테두리 */
/* [사용자 확정 2026-12-02] 크기를 한 단계 줄였다 — 글자 FS.tag · 여백 4px 8px · 아이콘 12 */
/* [사용자 확정 2026-12-02] 알약 테두리는 뺐다 — 진한 글자(C.text)·아이콘만 (누르는 자리는 여백으로 그대로) */
const editChip=(color)=>({position:"relative",background:"transparent",border:"none",borderRadius:8,color,fontSize:FS.tag,fontWeight:FW.semi,
  padding:"4px 8px",display:"inline-flex",alignItems:"center",gap:3,cursor:"pointer",fontFamily:"inherit",flexShrink:0,whiteSpace:"nowrap"});
const chipWrap={flex:1,minWidth:0,display:"flex",flexWrap:"wrap",alignItems:"center",gap:6};
/* 체크 버튼 — '준비물 확인' 창(TodayCareModals)의 버튼과 같은 모양·색 (사용자 확정 2026-11-23)
   안 한 것: 흰 바탕·회색 테두리·○ / 한 것: 초록 바탕·초록 글자·✓ / 미완료(실패): 흐린 회색, 못 누름 */
/* accent — 체크된 칩 색. [사용자 요청 2026-12-07] 준비물은 차분한 파랑(#3B82F6), 미션은 초록(C.green) 그대로 */
function CheckChip({ label, on, failed = false, onPress, accent = C.green }){
  const G=accent;
  return (
    <button onClick={onPress||undefined} disabled={!onPress} className="jelly-tap"
      aria-label={`${label} ${failed?"미완료":on?"체크 해제":"체크"}`} aria-pressed={on}
      style={{fontFamily:"inherit",fontSize:FS.sub,fontWeight:FW.semi,padding:"6px 11px",borderRadius:RAD.pill,maxWidth:"100%",
        cursor:onPress?"pointer":"default",background:on?`${G}1F`:failed?`${C.sub}10`:"#fff",
        border:`1px solid ${on?G+"88":C.border}`,color:on?G:failed?"#A6ADBD":SUBD,
        textDecoration:failed?"line-through":"none",display:"inline-flex",alignItems:"center",gap:6,minWidth:0,position:"relative"}}>
      {/* [사용자 확정 2026-12-02] 앱 글꼴은 글자가 칸 아래쪽에 앉아 동그라미와 글자 높이가 어긋나 보였다 → 픽셀로 재서 글자 가운데에 맞춤(-0.5px) */}
      <span style={{flexShrink:0,display:"flex",alignSelf:"center",transform:"translateY(-0.5px)"}}><CareIcon name={on?"check":"checkEmpty"} size={14}/></span>
      {/* [사용자 확정 2026-11-27] 긴 글자는 두 줄까지 보이고, 그 이상만 '…' */}
      <span style={{minWidth:0,overflow:"hidden",whiteSpace:"normal",wordBreak:"keep-all",overflowWrap:"anywhere",textAlign:"left",lineHeight:1.3,
        display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"}}>{label}</span>
      {/* [2026-12-05] 누르는 자리 40px 이상 — 보이는 칩 크기는 그대로 */}
      <HitArea/>
    </button>
  );
}

export default function ParentHomeTab({
  th, CT, TM, childId, childGender, kidSkin, curAc = [], curAbs = [],
  homeDate, setHomeDate, homeAcOpen = {}, setHomeAcOpen, navH = 58,
  isVacationDay, getDailyEntry, getQuestItemsForDate, getChildRewardRequests,
  acKindLabel, getAcademyTheme,
  onGoTab, onGoReward, onOpenSupplyCheck, onOpenMissionCheck, onSms, onEditDaily,
  onAcAttendAction,   // [사용자 요청 2026-12-09] 학원 카드 [결석·방학 ▾] — kind: "absent" | "makeup" | "vacation"
  onGoCalendar,   // [사용자 요청 2026-12-09] [주간]·[월간] → 캘린더 탭 (그 날짜가 든 달·주)
  onEditMission,   // [2026-11-28] 미션 수정(학원·생활) — App 이 미션 창을 연다 (2026-12-03 부터 홈에서는 비밀번호 없이)
  onHolidayRest,
  /* [사용자 확정 2026-11-21] 학원비 칩 — 그달 납부했는지(App 의 paidStatus)와 누르면 학원비 탭으로 */
  isFeePaid = () => false, onGoFee,
  /* [사용자 확정 2026-11-21] 홈의 미션은 보기 전용이지만 '완료 체크'만은 여기서 한다 (아이가 깜빡했을 때) */
  onToggleQuest, onToggleSupply, questCoinOf = (it) => 0, coinEmoji = "💎",
  dayMemo = "", dayMemosList = null, onGoMemo,
  /* '등록 학원' 토글용 — 학원 탭이 쓰던 것과 같은 콜백을 그대로 받는다 */
  childrenList = [], showSample = false,
  onSeedSample,
  onToast,
}) {
  /* [사용자 확정 2026-11-30] 홈의 '전체 학원' 보기는 하단 [학원 관리] 탭으로 옮겼다 — 홈은 그날 가는 학원만.
     '학원비' 줄을 누르면 그 달로 맞춘 뒤 [학원 관리] 탭(맨 위가 학원비)으로 보낸다. */
  const goFeeSection = (month) => {
    if (onGoFee) onGoFee(month, hd.getFullYear());
    if (onGoTab) onGoTab("academy");
  };
  const hd=new Date(homeDate.replace(/-/g,"/"));
  const hDN=["일","월","화","수","목","금","토"][hd.getDay()];
  const isToday=homeDate===TODAY;
  const isTomorrow=homeDate===addDays(TODAY,1);
  const isYesterday=homeDate===addDays(TODAY,-1);
  const dayTag=isToday?"오늘":isTomorrow?"내일":isYesterday?"어제":null;
  const fullLabel=`${hd.getMonth()+1}월 ${hd.getDate()}일 ${hDN}요일`;
  /* [사용자 확정 2026-09-28] '오늘의 학원' 토글 이름에 쓰는 짧은 날짜 —
     오늘/내일/어제가 아니면 'N/N' 로. 날짜를 옮겨도 무슨 날인지 헷갈리지 않게. */
  const shortDayLabel=dayTag||`${hd.getMonth()+1}/${hd.getDate()}`;
  const holidayName=getHolidayName(homeDate);
  /* [사용자 확정 2026-08-13] 아이용 탐험지도와 같은 목록을 본다 (getDayPlan).
     결석한 학원도 카드는 남기고 시간 자리에만 '결석'을 쓴다 — 아이용 지도에서는 아예 뺀다.
     그날이 보충일인 학원은 목록에 끼워 넣는다(시간 있으면 그 자리, 없으면 맨 뒤).
     아래 결석·보충 요약 줄은 그대로 둔다 — 사유·보충 날짜는 거기서만 볼 수 있다. */
  const vacAcToday=curAc.filter(a=>hasClassOnDay(a,hDN)&&isVacationDay(childId,a.id,homeDate));
  /* [사용자 요청 2026-12-09] 방학·휴원 학원도 결석처럼 카드는 남긴다(시간 자리 '방학'/'휴원').
     공용 getDayPlan(아이 탐험지도도 씀)은 그대로 두고 여기서만 끼워 넣는다. 가는 학원 계산에서는 _vacation 을 뺀다 */
  const homeAc=(()=>{
    const plan=getDayPlan(curAc,curAbs,homeDate,hDN,(acId)=>isVacationDay(childId,acId,homeDate));
    const have=new Set(plan.filter(a=>!a._makeup).map(a=>String(a.id)));
    const vac=vacAcToday.filter(a=>!have.has(String(a.id))).map(a=>{ const sc=getScheduleForDay(a,hDN);
      return {...a,_key:"vac"+a.id,_time:sc?.time||"",_duration:sc?.duration||40,_makeup:false,_absent:false,_vacation:true,_label:holidayName?"휴원":"방학"}; });
    if(!vac.length) return plan;
    return [...plan,...vac].sort((x,y)=>String(x._time||"99:99").localeCompare(String(y._time||"99:99")));
  })();
  const isGoing=(a)=>!a._absent&&!a._vacation;
  const absOnHome=curAbs.filter(a=>a.date===homeDate);
  const makeupOnHome=curAbs.filter(a=>a.makeupDate===homeDate);
  // [사용자 확정 2026-08-07] 숙제와 미션을 나누지 않고 '미완료 미션' 하나로 센다.
  const homeQuestItems=getQuestItemsForDate(childId,homeDate);
  const homePendingQuest=homeQuestItems.filter(it=>!it.done&&!it.failed).length;
  /* [사용자 확정 2026-08-17] 준비물은 '그날 실제로 가는 학원'의 것만 센다.
       · 결석한 학원 → 안 가니까 준비물도 없다
       · 보충으로 가는 학원 → 가니까 항상 챙길 준비물은 그대로 챙긴다
     [버그 수정 2026-08-17] 같은 학원이 정규 수업과 보충으로 두 장일 수 있는데,
     그대로 훑으면 그 학원 준비물이 두 번 더해졌다 — 칩은 '준비물 4개'인데 눌러서 연
     확인 팝업은 3개였다. 그날 메고 가는 가방은 하나라 학원마다 한 번만 센다. */
  const homeSupplyAc=[...homeAc.filter(isGoing)
    .reduce((m,ac)=>m.set(String(ac.id),ac),new Map()).values()];
  const homeSupplyCount=homeSupplyAc
    .reduce((n,ac)=>{
      const entry=getDailyEntry(childId,ac.id,homeDate);
      const hidden=entry.hiddenBase||[];
      const base=(ac.baseSupplies||[]).filter(s=>!hidden.includes(s)).length;
      const day=(entry.supplies||[]).length;
      return n+base+day;
    },0);
  /* [사용자 확정 2026-11-21] 학원비 — 납부일 '당일'에만, 그달 아직 납부 완료를 안 누른 곳만 센다.
     (달력의 납부일 ▲ 표시와 같은 기준: 학원비가 있고 납부일 = 이 날짜의 '일') */
  const feeMonth=hd.getMonth()+1;
  const feeDueAc=curAc.filter(a=>Number(a.fee||0)>0&&feeDueDay(a,hd.getFullYear(),hd.getMonth())===hd.getDate()&&!isFeePaid(a.id,feeMonth,hd.getFullYear()));
  /* [사용자 확정 2026-11-21] 내일 준비물 — 오늘을 보고 있고 저녁 6시가 넘었을 때만.
     전날 밤 가방을 미리 챙기라는 뜻. 세는 법은 위 '준비물'과 같다(가는 학원만, 학원마다 한 번) */
  const tomorrow=addDays(homeDate,1);
  const showTomorrowSupply=isToday&&new Date().getHours()>=18;
  const tomorrowSupplyList=showTomorrowSupply?(()=>{
    const td=new Date(tomorrow.replace(/-/g,"/"));
    const tDN=["일","월","화","수","목","금","토"][td.getDay()];
    const plan=getDayPlan(curAc,curAbs,tomorrow,tDN,(acId)=>isVacationDay(childId,acId,tomorrow));
    const acs=[...plan.filter(ac=>!ac._absent).reduce((m,ac)=>m.set(String(ac.id),ac),new Map()).values()];
    return acs.flatMap(ac=>{
      const entry=getDailyEntry(childId,ac.id,tomorrow);
      const hidden=entry.hiddenBase||[];
      return [...(ac.baseSupplies||[]).filter(x=>!hidden.includes(x)),...(entry.supplies||[])];
    });
  })():[];
  const tomorrowSupplyCount=tomorrowSupplyList.length;
  /* [사용자 요청 2026-12-07] 학원 카드 목록·생활 미션 카드 접기/펼치기 (화면 상태만, 저장 안 함 — 기본 펼침) */
  /* [사용자 확정 2026-12-07] 알약은 목록을 통째로 숨기지 않는다 — 학원 카드(와 생활 미션)를 모두 '머리 줄만' 남게 접거나 모두 펼친다.
     학원 카드 하나하나의 펼침은 예전 그대로 homeAcOpen(App 상태)을 쓴다 */
  const [lifeOpen, setLifeOpen] = useState(true);
  const [attendMenuKey, setAttendMenuKey] = useState(null);   // [출결·메모] 메뉴를 연 학원 카드
  /* [사용자 요청 2026-12-09] 준비물·미션을 다 체크하면 'N개 완료 ✓' 한 줄 — 누르면 칩을 다시 펼친다 (화면 상태만, 카드별·날짜 바뀌면 초기화) */
  const [doneExpand, setDoneExpand] = useState({});
  useEffect(() => { setAttendMenuKey(null); setDoneExpand({}); }, [homeDate]);
  const noneTxt={fontSize:FS.sub,color:C.sub,fontWeight:FW.normal,padding:"5px 0 0",lineHeight:1.5};
  const doneBadge=(n,onOpen,what)=>(
    <button onClick={onOpen} className="jelly-tap" aria-label={`${what} ${n}개 완료 — 눌러서 펼치기`}
      style={{fontFamily:"inherit",fontSize:FS.sub,fontWeight:FW.semi,padding:"6px 11px",borderRadius:RAD.pill,cursor:"pointer",position:"relative",
        background:`${C.green}14`,border:`1px solid ${C.green}55`,color:DONE_INK,display:"inline-flex",alignItems:"center",gap:4}}>
      {n}개 완료 ✓<HitArea/>
    </button>
  );
  const acKeyOf=(ac)=>ac._key||ac.id;
  const hasLife=homeQuestItems.some(it=>String(it.academyId)===String(EXTRA_QUEST_ID));
  /* [사용자 요청 2026-12-09] 결석·방학 카드는 처음엔 접힘(눌러야 펼침) — 나머지는 예전처럼 처음부터 펼침 */
  const isCardOpen=(ac)=>{ const k=acKeyOf(ac); return (ac._absent||ac._vacation)?homeAcOpen[k]===true:homeAcOpen[k]!==false; };
  const allCardsOpen=homeAc.every(isCardOpen)&&(!hasLife||lifeOpen);
  const setAllCards=(open)=>{
    setHomeAcOpen&&setHomeAcOpen(p=>{ const n={...p}; homeAc.forEach(ac=>{ n[acKeyOf(ac)]=open; }); return n; });
    setLifeOpen(open);
  };
  const acListRef = useRef(null);
  /* '학원 일정' 줄 → 접혀 있으면 펼치고 아래 학원 목록으로 부드럽게 */
  const goAcList=()=>{
    setAllCards(true);
    setTimeout(()=>{ acListRef.current?.scrollIntoView({behavior:"smooth",block:"start"}); },60);
  };
  /* ── '오늘 챙길 일' 목록 — 화면 카드와 공유 이미지가 같은 값을 쓴다 (2026-11-26 함수로 뺌) ── */
  const homeAlerts=(()=>{
          const pendingRewardCnt=getChildRewardRequests(childId).filter(r=>r.status==="pending").length;
          // 칩마다 누르면 갈 곳을 함께 둔다 (사용자 확정: 개수만 보여 주지 말고 내용까지 확인 가능하게).
          // 준비물·미션은 팝업, 보상승인·결석·보충수업은 이미 처리 화면이 있는 탭으로 보낸다.
          /* [사용자 확정 2026-08-11] 🎒🎯🎁🏥📚 다섯 이모지가 한 줄에 나란히 있으니
             색·그림체가 제각각이라 칩이 시끄러웠다 → 칩 글자색을 그대로 따르는 선 아이콘으로. */
          /* [사용자 확정 2026-11-23] 누르지 않아도 내용이 보이게 — 항목마다 한 줄에 이름만 나열한다
             (어느 학원 것인지는 안 쓴다). 내용이 있는 항목만, 줄을 누르면 예전처럼 처리 화면으로. */
          const acName=(id)=>{ const a=curAc.find(x=>String(x.id)===String(id)); return a?acKindLabel(a):""; };
          /* [사용자 요청 2026-12-07] 준비물도 미션처럼 — 체크한 것은 빠지고, 다 챙기면 '완료' 한 줄.
             체크 키 규칙은 탐험일지·준비물 확인과 같다 (기본 준비물은 이름 그대로, 그날 추가분은 '+이름') */
          let todaySupplyTotal=0;
          const todaySupplies=homeSupplyAc.flatMap(ac=>{
            const entry=getDailyEntry(childId,ac.id,homeDate);
            const hidden=entry.hiddenBase||[];
            const checked=entry.checkedSupplies||[];
            const base=(ac.baseSupplies||[]).filter(x=>!hidden.includes(x));
            const day=entry.supplies||[];
            todaySupplyTotal+=base.length+day.length;
            return [...base.filter(x=>!checked.includes(x)),...day.filter(x=>!checked.includes("+"+x))];
          });
          const pendingRewards=getChildRewardRequests(childId).filter(r=>r.status==="pending");
          const alerts=[];
          /* [사용자 요청 2026-12-07] 맨 위 '학원 일정' — 그날 실제로 가는 학원을 '16:00 피아노'처럼 (보충은 '보충 14:00 피아노' · 시간 없으면 '보충 피아노') */
          const goingAc=homeAc.filter(isGoing);
          /* [사용자 요청 2026-12-07] 한 학원에 한 줄씩 — [학원색 점] [굵은 시간] [학원명]. rows 는 화면·공유 이미지가 같이 그린다
             (items 문자열은 그대로 둔다 — 다른 곳에서 글자로 쓸 때 대비) */
          if(goingAc.length>0) alerts.push({icon:"school",name:"학원 일정",group:"schedule",
            items:goingAc.map(a=>`${a._makeup?(a._label||"보충"):(a._time||"")} ${acKindLabel(a)}`.trim()),
            rows:goingAc.map(a=>({time:a._makeup?(a._label||"보충"):(a._time||""),name:acKindLabel(a),color:a.color})),
            label:`학원 일정 ${goingAc.length}곳`,color:"#3B82F6",go:goAcList});
          /* [사용자 요청 2026-12-07 · B안] 이름이 같은 준비물은 하나로 — 2곳 이상 겹칠 때만 '연필(2곳)' */
          const supCount=new Map(); todaySupplies.forEach(x=>supCount.set(x,(supCount.get(x)||0)+1));
          const supItems=[...supCount].map(([x,n])=>n>1?`${x}(${n}곳)`:x);
          if(todaySupplyTotal>0) alerts.push({icon:"bag",name:"준비물",group:"schedule",items:supItems,allDone:todaySupplies.length===0,
            label:`준비물 ${todaySupplyTotal}개`,color:"#3B82F6",go:onOpenSupplyCheck});
          /* [사용자 확정 2026-11-23] 한 미션은 하나씩 빠지고, 다 하면 '미션  완료' 한 줄만 남는다 */
          /* [버그 점검 2026-11-23] 남은 게 '미완료(실패)'뿐이면 '완료'가 아니다 — 한 것이 하나라도 있을 때만 '완료' */
          /* [사용자 확정 2026-11-28] 미션을 '학원 미션'과 '생활 미션' 두 줄로 나눈다 */
          const isLife=(it)=>String(it.academyId)===String(EXTRA_QUEST_ID);
          [{name:"학원 미션",list:homeQuestItems.filter(it=>!isLife(it))},{name:"생활 미션",list:homeQuestItems.filter(isLife)}].forEach(({name,list})=>{
            const pend=list.filter(it=>!it.done&&!it.failed).length;
            if(pend>0||list.some(it=>it.done)) alerts.push({icon:name==="학원 미션"?"guide":"mission",name,group:"mission",   /* 학원 미션은 펼친 책 — 생활 미션과 구분 (2026-12-08) */
              items:list.filter(it=>!it.done&&!it.failed).map(it=>it.label),allDone:pend===0,
              kid:list.filter(it=>!it.done&&!it.failed).map(it=>!!it.byKid),   /* 아이가 넣은 미션 → 이름 뒤 빨간 '아' (사용자 확정 2026-12-02) */
              label:`${name} ${list.length}개`,color:"#7C6CF6",go:onOpenMissionCheck});
          });
          /* [사용자 요청 2026-12-08] 내일 준비물을 학원비 위로 — 오늘 준비물과 나란히 */
          if(tomorrowSupplyCount>0) alerts.push({icon:"bag",name:"내일 준비물",group:"schedule",items:tomorrowSupplyList,label:`내일 준비물 ${tomorrowSupplyCount}개`,color:C.blue||"#3B82F6",
            go:()=>onOpenSupplyCheck(tomorrow)});
          if(pendingRewardCnt>0) alerts.push({icon:"reward",name:"보상 승인",group:"action",badge:"승인 대기",items:pendingRewards.map(r=>r.title),label:`보상승인 ${pendingRewardCnt}개`,color:"#10B981",
            go:onGoReward});
          /* [사용자 요청 2026-12-08] 학원비는 보상 승인 다음 · 메모 앞 — 메모와 같은 묶음(할 일) */
          if(feeDueAc.length>0) alerts.push({icon:"fee",name:"학원비",group:"action",items:feeDueAc.map(a=>`${acKindLabel(a)} 납부일`),label:`학원비 ${feeDueAc.length}곳`,color:C.blue||"#3B82F6",
            go:()=>goFeeSection(feeMonth)});
          /* [사용자 확정 2026-11-27] 휴원 배너 대신 여기 한 줄 — 누르면 캘린더(그날 상세)로 */
          if(vacAcToday.length>0) /* [사용자 확정 2026-12-03] 공휴일 하루 쉬는 건 '방학'이 어색하다 → 공휴일엔 '쉬는 학원', 그 밖엔 '방학' */
          alerts.push({icon:"vacation",name:holidayName?"쉬는 학원":"방학",group:"change",items:vacAcToday.map(a=>acKindLabel(a)),label:`${holidayName?"쉬는 학원":"방학"} ${vacAcToday.length}곳`,color:"#C79A00",
            go:()=>onGoMemo?onGoMemo():onGoTab("calendar")});   /* 메모 줄과 같은 이동 — 캘린더에서 이 날짜를 연다 */
          if(absOnHome.length>0) alerts.push({icon:"absent",name:"결석",group:"change",items:absOnHome.map(a=>acName(a.academyId)).filter(Boolean),label:`결석 ${absOnHome.length}개`,color:C.red,
            go:()=>onGoTab("absence")});
          if(makeupOnHome.length>0) alerts.push({icon:"makeup",name:"보충수업",group:"change",items:makeupOnHome.map(a=>acName(a.academyId)).filter(Boolean),label:`보충수업 ${makeupOnHome.length}개`,color:C.orange,
            go:()=>onGoTab("absence")});
          /* 그날 달력 메모 — 맨 아래 (사용자 확정 2026-11-23 순서). 줄바꿈도 그대로 보여 준다 */
          /* [사용자 확정 2026-12-09] 학원 메모는 앞에 '(학원명) ' — 예: (과학) 실험복 챙기기 */
          const memoText=dayMemosList?dayMemosList.map(mm=>{ const a=mm.academyId&&curAc.find(x=>String(x.id)===String(mm.academyId)); return `${a?`(${acKindLabel(a)}) `:""}${mm.text}`; }).join("\n"):dayMemo;
          if(memoText) alerts.push({icon:"memo",name:"메모",group:"action",items:[memoText],memo:true,label:"메모",color:"#D97706",go:()=>onGoMemo&&onGoMemo(true)});   /* 메모 줄은 [메모 관리] 창까지 연다 (2026-12-03) */
          /* [사용자 요청 2026-12-08] 성격별로 모아 그룹 사이에만 구분선 — 일정·준비 → 미션 → 할 일(보상 승인·메모).
             같은 그룹 안의 순서는 그대로 (안정 정렬) */
          /* [사용자 요청 2026-12-08] 방학·결석·보충(학원 변동)도 따로 묶어 선 하나 더 */
          const GROUP_ORDER={schedule:0,mission:1,change:2,action:3};   /* [사용자 요청 2026-12-08] 미션을 학원 변동 위로 */
          return alerts.map((a,i)=>[a,i]).sort((x,y)=>(GROUP_ORDER[x[0].group]-GROUP_ORDER[y[0].group])||(x[1]-y[1])).map(x=>x[0]);
  })();
  /* ── 오늘 학원 카드 한 장에 쓰는 값 — 화면 카드와 공유 이미지가 같이 쓴다 (2026-11-26 함수로 뺌) ── */
  const acDetail=(ac)=>{
        const sc=getScheduleForDay(ac,hDN);
        const [h,m]=(ac._time||"00:00").split(":").map(Number);
        const tm=h*60+m+Number(ac._duration||0);
        const endT=`${String(Math.floor(tm/60)%24).padStart(2,"0")}:${String(tm%60).padStart(2,"0")}`;
        /* 접힌 줄의 시간 자리 — 결석이면 '결석', 보충이면 '보충 14:00–14:40'(시간 없으면 '보충').
           보통 수업은 예전 그대로 '14:00–14:40'. */
        const timeText = ac._absent ? "결석" : ac._vacation ? (holidayName?"휴원":"방학")
          : ac._makeup ? (String(ac._label).includes(":") ? `${ac._label}–${endT}` : ac._label)
          : `${ac._time}–${endT}`;
        const entry=getDailyEntry(childId,ac.id,homeDate);
        const hw=entry.homeworks||[], todos=entry.todos||[];
        /* [사용자 확정 2026-08-17] 결석한 날은 그 학원에 안 가므로 준비물도 없다 —
           카드에도 '없음'으로 나온다. 미션은 집에서 할 수 있으니 그대로 둔다.
           보충 카드는 반대로 늘 챙길 준비물이 그대로 붙는다(_absent 가 false 라 그대로). */
        const sup=(ac._absent||ac._vacation)?[]:(entry.supplies||[]);
        const totalTodoCnt=hw.length+todos.length;
        const doneCnt=hw.filter(h=>h.done).length+todos.filter(t=>t.done).length;
        const allDone=totalTodoCnt>0&&doneCnt===totalTodoCnt;
        const baseSup=(ac._absent||ac._vacation)?[]:(ac.baseSupplies||[]).filter(x=>!(entry.hiddenBase||[]).includes(x));
        /* 미션은 제목을 칩 하나로 보여 준다 — '등록된 미션 없음' 같은 문장보다 짧고 바로 읽힌다.
           아직 안 한 것을 먼저 보여 주고 나머지는 '+N'. 여러 개를 다 칩으로 깔면
           칸이 좁아 줄줄이 접혀서 오히려 길어진다. 자세한 목록·점수는 미션 탭과 ✎ 수정에서 본다. */
        /* [버그 수정 2026-08-17] 펼침 상태의 열쇠는 학원 id 가 아니라 카드 열쇠(_key)다.
           같은 학원이 하루에 정규 수업과 보충으로 두 장 나오는 날(지난주 결석분을 오늘
           보충), 둘 다 ac.id 가 같아 한 장을 펼치면 두 장이 같이 펼쳐졌다(사용자 점검).
           _key 는 정규 카드일 때 String(ac.id) 라, 이미 펼쳐 둔 상태도 그대로 이어진다. */
        const acKey=ac._key||ac.id;
        /* [사용자 확정 2026-11-23] 카드 안 준비물·미션을 '준비물 확인' 창과 같은 체크 버튼으로 —
           누르면 바로 체크(준비물은 아이 탐험일지와 같은 checkedSupplies, 미션은 완료 처리·보상까지).
           누를 때마다 순서가 바뀌면 헷갈리므로 정렬하지 않고 넣은 순서 그대로 둔다. */
        const missionAll=[...hw.map(h=>({...h,kind:"homework"})),...todos.map(t=>({...t,kind:"todo"}))];
        const checkedSup=entry.checkedSupplies||[];
        /* [사용자 확정 2026-11-23] '+N'으로 줄이지 않고 미션을 다 보여 준다 (안 한 것 먼저) */
    return {sc,timeText,entry,hw,todos,sup,totalTodoCnt,doneCnt,allDone,baseSup,acKey,missionAll,checkedSup};
  };
  /* ── 일정 공유 이미지에 넣을 값 (사용자 요청 2026-11-26) — 누를 때 한 번 만든다 ── */
  const [shareData, setShareData] = useState(null);
  const buildShareData=()=>({
    childName:(childrenList.find(c=>String(c.id)===String(childId))||{}).name||"",
    childGender:(childrenList.find(c=>String(c.id)===String(childId))||{}).gender||childGender,
    dateText:fullLabel+(dayTag==="오늘"?" (오늘)":""), dateKey:homeDate,
    listLabel:dayTag?`${dayTag} 챙길 일`:"이 날 챙길 일",
    missionLabel:dayTag?`${dayTag} 미션`:"미션",
    alerts:homeAlerts.map(a=>({icon:a.icon,name:a.name,color:a.color,items:a.items,rows:a.rows,kid:a.kid,allDone:a.allDone,memo:a.memo})),
    academies:homeAc.map(ac=>{
      const d=acDetail(ac);
      const st=getShuttleText(ac,hDN);
      const m=st&&st.match(/^(\d{1,2}:\d{2})\s+([\s\S]+)$/);
      return { key:String(ac._key||ac.id), absent:!!(ac._absent||ac._vacation), kindLabel:acKindLabel(ac), name:ac.name, color:ac.color,
        emoji:getAcademyTheme(ac.name,kidSkin,ac.kind).icon,
        timeText:d.timeText, timeColor:ac._absent?C.red:ac._vacation?"#C79A00":ac._makeup?C.orange:null, duration:d.sc?.duration||null,
        shuttle:st?(m?{time:m[1],place:m[2],arrive:getShuttleArrive(ac,hDN)}:{raw:st,arrive:getShuttleArrive(ac,hDN)}):null,
        supplies:[...d.baseSup.map(x=>({label:x,on:d.checkedSup.includes(x)})),...d.sup.map(x=>({label:x,on:d.checkedSup.includes("+"+x)}))],
        missions:d.missionAll.map(mc=>({text:mc.text,done:!!mc.done,failed:!!mc.failed})),
        badge:d.totalTodoCnt>0?{done:d.allDone,text:d.allDone?"완료 ✓":`미션 ${d.doneCnt}/${d.totalTodoCnt}`}:null };
    }),
    /* [사용자 요청 2026-12-07] 홈 학원 카드 아래 '생활 미션' 카드도 공유 이미지에 넣는다 */
    lifeMissions:homeQuestItems.filter(it=>String(it.academyId)===String(EXTRA_QUEST_ID))
      .map(it=>({text:it.label,done:!!it.done,failed:!!it.failed})),
  });
  const shareBtn=(
    <button onClick={()=>setShareData(buildShareData())} aria-label="일정 이미지로 공유하기" className="jelly-tap"
      style={{flexShrink:0,marginLeft:"auto",width:30,height:30,borderRadius:"50%",border:"none",background:"#F3F4F6",color:SUBD,
        display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",padding:0}}>
      <CareIcon name="share" size={15}/>
    </button>
  );

  return (
    <div>
      {/* 날짜 이동 — [사용자 확정 2026-08-10] 좌우 큰 네모 버튼을 없애고 화살표만 남긴다.
          누르는 자리는 34px 그대로 두되 배경·테두리를 빼서 무게를 덜었다. */}
      {/* [사용자 요청 2026-12-09] [일일 | 주간 | 월간] — 캘린더 탭의 전환 버튼과 같은 모양. 홈은 '일일'.
          날짜바 위·오른쪽 끝 (사용자 요청 2026-12-09 수정) */}
      <div style={{display:"flex",justifyContent:"flex-end",marginTop:-14,marginBottom:2}}>{/* 위 여백 29→15 (사용자 요청 2026-12-09) */}
        <div style={{display:"inline-flex",background:CT.faint,borderRadius:RAD.md,padding:2}}>
          {[{k:"daily",l:"일일"},{k:"week",l:"주간"},{k:"month",l:"월간"}].map(v=>{
            const active=v.k==="daily";
            return (
              <button key={v.k} onClick={()=>{ if(!active&&onGoCalendar) onGoCalendar(v.k); }} className="jelly-tap" aria-pressed={active}
                style={{border:"none",cursor:"pointer",borderRadius:RAD.sm,padding:"4px 10px",fontFamily:"inherit",fontSize:FS.tag,
                  ...(active?{fontWeight:FW.bold,background:"#fff",color:th.main,boxShadow:"0 1px 4px rgba(90,70,60,0.14)"}
                    :{fontWeight:FW.normal,background:"transparent",color:C.sub})}}>{v.l}</button>
            );
          })}
        </div>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:2,marginBottom:14}}>{/* 24→14 (사용자 요청 2026-12-07) */}
        <button onClick={()=>setHomeDate(addDays(homeDate,-1))} className="jelly-tap" aria-label="이전 날"
          style={{width:40,height:40,borderRadius:RAD.sm,background:"none",border:"none",color:C.textSoft,fontSize:22,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:FW.semi,flexShrink:0,fontFamily:"inherit"}}>‹</button>
        <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:5,minWidth:0}}>
          {/* [사용자 확정 2026-12-04] 날짜를 누르면 곧바로 휴대폰 달력이 뜬다 */}
          <span data-date-pick style={{position:"relative",display:"inline-flex",minWidth:0}}>
            <button onClick={e=>openDatePicker(e.currentTarget)} className="jelly-tap" aria-label={`${fullLabel}, 날짜 고르기`}
              style={{background:"none",border:"none",padding:"4px 6px",margin:"-4px -6px",borderRadius:RAD.sm,cursor:"pointer",
                display:"inline-flex",alignItems:"center",gap:4,fontFamily:"inherit",position:"relative",minWidth:0}}>
              <span className="pm-title" style={{fontSize:FS.title,fontWeight:FW.bold,color:C.text,whiteSpace:"nowrap"}}>{fullLabel}</span>
              <span aria-hidden="true" style={{fontSize:14,color:C.textSoft,lineHeight:1,marginTop:2}}>▾</span>
              <HitArea/>
            </button>
            <input type="date" data-date-pick-input tabIndex={-1} aria-hidden="true" value={homeDate}
              onChange={e=>{ if(e.target.value) setHomeDate(e.target.value); }} style={HIDDEN_DATE_INPUT}/>
          </span>
          {dayTag&&<span style={{fontSize:FS.tag,background:th.main,color:"#fff",borderRadius:RAD.sm,padding:"2px 7px",fontWeight:FW.semi,flexShrink:0}}>{dayTag}</span>}
          {!isToday&&(
            <button onClick={()=>setHomeDate(TODAY)}
              style={{background:"none",border:"none",color:th.main,fontSize:FS.tag,cursor:"pointer",padding:"2px 4px",fontWeight:FW.semi,flexShrink:0,fontFamily:"inherit",position:"relative"}}>
              ↩ 오늘로<HitArea/>
            </button>
          )}
        </div>
        <button onClick={()=>setHomeDate(addDays(homeDate,1))} className="jelly-tap" aria-label="다음 날"
          style={{width:40,height:40,borderRadius:RAD.sm,background:"none",border:"none",color:C.textSoft,fontSize:22,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:FW.semi,flexShrink:0,fontFamily:"inherit"}}>›</button>
      </div>

      {/* [사용자 확정 2026-08-10] '오늘 할 일' 3칸 요약으로 바꿨다가 원래의
          '오늘 챙길 일' 칩 카드로 되돌린다 — 사용자 요청. 개수에 따라 높이가
          달라지는 규칙(0개 배너 / 1개 한 줄 / 2개+ 펼침)도 그대로다. */}
      {/* [사용자 확정 2026-08-08] 현황 카드에서 아이 이름·레벨 줄과 요약 3칸(학원·결석·
          보충수업)을 빼고, 감싸던 파스텔 카드도 없앴다. 이름·레벨은 바로 위 아이 선택
          줄에 이미 있고, 요약 3칸의 결석·보충수업은 '오늘 챙길 일' 칩과 겹쳤다.
          이제 이 자리에는 '오늘 챙길 일' 한 칸만 남는다. */}
      <div style={{marginBottom:11}}>{/* 여백 22→32→24→20→14(2026-12-07)→11(2026-12-08) (사용자 확정 2026-12-02: '가는 학원' 띠 위를 4px 줄여 카드가 한 화면에 더 들어오게) */}
        {/* 오늘 챙길 일 알림 */}
        {(()=>{
          const alerts=homeAlerts;   // 계산은 위 homeAlerts (공유 이미지도 같은 값을 쓴다)
          /* [사용자 확정 2026-08-09] 내용 개수에 따라 카드 높이가 달라진다.
             예전엔 준비물 하나뿐인 날에도 두 줄짜리 카드가 자리를 차지해 비어 보였다.
               0개  → 한 줄 완료 배너
               1개  → 라벨과 칩이 한 줄에 나란히
               2개+ → 지금처럼 라벨 아래에 칩을 펼친다 */
          const label=dayTag?`${dayTag} 챙길 일`:"이 날 챙길 일";
          const chip=(a,i)=>(
            <button key={i} onClick={a.go} className="jelly-tap" aria-label={`${a.label} 확인`}
              style={{fontFamily:"'Cafe24Ssurround','Apple SD Gothic Neo','Noto Sans KR',sans-serif",
                fontSize:FS.body,fontWeight:FW.bold,color:mixBlack(a.color,0.5),background:mixWhite(a.color,0.88),
                border:`1px solid ${a.color}33`,borderRadius:RAD.sm,padding:"5px 10px",whiteSpace:"nowrap",
                cursor:"pointer",display:"inline-flex",alignItems:"center",gap:5}}>
              <CareIcon name={a.icon} size={13}/>{a.label}<span style={{fontSize:10,opacity:0.65}}>›</span>
            </button>
          );
          if(alerts.length===0) return (
            /* [사용자 확정 2026-08-16] 챙길 일이 없는 날만 배경이 진해 화면에서 혼자 튀었다 →
               챙길 일이 있을 때 카드와 같은 흰 바탕·같은 테두리로 맞춘다. 글자색은 그대로 둔다. */
            <div style={{background:"#fff",border:`1px solid ${th.main}22`,borderRadius:RAD.md,
              padding:"15px 15px",display:"flex",alignItems:"center",gap:9,boxShadow:SHADOW_PM.sm}}>
              <span style={{flexShrink:0,color:mixBlack(th.main,0.45),display:"flex"}}><CareIcon name="check" size={15}/></span>
              <span style={{fontSize:FS.body,fontWeight:FW.semi,color:mixBlack(th.main,0.45)}}>{label} 없어요!</span>
              {shareBtn}
            </div>
          );
          /* 한 항목 = 한 줄: [아이콘 이름] 가방 · 문제집 · 악보 … ›  (길면 말줄임) */
          return (
            <div style={{background:"#fff",border:`1px solid ${th.main}22`,borderRadius:RAD.md,padding:"12px 15px 8px",boxShadow:SHADOW_PM.sm}}>
              {/* 오른쪽 위 공유 아이콘 — 오늘 일정을 이미지로 (사용자 요청 2026-11-26) */}
              <div style={{display:"flex",alignItems:"center",gap:8,margin:"-4px 0 4px"}}>
                {/* [사용자 요청 2026-12-07] 카드 제목을 16px 굵게, 본문색으로 */}
                <p style={{fontSize:16,fontWeight:FW.bold,margin:0,color:C.text}}>{label}</p>
                {shareBtn}
              </div>
              {alerts.map((a,i)=>(
                <button key={i} onClick={a.go} className="jelly-tap" aria-label={`${a.label} 확인`}
                  style={{width:"100%",display:"flex",alignItems:"flex-start",gap:10,padding:"6px 0",border:"none",
                    /* [사용자 요청 2026-12-08] 구분선은 성격(group)이 바뀌는 곳에만.
                       [버그 2026-12-08] 값을 빼 버리면(스프레드로 없앰) 목록이 바뀔 때 React 가 border-top 을 비우며
                       브라우저 기본 버튼 테두리(2px 회색)가 드러났다 → 없을 때도 none·0 을 늘 적어 준다 */
                    ...(i>0&&alerts[i-1].group!==a.group?{borderTop:`1px solid ${C.border}`,marginTop:4,paddingTop:9}:{borderTop:"none",marginTop:0,paddingTop:6}),
                    background:"none",cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>
                  {/* 왼쪽: 색 동그라미 아이콘 + 힘 뺀 항목명 — 내용에 먼저 눈이 가게 */}
                  <span style={{flexShrink:0,width:92,display:"inline-flex",alignItems:"center",gap:6,fontSize:FS.sub,fontWeight:500,color:C.sub,lineHeight:1.45}}>
                    <span aria-hidden="true" style={{flexShrink:0,width:22,height:22,borderRadius:"50%",background:`${a.color}16`,color:a.color,
                      display:"inline-flex",alignItems:"center",justifyContent:"center"}}><CareIcon name={a.icon} size={12}/></span>{a.name}
                  </span>
                  {/* [사용자 확정 2026-11-23] 대시보드는 누르지 않아도 다 보이게 — 길면 줄을 넘겨 다 쓴다 */}
                  {/* [사용자 요청 2026-12-07] 본문은 힘을 빼고(500), 학원 일정의 시간만 굵게 */}
                  <span style={{flex:1,minWidth:0,fontSize:FS.body,fontWeight:600,color:C.text,lineHeight:1.5,paddingTop:1}}>{/* 600 — 이 앱의 FW.semi 는 800 이라 시간(900)과 구분이 안 돼 숫자로 */}
                    {/* 낱말 중간이나 '·' 앞에서 줄이 갈리지 않게 — 항목마다 '이름 ·'를 한 덩어리로 */}
                    {a.allDone?<span style={{fontSize:FS.tag,fontWeight:FW.bold,padding:"2px 8px",borderRadius:RAD.sm,background:`${C.green}14`,color:DONE_INK}}>완료 ✓</span>
                    :a.rows?<span style={{display:"flex",flexDirection:"column",gap:4}}>{a.rows.map((r,k)=>(
                      <span key={k} style={{display:"flex",alignItems:"center",gap:7,minWidth:0}}>
                        <span aria-hidden="true" style={{flexShrink:0,width:6,height:6,borderRadius:"50%",background:r.color||a.color}}/>
                        <span style={{flexShrink:0,fontWeight:FW.bold}}>{r.time}</span>
                        <span style={{minWidth:0,overflowWrap:"anywhere"}}>{r.name}</span>
                      </span>))}</span>
                    :a.memo?<span style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{a.items[0]}</span>:a.items.map((t,k)=>(
                      <Fragment key={k}><span style={String(t).length>16?{whiteSpace:"normal",overflowWrap:"anywhere"}:{whiteSpace:"nowrap"}}>{t}{a.kid&&a.kid[k]?<KidMark/>:null}{k<a.items.length-1?<span style={{color:C.sub,marginLeft:5}}>·</span>:null}</span>{k<a.items.length-1?" ":null}</Fragment>
                    ))}
                  </span>
                  {a.badge&&<span style={{flexShrink:0,alignSelf:"flex-start",marginTop:2,background:"#FFF7ED",color:"#EA580C",fontSize:FS.tag,fontWeight:FW.bold,
                    padding:"2px 7px",borderRadius:999,whiteSpace:"nowrap"}}>{a.badge}</span>}
                  <span aria-hidden="true" style={{flexShrink:0,fontSize:12,color:"#C4C9D4",fontWeight:400,lineHeight:1.6,paddingTop:1}}>›</span>
                </button>
              ))}
            </div>
          );
        })()}

      </div>

      {/* (2026-11-27 사용자 확정) 휴원·결석·보충 배너는 뺐다 — '오늘 챙길 일'의 휴원·결석·보충수업 줄과 아래 학원 목록이 같은 내용을 보여 준다 */}

      {/* (이동됨) '학원 일정이 없어요' 빈 칸 — 예전엔 학원 칸 '위'에 따로 있었다.
          [사용자 확정 2026-08-16] 오늘의 학원/등록 학원 토글이 생기면서, 빈 칸도
          그 토글 아래 '학원 카드 자리'로 내려갔다. 아래 학원 칸에서 그린다. */}


      {/* ── 학원 칸 머리 — '{날짜} 가는 학원 N곳' 하나만 (사용자 확정 2026-11-30)
             예전 '오늘 가는 학원 / 전체 학원' 토글에서 '전체 학원'은 하단 [학원 관리] 탭으로 옮겼다.
             모양은 그때 고른 쪽 알약 그대로(연한 그라데이션 + 흰 글자). 학원이 없는 날에도 머리는 늘 나온다. */}
      {/* [사용자 확정 2026-12-07] 누르면 아래 학원 카드·생활 미션을 모두 머리 줄만 남게 접고, 다시 누르면 모두 펼친다 (기본 펼침) */}
      <button type="button" ref={acListRef} onClick={()=>setAllCards(!allCardsOpen)} className="jelly-tap"
        aria-expanded={allCardsOpen} aria-label={`${shortDayLabel} 학원 일정 ${allCardsOpen?"모두 접기":"모두 펼치기"}`}
        style={{width:"100%",cursor:"pointer",fontFamily:"inherit",scrollMarginTop:12,position:"relative",
        display:"flex",alignItems:"center",justifyContent:"center",gap:4,margin:"0 0 12px",padding:"9px 10px",borderRadius:RAD.md+2,
        /* [사용자 확정 2026-12-02] 진한 그라데이션이 버튼처럼 보였다 → 연한 테마 틴트 + 진한 글자, 그림자 없이 (섹션 머리 느낌) */
        background:mixWhite(th.main,0.88),color:mixBlack(th.main,0.15),border:`1px solid ${th.main}22`,boxShadow:"none",
        fontSize:FS.body,fontWeight:FW.bold,whiteSpace:"nowrap"}}>
        {/* [사용자 요청 2026-12-09] 가는 곳 / 결석 / 방학(휴원) 을 나눠 적는다.
            가는 곳이 없고 결석·방학만 있으면 '수업 없음 · 결석 1곳' */}
        {(()=>{
          const goingCount=homeAc.filter(isGoing).length, absCount=homeAc.filter(a=>a._absent).length, vacCount=homeAc.filter(a=>a._vacation).length;
          const tail=(absCount?` · 결석 ${absCount}곳`:"")+(vacCount?` · ${holidayName?"휴원":"방학"} ${vacCount}곳`:"");
          const sub={fontSize:FS.sub,fontWeight:FW.semi};
          if(homeAc.length===0) return <>{shortDayLabel} 학원 일정<span style={{...sub,color:C.sub}}>없음</span></>;
          if(goingCount>0) return <>{shortDayLabel} 학원 일정<span style={{...sub,color:th.main}}>{goingCount}곳</span>{tail&&<span style={{...sub,color:C.sub}}>{tail}</span>}</>;
          return <>{shortDayLabel} 수업 없음<span style={{...sub,color:C.sub}}>{tail}</span></>;
        })()}
        <span aria-hidden="true" style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",fontSize:15,lineHeight:1,
          color:mixBlack(th.main,0.15),opacity:0.75}}>{allCardsOpen?"⌃":"⌄"}</span>
      </button>

      {/* ── '오늘의 학원' — 그 날 일정이 없으면 빈 칸을 대신 보여 준다.
             [사용자 확정 2026-08-09] 이모지(😴) 대신 앱 캐릭터로 — 기기마다 모양이
             달라지지 않고 앱의 수채화 톤과도 이어진다. 그림은 그대로 쓰고 자리만
             학원 칸 안으로 옮겼다. 학원을 하나도 등록 안 했으면 문구를 바꿔
             [학원 관리] 탭으로 넘어가야 한다는 걸 알려 준다. */}
      {homeAc.length===0&&(
        <div style={{textAlign:"center",padding:"18px 20px 20px",marginBottom:14,
          background:"#fff",borderRadius:RAD.lg,border:`1.5px dashed ${th.main}40`}}>
          <img src={ADV_SIT_IMG[childGender]||ADV_SIT_IMG.boy} alt="" draggable={false}
            style={{display:"block",height:88,width:"auto",maxWidth:"none",margin:"0 auto"}}/>
          <p style={{color:C.sub,fontSize:FS.cardTitle,fontWeight:FW.normal,margin:"6px 0 0"}}>
            {curAc.length===0?"등록된 학원이 없어요":`${dayTag||fullLabel}은 학원 일정이 없어요`}
          </p>
          {curAc.length===0&&(
            <button onClick={()=>onGoTab&&onGoTab("academy")} className="jelly-tap"
              style={{marginTop:10,padding:"7px 14px",borderRadius:RAD.sm,border:"none",background:th.grad,
                color:"#fff",fontSize:FS.sub,fontWeight:FW.bold,cursor:"pointer",fontFamily:"inherit"}}>
              학원 등록하기
            </button>
          )}
        </div>
      )}
      {homeAc.map((ac,hi)=>{
        const {sc,timeText,hw,todos,sup,totalTodoCnt,doneCnt,allDone,baseSup,acKey,missionAll,checkedSup}=acDetail(ac);   // 계산은 위 acDetail (공유 이미지도 같은 값)
        const missionChips=missionAll;
        return (
          /* [사용자 확정 2026-08-09] 카드 색을 옅게(배경 1F→12), 테두리는 한 단계 진하게(45→55),
             그림자는 약하게, 카드 간격은 14로 통일. 왼쪽 세로선만 원래 색을 유지해 구분을 준다. */
          /* [사용자 확정 2026-08-10] 학원마다 카드를 통째로 칠하면 학원이 늘수록 화면이 요란해진다.
             카드 배경은 흰색으로 통일하고, 학원 고유색은 왼쪽 세로선과 종류 글자에만 쓴다. */
          <div key={ac._key||ac.id} style={{background:"#fff",borderRadius:RAD.md,marginBottom:14,border:`1px solid ${C.border}`,boxShadow:SHADOW_PM.sm,overflow:"hidden",display:"flex"}}>
            <div style={{width:4,background:ac.color,flexShrink:0}}/>
            <div style={{flex:1,minWidth:0}}>
            {/* [사용자 확정 2026-08-09] 접었을 땐 '종류 · 시간 범위'만.
                나머지(학원 이름·수업 시간·셔틀·준비물·미션·편집)는 펼쳐야 나온다 —
                학원이 여럿인 날 카드가 화면을 다 잡아먹어서 오늘 일정을 한눈에 못 봤다.
                요약은 "뭘 하러 몇 시에 가나"(피아노 · 08:45–09:25)만 답하면 되고,
                "어느 학원인가"(노아피아노)는 전화·셔틀을 볼 때 필요하므로 상세로 내렸다.
                시각 하나만 있으면 수업 시작인지 차량 도착인지 헷갈려서 범위로 쓴다. */}
            {/* [버그 수정 2026-08-16 · 실기기에서 해결 확인] 오른쪽 끝 화살표를 누르면
                눌림 효과만 나고 상세가 안 열렸다. 줄 전체가 버튼 하나라 화살표만 죽을
                구조가 아니고, 에뮬레이터에서는 마우스·터치 모두(200ms 누르고 떼는 것까지)
                재현되지 않았다. 실기기에서만 나는 문제라 아래 세 가지를 한꺼번에 넣었고
                그 뒤 정상 동작을 확인했다.
                  · 화살표를 오른쪽 끝에서 안쪽으로 (버튼 오른쪽 여백 12→16, 화살표에
                    24x24 자리). 화살표 중심이 화면 끝에서 34px→44px 안으로 들어간다 —
                    안드로이드 '가장자리 뒤로가기 제스처' 구역(끝에서 20~24px)에 손가락
                    접촉면이 걸리면 누름 표시만 나고 클릭이 취소된다.
                  · touchAction:manipulation — 두 번 눌러 확대 판정을 기다리다 클릭이 삼켜짐
                  · userSelect:none — 글자 위에서 선택 제스처로 빠지며 클릭이 취소됨
                [주의] 오른쪽 여백을 다시 줄이면 같은 증상이 돌아올 수 있다. */}
            {/* [사용자 확정 2026-11-28] 학원 카드는 처음부터 펼쳐 둔다 — 접은 것만 기억한다(false) */}
            <button onClick={()=>{ const o=isCardOpen(ac); setHomeAcOpen(p=>({...p,[acKey]:!o})); }} className="jelly-tap"
              aria-expanded={isCardOpen(ac)} aria-label={`${ac.name} 자세히`}
              style={{width:"100%",border:"none",background:"transparent",padding:"10px 16px 10px 12px",
                display:"flex",alignItems:"center",gap:9,cursor:"pointer",textAlign:"left",fontFamily:"inherit",
                touchAction:"manipulation",userSelect:"none",WebkitUserSelect:"none"}}>
              <span style={{flex:1,minWidth:0,display:"flex",alignItems:"center",gap:7,
                overflow:"hidden",whiteSpace:"nowrap"}}>
                <span className="pm-title" style={{fontSize:FS.title,fontWeight:FW.bold,color:ac.color,minWidth:0,
                  overflow:"hidden",textOverflow:"ellipsis"}}>{acKindLabel(ac)}</span>
                {/* 시간은 한 단계 진하게 — 접힌 줄에서 가장 자주 읽는 값이다 (사용자 확정) */}
                <span style={{fontSize:FS.cardTitle,fontWeight:FW.semi,flexShrink:0,
                  color:ac._absent?C.red:ac._vacation?"#C79A00":ac._makeup?C.orange:C.text}}>{timeText}</span>
                {/* [사용자 요청 2026-12-09] 학원 이름이 과목명과 같으면 펼친 안쪽 이름 줄을 빼고, 수업 길이는 여기 시간 옆에 */}
                {ac.name===acKindLabel(ac)&&!ac._absent&&!ac._vacation&&!ac._makeup&&sc?.duration&&(
                  <span style={{flexShrink:0,fontSize:FS.sub,...SUB_LABEL}}>{sc.duration}분</span>)}
              </span>
              {/* [사용자 확정 2026-08-10] '✓'와 '0/1'이 섞여 기준이 달라 보였다.
                  무엇의 상태인지까지 적어 한 벌로 맞춘다. 미션이 없으면 배지 자체를 안 그린다. */}
              {totalTodoCnt>0&&(
                <span style={{flexShrink:0,fontSize:FS.tag,fontWeight:FW.semi,padding:"3px 8px",borderRadius:RAD.sm,
                  background:allDone?`${C.green}14`:`${C.orange}14`,color:allDone?DONE_INK:C.orange}}>
                  {allDone?"미션 완료 ✓":`미션 ${doneCnt}/${totalTodoCnt}`}
                </span>
              )}
              {/* [사용자 확정 2026-12-02] '미션 n/m' 배지와 붙어 있었다 → 꺾쇠에 여백(4px 6px)·왼쪽 간격을 줘 누르기 쉽게 */}
              <span aria-hidden style={{flexShrink:0,width:24,height:24,padding:"4px 6px",marginLeft:2,display:"flex",
                alignItems:"center",justifyContent:"center",fontSize:12,color:"#B9B3AD",fontWeight:FW.bold,
                transition:"transform .2s",transform:isCardOpen(ac)?"rotate(180deg)":"none"}}>⌄</span>
            </button>
            {isCardOpen(ac)&&(
            /* [사용자 확정 2026-08-10] 줄마다 한 항목씩 세로로 늘어놔 카드가 너무 길었다.
               펼쳐도 아래 학원(수학·태권도)이 같이 보이게 3단으로 압축한다.
                 ① 🎹 학원 이름 · 40분 수업            ☎ 💬
                 ② 🚌 16:00  아파트 정문
                 ③ 준비물 [악보]      오늘 미션 [없음]
                                                  ✎ 수정
               '총 40분 수업'을 이름 옆으로 붙이고, '등록된 미션 없음' 문장은 칩으로 바꿨다.
               간격은 ①②사이 10 / ②③사이 16 / ③과 수정 14 (사용자 지정값). */
            <div style={{padding:"10px 16px 10px"}}>
              {/* ① 학원 이름 · 수업 길이 — [사용자 요청 2026-12-09] 이름이 머리 줄 과목명과 같으면 '50분 수업'만 */}
              {ac.name!==acKindLabel(ac)&&(
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                {/* 이름과 '· 40분 수업'을 한 덩어리 글로 두면 320px에서 '40분 …'처럼
                    꼬리부터 잘렸다 → 이름만 줄어들게 하고 수업 길이는 통째로 지킨다. */}
                <p style={{flex:1,minWidth:0,margin:0,display:"flex",alignItems:"baseline",gap:5}}>
                  {(<>
                  <span style={{minWidth:0,fontSize:FS.cardTitle,fontWeight:FW.bold,color:C.text,
                    overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                    <EmojiIcon emoji={getAcademyTheme(ac.name,kidSkin,ac.kind).icon} size={FS.cardTitle}
                      style={{verticalAlign:"-0.18em",marginRight:4}}/>{ac.name}
                  </span>
                  {sc?.duration&&<span style={{flexShrink:0,fontSize:FS.sub,...SUB_LABEL,whiteSpace:"nowrap"}}>
                    · {sc.duration}분 수업</span>}
                  </>)}
                </p>
                {/* (이동됨) 전화·문자 원형 버튼 — 아래 '준비물·미션 수정'과 같은 줄 왼쪽 끝으로
                    옮겼다 (사용자 확정 2026-08-16). 이름 줄에 있으니 긴 학원 이름과 자리를
                    다퉜고, 누르는 것끼리 한 줄에 모이는 편이 찾기 쉽다. */}
              </div>
              )}
              {/* ② 셔틀 — 시각은 진하게, 장소는 보통 굵기 */}
              {(()=>{
                const shuttleText=getShuttleText(ac,hDN);
                if(!shuttleText||ac._absent||ac._vacation) return null;   /* 안 가는 날(결석·방학)은 셔틀 줄을 숨긴다 (2026-12-09) */
                const m=shuttleText.match(/^(\d{1,2}:\d{2})\s+([\s\S]+)$/);
                const arr=getShuttleArrive(ac,hDN);
                return (
                  <p style={{margin:"0 0 12px",display:"flex",alignItems:"flex-start",gap:5,fontSize:FS.sub,fontWeight:FW.normal,color:SUBD,lineHeight:1.35}}>
                    <span style={{marginTop:1,flexShrink:0}}><CareIcon name="shuttle" size={13}/></span>
                    <span style={{minWidth:0,whiteSpace:"pre-wrap"}}>
                      {m?<><span style={{fontWeight:FW.bold,color:C.text}}>{m[1]} 출발</span>{arr&&<span style={{fontWeight:FW.bold,color:C.text}}> · {arr} 도착</span>}{"  "}<span style={SUB_LABEL}>{m[2]}</span></>:<>{shuttleText}{arr&&<span style={{fontWeight:FW.bold,color:C.text}}> · {arr} 도착</span>}</>}
                    </span>
                  </p>
                );
              })()}
              {/* ③ 준비물 위, 오늘 미션 아래 — 늘 두 줄.
                     [사용자 확정 2026-08-17] 예전엔 둘 다 짧으면 한 줄에 나란히 붙었는데,
                     학원마다 한 줄이었다 두 줄이었다 해서 카드끼리 층이 안 맞았다.
                     준비물이 하나뿐이어도 미션은 늘 그 아래로 내린다. */}
              <div style={{display:"flex",flexDirection:"column",alignItems:"flex-start",gap:8,marginBottom:10}}>
                {/* [사용자 확정 2026-11-27] 라벨은 왼쪽에 고정, 칩은 따로 묶어 옆으로 먼저 잇고
                    넘치면 라벨 아래가 아니라 첫 칩 시작선에 맞춰 줄바꿈 (두 줄의 칩 시작선도 같게) */}
                <div style={{width:"100%",display:"flex",alignItems:"flex-start",gap:8}}>
                  <span style={{...rowLabel}}>
                    <CareIcon name="bag" size={14}/>
                    <span style={{fontSize:FS.tag,...SUB_LABEL}}>준비물</span>
                  </span>
                  <div style={chipWrap}>
                  {(()=>{
                    const supN=baseSup.length+sup.length;
                    if(supN===0) return <span style={noneTxt}>없음</span>;   /* 등록 0개 — 칩 대신 연한 글씨 (2026-12-09) */
                    const supAll=baseSup.every(x=>checkedSup.includes(x))&&sup.every(x=>checkedSup.includes("+"+x));
                    const dk=`${acKey}:sup`;
                    if(supAll&&!doneExpand[dk]) return doneBadge(supN,()=>setDoneExpand(p=>({...p,[dk]:true})),"준비물");
                    return (<>
                      {baseSup.map((x,i)=><CheckChip key={`b${i}`} label={x} accent="#3B82F6" on={checkedSup.includes(x)}
                        onPress={onToggleSupply?()=>onToggleSupply(ac.id,homeDate,x):null}/>)}
                      {sup.map((x,i)=><CheckChip key={`d${i}`} label={x} accent="#3B82F6" on={checkedSup.includes("+"+x)}
                        onPress={onToggleSupply?()=>onToggleSupply(ac.id,homeDate,"+"+x):null}/>)}
                    </>);
                  })()}
                  </div>
                </div>
                {/* [사용자 확정 2026-12-02] 오늘 미션도 준비물과 같은 라벨 폭(72)·칩 묶음 — 두 줄의 칩 시작선을 맞춘다
                    (2026-11-27 의 '정렬선 안 맞춤'을 바꿈) */}
                <div style={{width:"100%",display:"flex",alignItems:"flex-start",gap:8}}>
                  <span style={{...rowLabel,minWidth:72}}>
                    <CareIcon name="mission" size={14}/>
                    <span style={{fontSize:FS.tag,...SUB_LABEL}}>{dayTag?`${dayTag} 미션`:"미션"}</span>{/* 보는 날짜에 맞춰 (B16, 2026-12-03) */}
                  </span>
                  <div style={chipWrap}>
                  {totalTodoCnt===0
                    ? <span style={noneTxt}>없음</span>
                    : (allDone&&!doneExpand[`${acKey}:m`])
                    ? doneBadge(totalTodoCnt,()=>setDoneExpand(p=>({...p,[`${acKey}:m`]:true})),"미션")
                    : missionChips.map((mc,i)=>(
                        <CheckChip key={`m${i}`} label={mc.text} on={!!mc.done} failed={!!mc.failed}
                          onPress={onToggleQuest&&!mc.failed?()=>onToggleQuest({...mc,academyId:ac.id,date:homeDate}):null}/>
                      ))}
                  </div>
                </div>
                {/* [사용자 확정 2026-12-09] 이 학원 메모 — 있을 때만 미션 줄 아래에 (누르면 그날 메모 관리) */}
                {(()=>{
                  const acMemos=(dayMemosList||[]).filter(mm=>mm.academyId&&String(mm.academyId)===String(ac.id));
                  if(!acMemos.length) return null;
                  return (
                    <div style={{width:"100%",display:"flex",alignItems:"flex-start",gap:8}}>
                      <span style={{...rowLabel,minWidth:72}}>
                        <CareIcon name="memo" size={14}/>
                        <span style={{fontSize:FS.tag,...SUB_LABEL}}>메모</span>
                      </span>
                      <button onClick={onGoMemo?()=>onGoMemo(true):undefined}
                        style={{flex:1,minWidth:0,border:"none",background:"none",padding:"5px 0 0",textAlign:"left",cursor:onGoMemo?"pointer":"default",fontFamily:"inherit",
                          display:"flex",flexDirection:"column",gap:3,fontSize:FS.body,fontWeight:600,color:C.text,lineHeight:1.45}}>
                        {acMemos.map((mm,i)=><span key={mm.id||i} style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{mm.text}</span>)}
                      </button>
                    </div>
                  );
                })()}
              </div>
              {/* 맨 아랫줄 — 오른쪽 끝에 '미션 수정 · 준비물 수정'.
                  [사용자 확정 2026-12-02] 홈 학원 카드에서는 전화·문자 버튼을 뺐다(학원 관리 탭에 그대로 있다).
                  수정 버튼은 예전 전화·문자 버튼 색 — 흰 바탕 + 학원색 글자·옅은 학원색 테두리 */}
              {/* [사용자 요청 2026-12-09] 오른쪽 끝에 같은 모양 세 버튼 — 출결·메모 · 미션 수정 · 준비물 수정.
                  [출결·메모]는 버튼 위쪽으로 작은 메뉴(결석·보충 등록 / 방학 설정 / 메모 추가) — 카드가 overflow:hidden 이라 위로 연다 */}
              <div style={{display:"flex",alignItems:"center",justifyContent:"flex-end",flexWrap:"wrap",gap:6}}>
                {(onAcAttendAction||onGoMemo)&&(()=>{
                  const mk=String(ac._key||ac.id), open=attendMenuKey===mk;
                  const items=[
                    onAcAttendAction&&{k:"absent",l:"결석·보충 등록",icon:"absent",go:()=>onAcAttendAction("absent",ac,homeDate)},
                    onAcAttendAction&&{k:"vacation",l:"방학 설정",icon:"vacation",go:()=>onAcAttendAction("vacation",ac,homeDate)},
                    onGoMemo&&{k:"memo",l:"메모 추가",icon:"memo",go:()=>onGoMemo(true,ac.id)},
                  ].filter(Boolean);
                  return (
                    <span style={{position:"relative",display:"inline-flex",flexShrink:0}}>
                      <button onClick={()=>setAttendMenuKey(k=>k===mk?null:mk)} className="jelly-tap" aria-haspopup="menu" aria-expanded={open} style={editChip(C.text)}>
                        <CareIcon name="absent" size={12}/>출결·메모<HitArea/>
                      </button>
                      {open&&(<>
                        <span onClick={()=>setAttendMenuKey(null)} style={{position:"fixed",inset:0,zIndex:40}}/>
                        {/* 오른쪽 끝에 맞추면 메뉴가 카드 왼쪽 밖으로 나가 잘렸다 → 버튼 왼쪽에 맞춰 오른쪽으로 편다 */}
                        <span role="menu" style={{position:"absolute",left:0,bottom:"calc(100% + 6px)",zIndex:41,minWidth:150,background:"#fff",
                          border:`1px solid ${C.border}`,borderRadius:RAD.md,boxShadow:"0 8px 24px rgba(20,24,60,0.14)",padding:4,display:"flex",flexDirection:"column"}}>
                          {items.map(it=>(
                            <button key={it.k} role="menuitem" onClick={()=>{ setAttendMenuKey(null); it.go(); }}
                              style={{display:"flex",alignItems:"center",gap:8,minHeight:40,padding:"0 10px",border:"none",borderRadius:RAD.sm,background:"transparent",
                                cursor:"pointer",fontFamily:"inherit",fontSize:FS.body,fontWeight:FW.semi,color:C.text,textAlign:"left",whiteSpace:"nowrap"}}>
                              <span style={{color:th.main,display:"flex"}}><CareIcon name={it.icon} size={14}/></span>{it.l}
                            </button>
                          ))}
                        </span>
                      </>)}
                    </span>
                  );
                })()}
                {/* [사용자 확정 2026-11-28] '미션 수정'도 다시 둔다 — 미션 창은 미션 탭과 같은 비밀번호 확인 뒤에 열린다(App) */}
                {onEditMission&&(
                  <button onClick={()=>onEditMission(ac,homeDate)} className="jelly-tap" style={editChip(C.text)}>
                    <CareIcon name="mission" size={12}/>미션 수정<HitArea/>
                  </button>
                )}
                <button onClick={()=>onEditDaily(ac,homeDate)} className="jelly-tap" style={editChip(C.text)}>
                  <CareIcon name="pencil" size={12}/>준비물 수정<HitArea/>
                </button>
              </div>
            </div>
            )}
            </div>
          </div>
        );
      })}

      {/* ── 생활 미션 (사용자 확정 2026-11-28) — 학원 카드 아래, 학원과 상관없는 할 일(세수하기·장난감 정리 …).
             [사용자 확정 2026-12-02] 위의 그라데이션 띠는 걷고, 미션이 있든 없든 같은 흰 카드(왼쪽 테마 세로선) 하나로.
             머리 제목은 '생활 미션', 본문의 '생활 습관' 줄은 뺐다.
               · 0개   : 머리 오른쪽 회색 '없음' + '등록된 생활 미션이 없어요' + 오른쪽 아래 [＋ 미션 추가]
               · 1개 이상: 머리 오른쪽 '완료 ✓' / '미션 n/m' + 체크 칩·코인·아이가+ + 오른쪽 아래 [미션 수정] */}
      {(()=>{
        const life=homeQuestItems.filter(it=>String(it.academyId)===String(EXTRA_QUEST_ID));
        const lifeAc={id:EXTRA_QUEST_ID,name:"생활 습관 미션",color:th.main};
        const done=life.filter(it=>it.done).length;
        const empty=life.length===0;
        const editBtn=(label,icon)=>onEditMission&&(
          <button onClick={()=>onEditMission(lifeAc,homeDate)} className="jelly-tap" style={editChip(C.text)}>
            {icon&&<CareIcon name={icon} size={12}/>}{label}<HitArea/>
          </button>
        );
        /* [사용자 확정 2026-12-05] 0개면 큰 빈 카드 대신 한 줄 — '🌱 생활 미션' + 오른쪽 [＋ 추가] */
        if(empty) return (
          <div style={{marginTop:6,marginBottom:14,background:"#fff",borderRadius:RAD.md,border:`1px solid ${C.border}`,boxShadow:SHADOW_PM.sm,overflow:"hidden",display:"flex"}}>
            <div style={{width:4,background:SUBD,flexShrink:0}}/>
            <div style={{flex:1,minWidth:0,padding:"8px 8px 8px 12px",display:"flex",alignItems:"center",gap:8}}>
              <span className="pm-title" style={{flex:1,minWidth:0,fontSize:FS.title,fontWeight:FW.bold,color:C.text,display:"inline-flex",alignItems:"center",gap:6}}>
                <EmojiIcon emoji="🌱" size={16}/>생활 미션
              </span>
              {editBtn("＋ 추가",null)}
            </div>
          </div>
        );
        return (
          <div style={{marginTop:6,marginBottom:14,background:"#fff",borderRadius:RAD.md,border:`1px solid ${C.border}`,boxShadow:SHADOW_PM.sm,overflow:"hidden",display:"flex"}}>
            {/* [사용자 확정 2026-12-02] 세로선은 짙은 회청색(SUBD) — 아이 테마색이면 같은 색 학원 카드와 헷갈렸다 */}
            <div style={{width:4,background:SUBD,flexShrink:0}}/>
            <div style={{flex:1,minWidth:0,padding:"12px 14px 12px 12px"}}>
              {/* [사용자 요청 2026-12-07] 제목 줄을 누르면 아래 미션·수정 버튼을 접고 펼친다 (기본 펼침) */}
              <div role="button" tabIndex={0} onClick={()=>setLifeOpen(v=>!v)}
                onKeyDown={e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); setLifeOpen(v=>!v); } }}
                aria-expanded={lifeOpen} aria-label={`생활 미션 ${lifeOpen?"접기":"펼치기"}`}
                style={{display:"flex",alignItems:"center",gap:8,marginBottom:lifeOpen?10:0,cursor:"pointer"}}>
                <span className="pm-title" style={{flex:1,fontSize:FS.title,fontWeight:FW.bold,color:C.text}}>생활 미션</span>
                <span style={{flexShrink:0,fontSize:FS.tag,fontWeight:FW.semi,padding:"3px 8px",borderRadius:RAD.sm,
                  ...(empty?{background:"#F1F5F9",color:"#64748B"}
                    :{background:done===life.length?`${C.green}14`:`${C.orange}14`,color:done===life.length?DONE_INK:C.orange})}}>
                  {empty?"없음":done===life.length?"완료 ✓":`미션 ${done}/${life.length}`}
                </span>
                <span aria-hidden="true" style={{flexShrink:0,width:16,textAlign:"center",fontSize:15,lineHeight:1,color:SUBD,opacity:0.75}}>{lifeOpen?"⌃":"⌄"}</span>
              </div>
              {lifeOpen&&(<>
              {empty?(
                <p style={{margin:"0 0 2px",fontSize:FS.sub,...SUB_LABEL,color:SUBD}}>등록된 생활 미션이 없어요</p>
              ):(
                <div style={{display:"flex",flexDirection:"column",alignItems:"flex-start",gap:7,paddingLeft:2}}>
                  {life.map(it=>(
                    <div key={`${it.kind}:${it.id}`} style={{display:"flex",alignItems:"center",gap:6,maxWidth:"100%",minWidth:0}}>
                      <CheckChip label={it.label} on={!!it.done} failed={!!it.failed}
                        onPress={onToggleQuest&&!it.failed?()=>onToggleQuest({...it,academyId:EXTRA_QUEST_ID,date:homeDate}):null}/>
                      {/* (뺐음 2026-12-02 사용자 확정) '+N코인' 배지 — 학원 카드 미션처럼 코인은 안 보인다 */}
                      {it.byKid&&<span style={{flexShrink:0,fontSize:FS.tag,fontWeight:FW.bold,padding:"2px 7px",borderRadius:RAD.pill,background:`${C.red}14`,color:C.red}}>아이가+</span>}{/* 붉은 계열 (사용자 확정 2026-12-02) */}
                    </div>
                  ))}
                </div>
              )}
              <div style={{display:"flex",justifyContent:"flex-end",marginTop:onEditMission?8:0}}>
                {empty?editBtn("＋ 미션 추가","mission"):editBtn("미션 수정","mission")}
              </div>
              </>)}
            </div>
          </div>
        );
      })()}

      {/* [사용자 확정 2026-08-10] 빨간날에 학원을 앱이 알아서 다 빼면, 그날 여는 학원이
          있을 때 준비물·미션이 통째로 안 보인다. 그래서 자동으로 빼지 않고
          공휴일에만 이 줄을 띄워, 쉬는 학원만 골라 휴원 처리하게 한다.
          고른 결과는 기존 방학·휴원(v6_vac)에 하루짜리로 들어가므로
          홈·달력·학원 화면이 이미 아는 방식대로 '휴원'으로 보인다. */}
      {/* [사용자 확정 2026-08-16] 이 줄은 '그날' 쉬는 학원을 고르는 것이라
          날짜와 무관한 '등록 학원'을 볼 때는 뜻이 맞지 않는다 → 오늘의 학원일 때만. */}
      {holidayName&&(homeAc.length>0||vacAcToday.length>0)&&(
        /* [사용자 확정 2026-11-27] 빨간 점선 상자 → 캘린더 알림 줄처럼 흰 바탕·얇은 회색 테두리 한 줄 (공휴일 이름만 빨강) */
        <button onClick={()=>onHolidayRest&&onHolidayRest(holidayName)} className="jelly-tap"
          style={{width:"100%",marginTop:homeAc.length>0?2:0,marginBottom:4,padding:"10px 12px",borderRadius:RAD.md,
            border:"1px solid #E5E7EB",background:"#fff",cursor:"pointer",fontFamily:"inherit",
            display:"flex",alignItems:"center",gap:8,textAlign:"left"}}>
          <span style={{flexShrink:0,display:"inline-flex",alignItems:"center",gap:5,fontSize:FS.tag,fontWeight:FW.bold,color:C.red}}>
            <CareIcon name="vacation" size={13}/>{holidayName}
          </span>
          <span style={{flex:1,minWidth:0,fontSize:FS.sub,fontWeight:FW.normal,color:SUBD,
            overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
            {vacAcToday.length>0?`${vacAcToday.length}곳 쉬어요 · 바꾸기`:"쉬는 학원 고르기"}
          </span>
          <span style={{flexShrink:0,fontSize:12,fontWeight:FW.bold,color:"#B9B3AD"}}>›</span>
        </button>
      )}

      {/* ── 그날의 미션 (보기 전용) ──────────────────────────────────────
          [사용자 확정 2026-11-21] 홈은 '그날 일정을 한눈에 보는 곳'으로 — 학원 아래에 미션도 늘어놓는다.
          모양은 미션 탭의 미션 줄(제목 크게 · 아래 학원점·학원명·종류 · 점수 배지)을 가져오되,
          카드는 위 학원 카드와 같은 흰 카드 + 왼쪽 학원색 세로선으로 맞춘다.
          추가·수정·삭제는 설정 쪽에서 한다(사용자 계획). 완료 체크(○→✓)만은 여기서도 된다(사용자 확정). */}
      {/* (옮김 2026-11-30) '전체 학원' 아래 학원비 — 하단 [학원 관리] 탭 맨 위로 옮겼다 */}

      {/* (뺐음 2026-11-23 사용자 확정) 학원 아래 '오늘의 미션' 목록 — 미션은 위 '오늘 챙길 일'과
          학원 카드 안에서 다 보인다. 체크는 미션 탭에서 한다. */}

      {/* 일정 공유 — 이미지 미리보기 + 휴대폰 공유창 (사용자 요청 2026-11-26) */}
      <ShareTodaySheet open={!!shareData} data={shareData||{}} th={th} onClose={()=>setShareData(null)} onToast={onToast}/>
    </div>
  );
}
