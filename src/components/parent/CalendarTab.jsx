/* ════════════════════════════════════════════════════════════════════════
   CalendarTab — 엄마용 '달력' 화면
   ────────────────────────────────────────────────────────────────────────
   App.jsx 안에 있던 달력 탭을 그대로 옮겼다 (CLAUDE.md 규칙 3 — 화면을 고칠 때
   그 화면을 조금씩 컴포넌트로 뺀다). 그리기만 하고 저장은 하지 않는다 —
   메모·결석·방학 데이터는 전부 App이 들고 있고, 여기는 받은 값을 늘어놓고
   바뀐 값을 위로 올려 보낸다. 그래서 저장 키(v6_dm / v6_abs / v6_vac)는 손대지 않는다.

   화면 흐름 (사용자 확정 2026-08-09)
     아이 선택 → [월간|주간] → 달력 → 고른 날 요약 → 고른 날 상세
     · 월간은 '그날의 특이사항', 주간은 '반복 일정 비교'로 역할을 나눈다.
     · 달력 글자 표시는 평소와 다른 일만 찍는다 — 셔틀 같은 반복 일정은 안 찍는다.
     · [2026-08-19] 그날 가는 학원은 학원 카드 색 '작은 점'으로 찍는다. 글자가 아니라
       점이라 칸이 안 복잡해지면서 한 달치 학원 요일이 한눈에 들어온다.

   props
     th, CT          : 아이 테마색 / 그 테마에 맞춘 박스색 세트
     childId, childGender, curAc, curAbs
     calDate, setCalDate, calDays          보고 있는 달과 그 달의 날짜 배열
     calSelDate, setCalSelDate             고른 날 (null이면 오늘)
     calView, setCalView                   "month" | "week"
     dayMemos, setDayMemos, memoEdit, setMemoEdit, memoDraft, setMemoDraft
     mKey, isVacationDay, getDailyEntry, getWeeklySchedule, acKindLabel, toggleMakeup
     onSms(ac)                             결석 학원에 문자 보내기
     onVacation()                          방학 기간 관리 열기
     onDayAction(kind, ac, date)           [2026-12-05] 요약 카드 학원 줄 ⋮ — "absent" | "makeup" | "supply" (메모는 여기서 연다)
     isFeePaidOn(acId, month)              그 달 학원비를 냈는지 (달력의 납부일 표시용)
   ════════════════════════════════════════════════════════════════════════ */

import { C, FS, FW, RAD, mixWhite, mixBlack, SHADOW, SHADOW_PM } from "../../data/tokens.js";
import SegmentTabs from "./SegmentTabs.jsx";

/* [사용자 확정 2026-08-11] 달력은 일요일부터 토요일 순으로 늘어놓는다.
   앱의 공용 DAYS 는 월요일부터라(학원 등록의 요일 고르기 등이 그 순서를 쓴다)
   달력에서만 쓰는 순서를 여기에 따로 둔다. */
const CAL_DAYS = ["일","월","화","수","목","금","토"];
/* [사용자 확정 2026-12-08] 주간 보기만 월요일부터 (월간 달력은 그대로 일요일부터) */
const WEEK_DAYS = ["월","화","수","목","금","토","일"];
import { TODAY, getDN, toStr, addDays, parseLocal } from "../../utils/dates.js";
import { hasClassOnDay, getDayPlan, feeDueDay } from "../../data/sampleData.js";
import { getHolidayName } from "../../data/characters.js";
import CareIcon from "./CareIcons.jsx";
import { MarkText, MARK_COLORS } from "./CalendarMarks.jsx";
import { useEffect, useRef, useState } from "react";
import MemoSheet, { memoAcPrefix } from "./MemoSheet.jsx";
import EventSheet from "./EventSheet.jsx";
import MonthPickerSheet from "./MonthPickerSheet.jsx";   // 연·월 고르기 (2026-12-27)   // 캘린더 ＋ 일정 창 (2026-12-27)
import HitArea from "./HitArea.jsx";
import CalendarDaySummary, { ManageMenuButton, MemoManageSheet } from "./CalendarDaySummary.jsx";
import MonthGrid from "./MonthGrid.jsx";



