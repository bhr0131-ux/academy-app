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
import SegmentTabs from "./SegmentTabs.jsx";
import { openDatePicker, HIDDEN_DATE_INPUT, DATE_OVERLAY_INPUT, IS_IOS } from "../../utils/datePicker.js";
import { Fragment, useEffect, useRef, useState } from "react";
import { C, FS, FW, RAD, mixWhite, mixBlack, SHADOW, SHADOW_PM, DEFAULT_HOMEWORK_SCORE, SUB_LABEL, EXTRA_QUEST_ID, MEMO_INLINE_MAX } from "../../data/tokens.js";
import { TODAY, addDays, copyText } from "../../utils/dates.js";
import { hasClassOnDay, getScheduleForDay, getShuttleText, getShuttleArrive, makeupTimeText, getDayPlan, feeDueDay } from "../../data/sampleData.js";
import { ADV_SIT_IMG, getHolidayName } from "../../data/characters.js";
import CareIcon from "./CareIcons.jsx";
import EmojiIcon from "../EmojiIcon.jsx";
import ShareTodaySheet, { KidMark } from "./ShareTodaySheet.jsx";
import SectionHead from "./SectionHead.jsx";
import Chevron from "./Chevron.jsx";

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
const ONLY_COLOR="#EA580C";   /* 그날만 준비물 — 캘린더 선택한 날짜 카드와 같은 주황 */
function CheckChip({ label, on, failed = false, onPress, accent = C.green, onlyTag = "" }){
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
        display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",...(onlyTag&&!on&&!failed?{color:ONLY_COLOR}:{})}}>{label}
        {/* [사용자 요청 2026-12-11] 그날만 챙기는 준비물 — 주황 글자 + (오늘만)/(이날만), 캘린더 카드와 같은 규칙 */}
        {onlyTag&&<span style={{fontSize:FS.tag,fontWeight:600,color:on?"inherit":ONLY_COLOR,marginLeft:3}}>{onlyTag}</span>}</span>
      {/* [2026-12-05] 누르는 자리 40px 이상 — 보이는 칩 크기는 그대로 */}
      <HitArea/>
    </button>
  );
}

/* [사용자 확정 2026-12-17] 홈 학원 타임라인 한 줄 — 시안 그대로: 연회색 둥근 띠 안에 [학원색 파스텔 알약] 글자 한 줄 … [✎].
   알약 높이 = 띠 높이(28px). 글이 길면 띠가 아래로 늘고 알약은 위에 붙는다. 비율은 시안(본문 15 : 알약 61×35)을 본문 13px 에 맞춰 줄였다 */
