/* ════════════════════════════════════════════════════════════════════════
   ParentHomeTab — 엄마용 '홈' 화면
   ────────────────────────────────────────────────────────────────────────
   App.jsx 안에 있던 홈 탭을 그대로 옮겼다 (CLAUDE.md 규칙 3 — 화면을 고칠 때
   그 화면을 컴포넌트로 뺀다). 그리기만 하고 저장은 하지 않는다 —
   학원·결석·미션 데이터는 전부 App이 들고 있고, 여기는 받은 값을 늘어놓고
   눌림만 위로 알린다. 그래서 저장 키(v6_ac / v6_abs / v6_daily)는 손대지 않는다.

   화면 순서 (사용자 확정 2026-08-09)
     날짜 이동 → 오늘 챙길 일 → 오늘의 학원(접힘/펼침) → 결석·보충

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

import { Fragment, useRef, useState } from "react";
import { C, FS, FW, RAD, mixWhite, mixBlack, SHADOW, DEFAULT_HOMEWORK_SCORE, SUB_LABEL, EXTRA_QUEST_ID } from "../../data/tokens.js";
import { TODAY, addDays } from "../../utils/dates.js";
import { hasClassOnDay, getScheduleForDay, getShuttleText, makeupTimeText, getDayPlan, feeDueDay } from "../../data/sampleData.js";
import { ADV_SIT_IMG, getHolidayName } from "../../data/characters.js";
import CareIcon from "./CareIcons.jsx";
import EmojiIcon from "../EmojiIcon.jsx";
import RegisteredAcademyList from "./RegisteredAcademyList.jsx";
import ShareTodaySheet from "./ShareTodaySheet.jsx";
import SectionHead from "./SectionHead.jsx";
import { RowAct } from "./AcademyTab.jsx";

/* [사용자 확정 2026-08-10] 카드 안 보조 글자가 너무 연해 잘 안 읽혔다 →
   C.sub(#8890B0)보다 한 단계 진한 청회색. 칩은 펼친 카드에서 한 모양으로 쓴다. */
const SUBD="#5F678C";
const chip={fontSize:FS.sub,fontWeight:FW.normal,padding:"3px 9px",borderRadius:RAD.lg,lineHeight:1.5};
/* 학원 카드 '준비물'·'오늘 미션' 줄 — 라벨 고정폭(두 줄 칩 시작선 맞춤) + 칩 묶음 (2026-11-27) */
const rowLabel={display:"inline-flex",alignItems:"center",gap:5,flexShrink:0,color:SUBD,minWidth:72,minHeight:30};
const chipWrap={flex:1,minWidth:0,display:"flex",flexWrap:"wrap",alignItems:"center",gap:6};
/* 체크 버튼 — '준비물 확인' 창(TodayCareModals)의 버튼과 같은 모양·색 (사용자 확정 2026-11-23)
   안 한 것: 흰 바탕·회색 테두리·○ / 한 것: 초록 바탕·초록 글자·✓ / 미완료(실패): 흐린 회색, 못 누름 */