export default function CalendarTab({
  th, CT, childId, childGender, curAc = [], curAbs = [],
  calDate, setCalDate, calDays = [], calSelDate, setCalSelDate,
  calView, setCalView,
  onGoDaily,   // [사용자 요청 2026-12-09] [일일] → 홈 탭(그 날짜)으로
  dayMemos = {}, setDayMemos, memoEdit, setMemoEdit, memoDraft, setMemoDraft,
  mKey, isVacationDay, isHolidayRestDay = () => false, getDailyEntry, getWeeklySchedule, acKindLabel, toggleMakeup, isFeePaidOn,
  onSms, onVacation,
  canManage = true,   // [사용자 요청 2026-12-16] 가족 공유 제한 보호자(calendarManage:false)는 메모·방학 관리 메뉴를 숨긴다
  getMemosForDate, getAllMemos, onSaveMemo, onDeleteMemo,
  getEventsForDate, onSaveEvent, onDeleteEvent,   /* [2026-12-27] 캘린더 일정 (메모와 따로) */
  openMemoReq = false, onMemoReqDone, onDayAction,
}) {
  /* [사용자 확정 2026-08-09] 이 화면의 핵심 흐름은 '날짜를 고른다 → 그날 일정을 본다'.
     예전엔 달력과 상세 사이에 주간 시간표가 끼어 있어 흐름이 끊겼다.
       아이 선택 → [월간|주간] → 달력 → 고른 날 요약 → 고른 날 상세
     주간 시간표는 같은 자리의 '보기 전환'으로 옮겼다 — 월간은 그날의 특이사항,
     주간은 반복 일정 비교로 역할을 나눈다. */
  const effSelDate=calSelDate||TODAY;
  /* [사용자 확정 2026-11-27] 고른 날 학원 카드는 홈 탭과 겹친다 → 접어 두고, 누르면 펼친다.
     열쇠는 '날짜:카드' — 날짜를 바꾸면 다시 모두 접힌 상태로 보인다. */
  const [memoSheet, setMemoSheet] = useState(null);   // 메모 창 {memo: 고칠 메모 | null(새로)}
  const [evSheet, setEvSheet] = useState(null);
  const [ymPick, setYmPick] = useState(false);       // '12월' 눌러 연·월 고르기 (2026-12-27)       // 일정 창 {ev: 고칠 일정 | null(새로)} — 캘린더 ＋ (2026-12-27)
  const [memoList, setMemoList] = useState(false);    // [메모 관리] 목록 창 (2026-11-30)
  /* 홈 '오늘 챙길 일'의 메모 줄로 들어오면 [메모 관리]를 바로 연다 (2026-12-03) */
  useEffect(()=>{ if(openMemoReq){ setMemoList(true); onMemoReqDone&&onMemoReqDone(); } },[openMemoReq]);
  const korDate=(s)=>{ const [,mm,dd]=s.split("-").map(Number); return `${mm}월 ${dd}일`; };
  const selInfo=(()=>{
    const d=parseLocal(effSelDate), y=d.getFullYear(), m=d.getMonth(), day=d.getDate();   // 로컬 날짜로 (new Date("YYYY-MM-DD") 는 UTC 기준이라 시간대에 따라 하루 밀릴 수 있다)
    const dn=getDN(y,m,day);
    const acList=curAc.filter(a=>hasClassOnDay(a,dn));
    const mk=mKey(childId,y,m,day);
    const absOnDay=curAbs.filter(a=>a.date===effSelDate);
    const makeupOnDay=curAbs.filter(a=>a.makeupDate===effSelDate);
    const holiday=getHolidayName(effSelDate);
    return {y,m,day,dn,acList,mk,absOnDay,makeupOnDay,holiday};
  })();

  /* [사용자 확정 2026-08-10] 월 이동 화살표가 주간 보기에서는 아무 일도 하지 않았다 —
     주간은 effSelDate가 속한 주를 그리는데, 화살표는 calDate(달)만 바꿨기 때문이다.
     월간은 달 단위, 주간은 주 단위로 넘긴다. 주를 옮기면 calDate도 같이 맞춰 둬서
     월간으로 돌아갔을 때 그 달이 열린다. */
  /* [사용자 확정 2026-12-08] 주간은 월요일부터 일요일까지 (예전: 일~토) */
  const weekMon=(()=>{ const d=parseLocal(effSelDate); return addDays(effSelDate,-((d.getDay()+6)%7)); })();   // 그 주의 월요일
  const weekSun=addDays(weekMon,6);                                                                              // 그 주의 일요일
  /* 주간 머리 — '11월 22~28일' (달이 바뀌면 '11/29~12/5') (사용자 확정 2026-11-27) */
  const weekTitle=(()=>{ const [,m1,d1]=weekMon.split("-").map(Number), [,m2,d2]=weekSun.split("-").map(Number); return m1===m2?`${m1}월 ${d1}~${d2}일`:`${m1}/${d1}~${m2}/${d2}`; /* 달이 바뀌는 주는 '11/29~12/5' — 360px 폰에서 '↩ 이번 주로'까지 한 줄에 */ })();
  const goWeek=(dir)=>{
    const next=addDays(weekMon,dir*7);
    setCalSelDate(next);
    const d=parseLocal(next);
    setCalDate(new Date(d.getFullYear(),d.getMonth(),1));
  };
  /* [2026-12-03 캘린더 C6] 날짜를 고르면 달력의 달도 그 날짜로 맞춘다 — 주간에서 다른 달로 갔다가
     '이번 주로'·주간 줄·'오늘로'를 누르면 달력은 1월인데 요약은 12월 4일이었다 */
  const pickDate=(ds)=>{ setCalSelDate(ds); const d=parseLocal(ds||TODAY); setCalDate(new Date(d.getFullYear(),d.getMonth(),1)); };
  const goMonth=(dir)=>{ setCalDate(new Date(calDate.getFullYear(),calDate.getMonth()+dir,1)); setCalSelDate(null); };
  const isWeek=calView==="week";
  /* [사용자 확정 2026-12-05] 주간 수업 시간은 끝나는 시각까지 — '15:00~15:40' (수업 시간이 없으면 시작만) */
  const timeRange=(start,dur)=>{
    const m=/^(\d{1,2}):(\d{2})/.exec(start||""); const d=Number(dur)||0;
    if(!m||d<=0) return start||"";
    const e=Number(m[1])*60+Number(m[2])+d, hh=Math.floor(e/60)%24, mm=e%60;
    return `${m[1].padStart(2,"0")}:${m[2]}~${String(hh).padStart(2,"0")}:${String(mm).padStart(2,"0")}`;
  };
  /* [사용자 확정 2026-12-04] 주간에서 요일을 누르면 월간으로 넘기지 않고, 월간처럼 아래에 그날 요약 카드를 띄운다.
     요약 카드가 주간 목록 아래라 화면 밖일 수 있어 — 누른 뒤 카드가 보이게 살짝 내려 준다. */
  const summaryRef=useRef(null);
  const pickWeekDay=(ds)=>{ pickDate(ds); setTimeout(()=>{ const el=summaryRef.current; el&&el.scrollIntoView&&el.scrollIntoView({behavior:"smooth",block:"nearest"}); },60); };
  return (
    <div>
      {/* [사용자 확정 2026-11-27] 달력 전체를 '고른 날 상세'·'결석·보충'과 같은 흰 둥근 카드로 감싸고,
          머리는 한 줄 — 왼쪽 '‹ 2026년 11월 ›'(+ 다른 달이면 '↩ 이번 달로'), 오른쪽 끝 [월간|주간].
          (2026-08-10 의 두 줄 배치를 한 줄로 줄였다. 아주 좁은 폰에서 넘치면 전환 탭만 아랫줄로 내려간다) */}
      {/* [사용자 요청 2026-12-10] [일일 | 주간 | 월간] — 달력 카드 위 맨 윗자리, 다른 탭과 같은 둥근 캡슐. 일일은 홈 탭으로 */}
      <SegmentTabs variant="underline" style={{margin:"11px -3px 26px"}} label="보기 전환" th={th} value={calView} onChange={k=>{ if(k==="daily"){ onGoDaily&&onGoDaily(); return; } setCalView(k); }}
        items={[{key:"daily",label:"일일"},{key:"week",label:"주간"},{key:"month",label:"월간"}]}/>
      <div style={{background:"#FFFFFF",border:`1px solid ${C.border}`,borderRadius:RAD.lg,padding:"10px 10px 10px",boxShadow:SHADOW_PM.sm}}>
      <div style={{display:"flex",alignItems:"center",flexWrap:"wrap",columnGap:4,rowGap:6,marginBottom:8,minWidth:0}}>
        <div style={{display:"flex",alignItems:"center",flexShrink:0,minWidth:0}}>
          <button onClick={()=>isWeek?goWeek(-1):goMonth(-1)}
            className="jelly-tap" aria-label={isWeek?"이전 주":"이전 달"}
            style={{background:"none",border:"none",borderRadius:RAD.sm,width:20,height:32,fontSize:18,fontWeight:FW.semi,cursor:"pointer",color:C.sub,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit",flexShrink:0,padding:0}}>‹</button>
          {isWeek?(
          <span className="pm-plain" style={{fontWeight:600,fontSize:17,color:"#000",whiteSpace:"nowrap"}}>{/* 홈 날짜 줄과 같은 글꼴·굵기 (사용자 요청 2026-12-18) */}
            {weekTitle}
          </span>
          ):(
          /* [사용자 요청 2026-12-27] '12월'을 누르면 연·월 고르기 — 올해가 아니면 연도도 보인다 */
          <button type="button" onClick={()=>setYmPick(true)} className="pm-plain jelly-tap" aria-label="연·월 고르기"
            style={{border:"none",background:"none",padding:"0 2px",cursor:"pointer",fontFamily:"inherit",fontWeight:600,fontSize:17,color:"#000",whiteSpace:"nowrap"}}>
            {calDate.getFullYear()!==parseLocal(TODAY).getFullYear()?`${calDate.getFullYear()}년 `:""}{calDate.getMonth()+1}월
          </button>
          )}
          <button onClick={()=>isWeek?goWeek(1):goMonth(1)}
            className="jelly-tap" aria-label={isWeek?"다음 주":"다음 달"}
            style={{background:"none",border:"none",borderRadius:RAD.sm,width:20,height:32,fontSize:18,fontWeight:FW.semi,cursor:"pointer",color:C.sub,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit",flexShrink:0,padding:0}}>›</button>
        </div>
        {/* [사용자 요청 2026-12-11] '↩ 이번 주로'·'↩ 이번 달로' 버튼은 뺐다 */}
        {/* [2026-12-26 월간 시안] 오른쪽 — [＋ 메모] [오늘] */}
        {!isWeek&&(<div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:6}}>
          {/* [사용자 요청 2026-12-27] '오늘' 버튼은 빼고, ＋는 '일정 추가' 버튼으로 */}
          {canManage&&<button type="button" onClick={()=>setEvSheet({ev:null})} className="jelly-tap" aria-label="일정 추가"
            style={{position:"relative",height:30,padding:"0 12px 0 9px",borderRadius:999,border:"none",background:"#7E62D314",color:"#6A4FC4",cursor:"pointer",
              display:"flex",alignItems:"center",gap:3,fontFamily:"inherit",fontSize:"13.2px",fontWeight:600,whiteSpace:"nowrap"}}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>일정 추가<HitArea/></button>}
        </div>)}
      </div>

      {/* ── 월간 보기 ── */}
      {calView==="month"&&(<>
      {/* [사용자 요청 2026-12-26] 휴대폰 달력 위젯 같은 월간 달력 — MonthGrid (흔한 구성 + 미션팡 글꼴·색) */}
      <MonthGrid year={calDate.getFullYear()} month={calDate.getMonth()} todayStr={TODAY} selStr={effSelDate} onPick={(d)=>setCalSelDate(d)}
        childId={childId} curAc={curAc} curAbs={curAbs} isVacationDay={isVacationDay} isHolidayRestDay={isHolidayRestDay}
        getMemosForDate={getMemosForDate} getEventsForDate={getEventsForDate} acKindLabel={acKindLabel} th={th}
        onEventTap={canManage?(ev,d)=>{ setCalSelDate(d); setEvSheet({ev}); }:undefined}/>
      {/* [사용자 확정 2026-12-05] 학원 색 점 안내 — 얇은 선 아래.
          [사용자 요청 2026-12-09] 3곳 제한·[더보기]를 없애고 처음부터 전부 보인다 (넘치면 다음 줄로) */}
      {curAc.length>0&&(
        <div style={{marginTop:8,paddingTop:8,borderTop:`1px solid ${C.border}`,display:"flex",flexWrap:"wrap",alignItems:"center",columnGap:11,rowGap:5,minWidth:0,padding:"8px 2px 0"}}>
          {curAc.map(a=>(
            <span key={a.id} style={{display:"inline-flex",alignItems:"center",gap:4,minWidth:0,fontSize:FS.tag,color:C.sub,whiteSpace:"nowrap"}}>
              <span aria-hidden="true" style={{width:7,height:7,borderRadius:"50%",background:a.color||th.main,flexShrink:0}}/>
              <span style={{overflow:"hidden",textOverflow:"ellipsis"}}>{acKindLabel(a)}</span>
            </span>
          ))}
        </div>
      )}
      </>)}

      {/* ── 주간 보기 — 요일을 가로 7칸으로 쪼개면 글자가 두세 줄로 끊긴다.
             세로 목록으로 두면 시간과 학원을 한 줄에 읽을 수 있다 (사용자 확정). ── */}
      {calView==="week"&&(()=>{
        const weekDates={};
        WEEK_DAYS.forEach((d,i)=>{ weekDates[d]=addDays(weekMon,i); });
        // getWeeklySchedule 은 요일별로 주므로 주간 순서(월~일)로 다시 늘어놓는다
        const byDay={}; getWeeklySchedule(childId).forEach(r=>{ byDay[r.day]=r.items; });
        return (
          <div style={{display:"flex",flexDirection:"column",gap:0}}>
            {WEEK_DAYS.map((day,di)=>{
              const items=byDay[day]||[];
              const dayDate=weekDates[day];
              const isTodayRow=dayDate===TODAY;
              const isSelRow=dayDate===effSelDate;
              /* [사용자 확정 2026-11-27] 주간에도 월간 달력의 특이사항을 함께 —
                   학원 줄 옆: 결석 · 보충/보충✓ · 휴원
                   카드 아래 칩: 학원비 · 준비물(그날만 바뀐 것) · 메모(내용 한 줄) */
              const absOn=curAbs.filter(x=>x.date===dayDate);
              const mkOn=curAbs.filter(x=>x.makeupDate===dayDate);
              const itemIds=new Set(items.map(it=>String(it.id)));
              // 정규 수업이 없는 학원의 보충은 줄을 하나 더 만든다
              const extraMk=mkOn.filter(x=>!itemIds.has(String(x.academyId))).map(x=>curAc.find(a=>String(a.id)===String(x.academyId))).filter(Boolean);
              const [yy,mm,dd]=dayDate.split("-").map(Number);
              const holidayOn=getHolidayName(dayDate);   // 공휴일 — 월간 달력처럼 (2026-12-08)
              const feeOn=curAc.filter(a=>Number(a.fee||0)>0&&feeDueDay(a,yy,mm-1)===dd);
              const supOn=false;   /* [사용자 요청 2026-12-10] 주간 칩 줄에서도 준비물은 뺀다 (아래 카드에 나옴) */
              const memosOn=getMemosForDate?getMemosForDate(dayDate):[];
              const evOn=getEventsForDate?getEventsForDate(dayDate):[];   // [2026-12-27] 일정 — 색 점 + 시각 + 제목 칩
              const pill=(kind,txt,key)=>(<span key={key||kind} style={{flexShrink:0,display:"inline-flex",alignItems:"center",gap:3,fontSize:11,fontWeight:FW.semi,
                color:MARK_COLORS[kind],background:`${MARK_COLORS[kind]}14`,borderRadius:999,padding:"1px 7px",whiteSpace:"nowrap"}}>{txt}</span>);
              const acBadges=(acId)=>{
                const out=[];
                if(absOn.some(x=>String(x.academyId)===String(acId))) out.push(pill("absent","결석","ab"));
                mkOn.filter(x=>String(x.academyId)===String(acId)).forEach(x=>out.push(x.makeupDone?pill("makeupDone","보충 ✓",`m${x.id}`):pill("makeup","보충",`m${x.id}`)));
                return out;
              };
              /* [사용자 요청 2026-12-09] 파스텔 알약 대신 [● 점 + 검정 과목명] 고정폭(76) — 요일마다 시간 시작선이 세로로 맞는다 */
              const acBadge=(ac,off)=>(<span style={{display:"inline-flex",alignItems:"center",gap:6,width:76,flexShrink:0,minWidth:0}}>
                <span aria-hidden style={{width:7,height:7,borderRadius:"50%",background:off?"#D1D5DB":ac.color,flexShrink:0}}/>
                <span style={{minWidth:0,fontSize:FS.body,fontWeight:FW.bold,color:off?"#B4BAC6":C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{acKindLabel(ac)}</span>
              </span>);
              /* [사용자 확정 2026-12-08] 공휴일 칩 — 학원이 없는 날은 '일정 없음' 앞 같은 줄, 학원이 있으면 아래 칩 줄 맨 앞 */
              const noSched=items.length===0&&extraMk.length===0;
              const holidayPill=holidayOn?(<span style={{flexShrink:0,display:"inline-flex",alignItems:"center",fontSize:11,fontWeight:FW.semi,
                color:"#E74C3C",background:"#E74C3C14",borderRadius:999,padding:"1px 7px",whiteSpace:"nowrap"}}>{holidayOn}</span>):null;
              const hasChips=(holidayOn&&!noSched)||feeOn.length||supOn||memosOn.length||evOn.length;
              return (
                /* [사용자 요청 2026-12-09] 요일 카드 7개 → 얇은 가로선 목록. 선택한 날은 연한 배경만 */
                <div key={day} onClick={()=>pickWeekDay(dayDate)} aria-pressed={isSelRow}
                  style={{borderTop:di>0?`1px solid ${C.border}`:"none",background:isSelRow?`${th.main}12`:"transparent",borderRadius:isSelRow?RAD.sm:0,
                    padding:"9px 6px",cursor:"pointer",display:"flex",gap:10,alignItems:"flex-start"}}>
                  {/* 날짜 칸 폭 — 글자 눈금을 FS.tag(11.5)로 올리면서 '8월 16일'이 두 줄로
                      접혔다. 한 줄에 들어가는 폭으로 넓힌다. */}
                  {/* [사용자 요청 2026-12-09] 요일을 크게, 날짜는 작게 ('수 9일'). 오늘은 아래 알약 배지 */}
                  <div style={{flexShrink:0,width:56,textAlign:"left"}}>
                    <p style={{margin:0,whiteSpace:"nowrap",lineHeight:1.3}}>
                      <span style={{fontSize:15,fontWeight:FW.bold,color:isTodayRow?th.main:(holidayOn||day==="일")?"#E74C3C":day==="토"?"#3498DB":C.text}}>{day}</span>
                      <span style={{fontSize:FS.sub,fontWeight:FW.normal,color:C.sub,marginLeft:3}}>{dd}일</span>
                    </p>
                    {isTodayRow&&<span style={{fontSize:10,fontWeight:FW.bold,background:th.main,color:"#fff",borderRadius:RAD.sm,padding:"1px 6px",display:"inline-block",marginTop:2}}>오늘</span>}
                  </div>
                  <div style={{flex:1,minWidth:0,display:"flex",flexDirection:"column",gap:10}}>
                    {/* [C7] 정규 수업은 없어도 보충이 있으면 '일정 없음'을 쓰지 않는다 */}
                    {items.length===0
                      ? (extraMk.length?null:<p style={{margin:0,display:"flex",alignItems:"center",gap:6,fontSize:FS.sub,fontWeight:FW.normal,color:C.sub}}>{holidayPill}<span style={{opacity:0.7}}>일정 없음</span></p>)
                      : items.map(ac=>{
                          const onVac=isVacationDay(childId,ac.id,dayDate);
                          return (
                            /* [사용자 확정 2026-08-10] 취소선이 글꼴과 겹쳐 지저분했다 →
                               줄 전체를 흐리게 하고 시간 자리에 주황 '휴원' 배지를 넣는다.

                               [2026-08-10] 한 줄에 종류와 학원 이름이 둘 다 있어 같은 뜻이 두 번
                               나왔다 → 한 칸만 남기고, 색 띠 → 시간(회색) → 이름(진한 남색·굵게,
                               남는 폭 전부) 순으로 왼쪽부터 바로 읽히게 했다.
                               [2026-08-11] 남기는 쪽을 학원 이름에서 '과목 종류'로 바꿨다(사용자 확정).
                               주간은 한 주 흐름을 훑는 화면이라 '무슨 수업인가'가 먼저다.
                               어느 학원인지는 날짜를 눌러 월간 상세에서 본다.
                               길면 두 줄로 내리지 않고 말줄임 — 카드 높이를 일정하게 둔다. */
                            /* [사용자 확정 2026-11-27] 휴원이어도 시간은 그대로, 배지(결석·보충·휴원)는 과목 바로 옆.
                               안 가는 수업(결석·휴원)은 시간·과목을 연회색으로 낮춰 가는 수업과 한눈에 구분 */
                            (()=>{ const off=onVac||absOn.some(x=>String(x.academyId)===String(ac.id)); const offC="#B4BAC6";
                            return (
                            /* [사용자 요청 2026-12-09] [파스텔 학원 배지] → [시간] → [상태 배지] */
                            <div key={ac.id} style={{display:"flex",alignItems:"center",gap:7,minWidth:0}}>
                              {acBadge(ac,off)}
                              <span style={{flexShrink:0,fontSize:FS.sub,fontWeight:600,color:off?offC:"#64748B",whiteSpace:"nowrap"}}>{timeRange(ac.classTime,ac.duration)}</span>
                              {onVac&&(isHolidayRestDay(childId,ac.id,dayDate)?pill("rest","휴원","vac"):pill("vacation","방학","vac"))}
                              {acBadges(ac.id)}
                            </div>
                            ); })()
                          );
                        })}
                    {/* 정규 수업이 없는 날의 보충 */}
                    {extraMk.map(ac=>(
                      <div key={`mk${ac.id}`} style={{display:"flex",alignItems:"center",gap:7,minWidth:0}}>
                        {acBadge(ac,false)}
                        {/* [C7] 시간 자리에 '보충' 글자 대신 보충 시작 시각 (없으면 예전처럼 '보충') */}
                        <span style={{flexShrink:0,fontSize:FS.sub,fontWeight:600,color:"#64748B",whiteSpace:"nowrap"}}>{(()=>{ const mk=mkOn.find(x=>String(x.academyId)===String(ac.id))||{}; return mk.makeupStart?(mk.makeupEnd?`${mk.makeupStart}~${mk.makeupEnd}`:mk.makeupStart):"보충"; })()}</span>
                        {acBadges(ac.id)}
                      </div>
                    ))}
                    {/* 날짜 단위 알림 — 공휴일(맨 앞) · 학원비 · 준비물 · 메모(내용 한 줄) */}
                    {hasChips?(
                      <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:5,marginTop:items.length||extraMk.length?-2:0,minWidth:0}}>
                        {holidayOn&&!noSched&&holidayPill}
                        {feeOn.length>0&&pill("fee",`학원비 ${feeOn.map(a=>acKindLabel(a)).join("·")}`)}
                        {/* 준비물 칩도 메모 칩처럼 연회색 바탕 — 글자색만 준비물 색 (2026-12-09) */}
                        {supOn&&<span style={{flexShrink:0,display:"inline-flex",alignItems:"center",fontSize:11,fontWeight:FW.semi,color:MARK_COLORS.supply,background:"#F3F4F6",borderRadius:999,padding:"1px 7px",whiteSpace:"nowrap"}}>준비물</span>}
                        {evOn.map(ev=>(
                          <span key={ev.id} style={{flexShrink:1,minWidth:0,maxWidth:"100%",display:"inline-flex",alignItems:"center",gap:4,fontSize:11,fontWeight:FW.semi,
                            color:C.text,background:"#F3F4F6",borderRadius:999,padding:"1px 8px"}}>
                            <span aria-hidden="true" style={{width:6,height:6,borderRadius:"50%",background:ev.color||"#7E62D3",flexShrink:0}}/>
                            {ev.allDay===false&&ev.time&&<span style={{flexShrink:0,fontVariantNumeric:"tabular-nums"}}>{ev.time}</span>}
                            <span style={{minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:FW.normal}}>{String(ev.text||"").split("\n")[0]}</span>
                          </span>
                        ))}
                        {memosOn.length>0&&(
                          <span style={{flex:"1 1 120px",minWidth:0,display:"inline-flex",alignItems:"center",gap:4,fontSize:11,fontWeight:FW.semi,
                            color:"#6B7280",background:"#F3F4F6",borderRadius:999,padding:"1px 8px"}}>
                            <span style={{flexShrink:0,color:MARK_COLORS.memo}}>메모</span>
                            <span style={{minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",color:C.text,fontWeight:FW.normal}}>{memosOn[0].text.split("\n")[0]}</span>
                            {/* 여러 개면 '… 외 N건' — 숫자만 붙이면 몇 번째 메모인지 헷갈렸다 (2026-11-27) */}
                            {memosOn.length>1&&<span style={{flexShrink:0,color:"#6B7280"}}>외 {memosOn.length-1}건</span>}
                          </span>
                        )}
                      </div>
                    ):null}
                  </div>
                </div>
              );
            })}
          </div>
        );
      })()}

      </div>{/* ── 달력 카드 끝 ── */}

      {/* ── 선택한 날짜 요약 (월간·주간 모두 — 2026-12-04 부터 주간에서도 요일을 누르면 여기에 뜬다) ──
          [사용자 확정 2026-11-30] 학원 아코디언 카드·알림 줄·메모 줄을 요약 카드 한 장(스케줄 / 숙제·미션 / 메모·기타)으로 바꿨다.
          [＋ 메모]는 아래 [메모 관리 >] 로 옮겼다. */}
      {(
        <div ref={summaryRef} style={{scrollMarginBottom:90}}>
        <CalendarDaySummary date={effSelDate} dn={selInfo.dn} childId={childId} curAc={curAc} curAbs={curAbs} th={th}
          isVacationDay={isVacationDay} isHolidayRestDay={isHolidayRestDay} getDailyEntry={getDailyEntry} getMemosForDate={getMemosForDate}
          getEventsForDate={getEventsForDate} onEditEvent={canManage?(ev)=>setEvSheet({ev}):undefined}
          acKindLabel={acKindLabel} isFeePaidOn={isFeePaidOn}
          onToday={()=>pickDate(null)} onOpenMemos={canManage?()=>setMemoList(true):undefined}
          onAddMemo={canManage?()=>setMemoSheet({memo:null}):undefined}
          onAcAction={!canManage?undefined:(kind,ac,ds)=>{ if(kind==="memo"){ setMemoSheet({memo:null,acId:ac.id}); return; } onDayAction&&onDayAction(kind,ac,ds); }}/>
        </div>
      )}

      {/* 메모 관리 — 그날 메모 목록(누르면 수정) + ＋ 메모 추가 (여러 날·반복은 메모 창 안에서) */}
      <MemoManageSheet open={memoList&&!memoSheet} date={effSelDate} dn={selInfo.dn} th={th}
        prefixOf={(m)=>memoAcPrefix(m,curAc,acKindLabel)}
        memos={getAllMemos?getAllMemos():(getMemosForDate?getMemosForDate(effSelDate):[])}
        onAdd={()=>setMemoSheet({memo:null,pick:true,date:effSelDate})} onEdit={(mm)=>setMemoSheet({memo:mm})} onClose={()=>setMemoList(false)}/>

      {/* 메모 추가·수정 창 (2026-11-27) — 닫거나 저장하면 메모 관리 목록으로 돌아간다 */}
      {/* [사용자 확정 2026-12-27] 일정 추가·수정 창 — 메모 창과 같은 모양(휴대폰 달력식), 저장은 일정(v6_events)으로 */}
      {ymPick&&<MonthPickerSheet year={calDate.getFullYear()} month={calDate.getMonth()} onClose={()=>setYmPick(false)}
        onPick={(y,m)=>{ setCalDate(new Date(y,m,1)); setCalSelDate(null); setYmPick(false); }}/>}
      {evSheet&&(()=>{
        const ev=evSheet.ev, ds=ev&&(!ev.repeat||ev.repeat==="none")?ev.date:effSelDate;
        const dnOf=["일","월","화","수","목","금","토"][parseLocal(ds).getDay()];
        return (
          <EventSheet dateStr={ds} dn={dnOf} memo={ev} th={th} CT={CT} asEvent academies={[]}
            onClose={()=>setEvSheet(null)}
            onSave={(v)=>{ onSaveEvent&&onSaveEvent(ds,ev,v); setEvSheet(null); }}
            onDelete={(scope)=>{ onDeleteEvent&&onDeleteEvent(effSelDate,ev,scope); setEvSheet(null); }}/>
        );
      })()}
      {memoSheet&&(
        (()=>{
          /* 목록에서 고른 메모는 그 메모의 날짜로 연다 (한 번 메모·옛 메모) — 반복 메모는 고른 날 기준 */
          const mm=memoSheet.memo, one=mm&&(mm.legacy||!mm.repeat||mm.repeat==="none");
          const ds=memoSheet.date||(one&&mm.date?mm.date:effSelDate);
          const dnOf=["일","월","화","수","목","금","토"][parseLocal(ds).getDay()];
          return (
            <MemoSheet dateStr={ds} dn={dnOf} memo={mm} th={th} CT={CT}
              onChangeDate={memoSheet.pick?(v)=>setMemoSheet(p=>({...p,date:v})):undefined}
              academies={curAc} acKindLabel={acKindLabel} defaultAcademyId={memoSheet.acId||""}
              onClose={()=>setMemoSheet(null)}
              onSave={(v)=>{ onSaveMemo&&onSaveMemo(ds,mm,v); setMemoSheet(null); }}
              onDelete={(scope)=>{ onDeleteMemo&&onDeleteMemo(ds,mm,scope); setMemoSheet(null); }}/>
          );
        })()
      )}

      {/* [사용자 확정 2026-11-30] 카드 아래 관리 메뉴 — 메모 관리 > · 방학 기간 관리 > (결석·보충 관리 ⌄ 는 App 이 이어서 그린다) */}
      {canManage&&<div style={{display:"flex",flexDirection:"column",gap:8,marginTop:12}}>
        <ManageMenuButton label="메모 관리" icon="memo" th={th} onClick={()=>setMemoList(true)}/>
        <ManageMenuButton label="방학 기간 관리" icon="vacation" th={th} onClick={onVacation}/>
      </div>}
    </div>
  );
}