const TL_SANS="-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Pretendard','Noto Sans KR','Malgun Gothic',sans-serif";
function TLRow({ label, children, edit, bg, onClick }){
  const body=(
    <div style={{display:"flex",alignItems:"flex-start",background:"#F6F6F7",borderRadius:14,minHeight:28}}>
      <span style={{flexShrink:0,width:52,height:28,borderRadius:14,background:bg,color:"#2B2B2E",display:"flex",alignItems:"center",justifyContent:"center",
        fontSize:12.5,fontWeight:500,whiteSpace:"nowrap"}}>{label}</span>
      <div style={{flex:1,minWidth:0,padding:"5px 8px 5px 12px",fontSize:13,fontWeight:400,lineHeight:"18px",color:"#1F2024",overflowWrap:"anywhere",whiteSpace:"pre-wrap"}}>{children}</div>
      {edit||<span style={{width:8,flexShrink:0}}/>}
    </div>
  );
  return onClick
    ? <button onClick={onClick} className="jelly-tap" style={{display:"block",width:"100%",border:"none",background:"none",padding:0,cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>{body}</button>
    : body;
}

export default function ParentHomeTab({
  familyRequests = [], onGoFamily,
  th, CT, TM, childId, childGender, kidSkin, curAc = [], curAbs = [],
  homeDate, setHomeDate, homeAcOpen = {}, setHomeAcOpen, navH = 58,
  isVacationDay, getDailyEntry, getQuestItemsForDate, getChildRewardRequests,
  acKindLabel, getAcademyTheme,
  onGoTab, onGoReward, onOpenSupplyCheck, onOpenMissionCheck, onSms, onEditDaily,
  canManage = true,   // [사용자 요청 2026-12-16] 가족 공유 제한 보호자(캘린더 관리 꺼짐)는 [출결·메모] 메뉴를 숨긴다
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
  /* [사용자 요청 2026-12-17] 한눈에 보기 — 같은 학원 준비물은 한 줄에 옆으로 (학원색 점 하나) */
  const tomorrowSupplyGroups=showTomorrowSupply?(()=>{
    const td=new Date(tomorrow.replace(/-/g,"/"));
    const tDN=["일","월","화","수","목","금","토"][td.getDay()];
    const plan=getDayPlan(curAc,curAbs,tomorrow,tDN,(acId)=>isVacationDay(childId,acId,tomorrow));
    const acs=[...plan.filter(ac=>!ac._absent).reduce((m,ac)=>m.set(String(ac.id),ac),new Map()).values()];
    return acs.map(ac=>{ const entry=getDailyEntry(childId,ac.id,tomorrow); const hidden=entry.hiddenBase||[];
      return {color:ac.color,items:[...(ac.baseSupplies||[]).filter(x=>!hidden.includes(x)),...(entry.supplies||[])]}; }).filter(g=>g.items.length);
  })():[];
  /* 학원별 묶음 → 한 줄씩. 이름이 같은 준비물은 처음 나온 학원 줄에만 '연필(2곳)'으로 (2026-12-07 B안 유지) */
  const groupSupplyLines=(groups)=>{
    const cnt=new Map(); groups.forEach(g=>g.items.forEach(x=>cnt.set(x,(cnt.get(x)||0)+1)));
    const seen=new Set();
    return groups.map(g=>({color:g.color,text:g.items.filter(x=>!seen.has(x)&&seen.add(x)).map(x=>cnt.get(x)>1?`${x}(${cnt.get(x)}곳)`:x).join(", ")})).filter(l=>l.text);
  };
  /* [사용자 요청 2026-12-07] 학원 카드 목록·생활 미션 카드 접기/펼치기 (화면 상태만, 저장 안 함 — 기본 펼침) */
  /* [사용자 확정 2026-12-07] 알약은 목록을 통째로 숨기지 않는다 — 학원 카드(와 생활 미션)를 모두 '머리 줄만' 남게 접거나 모두 펼친다.
     학원 카드 하나하나의 펼침은 예전 그대로 homeAcOpen(App 상태)을 쓴다 */
  const [lifeOpen, setLifeOpen] = useState(true);
  const [attendMenuKey, setAttendMenuKey] = useState(null);   // [출결·메모] 메뉴를 연 학원 카드
  useEffect(() => { setAttendMenuKey(null); }, [homeDate]);
  const noneTxt={fontSize:FS.sub,color:C.sub,fontWeight:FW.normal,padding:"5px 0 0",lineHeight:1.5};
  const acKeyOf=(ac)=>ac._key||ac.id;
  const hasLife=homeQuestItems.some(it=>String(it.academyId)===String(EXTRA_QUEST_ID));
  /* [사용자 요청 2026-12-18] 학원 카드는 기본으로 접힘 — 머리를 누르거나 '모두 펼치기'로 연다 (예전: 결석·방학만 접힘) */
  const isCardOpen=(ac)=>homeAcOpen[acKeyOf(ac)]===true;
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
          const supGroups=[];   /* [사용자 요청 2026-12-17] 한눈에 보기 — 같은 학원 준비물은 한 줄에 옆으로 */
          const todaySupplies=homeSupplyAc.flatMap(ac=>{
            const entry=getDailyEntry(childId,ac.id,homeDate);
            const hidden=entry.hiddenBase||[];
            const checked=entry.checkedSupplies||[];
            const base=(ac.baseSupplies||[]).filter(x=>!hidden.includes(x));
            const day=entry.supplies||[];
            todaySupplyTotal+=base.length+day.length;
            const left=[...base.filter(x=>!checked.includes(x)),...day.filter(x=>!checked.includes("+"+x))];
            /* [사용자 요청 2026-12-18] 챙긴 것도 빼지 않고 가운데 줄 + 연한 색으로 남긴다 */
            const all=[...base.map(x=>({t:x,done:checked.includes(x)})),...day.map(x=>({t:x,done:checked.includes("+"+x)}))];
            if(all.length) supGroups.push({color:ac.color,segs:all});
            return left;
          });
          const pendingRewards=getChildRewardRequests(childId).filter(r=>r.status==="pending");
          const alerts=[];
          /* [사용자 요청 2026-12-07] 맨 위 '학원 일정' — 그날 실제로 가는 학원을 '16:00 피아노'처럼 (보충은 '보충 14:00 피아노' · 시간 없으면 '보충 피아노') */
          const goingAc=homeAc.filter(isGoing);
          /* [사용자 요청 2026-12-07] 한 학원에 한 줄씩 — [학원색 점] [굵은 시간] [학원명]. rows 는 화면·공유 이미지가 같이 그린다
             (items 문자열은 그대로 둔다 — 다른 곳에서 글자로 쓸 때 대비) */
          if(goingAc.length>0) alerts.push({icon:"school",name:"수업 일정",group:"schedule",
            items:goingAc.map(a=>`${a._makeup?(a._label||"보충"):(a._time||"")} ${acKindLabel(a)}`.trim()),
            rows:goingAc.map(a=>({time:a._makeup?(a._label||"보충"):(a._time||""),name:acKindLabel(a),color:a.color,
              /* [사용자 요청 2026-12-23 시안] 시간은 '시작-끝' · 2주 안에 방학이 시작하면 '★ 방학 M월 D일' */
              range:(a._time&&/^\d{1,2}:\d{2}$/.test(a._time))?(()=>{ const [h,m]=a._time.split(":").map(Number); const e=h*60+m+Number(a._duration||0);
                return `${a._time}-${String(Math.floor(e/60)%24).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`; })():(a._makeup?(a._label||"보충"):""),
              vacNote:(()=>{ for(let i=1;i<=14;i++){ const d=addDays(homeDate,i); if(isVacationDay(childId,a.id,d)){ const dd=new Date(d.replace(/-/g,"/")); return `방학 ${dd.getMonth()+1}/${dd.getDate()}`; } } return ""; })()})),
            label:`학원 일정 ${goingAc.length}곳`,color:"#3B82F6",go:goAcList});
          /* [사용자 요청 2026-12-07 · B안] 이름이 같은 준비물은 하나로 — 2곳 이상 겹칠 때만 '연필(2곳)' */
          const supCount=new Map(); todaySupplies.forEach(x=>supCount.set(x,(supCount.get(x)||0)+1));
          const supItems=[...supCount].map(([x,n])=>n>1?`${x}(${n}곳)`:x);
          /* 학원별 한 줄 — 이름이 같은 준비물은 처음 나온 학원 줄에만 '이름(N곳)' (groupSupplyLines 와 같은 규칙), 챙긴 것은 done */
          /* [버그 점검 2026-12-20] 여러 학원에 겹친 준비물은 모든 학원에서 챙겼을 때만 줄을 긋는다 (한 곳만 챙겼는데 줄이 그어지던 문제) */
          const supList=(()=>{ const cnt=new Map(), left=new Set();
            supGroups.forEach(g=>g.segs.forEach(x=>{ cnt.set(x.t,(cnt.get(x.t)||0)+1); if(!x.done) left.add(x.t); }));
            const seen=new Set();
            return supGroups.map(g=>({color:g.color,segs:g.segs.filter(x=>!seen.has(x.t)&&seen.add(x.t)).map(x=>({text:cnt.get(x.t)>1?`${x.t}(${cnt.get(x.t)}곳)`:x.t,done:!left.has(x.t)}))})).filter(l=>l.segs.length); })();
          if(todaySupplyTotal>0) alerts.push({icon:"bag",name:"준비물",group:"schedule",items:supItems,list:supList,allDone:todaySupplies.length===0,keepList:true,doneN:todaySupplyTotal,
            label:`준비물 ${todaySupplyTotal}개`,color:"#3B82F6",go:onOpenSupplyCheck});
          /* [사용자 확정 2026-11-23] 한 미션은 하나씩 빠지고, 다 하면 '미션  완료' 한 줄만 남는다 */
          /* [버그 점검 2026-11-23] 남은 게 '미완료(실패)'뿐이면 '완료'가 아니다 — 한 것이 하나라도 있을 때만 '완료' */
          /* [사용자 확정 2026-11-28] 미션을 '학원 미션'과 '생활 미션' 두 줄로 나눈다 */
          const isLife=(it)=>String(it.academyId)===String(EXTRA_QUEST_ID);
          [{name:"숙제 미션",list:homeQuestItems.filter(it=>!isLife(it))},{name:"생활 미션",list:homeQuestItems.filter(isLife)}].forEach(({name,list})=>{
            const pend=list.filter(it=>!it.done&&!it.failed).length;
            if(pend>0||list.some(it=>it.done)) alerts.push({icon:name==="숙제 미션"?"guide":"mission",name,group:"mission",   /* 학원 미션은 펼친 책 — 생활 미션과 구분 (2026-12-08) */
              items:list.filter(it=>!it.done&&!it.failed).map(it=>it.label),allDone:pend===0,doneN:list.filter(it=>it.done).length,
              kid:list.filter(it=>!it.done&&!it.failed).map(it=>!!it.byKid),
              /* [사용자 확정 2026-12-17] 한눈에 보기 — 점은 학원색. 한 미션은 지금처럼 빠지고(체크 표시 없음), 다 하면 'N개 완료 ✓' */
              /* [사용자 요청 2026-12-18] 한 미션도 빼지 않고 가운데 줄 + 연한 색 (못 한 미션도 같은 모양) */
              keepList:true,
              list:list.map(it=>{ const a=curAc.find(x=>String(x.id)===String(it.academyId));
                return {text:it.label,color:a?a.color:th.main,kid:!!it.byKid,done:!!(it.done||it.failed)}; }),   /* 아이가 넣은 미션 → 이름 뒤 빨간 '아' (사용자 확정 2026-12-02) */
              label:`${name} ${list.length}개`,color:"#7C6CF6",go:onOpenMissionCheck});
          });
          /* [사용자 요청 2026-12-08] 내일 준비물을 학원비 위로 — 오늘 준비물과 나란히 */
          if(tomorrowSupplyCount>0) alerts.push({icon:"bag",name:"내일 준비물",group:"schedule",items:tomorrowSupplyList,list:groupSupplyLines(tomorrowSupplyGroups),label:`내일 준비물 ${tomorrowSupplyCount}개`,color:C.blue||"#3B82F6",
            go:()=>onOpenSupplyCheck(tomorrow)});
          // [사용자 요청 2026-12-10] 방장에게만: 가족 공유 참여 요청 (familyRequests는 App에서 방장일 때만 채워 넘긴다)
          if(familyRequests.length>0) alerts.push({icon:"share",name:"가족 공유",group:"action",badge:"승인 대기",items:familyRequests.map(r=>`${r.nickname||"가족"} 님 요청`),label:`가족공유 요청 ${familyRequests.length}개`,color:"#F59E0B",go:onGoFamily});
          if(pendingRewardCnt>0) alerts.push({icon:"reward",name:"보상 승인",group:"action",badge:"승인 대기",items:pendingRewards.map(r=>r.title),label:`보상승인 ${pendingRewardCnt}개`,color:"#10B981",
            go:onGoReward});
          /* [사용자 요청 2026-12-08] 학원비는 보상 승인 다음 · 메모 앞 — 메모와 같은 묶음(할 일) */
          if(feeDueAc.length>0) alerts.push({icon:"fee",name:"학원비",group:"action",items:feeDueAc.map(a=>`${acKindLabel(a)} 납부일`),
            /* [사용자 요청 2026-12-23 시안] '피아노 12월 22일 (오늘)' + '150,000원 계좌 [복사]' */
            fee:feeDueAc.map(a=>({name:acKindLabel(a),color:a.color,date:`${hd.getMonth()+1}월 ${hd.getDate()}일`,amount:Number(a.fee||0),account:(a.account||"").trim()})),label:`학원비 ${feeDueAc.length}곳`,color:C.blue||"#3B82F6",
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
          const memoList=dayMemosList?dayMemosList.map(mm=>{ const a=mm.academyId&&curAc.find(x=>String(x.id)===String(mm.academyId));
            return {text:`${a?`(${acKindLabel(a)}) `:""}${mm.text}`,color:a?a.color:"#9CA3AF"}; }):(dayMemo?[{text:dayMemo,color:"#9CA3AF"}]:[]);
          if(memoText) alerts.push({icon:"memo",name:"메모",group:"action",items:[memoText],memo:true,list:memoList,label:"메모",color:"#D97706",go:()=>onGoMemo&&onGoMemo(true)});   /* 메모 줄은 [메모 관리] 창까지 연다 (2026-12-03) */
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
    glanceTitle:dayTag?`${dayTag} 일정 한눈에 보기`:"이 날 일정 한눈에 보기",   /* 공유 이미지도 홈 카드 제목 그대로 (2026-12-18) */
    missionLabel:dayTag?`${dayTag} 미션`:"미션",
    shortDayLabel, isToday,
    alerts:homeAlerts.map(a=>({icon:a.icon,name:a.name,color:a.color,items:a.items,rows:a.rows,list:a.list,keepList:a.keepList,badge:a.badge,kid:a.kid,allDone:a.allDone,doneN:a.doneN,memo:a.memo})),
    academies:homeAc.map(ac=>{
      const d=acDetail(ac);
      const st=getShuttleText(ac,hDN);
      const m=st&&st.match(/^(\d{1,2}:\d{2})\s+([\s\S]+)$/);
      return { key:String(ac._key||ac.id), absent:!!(ac._absent||ac._vacation), kindLabel:acKindLabel(ac), name:ac.name, color:ac.color,
        emoji:getAcademyTheme(ac.name,kidSkin,ac.kind).icon,
        timeText:d.timeText, timeColor:ac._absent?C.red:ac._vacation?"#C79A00":ac._makeup?C.orange:null, duration:d.sc?.duration||null,
        shuttle:st?(m?{time:m[1],place:m[2],arrive:getShuttleArrive(ac,hDN)}:{raw:st,arrive:getShuttleArrive(ac,hDN)}):null,
        supplies:[...d.baseSup.map(x=>({label:x,on:d.checkedSup.includes(x)})),...d.sup.map(x=>({label:x,on:d.checkedSup.includes("+"+x),dayOnly:true}))],
        /* [사용자 요청 2026-12-18] 공유 이미지 학원 칸도 홈 타임라인처럼 — 학원비 납부일·학원 메모 줄 */
        feeDue:feeDueAc.some(x=>String(x.id)===String(ac.id)),
        memos:(dayMemosList||[]).filter(mm=>mm.academyId&&String(mm.academyId)===String(ac.id)).map(mm=>mm.text),
        missions:d.missionAll.map(mc=>({text:mc.text,done:!!mc.done,failed:!!mc.failed})),
        badge:d.totalTodoCnt>0?{done:d.allDone,text:d.allDone?"완료 ✓":`미션 ${d.doneCnt}/${d.totalTodoCnt}`}:null };
    }),
    /* [사용자 요청 2026-12-07] 홈 학원 카드 아래 '생활 미션' 카드도 공유 이미지에 넣는다 */
    lifeMissions:homeQuestItems.filter(it=>String(it.academyId)===String(EXTRA_QUEST_ID))
      .map(it=>({text:it.label,done:!!it.done,failed:!!it.failed})),
  });
  /* [사용자 요청 2026-12-21] '생활 미션' = 학원 타임라인의 맨 마지막 노드 — 머리·아이콘·글씨·간격은 학원 노드와 같은 규격.
     머리를 누르면 lifeOpen 토글(0개면 화살표 대신 [＋ 추가]). 본문은 TLRow '미션' 한 줄: 쉼표로 나열, 글자를 누르면 바로 완료/해제,
     한 것은 회색 · 못 한 것은 회색 취소선 · 아이가 넣은 것은 작은 '아이가+'. 마지막 노드라 아래 점선은 없다 */
  const lifeNode=(()=>{
    const life=homeQuestItems.filter(it=>String(it.academyId)===String(EXTRA_QUEST_ID));
    const lifeAc={id:EXTRA_QUEST_ID,name:"생활 습관 미션",color:th.main};
    const empty=life.length===0;
    const open=lifeOpen&&!empty;
    const gray={color:"#B4B8C0"};
    const head=(<>
      <span style={{flexShrink:0,width:26,display:"flex",justifyContent:"center"}}><EmojiIcon emoji="🌱" size={20}/></span>
      <span style={{minWidth:0,marginLeft:6,fontSize:15,fontWeight:500,color:"#1F2024",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>생활 미션</span>
    </>);
    const pencil=(onClick,label)=>(
      <button onClick={e=>{ e.stopPropagation(); onClick(); }} className="jelly-tap" aria-label={label}
        style={{flexShrink:0,position:"relative",width:30,height:28,border:"none",background:"transparent",
          color:"#55585F",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",padding:0}}>
        <CareIcon name="pencil" size={13}/><HitArea/>
      </button>
    );
    const nodes=life.map((it,i)=>{
      const st=it.failed?{...gray,textDecoration:"line-through"}:it.done?gray:undefined;
      const kid=it.byKid?<span style={{marginLeft:3,fontSize:10.5,fontWeight:600,padding:"0 5px",borderRadius:999,background:`${C.red}14`,color:C.red,verticalAlign:"0.1em"}}>아이가+</span>:null;
      const can=onToggleQuest&&!it.failed;
      return (<Fragment key={`${it.kind}:${it.id}`}>{i>0?", ":""}{can
        ?<button type="button" onClick={e=>{ e.stopPropagation(); onToggleQuest({...it,academyId:EXTRA_QUEST_ID,date:homeDate}); }}
            aria-label={`${it.label} ${it.done?"완료 취소":"완료"}`} className="jelly-tap"
            style={{display:"inline",border:"none",background:"none",padding:0,margin:0,font:"inherit",color:"inherit",cursor:"pointer",textAlign:"left",...st}}>{it.label}</button>
        :<span style={st}>{it.label}</span>}{kid}</Fragment>);
    });
    return (
      <div>
        {empty?(
          <div style={{display:"flex",alignItems:"center",gap:6,minHeight:28}}>
            {head}
            {onEditMission&&<button onClick={()=>onEditMission(lifeAc,homeDate)} className="jelly-tap" style={{...editChip(C.text),marginLeft:"auto"}}>＋ 추가<HitArea/></button>}
          </div>
        ):(
          <button onClick={()=>setLifeOpen(v=>!v)} className="jelly-tap" aria-expanded={lifeOpen} aria-label={`생활 미션 ${lifeOpen?"접기":"펼치기"}`}
            style={{width:"100%",border:"none",background:"transparent",padding:0,display:"flex",alignItems:"center",gap:6,minHeight:28,
              cursor:"pointer",textAlign:"left",fontFamily:"inherit",touchAction:"manipulation",userSelect:"none",WebkitUserSelect:"none"}}>
            {head}
            <span aria-hidden style={{flexShrink:0,marginLeft:"auto",width:22,height:22,display:"flex",alignItems:"center",justifyContent:"center",color:"#C9CCD2"}}>
              <Chevron open={lifeOpen} size={11}/></span>
          </button>
        )}
        {/* 마지막 노드 — 점선 없이 자리만 맞춘다 (학원 노드의 2px 점선 자리) */}
        <div style={{marginLeft:12,borderLeft:"2px solid transparent",padding:open?"14px 0 14px 21px":"0 0 12px 21px"}}>
          {open&&(
            <TLRow bg={mixWhite(th.main,0.55)} label="미션" edit={onEditMission?pencil(()=>onEditMission(lifeAc,homeDate),"미션 수정"):null}>{nodes}</TLRow>
          )}
        </div>
      </div>
    );
  })();

  const shareBtn=(
    <button onClick={()=>setShareData(buildShareData())} aria-label="일정 이미지로 공유하기" className="jelly-tap"
      style={{flexShrink:0,marginLeft:"auto",width:26,height:26,borderRadius:"50%",border:"none",background:"#ECE7FB",color:"#7B5FD0",   /* 시안: 연보라 동그라미 (2026-12-23) */   /* 시안처럼 연보라 동그라미 (2026-12-17) */
        
        display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",padding:0}}>
      <CareIcon name="share" size={15}/>
    </button>
  );

  return (
    <div>
      {/* 날짜 이동 — [사용자 확정 2026-08-10] 좌우 큰 네모 버튼을 없애고 화살표만 남긴다.
          누르는 자리는 34px 그대로 두되 배경·테두리를 빼서 무게를 덜었다. */}
      {/* [사용자 요청 2026-12-10] [일일 | 주간 | 월간] — 다른 탭과 같은 둥근 캡슐(SegmentTabs), 맨 윗자리 풀폭. 홈은 '일일' */}
      {/* [사용자 요청 2026-12-18] 시안 수치(932px 시안 → 390 화면, ×0.42): 머리 아래 29px · 밑줄 탭 · 선 아래 42px 에 날짜 · 날짜 아래 63px 부터 내용.
          좌우 끝은 화면에서 21px(시안 50). 실제 화면에서 재서 맞췄다(body 기본 여백 8 + 본문 16 → -3px): 탭 글자 107 · 선 132 · 날짜 글자 178 · 내용 255. [2026-12-18 피드백] 위 여백 시안 70→50, 날짜~카드 150→100, 날짜는 다른 글자와 같은 글꼴에 굵기 600 */}
      <SegmentTabs variant="underline" label="보기 전환" th={th} value="daily" onChange={k=>{ if(k!=="daily"&&onGoCalendar) onGoCalendar(k); }}
        style={{margin:"11px -3px 34px"}}
        items={[{key:"daily",label:"일일"},{key:"week",label:"주간"},{key:"month",label:"월간"}]}/>
      <div style={{display:"flex",alignItems:"center",gap:2,margin:"0 -3px 33px",padding:"0 13px"}}>{/* 화살표는 탭 선 끝에서 13px(시안 30) 안쪽 */}
        <button onClick={()=>setHomeDate(addDays(homeDate,-1))} className="jelly-tap" aria-label="이전 날"
          style={{position:"relative",width:24,height:32,background:"none",border:"none",padding:0,color:"#000",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"flex-start",flexShrink:0}}>
          <img src="assets/ui/arrow-left.webp" alt="" aria-hidden="true" draggable={false} style={{display:"block",width:10,height:17}}/><HitArea/></button>
        <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:5,minWidth:0}}>
          {/* [사용자 확정 2026-12-04] 날짜를 누르면 곧바로 휴대폰 달력이 뜬다 */}
          <span data-date-pick style={{position:"relative",display:"inline-flex",minWidth:0}}>
            <button onClick={e=>openDatePicker(e.currentTarget)} className="jelly-tap" aria-label={`${fullLabel}, 날짜 고르기`}
              style={{background:"none",border:"none",padding:"4px 6px",margin:"-4px -6px",borderRadius:RAD.sm,cursor:"pointer",
                display:"inline-flex",alignItems:"center",gap:4,fontFamily:"inherit",position:"relative",minWidth:0}}>
              <span className="pm-plain" style={{fontFamily:TL_SANS,fontSize:17,fontWeight:600,color:"#000",whiteSpace:"nowrap",minWidth:0,overflow:"hidden",textOverflow:"ellipsis"}}>{fullLabel}</span>{/* 시안 20pt #000 가운데 — ▾ 표시는 뺐다(누르면 여전히 달력) */}
              <HitArea/>
            </button>
            <input type="date" data-date-pick-input tabIndex={-1} aria-hidden="true" value={homeDate}
              onChange={e=>{ if(e.target.value) setHomeDate(e.target.value); }} style={IS_IOS?DATE_OVERLAY_INPUT:HIDDEN_DATE_INPUT}/>
          </span>
          {/* [사용자 요청 2026-12-11] 날짜 옆 '오늘·내일·어제' 배지와 '↩ 오늘로' 버튼은 뺐다 */}
        </div>
        <button onClick={()=>setHomeDate(addDays(homeDate,1))} className="jelly-tap" aria-label="다음 날"
          style={{position:"relative",width:24,height:32,background:"none",border:"none",padding:0,color:"#000",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"flex-end",flexShrink:0}}>
          <img src="assets/ui/arrow-right.webp" alt="" aria-hidden="true" draggable={false} style={{display:"block",width:10,height:17}}/><HitArea/></button>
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
          /* [사용자 확정 2026-12-17] '오늘 일정 한눈에 보기' — 왼쪽 연보라 알약 이름표 + 오른쪽 점 목록.
             미션·준비물은 한 것이 빠지고, 다 하면 'N개 완료 ✓' 한 줄 (사용자 확정 2026-12-17 — 체크 표시는 뺐다).
             줄을 누르면 예전과 같은 처리 화면이 열린다 (버튼 동작은 그대로) */
          /* [사용자 요청 2026-12-17] 글꼴·간격을 시안에 맞춤 — 시스템 고딕(보통 굵기). 2026-12-17 두 단계 줄임: 본문 13px · 알약 66px/12.5px · 제목 15px. 이어서 비율만 시안대로(알약 높이 28 · 줄 최소 70 · 줄 간 1.3 · 점 4) */
          /* [사용자 요청 2026-12-23] 시안(표 모양) 그대로 — 카드 테두리 없이 가운데 보라 제목 + 오른쪽 연보라 공유 동그라미,
             보라 위·아래 선 사이에 [진한 연보라 이름칸 | 내용] 줄. 828px 시안 → 390 화면(×0.47):
             제목 17px · 이름칸 79px/12.5px 흰 글씨 · 내용 13px/줄 24px · 위아래 13px · 점 4px · 준비물 줄 끝 ✓(다 챙기면 보라) */
          const LAB="#A98CE8", LINE="#B9A5EE", TITLE="#7B5FD0", INK="#1F2024";
          const SANS="-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Pretendard','Noto Sans KR','Malgun Gothic',sans-serif";
          const DONE_TX={textDecoration:"line-through",color:"#A3A8B2"};   /* 챙긴 준비물·한 미션 (2026-12-18) */
          const Dot=({c,dim})=>(<span aria-hidden="true" style={{flexShrink:0,width:4,height:4,borderRadius:"50%",background:c||"#9CA3AF",marginTop:10,opacity:dim?0.4:1}}/>);
          const Line=({c,dim,children,right})=>(
            <span style={{display:"flex",alignItems:"flex-start",gap:8,minHeight:24,lineHeight:"24px"}}><Dot c={c} dim={dim}/>
              <span style={{flex:1,minWidth:0,overflowWrap:"anywhere",whiteSpace:"pre-wrap"}}>{children}</span>{right}</span>);
          const Check=({on})=>(<span aria-label={on?"다 챙김":"덜 챙김"} style={{flexShrink:0,display:"flex",alignItems:"center",height:24,color:on?"#7A63CC":"#C9CCD2"}}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg></span>);
          const segs=(it)=>it.segs?it.segs.map((sg,j)=><Fragment key={j}>{j>0?", ":""}<span style={sg.done?DONE_TX:undefined}>{sg.text}</span></Fragment>)
            :<span style={it.done?DONE_TX:undefined}>{it.text}</span>;
          const pill=(t)=><span style={{display:"inline-flex",alignItems:"center",height:18,padding:"0 7px",marginLeft:6,borderRadius:999,border:"1px solid #D5D7DC",fontSize:"11.2px",color:"#55585F",lineHeight:1,verticalAlign:"1px"}}>{t}</span>;
          return (
            <div style={{fontFamily:SANS}}>
              <div style={{position:"relative",display:"flex",alignItems:"center",justifyContent:"center",minHeight:26,marginBottom:28}}>
                <p style={{margin:0,fontSize:"17.2px",fontWeight:400,letterSpacing:"-0.2px",color:TITLE}}>{dayTag?`${dayTag} 일정 한눈에 보기`:"이 날 일정 한눈에 보기"}</p>
                <span style={{position:"absolute",right:0,top:"50%",transform:"translateY(-50%)",display:"flex"}}>{shareBtn}</span>
              </div>
              <div style={{borderTop:`1px solid ${LINE}`,borderBottom:`1px solid ${LINE}`}}>
              {alerts.map((a,i)=>{ const last=i===alerts.length-1; return (
                <div key={i} role="button" tabIndex={0} onClick={a.go} onKeyDown={e=>{ if(e.key==="Enter"){ a.go&&a.go(); } }} aria-label={`${a.label||a.name} 확인`}
                  className="jelly-tap" style={{display:"flex",alignItems:"stretch",cursor:"pointer",textAlign:"left"}}>
                  <span style={{flexShrink:0,width:79,background:LAB,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"12.6px",fontWeight:400,whiteSpace:"nowrap"}}>{a.name}</span>
                  <span style={{flex:1,minWidth:0,padding:"13px 4px 13px 19px",borderBottom:last?"none":`1px solid ${LINE}`,fontSize:"13.2px",fontWeight:400,color:INK,letterSpacing:"-0.2px",display:"flex",alignItems:"center",gap:8}}>
                    <span style={{flex:1,minWidth:0,display:"flex",flexDirection:"column"}}>
                    {a.rows?a.rows.map((r2,k)=>(
                      <Line key={k} c={r2.color||a.color}>
                        <span style={{display:"flex",alignItems:"baseline",whiteSpace:"nowrap",minWidth:0}}>
                          <span style={{flexShrink:0,minWidth:54,marginRight:6}}>{r2.name}</span>
                          <span style={{flexShrink:0,fontVariantNumeric:"tabular-nums"}}>{r2.range||r2.time}</span>
                          {r2.vacNote&&<span style={{marginLeft:6,color:"#7A63CC",fontWeight:600,letterSpacing:"-0.4px",minWidth:0,overflow:"hidden",textOverflow:"ellipsis"}}>★ {r2.vacNote}</span>}
                        </span>
                      </Line>))
                    :a.fee?a.fee.map((f,k)=>(
                      <Line key={k} c={f.color}>
                        {f.name} {f.date}{isToday?pill("오늘"):null}
                        {(f.amount>0||f.account)&&<span style={{display:"flex",alignItems:"center",flexWrap:"wrap",columnGap:10,whiteSpace:"nowrap",minWidth:0}}>
                          {f.amount>0&&<span style={{fontVariantNumeric:"tabular-nums"}}>{f.amount.toLocaleString()}원</span>}
                          {f.account&&<span style={{display:"inline-flex",alignItems:"center",gap:4,minWidth:0}}><span style={{minWidth:0,overflow:"hidden",textOverflow:"ellipsis"}}>{f.account}</span>
                            <button type="button" aria-label="계좌 복사" onClick={e=>{ e.stopPropagation(); copyText(f.account).then(ok=>onToast&&onToast(ok?"계좌번호를 복사했어요":"복사할 수 없어요")); }}
                              style={{position:"relative",border:"none",background:"none",padding:0,width:20,height:20,display:"inline-flex",alignItems:"center",justifyContent:"center",color:"#55585F",cursor:"pointer"}}>
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg><HitArea/>
                            </button></span>}
                        </span>}
                      </Line>))
                    :(a.allDone&&!a.keepList)?<span><span style={{fontSize:FS.tag,fontWeight:FW.bold,padding:"2px 8px",borderRadius:RAD.sm,background:`${C.green}14`,color:DONE_INK}}>{a.doneN?`${a.doneN}개 완료 ✓`:"완료 ✓"}</span></span>
                    :(a.list||a.items.map(t=>({text:t,color:a.color}))).map((it,k)=>(
                      <Line key={k} c={it.color} dim={it.done}
                        right={a.name==="준비물"&&it.segs?<Check on={it.segs.every(sg=>sg.done)}/>:null}>
                        {segs(it)}{it.kid?<KidMark/>:null}</Line>))}
                    </span>
                    {a.badge&&<span style={{flexShrink:0,background:"#FFF7ED",color:"#EA580C",fontSize:FS.tag,fontWeight:FW.bold,padding:"2px 7px",borderRadius:999,whiteSpace:"nowrap"}}>{a.badge}</span>}
                  </span>
                </div>
              ); })}
              </div>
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
        <span aria-hidden="true" style={{position:"absolute",right:14,top:"50%",transform:"translateY(-50%)",display:"flex",
          color:mixBlack(th.main,0.15),opacity:0.75}}><Chevron open={allCardsOpen} size={14}/></span>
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
      {/* [사용자 요청 2026-12-21] 학원 없는 날 — 빈 안내 아래에 같은 타임라인 카드로 '생활 미션' 노드만 */}
      {homeAc.length===0&&(
        <div style={{background:"#fff",borderRadius:RAD.md,marginBottom:14,border:`1px solid ${C.border}`,boxShadow:SHADOW_PM.sm,padding:"16px 14px 4px 8px",fontFamily:TL_SANS}}>
          {lifeNode}
        </div>
      )}
      {/* [사용자 확정 2026-12-17] 학원 카드 → 타임라인, 시안 그대로 (글자 한 줄).
             머리 [아이콘 과목 시간] · 학원색 점선 · 줄마다 [파스텔 알약] 글자 … [✎].
             홈에서 바로 누르던 체크 칩은 뺐다(사용자 선택) — 체크는 ✎ 창·아이 화면에서. 챙긴 준비물·한 미션은 연한 회색 글자.
             남긴 버튼: 머리 누르면 접기/펼치기 · 준비물 ✎ · 미션 ✎ · 학원비 줄(학원비 칸) · 메모 ✎ · 셔틀 줄 · 맨 아래 [출결·메모] */}
      {homeAc.length>0&&(
      <div style={{background:"#fff",borderRadius:RAD.md,marginBottom:14,border:`1px solid ${C.border}`,boxShadow:SHADOW_PM.sm,padding:"16px 14px 4px 8px",fontFamily:TL_SANS}}>
      {homeAc.map((ac,hi)=>{
        const {sc,timeText,hw,todos,sup,totalTodoCnt,baseSup,acKey,missionAll,checkedSup}=acDetail(ac);   // 계산은 위 acDetail (공유 이미지도 같은 값)
        const open=isCardOpen(ac);
        const last=false;   /* [2026-12-21] 생활 미션 노드가 늘 맨 아래에 오므로 학원 노드는 마지막이 아니다 — 점선·간격을 줄이지 않는다 */
        const pillBg=mixWhite(ac.color,0.55);
        const acMemos=(dayMemosList||[]).filter(mm=>mm.academyId&&String(mm.academyId)===String(ac.id));
        const feeDue=feeDueAc.some(x=>String(x.id)===String(ac.id));
        const pencil=(onClick,label)=>(
          <button onClick={e=>{ e.stopPropagation(); onClick(); }} className="jelly-tap" aria-label={label}
            style={{flexShrink:0,position:"relative",width:30,height:28,border:"none",background:"transparent",
              color:"#55585F",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",padding:0}}>
            <CareIcon name="pencil" size={13}/><HitArea/>
          </button>
        );
        const shuttleText=(!ac._absent&&!ac._vacation)?getShuttleText(ac,hDN):"";
        const gray={color:"#B4B8C0"};
        const join=(arr)=>arr.map((x,i)=><Fragment key={i}>{i>0?", ":""}{x}</Fragment>);
        /* [사용자 요청 2026-12-18] 준비물·미션 글자를 누르면 바로 챙김/완료 체크 (예전 체크 칩처럼). 다시 누르면 풀린다. 못 한 미션은 누를 수 없다 */
        const tap=(onClick,label,style,children,key)=>onClick
          ?<button key={key} type="button" onClick={e=>{ e.stopPropagation(); onClick(); }} aria-label={label} className="jelly-tap"
              style={{display:"inline",border:"none",background:"none",padding:0,margin:0,font:"inherit",color:"inherit",cursor:"pointer",textAlign:"left",...style}}>{children}</button>
          :<span key={key} style={style}>{children}</span>;
        const supNodes=[...baseSup.map(x=>{ const on=checkedSup.includes(x);
            return tap(onToggleSupply&&(()=>onToggleSupply(ac.id,homeDate,x)),`${x} ${on?"챙김 취소":"챙김"}`,on?gray:undefined,x,"b"+x); }),
          ...sup.map(x=>{ const on=checkedSup.includes("+"+x);
            return tap(onToggleSupply&&(()=>onToggleSupply(ac.id,homeDate,"+"+x)),`${x} ${on?"챙김 취소":"챙김"}`,on?gray:{color:"#D9771E"},
              <>{x}<span style={{fontSize:11}}>{isToday?"(오늘만)":"(이날만)"}</span></>,"d"+x); })];
        const misNodes=missionAll.map((mc,i)=>tap(onToggleQuest&&!mc.failed&&(()=>onToggleQuest({...mc,academyId:ac.id,date:homeDate})),
          `${mc.text} ${mc.done?"완료 취소":"완료"}`,mc.failed?{...gray,textDecoration:"line-through"}:mc.done?gray:undefined,mc.text,i));
        const none=<span style={gray}>없음</span>;
        return (
          <div key={ac._key||ac.id}>
            {/* 머리: 아이콘 + 과목 + 시간 (누르면 접기/펼치기) */}
            <button onClick={()=>{ const o=isCardOpen(ac); setHomeAcOpen(p=>({...p,[acKey]:!o})); }} className="jelly-tap"
              aria-expanded={open} aria-label={`${ac.name} 자세히`}
              style={{width:"100%",border:"none",background:"transparent",padding:0,display:"flex",alignItems:"center",gap:6,minHeight:28,
                cursor:"pointer",textAlign:"left",fontFamily:"inherit",touchAction:"manipulation",userSelect:"none",WebkitUserSelect:"none"}}>
              <span style={{flexShrink:0,width:26,display:"flex",justifyContent:"center"}}>
                <EmojiIcon emoji={getAcademyTheme(ac.name,kidSkin,ac.kind).icon} size={20}/></span>
              <span style={{minWidth:0,display:"flex",alignItems:"baseline",gap:5,overflow:"hidden",whiteSpace:"nowrap",marginLeft:6}}>
                <span style={{fontSize:15,fontWeight:500,color:"#1F2024",minWidth:0,overflow:"hidden",textOverflow:"ellipsis"}}>{acKindLabel(ac)}</span>
                <span style={{flexShrink:0,fontSize:11,fontWeight:400,
                  color:ac._absent?C.red:ac._vacation?"#C79A00":ac._makeup?C.orange:"#3A3C42"}}>{timeText.replace("–"," - ")}</span>
              </span>
              <span aria-hidden style={{flexShrink:0,marginLeft:"auto",width:22,height:22,display:"flex",alignItems:"center",justifyContent:"center",color:"#C9CCD2"}}>
                <Chevron open={open} size={11}/></span>
            </button>
            {/* 학원색 점선 + 줄들 */}
            <div style={{marginLeft:12,borderLeft:`2px dotted ${mixWhite(ac.color,0.3)}`,padding:open?"14px 0 26px 21px":"0 0 18px 21px",minHeight:last&&!open?0:8}}>
              {open&&(<div style={{display:"flex",flexDirection:"column",gap:7}}>
                {shuttleText&&(()=>{ const m=shuttleText.match(/^(\d{1,2}:\d{2})\s+([\s\S]+)$/); const arr=getShuttleArrive(ac,hDN);
                  return <TLRow bg={pillBg} label="셔틀">{m?<>{m[1]} 출발{arr?` · ${arr} 도착`:""} <span style={{color:"#8A8F99"}}>{m[2]}</span></>:<>{shuttleText}{arr?` · ${arr} 도착`:""}</>}</TLRow>; })()}
                <TLRow bg={pillBg} label="준비물" edit={pencil(()=>onEditDaily(ac,homeDate),"준비물 수정")}>{supNodes.length?join(supNodes):none}</TLRow>
                <TLRow bg={pillBg} label="미션" edit={onEditMission?pencil(()=>onEditMission(ac,homeDate),"미션 수정"):null}>{totalTodoCnt?join(misNodes):none}</TLRow>
                {feeDue&&<TLRow bg={pillBg} label="학원비" onClick={()=>goFeeSection(feeMonth)}>{isToday?"오늘":"이날"} {acKindLabel(ac)} 납부일</TLRow>}
                {acMemos.length>0&&(
                  <TLRow bg={pillBg} label="메모" edit={onGoMemo?pencil(()=>onGoMemo(true),"메모 관리"):null}>
                    {acMemos.map(mm=>mm.text).join("\n")}
                  </TLRow>)}
                {canManage&&(onAcAttendAction||onGoMemo)&&(()=>{
                  const mk=String(ac._key||ac.id), mOpen=attendMenuKey===mk;
                  const items=[
                    onAcAttendAction&&{k:"absent",l:"결석·보충 등록",icon:"absent",go:()=>onAcAttendAction("absent",ac,homeDate)},
                    onAcAttendAction&&{k:"vacation",l:"방학 설정",icon:"vacation",go:()=>onAcAttendAction("vacation",ac,homeDate)},
                    onGoMemo&&{k:"memo",l:"메모 추가",icon:"memo",go:()=>onGoMemo(true,ac.id)},
                  ].filter(Boolean);
                  return (
                    <div style={{display:"flex",justifyContent:"flex-end",marginTop:-1}}>
                      <span style={{position:"relative",display:"inline-flex"}}>
                        <button onClick={()=>setAttendMenuKey(k=>k===mk?null:mk)} className="jelly-tap" aria-haspopup="menu" aria-expanded={mOpen} style={{...editChip("#8A8F99"),fontWeight:500}}>
                          <CareIcon name="absent" size={11}/>출결·메모<HitArea/>
                        </button>
                        {mOpen&&(<>
                          <span onClick={()=>setAttendMenuKey(null)} style={{position:"fixed",inset:0,zIndex:40}}/>
                          <span role="menu" style={{position:"absolute",right:0,bottom:"calc(100% + 6px)",zIndex:41,minWidth:150,background:"#fff",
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
                    </div>
                  );
                })()}
              </div>)}
            </div>
          </div>
        );
      })}
      {lifeNode}
      </div>
      )}

      {/* (옮김 2026-12-21, 사용자 요청) 따로 있던 '생활 미션' 흰 카드(왼쪽 회청색 세로선) → 위 학원 타임라인의 맨 마지막 노드(lifeNode) */}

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