function CheckChip({ label, on, failed = false, onPress }){
  const G=C.green;
  return (
    <button onClick={onPress||undefined} disabled={!onPress} className="jelly-tap"
      aria-label={`${label} ${failed?"미완료":on?"체크 해제":"체크"}`} aria-pressed={on}
      style={{fontFamily:"inherit",fontSize:FS.sub,fontWeight:FW.semi,padding:"6px 11px",borderRadius:RAD.pill,maxWidth:"100%",
        cursor:onPress?"pointer":"default",background:on?`${G}1F`:failed?`${C.sub}10`:"#fff",
        border:`1px solid ${on?G+"88":C.border}`,color:on?G:failed?"#A6ADBD":SUBD,
        textDecoration:failed?"line-through":"none",display:"inline-flex",alignItems:"center",gap:6,minWidth:0}}>
      <span style={{flexShrink:0,display:"flex"}}><CareIcon name={on?"check":"checkEmpty"} size={14}/></span>
      {/* [사용자 확정 2026-11-27] 긴 글자는 두 줄까지 보이고, 그 이상만 '…' */}
      <span style={{minWidth:0,overflow:"hidden",whiteSpace:"normal",wordBreak:"keep-all",overflowWrap:"anywhere",textAlign:"left",lineHeight:1.3,
        display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"}}>{label}</span>
    </button>
  );
}

export default function ParentHomeTab({
  th, CT, TM, childId, childGender, kidSkin, curAc = [], curAbs = [],
  homeDate, setHomeDate, homeAcOpen = {}, setHomeAcOpen, navH = 58,
  isVacationDay, getDailyEntry, getQuestItemsForDate, getChildRewardRequests,
  acKindLabel, getAcademyTheme,
  onGoTab, onGoReward, onOpenSupplyCheck, onOpenMissionCheck, onSms, onEditDaily,
  onEditMission,   // [2026-11-28] 미션 수정(학원·생활) — App 이 비밀번호 확인 뒤 미션 창을 연다
  onHolidayRest,
  /* [사용자 확정 2026-11-21] 학원비 칩 — 그달 납부했는지(App 의 paidStatus)와 누르면 학원비 탭으로 */
  isFeePaid = () => false, onGoFee, feePanel = null,
  /* [사용자 확정 2026-11-21] 홈의 미션은 보기 전용이지만 '완료 체크'만은 여기서 한다 (아이가 깜빡했을 때) */
  onToggleQuest, onToggleSupply, questCoinOf = (it) => 0, coinEmoji = "💎",
  dayMemo = "", onGoMemo,
  /* '등록 학원' 토글용 — 학원 탭이 쓰던 것과 같은 콜백을 그대로 받는다 */
  childrenList = [], showSample = false,
  onAddAcademy, onEditAcademy, onCopyAcademy, onCopyAccount, onOpenMap, onSeedSample,
  onToast,
}) {
  /* 학원 칸에 무엇을 보여 줄지 — "today"(그날 일정) | "all"(등록 목록).
     탭을 옮기면 이 화면이 통째로 사라졌다 다시 그려지므로 늘 '오늘의 학원'으로 돌아온다.
     매일 여는 홈의 기본은 오늘 일정이어야 한다는 뜻이라 이 초기화가 맞다. */
  const [acView, setAcView] = useState("today");
  const feeRef = useRef(null);
  /* '학원비' 줄을 누르면 — 학원비 탭이 없어졌으니 '전체 학원'으로 넘겨 학원비 칸까지 내려 준다 */
  const goFeeSection = (month) => {
    if (onGoFee) onGoFee(month, hd.getFullYear());
    setAcView("all");
    setTimeout(() => { try { feeRef.current && feeRef.current.scrollIntoView({ behavior: "smooth", block: "start" }); } catch { /* 무시 */ } }, 60);
  };
  const [regAcOpen, setRegAcOpen] = useState({});   // 등록 학원에서 펼친 카드 (아코디언)
  const canCopy = childrenList.filter(c => c.id !== childId).length > 0;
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
  const homeAc=getDayPlan(curAc,curAbs,homeDate,hDN,(acId)=>isVacationDay(childId,acId,homeDate));
  const vacAcToday=curAc.filter(a=>hasClassOnDay(a,hDN)&&isVacationDay(childId,a.id,homeDate));
  /* [사용자 확정 2026-09-28] '전체 학원'에서도 이 날 가는 곳을 바로 알 수 있게 — homeAc(그날
     실제로 가는 곳, 결석 제외)와 같은 학원을 표시한다. RegisteredAcademyList 로 넘긴다. */
  const todayAcIds=new Set(homeAc.filter(a=>!a._absent).map(a=>String(a.id)));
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
  const homeSupplyAc=[...homeAc.filter(ac=>!ac._absent)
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
          const todaySupplies=homeSupplyAc.flatMap(ac=>{
            const entry=getDailyEntry(childId,ac.id,homeDate);
            const hidden=entry.hiddenBase||[];
            return [...(ac.baseSupplies||[]).filter(x=>!hidden.includes(x)),...(entry.supplies||[])];
          });
          const pendingRewards=getChildRewardRequests(childId).filter(r=>r.status==="pending");
          const alerts=[];
          if(todaySupplies.length>0) alerts.push({icon:"bag",name:"준비물",items:todaySupplies,label:`준비물 ${todaySupplies.length}개`,color:th.main,
            go:onOpenSupplyCheck});
          /* [사용자 확정 2026-11-23] 한 미션은 하나씩 빠지고, 다 하면 '미션  완료' 한 줄만 남는다 */
          /* [버그 점검 2026-11-23] 남은 게 '미완료(실패)'뿐이면 '완료'가 아니다 — 한 것이 하나라도 있을 때만 '완료' */
          /* [사용자 확정 2026-11-28] 미션을 '학원 미션'과 '생활 미션' 두 줄로 나눈다 */
          const isLife=(it)=>String(it.academyId)===String(EXTRA_QUEST_ID);
          [{name:"학원 미션",list:homeQuestItems.filter(it=>!isLife(it))},{name:"생활 미션",list:homeQuestItems.filter(isLife)}].forEach(({name,list})=>{
            const pend=list.filter(it=>!it.done&&!it.failed).length;
            if(pend>0||list.some(it=>it.done)) alerts.push({icon:"mission",name,
              items:list.filter(it=>!it.done&&!it.failed).map(it=>it.label),allDone:pend===0,
              label:`${name} ${list.length}개`,color:th.main,go:onOpenMissionCheck});
          });
          if(feeDueAc.length>0) alerts.push({icon:"fee",name:"학원비",items:feeDueAc.map(a=>`${acKindLabel(a)} 납부일`),label:`학원비 ${feeDueAc.length}곳`,color:C.blue||"#3B82F6",
            go:()=>goFeeSection(feeMonth)});
          if(tomorrowSupplyCount>0) alerts.push({icon:"bag",name:"내일 준비물",items:tomorrowSupplyList,label:`내일 준비물 ${tomorrowSupplyCount}개`,color:C.purple||"#8B5CF6",
            go:()=>onOpenSupplyCheck(tomorrow)});
          if(pendingRewardCnt>0) alerts.push({icon:"reward",name:"보상 승인",items:pendingRewards.map(r=>r.title),label:`보상승인 ${pendingRewardCnt}개`,color:C.green,
            go:onGoReward});
          /* [사용자 확정 2026-11-27] 휴원 배너 대신 여기 한 줄 — 누르면 캘린더(그날 상세)로 */
          if(vacAcToday.length>0) alerts.push({icon:"vacation",name:"휴원",items:vacAcToday.map(a=>acKindLabel(a)),label:`휴원 ${vacAcToday.length}곳`,color:"#E65100",
            go:()=>onGoMemo?onGoMemo():onGoTab("calendar")});   /* 메모 줄과 같은 이동 — 캘린더에서 이 날짜를 연다 */
          if(absOnHome.length>0) alerts.push({icon:"absent",name:"결석",items:absOnHome.map(a=>acName(a.academyId)).filter(Boolean),label:`결석 ${absOnHome.length}개`,color:C.red,
            go:()=>onGoTab("absence")});
          if(makeupOnHome.length>0) alerts.push({icon:"makeup",name:"보충수업",items:makeupOnHome.map(a=>acName(a.academyId)).filter(Boolean),label:`보충수업 ${makeupOnHome.length}개`,color:C.orange,
            go:()=>onGoTab("absence")});
          /* 그날 달력 메모 — 맨 아래 (사용자 확정 2026-11-23 순서). 줄바꿈도 그대로 보여 준다 */
          if(dayMemo) alerts.push({icon:"memo",name:"메모",items:[dayMemo],memo:true,label:"메모",color:C.orange,go:()=>onGoMemo&&onGoMemo()});
          return alerts;
  })();
  /* ── 오늘 학원 카드 한 장에 쓰는 값 — 화면 카드와 공유 이미지가 같이 쓴다 (2026-11-26 함수로 뺌) ── */
  const acDetail=(ac)=>{
        const sc=getScheduleForDay(ac,hDN);
        const [h,m]=(ac._time||"00:00").split(":").map(Number);
        const tm=h*60+m+Number(ac._duration||0);
        const endT=`${String(Math.floor(tm/60)%24).padStart(2,"0")}:${String(tm%60).padStart(2,"0")}`;
        /* 접힌 줄의 시간 자리 — 결석이면 '결석', 보충이면 '보충 14:00–14:40'(시간 없으면 '보충').
           보통 수업은 예전 그대로 '14:00–14:40'. */
        const timeText = ac._absent ? "결석"
          : ac._makeup ? (String(ac._label).includes(":") ? `${ac._label}–${endT}` : ac._label)
          : `${ac._time}–${endT}`;
        const entry=getDailyEntry(childId,ac.id,homeDate);
        const hw=entry.homeworks||[], todos=entry.todos||[];
        /* [사용자 확정 2026-08-17] 결석한 날은 그 학원에 안 가므로 준비물도 없다 —
           카드에도 '없음'으로 나온다. 미션은 집에서 할 수 있으니 그대로 둔다.
           보충 카드는 반대로 늘 챙길 준비물이 그대로 붙는다(_absent 가 false 라 그대로). */
        const sup=ac._absent?[]:(entry.supplies||[]);
        const totalTodoCnt=hw.length+todos.length;
        const doneCnt=hw.filter(h=>h.done).length+todos.filter(t=>t.done).length;
        const allDone=totalTodoCnt>0&&doneCnt===totalTodoCnt;
        const baseSup=ac._absent?[]:(ac.baseSupplies||[]).filter(x=>!(entry.hiddenBase||[]).includes(x));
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
    alerts:homeAlerts.map(a=>({icon:a.icon,name:a.name,color:a.color,items:a.items,allDone:a.allDone,memo:a.memo})),
    academies:homeAc.map(ac=>{
      const d=acDetail(ac);
      const st=getShuttleText(ac,hDN);
      const m=st&&st.match(/^(\d{1,2}:\d{2})\s+([\s\S]+)$/);
      return { key:String(ac._key||ac.id), kindLabel:acKindLabel(ac), name:ac.name, color:ac.color,
        emoji:getAcademyTheme(ac.name,kidSkin,ac.kind).icon,
        timeText:d.timeText, timeColor:ac._absent?C.red:ac._makeup?C.orange:null, duration:d.sc?.duration||null,
        shuttle:st?(m?{time:m[1],place:m[2]}:{raw:st}):null,
        supplies:[...d.baseSup.map(x=>({label:x,on:d.checkedSup.includes(x)})),...d.sup.map(x=>({label:x,on:d.checkedSup.includes("+"+x)}))],
        missions:d.missionAll.map(mc=>({text:mc.text,done:!!mc.done,failed:!!mc.failed})),
        badge:d.totalTodoCnt>0?{done:d.allDone,text:d.allDone?"완료 ✓":`미션 ${d.doneCnt}/${d.totalTodoCnt}`}:null };
    }),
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
      <div style={{display:"flex",alignItems:"center",gap:2,marginBottom:24}}>
        <button onClick={()=>setHomeDate(addDays(homeDate,-1))} className="jelly-tap" aria-label="이전 날"
          style={{width:34,height:34,borderRadius:RAD.sm,background:"none",border:"none",color:C.sub,fontSize:18,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:FW.semi,flexShrink:0,fontFamily:"inherit"}}>‹</button>
        <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:5,minWidth:0}}>
          <span style={{fontSize:FS.title,fontWeight:FW.bold,color:C.text,whiteSpace:"nowrap"}}>{fullLabel}</span>
          {dayTag&&<span style={{fontSize:FS.tag,background:th.main,color:"#fff",borderRadius:RAD.sm,padding:"2px 7px",fontWeight:FW.semi,flexShrink:0}}>{dayTag}</span>}
          {!isToday&&(
            <button onClick={()=>setHomeDate(TODAY)}
              style={{background:"none",border:"none",color:th.main,fontSize:FS.tag,cursor:"pointer",padding:"2px 4px",fontWeight:FW.semi,flexShrink:0,fontFamily:"inherit"}}>
              ↩ 오늘로
            </button>
          )}
        </div>
        <button onClick={()=>setHomeDate(addDays(homeDate,1))} className="jelly-tap" aria-label="다음 날"
          style={{width:34,height:34,borderRadius:RAD.sm,background:"none",border:"none",color:C.sub,fontSize:18,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:FW.semi,flexShrink:0,fontFamily:"inherit"}}>›</button>
      </div>

      {/* [사용자 확정 2026-08-10] '오늘 할 일' 3칸 요약으로 바꿨다가 원래의
          '오늘 챙길 일' 칩 카드로 되돌린다 — 사용자 요청. 개수에 따라 높이가
          달라지는 규칙(0개 배너 / 1개 한 줄 / 2개+ 펼침)도 그대로다. */}
      {/* [사용자 확정 2026-08-08] 현황 카드에서 아이 이름·레벨 줄과 요약 3칸(학원·결석·
          보충수업)을 빼고, 감싸던 파스텔 카드도 없앴다. 이름·레벨은 바로 위 아이 선택
          줄에 이미 있고, 요약 3칸의 결석·보충수업은 '오늘 챙길 일' 칩과 겹쳤다.
          이제 이 자리에는 '오늘 챙길 일' 한 칸만 남는다. */}
      <div style={{marginBottom:24}}>{/* 여백 22→32→24 (사용자 확정 2026-11-26: 전환 탭 위는 줄이고 아래는 늘림) */}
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
              padding:"15px 15px",display:"flex",alignItems:"center",gap:9,boxShadow:SHADOW.sm}}>
              <span style={{flexShrink:0,color:mixBlack(th.main,0.45),display:"flex"}}><CareIcon name="check" size={15}/></span>
              <span style={{fontSize:FS.body,fontWeight:FW.semi,color:mixBlack(th.main,0.45)}}>{label} 없어요!</span>
              {shareBtn}
            </div>
          );
          /* 한 항목 = 한 줄: [아이콘 이름] 가방 · 문제집 · 악보 … ›  (길면 말줄임) */
          return (
            <div style={{background:"#fff",border:`1px solid ${th.main}22`,borderRadius:RAD.md,padding:"16px 15px 12px",boxShadow:SHADOW.sm}}>
              {/* 오른쪽 위 공유 아이콘 — 오늘 일정을 이미지로 (사용자 요청 2026-11-26) */}
              <div style={{display:"flex",alignItems:"center",gap:8,margin:"-4px 0 4px"}}>
                <p style={{fontSize:FS.sub,fontWeight:FW.semi,margin:0,color:C.sub}}>{label}</p>
                {shareBtn}
              </div>
              {alerts.map((a,i)=>(
                <button key={i} onClick={a.go} className="jelly-tap" aria-label={`${a.label} 확인`}
                  style={{width:"100%",display:"flex",alignItems:"flex-start",gap:10,padding:"11px 0",border:"none",
                    borderTop:i?`1px solid ${C.border}`:"none",background:"none",cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>
                  <span style={{flexShrink:0,width:84,display:"inline-flex",alignItems:"center",gap:5,fontSize:FS.sub,fontWeight:FW.bold,color:mixBlack(a.color,0.45),lineHeight:1.45,paddingTop:1}}>
                    <CareIcon name={a.icon} size={13}/>{a.name}
                  </span>
                  {/* [사용자 확정 2026-11-23] 대시보드는 누르지 않아도 다 보이게 — 길면 줄을 넘겨 다 쓴다 */}
                  <span style={{flex:1,minWidth:0,fontSize:FS.body,fontWeight:FW.semi,color:C.text,lineHeight:1.5}}>
                    {/* 낱말 중간이나 '·' 앞에서 줄이 갈리지 않게 — 항목마다 '이름 ·'를 한 덩어리로 */}
                    {a.allDone?<span style={{fontSize:FS.tag,fontWeight:FW.bold,padding:"2px 8px",borderRadius:RAD.sm,background:`${C.green}14`,color:C.green}}>완료</span>
                    :a.memo?<span style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{a.items[0]}</span>:a.items.map((t,k)=>(
                      <Fragment key={k}><span style={{whiteSpace:"nowrap"}}>{t}{k<a.items.length-1?<span style={{color:C.sub,marginLeft:5}}>·</span>:null}</span>{k<a.items.length-1?" ":null}</Fragment>
                    ))}
                  </span>
                  <span aria-hidden="true" style={{flexShrink:0,fontSize:12,color:"#B9B3AD",fontWeight:900,lineHeight:1.6}}>›</span>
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


      {/* ── 학원 칸 머리 — '오늘 가는 학원 / 전체 학원' 토글 (사용자 확정 2026-09-28 개편) ──
             학원 탭을 따로 두지 않고 이 자리에서 바꿔 본다. 위(날짜·오늘 챙길 일)와
             아래(결석·보충)는 그대로 두고 '이 칸의 내용만' 갈아 끼운다.
             [중요] 학원이 없는 날에도 머리는 늘 나온다 — 예전엔 homeAc.length>0 일 때만
             제목이 나와서, 학원이 없는 날엔 등록하러 들어갈 길이 아예 없었다.
             [사용자 확정 2026-09-28] ChatGPT 검토 의견 중 화면에 맞는 것만 반영했다(똑같이
             베끼지 않음) — ① 두 알약을 한 박스 안에 넣어 '같은 목록의 보기 방식'으로 보이게
             ② 개수는 항상 둘 다 보이게(예전엔 고른 쪽에만 붙었다) ③ 이름을 '오늘의 학원' →
             '{날짜} 가는 학원'(날짜를 옮기면 '내일 가는 학원'·'9/30 가는 학원'처럼 따라간다),
             '등록 학원' → '전체 학원'. ④ 전체 학원 목록 쪽에도 그날 가는 곳에 같은 날짜 표를
             붙였다(아래 RegisteredAcademyList 의 todayTag). */}
      <div style={{display:"flex",alignItems:"center",gap:8,margin:"0 0 20px"}}>
        <div style={{display:"flex",alignItems:"center",gap:2,padding:3,borderRadius:RAD.md+2,
          background:CT.faint,flex:1,minWidth:0,boxSizing:"border-box"}}>{/* 화면 폭 안에 꽉 — 두 칸이 반씩 (2026-11-26) */}
          {[{k:"today",l:`${shortDayLabel} 가는 학원`,n:homeAc.length},{k:"all",l:"전체 학원",n:curAc.length}].map(t=>{
            const on=acView===t.k;
            return (
              /* [사용자 확정 2026-09-28] 두 알약 너비를 맞춘다 — 글자 길이가 달라(예: '전체 학원'
                 보다 '9/30 가는 학원'이 길다) minWidth 를 같이 주고 가운데 정렬한다.
                 고른 쪽 색은 위 아이 선택 줄과 같은 규칙(연한 그라데이션 + 흰 글자 + 그림자,
                 t.main 자리에 th.main) 으로 통일 — 흰 배경이면 '선택됨'이 약해 보였다. */
              <button key={t.k} onClick={()=>setAcView(t.k)} className="jelly-tap"
                aria-pressed={on}
                style={{border:"none",cursor:"pointer",fontFamily:"inherit",
                  padding:"6px 6px",borderRadius:RAD.sm,flex:1,minWidth:0,justifyContent:"center",
                  fontSize:FS.body,fontWeight:FW.bold,letterSpacing:0,whiteSpace:"nowrap",overflow:"hidden",
                  background:on?`linear-gradient(135deg, ${mixWhite(th.main,0.10)}, ${mixWhite(th.main,0.30)})`:"transparent",
                  color:on?"#fff":"#A8AEC0",
                  boxShadow:on?`0 3px 10px ${th.main}3A`:"none",
                  display:"inline-flex",alignItems:"center",gap:4}}>
                {/* 좁은 폰(320px)에서 글자가 잘리지 않게 글자 한 단계 작게, 모자 그림은 뺐다 (2026-11-26) */}
                {t.l}
                {/* 학원 탭 머리에 있던 'N곳'을 여기로 — 이제 두 쪽 다 늘 보인다(사용자 확정) —
                    선택 안 된 쪽도 미리 몇 곳인지 알아야 눌러볼지 정할 수 있다. */}
                <span style={{fontSize:FS.sub,fontWeight:FW.normal,color:on?"#ffffffcc":"#B9BEC9"}}>{t.n}곳</span>
              </button>
            );
          })}
        </div>
        {/* (뺐음 2026-11-26 사용자 확정) 토글 오른쪽으로 삐져나오던 회색 가로선 */}
      </div>

      {/* ── '전체 학원' — 날짜와 무관한 목록. 아래 결석·보충 칸은 그대로 둔다 ── */}
      {acView==="all"&&(
        <div style={{marginBottom:26}}>
          <RegisteredAcademyList
            th={th} CT={CT} curAc={curAc} acKindLabel={acKindLabel}
            todayAcIds={todayAcIds} todayTag={shortDayLabel}
            getAcademyTheme={getAcademyTheme} kidSkin={kidSkin}
            open={regAcOpen} setOpen={setRegAcOpen}
            onEdit={onEditAcademy} onSms={onSms}
            onCopyAccount={onCopyAccount} onOpenMap={onOpenMap}/>
          {/* [사용자 확정 2026-08-16] 추가·복사는 목록 '아래'에 둔다 — 제목 줄에 붙여 두니
              토글과 나란히 놓여 무엇을 누르는 자리인지 헷갈렸고, 학원이 많아도 목록을
              끝까지 본 다음에 누르는 순서가 자연스럽다. */}
          {/* [사용자 확정 2026-08-16] 크기는 학원 탭의 '＋ 학원 추가'와 같은 치수로 맞춘다
              (12.5 / 7px 12px / radius 10). 화면 폭을 꽉 채우던 큰 버튼은 목록보다 세 보였다.
              복사는 지금 생김새(흰 바탕·회색 테두리)를 그대로 두고 치수만 맞춘다.
              자리는 학원 카드 오른쪽 끝에 맞춰 아래로, 위에 여백을 조금 준다 (사용자 확정). */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"flex-end",gap:8,marginTop:12}}>
            <button onClick={onAddAcademy} className="jelly-tap"
              style={{flexShrink:0,fontSize:FS.sub,padding:"7px 12px",borderRadius:RAD.sm,border:"none",
                background:th.grad,color:"#fff",fontWeight:FW.bold,cursor:"pointer",fontFamily:"inherit"}}>
              ＋ 학원 추가
            </button>
            {canCopy&&(
              <button onClick={()=>onCopyAcademy&&onCopyAcademy()} className="jelly-tap"
                style={{flexShrink:0,fontSize:FS.sub,padding:"7px 12px",borderRadius:RAD.sm,
                  border:`1px solid ${C.border}`,background:"#fff",color:C.sub,fontWeight:FW.semi,
                  cursor:"pointer",fontFamily:"inherit"}}>
                학원 복사
              </button>
            )}
          </div>
          {/* (뺐음 2026-11-22 사용자 확정) '샘플 학원 추가해보기' — 홈은 일정을 보는 곳이라 체험용 버튼을 두지 않는다 */}
        </div>
      )}

      {/* ── '오늘의 학원' — 그 날 일정이 없으면 빈 칸을 대신 보여 준다.
             [사용자 확정 2026-08-09] 이모지(😴) 대신 앱 캐릭터로 — 기기마다 모양이
             달라지지 않고 앱의 수채화 톤과도 이어진다. 그림은 그대로 쓰고 자리만
             학원 칸 안으로 옮겼다. 학원을 하나도 등록 안 했으면 문구를 바꿔
             '등록 학원'으로 넘어가야 한다는 걸 알려 준다. */}
      {acView==="today"&&homeAc.length===0&&(
        <div style={{textAlign:"center",padding:"18px 20px 20px",marginBottom:14,
          background:"#fff",borderRadius:RAD.lg,border:`1.5px dashed ${th.main}40`}}>
          <img src={ADV_SIT_IMG[childGender]||ADV_SIT_IMG.boy} alt="" draggable={false}
            style={{display:"block",height:88,width:"auto",maxWidth:"none",margin:"0 auto"}}/>
          <p style={{color:C.sub,fontSize:FS.cardTitle,fontWeight:FW.normal,margin:"6px 0 0"}}>
            {curAc.length===0?"등록된 학원이 없어요":`${dayTag||fullLabel}은 학원 일정이 없어요`}
          </p>
          {curAc.length===0&&(
            <button onClick={()=>setAcView("all")} className="jelly-tap"
              style={{marginTop:10,padding:"7px 14px",borderRadius:RAD.sm,border:"none",background:th.grad,
                color:"#fff",fontSize:FS.sub,fontWeight:FW.bold,cursor:"pointer",fontFamily:"inherit"}}>
              학원 등록하기
            </button>
          )}
        </div>
      )}
      {acView==="today"&&homeAc.map((ac,hi)=>{
        const {sc,timeText,hw,todos,sup,totalTodoCnt,doneCnt,allDone,baseSup,acKey,missionAll,checkedSup}=acDetail(ac);   // 계산은 위 acDetail (공유 이미지도 같은 값)
        const missionChips=missionAll;
        return (
          /* [사용자 확정 2026-08-09] 카드 색을 옅게(배경 1F→12), 테두리는 한 단계 진하게(45→55),
             그림자는 약하게, 카드 간격은 14로 통일. 왼쪽 세로선만 원래 색을 유지해 구분을 준다. */
          /* [사용자 확정 2026-08-10] 학원마다 카드를 통째로 칠하면 학원이 늘수록 화면이 요란해진다.
             카드 배경은 흰색으로 통일하고, 학원 고유색은 왼쪽 세로선과 종류 글자에만 쓴다. */
          <div key={ac._key||ac.id} style={{background:"#fff",borderRadius:RAD.md,marginBottom:14,border:`1px solid ${C.border}`,boxShadow:SHADOW.sm,overflow:"hidden",display:"flex"}}>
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
            <button onClick={()=>setHomeAcOpen(p=>({...p,[acKey]:!(p[acKey]!==false)}))} className="jelly-tap"
              aria-expanded={homeAcOpen[acKey]!==false} aria-label={`${ac.name} 자세히`}
              style={{width:"100%",border:"none",background:"transparent",padding:"10px 16px 10px 12px",
                display:"flex",alignItems:"center",gap:9,cursor:"pointer",textAlign:"left",fontFamily:"inherit",
                touchAction:"manipulation",userSelect:"none",WebkitUserSelect:"none"}}>
              <span style={{flex:1,minWidth:0,display:"flex",alignItems:"center",gap:7,
                overflow:"hidden",whiteSpace:"nowrap"}}>
                <span style={{fontSize:FS.title,fontWeight:FW.bold,color:ac.color,minWidth:0,
                  overflow:"hidden",textOverflow:"ellipsis"}}>{acKindLabel(ac)}</span>
                {/* 시간은 한 단계 진하게 — 접힌 줄에서 가장 자주 읽는 값이다 (사용자 확정) */}
                <span style={{fontSize:FS.cardTitle,fontWeight:FW.normal,flexShrink:0,
                  color:ac._absent?C.red:ac._makeup?C.orange:SUBD}}>{timeText}</span>
              </span>
              {/* [사용자 확정 2026-08-10] '✓'와 '0/1'이 섞여 기준이 달라 보였다.
                  무엇의 상태인지까지 적어 한 벌로 맞춘다. 미션이 없으면 배지 자체를 안 그린다. */}
              {totalTodoCnt>0&&(
                <span style={{flexShrink:0,fontSize:FS.tag,fontWeight:FW.semi,padding:"3px 8px",borderRadius:RAD.sm,
                  background:allDone?`${C.green}14`:`${C.orange}14`,color:allDone?C.green:C.orange}}>
                  {allDone?"완료 ✓":`미션 ${doneCnt}/${totalTodoCnt}`}
                </span>
              )}
              <span aria-hidden style={{flexShrink:0,width:24,height:24,display:"flex",
                alignItems:"center",justifyContent:"center",fontSize:12,color:"#B9B3AD",fontWeight:FW.bold,
                transition:"transform .2s",transform:homeAcOpen[acKey]!==false?"rotate(180deg)":"none"}}>⌄</span>
            </button>
            {homeAcOpen[acKey]!==false&&(
            /* [사용자 확정 2026-08-10] 줄마다 한 항목씩 세로로 늘어놔 카드가 너무 길었다.
               펼쳐도 아래 학원(수학·태권도)이 같이 보이게 3단으로 압축한다.
                 ① 🎹 학원 이름 · 40분 수업            ☎ 💬
                 ② 🚌 16:00  아파트 정문
                 ③ 준비물 [악보]      오늘 미션 [없음]
                                                  ✎ 수정
               '총 40분 수업'을 이름 옆으로 붙이고, '등록된 미션 없음' 문장은 칩으로 바꿨다.
               간격은 ①②사이 10 / ②③사이 16 / ③과 수정 14 (사용자 지정값). */
            <div style={{padding:"14px 16px 10px"}}>
              {/* ① 학원 이름 · 수업 길이 + 전화·문자 */}
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                {/* 이름과 '· 40분 수업'을 한 덩어리 글로 두면 320px에서 '40분 …'처럼
                    꼬리부터 잘렸다 → 이름만 줄어들게 하고 수업 길이는 통째로 지킨다. */}
                <p style={{flex:1,minWidth:0,margin:0,display:"flex",alignItems:"baseline",gap:5}}>
                  <span style={{minWidth:0,fontSize:FS.cardTitle,fontWeight:FW.bold,color:C.text,
                    overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                    <EmojiIcon emoji={getAcademyTheme(ac.name,kidSkin,ac.kind).icon} size={FS.cardTitle}
                      style={{verticalAlign:"-0.18em",marginRight:4}}/>{ac.name}
                  </span>
                  {sc?.duration&&<span style={{flexShrink:0,fontSize:FS.sub,...SUB_LABEL,whiteSpace:"nowrap"}}>
                    · {sc.duration}분 수업</span>}
                </p>
                {/* (이동됨) 전화·문자 원형 버튼 — 아래 '준비물·미션 수정'과 같은 줄 왼쪽 끝으로
                    옮겼다 (사용자 확정 2026-08-16). 이름 줄에 있으니 긴 학원 이름과 자리를
                    다퉜고, 누르는 것끼리 한 줄에 모이는 편이 찾기 쉽다. */}
              </div>
              {/* ② 셔틀 — 시각은 진하게, 장소는 보통 굵기 */}
              {(()=>{
                const shuttleText=getShuttleText(ac,hDN);
                if(!shuttleText) return null;
                const m=shuttleText.match(/^(\d{1,2}:\d{2})\s+([\s\S]+)$/);
                return (
                  <p style={{margin:"0 0 16px",display:"flex",alignItems:"flex-start",gap:5,fontSize:FS.sub,fontWeight:FW.normal,color:SUBD,lineHeight:1.35}}>
                    <span style={{marginTop:1,flexShrink:0}}><CareIcon name="shuttle" size={13}/></span>
                    <span style={{minWidth:0,whiteSpace:"pre-wrap"}}>
                      {m?<><span style={{fontWeight:FW.bold,color:C.text}}>{m[1]}</span>{"  "}<span style={SUB_LABEL}>{m[2]}</span></>:shuttleText}
                    </span>
                  </p>
                );
              })()}
              {/* ③ 준비물 위, 오늘 미션 아래 — 늘 두 줄.
                     [사용자 확정 2026-08-17] 예전엔 둘 다 짧으면 한 줄에 나란히 붙었는데,
                     학원마다 한 줄이었다 두 줄이었다 해서 카드끼리 층이 안 맞았다.
                     준비물이 하나뿐이어도 미션은 늘 그 아래로 내린다. */}
              <div style={{display:"flex",flexDirection:"column",alignItems:"flex-start",gap:10,marginBottom:14}}>
                {/* [사용자 확정 2026-11-27] 라벨은 왼쪽에 고정, 칩은 따로 묶어 옆으로 먼저 잇고
                    넘치면 라벨 아래가 아니라 첫 칩 시작선에 맞춰 줄바꿈 (두 줄의 칩 시작선도 같게) */}
                <div style={{width:"100%",display:"flex",alignItems:"flex-start",gap:8}}>
                  <span style={{...rowLabel}}>
                    <CareIcon name="bag" size={14}/>
                    <span style={{fontSize:FS.tag,...SUB_LABEL}}>준비물</span>
                  </span>
                  <div style={chipWrap}>
                  {baseSup.map((x,i)=><CheckChip key={`b${i}`} label={x} on={checkedSup.includes(x)}
                    onPress={onToggleSupply?()=>onToggleSupply(ac.id,homeDate,x):null}/>)}
                  {sup.map((x,i)=><CheckChip key={`d${i}`} label={x} on={checkedSup.includes("+"+x)}
                    onPress={onToggleSupply?()=>onToggleSupply(ac.id,homeDate,"+"+x):null}/>)}
                  {baseSup.length===0&&sup.length===0&&<span style={{...chip,background:CT.faint,color:SUBD}}>없음</span>}
                  </div>
                </div>
                {/* 오늘 미션은 정렬선을 맞추지 않는다 — 넘치면 라벨 아래 왼쪽 끝부터 이어져 긴 미션이 넓게 쓴다 (사용자 확정 2026-11-27) */}
                <div style={{width:"100%",display:"flex",alignItems:"center",flexWrap:"wrap",gap:6}}>
                  <span style={{display:"inline-flex",alignItems:"center",gap:5,flexShrink:0,color:SUBD,minHeight:30,marginRight:2}}>
                    <CareIcon name="mission" size={14}/>
                    <span style={{fontSize:FS.tag,...SUB_LABEL}}>오늘 미션</span>
                  </span>
                  <div style={{display:"contents"}}>
                  {totalTodoCnt===0
                    ? <span style={{...chip,background:CT.faint,color:SUBD}}>없음</span>
                    : missionChips.map((mc,i)=>(
                        <CheckChip key={`m${i}`} label={mc.text} on={!!mc.done} failed={!!mc.failed}
                          onPress={onToggleQuest&&!mc.failed?()=>onToggleQuest({...mc,academyId:ac.id,date:homeDate}):null}/>
                      ))}
                  </div>
                </div>
              </div>
              {/* 맨 아랫줄 — 왼쪽 끝에 전화·문자, 오른쪽 끝에 '준비물 수정' (2026-11-22).
                  수정은 보조 기능이라 오른쪽 아래에 작게 두던 것 그대로다. */}
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:10}}>
                {/* 전화·문자 — 등록 학원의 계좌 '복사' · 주소 '지도' 와 같은 생김새(RowAct)로
                    통일한다 (사용자 확정 2026-08-16). */}
                <div style={{display:"flex",gap:6,flexShrink:0}}>
                  {ac.phone&&<RowAct label="전화" color={ac.color} big icon={<svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg>}
                    href={`tel:${ac.phone}`} title={`${ac.name} 전화`}/>}
                  {ac.phone&&<RowAct label="문자" color={ac.color} big icon={<svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v10.5H9.5L5.5 19v-3H4Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg>}
                    onPress={()=>onSms(ac)} title={`${ac.name} 문자`}/>}
                </div>
                {/* [사용자 확정 2026-11-28] '미션 수정'도 다시 둔다 — 미션 창은 미션 탭과 같은 비밀번호 확인 뒤에 열린다(App) */}
                <div style={{display:"flex",alignItems:"center",gap:2,flexShrink:0}}>
                  {onEditMission&&(
                    <button onClick={()=>onEditMission(ac,homeDate)}
                      style={{border:"none",background:"none",color:SUBD,fontSize:FS.sub,fontWeight:FW.semi,cursor:"pointer",fontFamily:"inherit",padding:"6px 6px 6px 8px",display:"inline-flex",alignItems:"center",gap:5}}>
                      <CareIcon name="mission" size={13}/>미션 수정
                    </button>
                  )}
                  <button onClick={()=>onEditDaily(ac,homeDate)}
                    style={{border:"none",background:"none",color:SUBD,fontSize:FS.sub,fontWeight:FW.semi,cursor:"pointer",fontFamily:"inherit",padding:"6px 0 6px 8px",display:"inline-flex",alignItems:"center",gap:5}}>
                    <CareIcon name="pencil" size={13}/>준비물 수정
                  </button>
                </div>
              </div>
            </div>
            )}
            </div>
          </div>
        );
      })}

      {/* ── 생활 미션 (사용자 확정 2026-11-28) — 학원 카드 아래, 학원과 상관없는 할 일(세수하기·장난감 정리 …).
             머리는 위 '가는 학원' 토글과 같은 결의 띠, 카드는 학원 카드와 같은 흰 카드 + 왼쪽 세로선.
             미션이 없는 날은 카드 없이 '＋ 생활 미션 추가'만 남긴다. 체크는 학원 카드처럼 바로 된다. */}
      {acView==="today"&&(()=>{
        const life=homeQuestItems.filter(it=>String(it.academyId)===String(EXTRA_QUEST_ID));
        const lifeAc={id:EXTRA_QUEST_ID,name:"생활 습관 미션",color:th.main};
        const done=life.filter(it=>it.done).length;
        const editBtn=(label,icon)=>onEditMission&&(
          <button onClick={()=>onEditMission(lifeAc,homeDate)}
            style={{border:"none",background:"none",color:SUBD,fontSize:FS.sub,fontWeight:FW.semi,cursor:"pointer",fontFamily:"inherit",padding:"6px 0 6px 12px",display:"inline-flex",alignItems:"center",gap:5}}>
            <CareIcon name={icon} size={13}/>{label}
          </button>
        );
        if(life.length===0) return onEditMission?(
          <div style={{display:"flex",justifyContent:"flex-end",margin:"-4px 0 14px"}}>{editBtn("＋ 생활 미션 추가","mission")}</div>
        ):null;
        return (
          <div style={{marginTop:6,marginBottom:14}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:6,padding:"8px 10px",borderRadius:RAD.md+2,marginBottom:12,
              background:`linear-gradient(135deg, ${mixWhite(th.main,0.10)}, ${mixWhite(th.main,0.30)})`,color:"#fff",boxShadow:`0 3px 10px ${th.main}3A`,
              fontSize:FS.body,fontWeight:FW.bold}}>
              생활 미션<span style={{fontSize:FS.sub,fontWeight:FW.normal,color:"#ffffffcc"}}>{life.length}개</span>
            </div>
            <div style={{background:"#fff",borderRadius:RAD.md,border:`1px solid ${C.border}`,boxShadow:SHADOW.sm,overflow:"hidden",display:"flex"}}>
              <div style={{width:4,background:th.main,flexShrink:0}}/>
              <div style={{flex:1,minWidth:0,padding:"12px 14px 6px 12px"}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                  <span style={{flex:1,fontSize:FS.title,fontWeight:FW.bold,color:C.text}}>오늘의 미션</span>
                  <span style={{flexShrink:0,fontSize:FS.tag,fontWeight:FW.semi,padding:"3px 8px",borderRadius:RAD.sm,
                    background:done===life.length?`${C.green}14`:`${C.orange}14`,color:done===life.length?C.green:C.orange}}>
                    {done===life.length?"완료 ✓":`미션 ${done}/${life.length}`}
                  </span>
                </div>
                <div style={{...rowLabel,minHeight:22,marginBottom:6,fontSize:FS.sub}}><CareIcon name="mission" size={13}/>생활 습관</div>
                <div style={{display:"flex",flexDirection:"column",alignItems:"flex-start",gap:7,paddingLeft:2}}>
                  {life.map(it=>(
                    <div key={`${it.kind}:${it.id}`} style={{display:"flex",alignItems:"center",gap:6,maxWidth:"100%",minWidth:0}}>
                      <CheckChip label={it.label} on={!!it.done} failed={!!it.failed}
                        onPress={onToggleQuest&&!it.failed?()=>onToggleQuest({...it,academyId:EXTRA_QUEST_ID,date:homeDate}):null}/>
                      <span style={{flexShrink:0,fontSize:FS.tag,fontWeight:FW.semi,padding:"2px 7px",borderRadius:RAD.pill,background:"#2E8FD614",color:"#2E8FD6"}}>+{questCoinOf(it)}{TM?.coin||"코인"}</span>
                      {it.byKid&&<span style={{flexShrink:0,fontSize:FS.tag,fontWeight:FW.bold,padding:"2px 7px",borderRadius:RAD.pill,background:`${C.orange}18`,color:C.orange}}>아이가+</span>}
                    </div>
                  ))}
                </div>
                <div style={{display:"flex",justifyContent:"flex-end"}}>{editBtn("미션 수정","mission")}</div>
              </div>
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
      {acView==="today"&&holidayName&&(homeAc.length>0||vacAcToday.length>0)&&(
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
            {vacAcToday.length>0?`${vacAcToday.length}곳 휴원 · 바꾸기`:"쉬는 학원 고르기"}
          </span>
          <span style={{flexShrink:0,fontSize:12,fontWeight:FW.bold,color:"#B9B3AD"}}>›</span>
        </button>
      )}

      {/* ── 그날의 미션 (보기 전용) ──────────────────────────────────────
          [사용자 확정 2026-11-21] 홈은 '그날 일정을 한눈에 보는 곳'으로 — 학원 아래에 미션도 늘어놓는다.
          모양은 미션 탭의 미션 줄(제목 크게 · 아래 학원점·학원명·종류 · 점수 배지)을 가져오되,
          카드는 위 학원 카드와 같은 흰 카드 + 왼쪽 학원색 세로선으로 맞춘다.
          추가·수정·삭제는 설정 쪽에서 한다(사용자 계획). 완료 체크(○→✓)만은 여기서도 된다(사용자 확정). */}
      {/* ── 전체 학원 보기 — 아래에 학원비 (사용자 확정 2026-11-23)
          학원비 탭을 없애고 그 화면(FeeTab)을 통째로 여기로 옮겼다. 월 이동·요약·납부 처리·
          계좌 복사·⋮ 수정/삭제까지 그대로. 저장(v6_paid / v6_fee_pay_info)은 App 그대로다.
          (그전 2026-11-22 의 '학원비 요약' 칸은 이 화면이 대신한다) */}
      {acView==="all"&&curAc.length>0&&feePanel&&(
        /* [사용자 확정 2026-11-25] 학원비 영역 전체를 한 카드로 묶는다 — 위 학원 목록·날짜 줄과 떨어져 보이게.
           머리('학원비 ‹ 2026년 12월 ›')는 FeeTab(embedded)이 그린다 */
        <div ref={feeRef} /* [사용자 확정 2026-11-26] 캘린더 '결석·보충' 그룹 카드와 같게 — 흰 배경, 얇은 회색 테두리·그림자 (안쪽 총액 박스만 테마 틴트) */ style={{marginTop:24,scrollMarginTop:12,background:"#FFFFFF",border:`1px solid ${C.border}`,borderRadius:RAD.lg,padding:"14px 12px 4px",boxShadow:SHADOW.sm}}>
          {feePanel}
        </div>
      )}

      {/* (뺐음 2026-11-23 사용자 확정) 학원 아래 '오늘의 미션' 목록 — 미션은 위 '오늘 챙길 일'과
          학원 카드 안에서 다 보인다. 체크는 미션 탭에서 한다. */}

      {/* 일정 공유 — 이미지 미리보기 + 휴대폰 공유창 (사용자 요청 2026-11-26) */}
      <ShareTodaySheet open={!!shareData} data={shareData||{}} th={th} onClose={()=>setShareData(null)} onToast={onToast}/>
    </div>
  );
}
