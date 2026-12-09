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

import { C, FS, FW, RAD, mixWhite, SHADOW, SHADOW_PM } from "../../data/tokens.js";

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
import MemoSheet from "./MemoSheet.jsx";
import HitArea from "./HitArea.jsx";
import CalendarDaySummary, { ManageMenuButton, MemoManageSheet } from "./CalendarDaySummary.jsx";



export default function CalendarTab({
  th, CT, childId, childGender, curAc = [], curAbs = [],
  calDate, setCalDate, calDays = [], calSelDate, setCalSelDate,
  calView, setCalView,
  onGoDaily,   // [사용자 요청 2026-12-09] [일일] → 홈 탭(그 날짜)으로
  dayMemos = {}, setDayMemos, memoEdit, setMemoEdit, memoDraft, setMemoDraft,
  mKey, isVacationDay, isHolidayRestDay = () => false, getDailyEntry, getWeeklySchedule, acKindLabel, toggleMakeup, isFeePaidOn,
  onSms, onVacation,
  getMemosForDate, getAllMemos, onSaveMemo, onDeleteMemo,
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
  const [memoList, setMemoList] = useState(false);    // [메모 관리] 목록 창 (2026-11-30)
  const [legendAll, setLegendAll] = useState(false);  // [2026-12-05] 학원 색 안내 — 4곳 이상이면 접어 둔다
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
      <div style={{background:"#FFFFFF",border:`1px solid ${C.border}`,borderRadius:RAD.lg,padding:"10px 10px 10px",boxShadow:SHADOW_PM.sm}}>
      <div style={{display:"flex",alignItems:"center",flexWrap:"wrap",columnGap:4,rowGap:6,marginBottom:8,minWidth:0}}>
        <div style={{display:"flex",alignItems:"center",flexShrink:0,minWidth:0}}>
          <button onClick={()=>isWeek?goWeek(-1):goMonth(-1)}
            className="jelly-tap" aria-label={isWeek?"이전 주":"이전 달"}
            style={{background:"none",border:"none",borderRadius:RAD.sm,width:20,height:32,fontSize:18,fontWeight:FW.semi,cursor:"pointer",color:C.sub,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit",flexShrink:0,padding:0}}>‹</button>
          <span className="pm-title" style={{fontWeight:FW.bold,fontSize:FS.title,color:C.text,whiteSpace:"nowrap"}}>
            {isWeek?weekTitle:`${calDate.getFullYear()}년 ${calDate.getMonth()+1}월`}
          </span>
          <button onClick={()=>isWeek?goWeek(1):goMonth(1)}
            className="jelly-tap" aria-label={isWeek?"다음 주":"다음 달"}
            style={{background:"none",border:"none",borderRadius:RAD.sm,width:20,height:32,fontSize:18,fontWeight:FW.semi,cursor:"pointer",color:C.sub,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"inherit",flexShrink:0,padding:0}}>›</button>
        </div>
        {/* [사용자 확정 2026-11-25] 돌아가기 버튼은 '↩ ○○로' 한 모양 — 주간 '↩ 이번 주로', 월간 '↩ 이번 달로' */}
        {isWeek&&!(TODAY>=weekMon&&TODAY<=weekSun)&&(
          <button onClick={()=>pickDate(TODAY)} className="jelly-tap"
            style={{flexShrink:0,background:`${th.main}14`,border:`1px solid ${th.main}40`,borderRadius:RAD.sm,color:th.main,fontSize:FS.tag,fontWeight:FW.semi,padding:"3px 4px",cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap",letterSpacing:-0.3}}>
            ↩ 이번 주로
          </button>
        )}
        {!isWeek&&!(calDate.getFullYear()===parseLocal(TODAY).getFullYear()&&calDate.getMonth()===parseLocal(TODAY).getMonth())&&(
          <button onClick={()=>{ const t=parseLocal(TODAY); setCalDate(new Date(t.getFullYear(),t.getMonth(),1)); setCalSelDate(null); }} className="jelly-tap"
            style={{flexShrink:0,background:`${th.main}14`,border:`1px solid ${th.main}40`,borderRadius:RAD.sm,color:th.main,fontSize:FS.tag,fontWeight:FW.semi,padding:"3px 4px",cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap",letterSpacing:-0.3}}>
            ↩ 이번 달로
          </button>
        )}
        <div style={{display:"flex",background:CT.faint,borderRadius:RAD.md,padding:2,flexShrink:0,marginLeft:"auto"}}>
          {/* [사용자 요청 2026-12-09] 홈과 같은 순서 [일일 | 주간 | 월간] — 일일은 홈 탭으로 이동 */}
          {[{k:"daily",l:"일일"},{k:"week",l:"주간"},{k:"month",l:"월간"}].map(v=>(
            <button key={v.k} onClick={()=>{ if(v.k==="daily"){ onGoDaily&&onGoDaily(); return; } setCalView(v.k); }} className="jelly-tap" aria-pressed={calView===v.k}
              style={{border:"none",cursor:"pointer",borderRadius:RAD.sm,padding:"4px 7px",fontFamily:"inherit",
                fontSize:FS.tag,fontWeight:calView===v.k?FW.bold:FW.normal,
                background:calView===v.k?"#fff":"transparent",color:calView===v.k?th.main:C.sub,
                boxShadow:calView===v.k?"0 1px 4px rgba(90,70,60,0.14)":"none"}}>{v.l}</button>
          ))}
        </div>
      </div>

      {/* ── 월간 보기 ── */}
      {calView==="month"&&(<>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",textAlign:"center",marginBottom:4}}>
        {CAL_DAYS.map((d,i)=>(
          <div key={d} style={{fontSize:FS.sub,fontWeight:FW.normal,color:i===0?"#E74C3C":i===6?"#3498DB":C.sub,padding:"4px 0"}}>{d}</div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3}}>
        {calDays.map((day,i)=>{
          if(!day) return <div key={i}/>;
          const dn=getDN(calDate.getFullYear(),calDate.getMonth(),day);
          const acList=curAc.filter(a=>hasClassOnDay(a,dn));
          const mk=mKey(childId,calDate.getFullYear(),calDate.getMonth(),day);
          const now=new Date();
          const isToday=now.getDate()===day&&now.getMonth()===calDate.getMonth()&&now.getFullYear()===calDate.getFullYear();
          const dateStr=`${calDate.getFullYear()}-${String(calDate.getMonth()+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
          const holiday=getHolidayName(dateStr);
          const isSel=effSelDate===dateStr;
          /* 달력에는 '평소와 다른 일'만 찍는다 — 매일 반복되는 학원·셔틀은 안 찍는다
             (사용자 확정: 🚌가 모든 날에 붙어 정작 결석·보충이 묻혔다). */
          /* [사용자 확정 2026-08-10] 도형 셋만 찍으니 달력에서 알 수 있는 게 너무 적었다 →
             일곱 가지를 다 되살리되, 도형 대신 '짧은 글자'로 작게 쓴다. 도형은 범례를
             봐야 뜻을 알지만 글자는 바로 읽힌다. 색은 그대로라 익숙해지면 색만 봐도 된다.
             앞에 오는 것부터 중요한 순서 — 결석·보충·완료·휴원·학원비·준비물·메모. */
          const onVac=acList.some(a=>isVacationDay(childId,a.id,dateStr));
          const marks=[];
          if(curAbs.some(a=>a.date===dateStr)) marks.push("absent");
          if(curAbs.some(a=>a.makeupDate===dateStr&&!a.makeupDone)) marks.push("makeup");
          if(curAbs.some(a=>a.makeupDate===dateStr&&a.makeupDone)) marks.push("makeupDone");
          /* 공휴일에 고른 '쉬는 학원'만이면 '쉬는 날' — 진짜 방학이 하나라도 있으면 '방학' (2026-12-08) */
          if(onVac) marks.push(acList.some(a=>isVacationDay(childId,a.id,dateStr)&&!isHolidayRestDay(childId,a.id,dateStr))?"vacation":"rest");
          if(curAc.some(a=>Number(a.fee||0)>0&&feeDueDay(a,calDate.getFullYear(),calDate.getMonth())===day)) marks.push("fee");
          /* 준비물은 '평소와 다른 것'만 — 그날 따로 넣은 준비물이 있거나
             늘 챙기던 걸 뺀 날에만 찍는다. 매번 같은 기본 준비물로는 찍지 않는다. */
          if(acList.some(a=>{ if(isVacationDay(childId,a.id,dateStr)) return false;
            const e=getDailyEntry(childId,a.id,dateStr);
            return (e.supplies||[]).length>0||(e.hiddenBase||[]).length>0; })) marks.push("supply");
          // 메모 — 여러 개·반복 메모까지 (반복 날짜도 자동으로 찍힌다, 2026-11-27). 옛 한 줄 메모도 함께
          if(getMemosForDate?getMemosForDate(dateStr).length>0:(dayMemos[mk]||"").trim()) marks.push("memo");
          /* [사용자 확정 2026-08-19] 그날 가는 학원을 학원 카드 색 점으로 찍는다.
             글자 표시는 '평소와 다른 일'만 찍는 규칙 그대로고, 점은 그 아래 층이다 —
             한 달을 펼쳐 놓고 '이 아이가 어느 요일에 어디를 가는지'가 한눈에 보인다.
             목록은 홈·상세와 같은 getDayPlan 을 쓴다(결석·휴원은 빠지고 보충은 들어온다).
             같은 학원이 정규+보충으로 두 장이어도 가방은 하나라 점도 하나만 찍는다. */
          const dayAc=[...getDayPlan(curAc,curAbs,dateStr,dn,(acId)=>isVacationDay(childId,acId,dateStr))
            .filter(a=>!a._absent)
            .reduce((m,a)=>m.set(String(a.id),a),new Map()).values()];
          return (
            /* [사용자 확정 2026-08-10] 칸마다 테두리를 두르니 버튼 31개를 늘어놓은 것처럼 보였다.
               보통 날은 테두리·배경 없이, 고른 날만 옅은 배경 + 테두리. 높이 50 → 38 (−24%). */
            <div key={i} onClick={()=>setCalSelDate(dateStr)}
              style={{background:isSel?`${th.main}12`:"transparent",borderRadius:RAD.sm,padding:"3px 2px",minHeight:38,cursor:"pointer",
                border:`1px solid ${isSel?th.main+"55":"transparent"}`,
                display:"flex",flexDirection:"column",alignItems:"center",gap:1,transition:"background .15s"}}>
              {/* 오늘은 숫자만 동그라미로 감싼다 — 칸 전체를 칠하면 안의 표시가 안 보인다 (사용자 지적) */}
              <div style={{width:20,height:20,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",
                background:isToday?th.main:"transparent",
                fontSize:FS.sub,fontWeight:isToday||isSel?FW.bold:FW.normal,
                color:isToday?"#fff":holiday||dn==="일"?"#E74C3C":dn==="토"?"#3498DB":C.text}}>{day}</div>
              {dayAc.length>0&&(
                /* 점은 숫자 바로 아래 한 줄 — 공휴일 이름보다도 위 (사용자 확정 2026-12-08) — 여섯 개까지 찍고 넘치면 아랫줄로 접힌다.
                   (한 칸이 360px 기준 약 44px 라 5.5px 점 여섯 개가 겨우 들어간다) */
                <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",alignItems:"center",
                  columnGap:3,rowGap:2,width:"100%",marginTop:1}}>
                  {dayAc.map(a=>(
                    <span key={a._key} title={a.name} aria-hidden="true"
                      style={{width:5.5,height:5.5,borderRadius:"50%",flexShrink:0,
                        background:a.color||th.main}}/>
                  ))}
                </div>
              )}
              {holiday&&(
                /* 공휴일 이름만 눈금(FS) 밖의 9px — 한 칸이 44px 라 FS.tag(11.5)로는 '대체공휴일'이 잘린다 */
                <div style={{fontSize:9,color:"#E74C3C",fontWeight:FW.normal,lineHeight:1.1,maxWidth:"100%",
                  overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{holiday}</div>
              )}
              {marks.length>0&&(
                /* 칸이 좁아 한 줄에 두 개쯤 들어간다 — 넘치면 아랫줄로 접힌다.
                   글자끼리 붙어 한 단어처럼 보이지 않게 가로 간격을 세로보다 넓게 준다. */
                <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",alignItems:"center",
                  columnGap:4,rowGap:1,width:"100%",marginTop:1}}>
                  {marks.map(k=><MarkText key={k} kind={k} size={8.5}/>)}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* [사용자 확정 2026-12-05] 학원 색 점 안내 — 얇은 선 아래 한 줄. 4곳 이상이면 3곳만 보이고 [더보기]로 펼친다 */}
      {curAc.length>0&&(()=>{
        const LEG=3, many=curAc.length>LEG, shown=many&&!legendAll?curAc.slice(0,LEG):curAc;
        return (
          <div style={{marginTop:8,paddingTop:8,borderTop:`1px solid ${C.border}`,display:"flex",alignItems:"center",gap:8,minWidth:0}}>
            <div style={{flex:1,minWidth:0,display:"flex",flexWrap:many&&!legendAll?"nowrap":"wrap",alignItems:"center",columnGap:11,rowGap:5,overflow:"hidden",padding:"0 2px"}}>
              {shown.map(a=>(
                <span key={a.id} style={{display:"inline-flex",alignItems:"center",gap:4,minWidth:0,fontSize:FS.tag,color:C.sub,whiteSpace:"nowrap"}}>
                  <span aria-hidden="true" style={{width:7,height:7,borderRadius:"50%",background:a.color||th.main,flexShrink:0}}/>
                  <span style={{overflow:"hidden",textOverflow:"ellipsis"}}>{acKindLabel(a)}</span>
                </span>
              ))}
            </div>
            {many&&(
              <button onClick={()=>setLegendAll(v=>!v)} aria-expanded={legendAll} className="jelly-tap"
                style={{flexShrink:0,alignSelf:legendAll?"flex-end":"center",border:"none",background:"none",padding:"2px 2px",cursor:"pointer",fontFamily:"inherit",
                  fontSize:FS.tag,fontWeight:FW.semi,color:th.main,whiteSpace:"nowrap",position:"relative"}}>
                {legendAll?"접기 ▴":`외 ${curAc.length-LEG}곳 더보기 ▾`}<HitArea/>
              </button>
            )}
          </div>
        );
      })()}
      </>)}

      {/* ── 주간 보기 — 요일을 가로 7칸으로 쪼개면 글자가 두세 줄로 끊긴다.
             세로 목록으로 두면 시간과 학원을 한 줄에 읽을 수 있다 (사용자 확정). ── */}
      {calView==="week"&&(()=>{
        const weekDates={};
        WEEK_DAYS.forEach((d,i)=>{ weekDates[d]=addDays(weekMon,i); });
        // getWeeklySchedule 은 요일별로 주므로 주간 순서(월~일)로 다시 늘어놓는다
        const byDay={}; getWeeklySchedule(childId).forEach(r=>{ byDay[r.day]=r.items; });
        return (
          <div style={{display:"flex",flexDirection:"column",gap:7}}>
            {WEEK_DAYS.map(day=>{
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
              const supOn=items.some(a=>{ if(isVacationDay(childId,a.id,dayDate)||absOn.some(x=>String(x.academyId)===String(a.id))) return false;
                const e=getDailyEntry(childId,a.id,dayDate); return (e.supplies||[]).length>0||(e.hiddenBase||[]).length>0; });
              const memosOn=getMemosForDate?getMemosForDate(dayDate):[];
              const pill=(kind,txt,key)=>(<span key={key||kind} style={{flexShrink:0,display:"inline-flex",alignItems:"center",gap:3,fontSize:11,fontWeight:FW.semi,
                color:MARK_COLORS[kind],background:`${MARK_COLORS[kind]}14`,borderRadius:999,padding:"1px 7px",whiteSpace:"nowrap"}}>{txt}</span>);
              const acBadges=(acId)=>{
                const out=[];
                if(absOn.some(x=>String(x.academyId)===String(acId))) out.push(pill("absent","결석","ab"));
                mkOn.filter(x=>String(x.academyId)===String(acId)).forEach(x=>out.push(x.makeupDone?pill("makeupDone","보충 ✓",`m${x.id}`):pill("makeup","보충",`m${x.id}`)));
                return out;
              };
              /* [사용자 확정 2026-12-08] 공휴일 칩 — 학원이 없는 날은 '일정 없음' 앞 같은 줄, 학원이 있으면 아래 칩 줄 맨 앞 */
              const noSched=items.length===0&&extraMk.length===0;
              const holidayPill=holidayOn?(<span style={{flexShrink:0,display:"inline-flex",alignItems:"center",fontSize:11,fontWeight:FW.semi,
                color:"#E74C3C",background:"#E74C3C14",borderRadius:999,padding:"1px 7px",whiteSpace:"nowrap"}}>{holidayOn}</span>):null;
              const hasChips=(holidayOn&&!noSched)||feeOn.length||supOn||memosOn.length;
              return (
                <div key={day} onClick={()=>pickWeekDay(dayDate)} aria-pressed={isSelRow}
                  style={{background:isSelRow?`${th.main}0F`:CT.card,borderRadius:RAD.md,
                    border:isSelRow?`1.5px solid ${th.main}`:`1px solid ${isTodayRow?th.main+"55":C.border}`,
                    padding:"10px 12px",cursor:"pointer",display:"flex",gap:12,alignItems:"flex-start"}}>
                  {/* 날짜 칸 폭 — 글자 눈금을 FS.tag(11.5)로 올리면서 '8월 16일'이 두 줄로
                      접혔다. 한 줄에 들어가는 폭으로 넓힌다. */}
                  <div style={{flexShrink:0,width:58,textAlign:"left"}}>{/* [사용자 확정 2026-12-08] 왼쪽 정렬 — 가운데면 '6일'·'10일' 자릿수 따라 어긋났다 */}
                    {/* [사용자 확정 2026-12-08] 'N요일 / M월 D일' 두 줄 → 'D일 (요)' 한 줄. 달은 위 머리('12월 13~19일')에 있다.
                        두 달에 걸친 주도 똑같이 'D일 (요)' (사용자 확정 — 달은 머리 '11/30~12/6' 에). 색은 월간 달력과 같게 — 일요일·공휴일 빨강, 토요일 파랑.
                        '오늘'은 아래 줄에. 공휴일 이름은 오른쪽 특이사항 칩 맨 앞 (사용자 확정 2026-12-08) */}
                    <p style={{margin:0,fontSize:FS.body,fontWeight:FW.bold,whiteSpace:"nowrap",
                      color:isTodayRow?th.main:(holidayOn||day==="일")?"#E74C3C":day==="토"?"#3498DB":C.text}}>
                      {dd}일 <span style={{fontSize:FS.sub,fontWeight:FW.normal,color:(holidayOn||day==="일")?"#E74C3C":day==="토"?"#3498DB":C.sub}}>({day})</span>
                    </p>
                    {isTodayRow&&<p style={{margin:"1px 0 0",fontSize:FS.tag,fontWeight:FW.semi,color:th.main}}>오늘</p>}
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
                            <div key={ac.id} style={{display:"flex",alignItems:"center",gap:9,minWidth:0}}>
                              <span style={{width:3,height:15,borderRadius:RAD.pill,background:off?mixWhite(ac.color,0.5):ac.color,flexShrink:0}}/>
                              <span style={{flexShrink:0,minWidth:46,fontSize:FS.sub,fontWeight:FW.normal,color:off?offC:C.sub}}>{timeRange(ac.classTime,ac.duration)}</span>
                              <span style={{flex:"0 1 auto",minWidth:0,fontSize:FS.body,fontWeight:FW.semi,color:off?offC:C.text,
                                overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{acKindLabel(ac)}</span>
                              {onVac&&(isHolidayRestDay(childId,ac.id,dayDate)?pill("rest","휴원","vac"):pill("vacation","방학","vac"))}
                              {acBadges(ac.id)}
                            </div>
                            ); })()
                          );
                        })}
                    {/* 정규 수업이 없는 날의 보충 */}
                    {extraMk.map(ac=>(
                      <div key={`mk${ac.id}`} style={{display:"flex",alignItems:"center",gap:9,minWidth:0}}>
                        <span style={{width:3,height:15,borderRadius:RAD.pill,background:ac.color,flexShrink:0}}/>
                        {/* [C7] 시간 자리에 '보충' 글자 대신 보충 시작 시각 (없으면 예전처럼 '보충') */}
                        <span style={{flexShrink:0,minWidth:46,fontSize:FS.sub,fontWeight:FW.bold,color:MARK_COLORS.makeup}}>{(()=>{ const mk=mkOn.find(x=>String(x.academyId)===String(ac.id))||{}; return mk.makeupStart?(mk.makeupEnd?`${mk.makeupStart}~${mk.makeupEnd}`:mk.makeupStart):"보충"; })()}</span>
                        <span style={{flex:"0 1 auto",minWidth:0,fontSize:FS.body,fontWeight:FW.semi,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{acKindLabel(ac)}</span>
                        {acBadges(ac.id)}
                      </div>
                    ))}
                    {/* 날짜 단위 알림 — 공휴일(맨 앞) · 학원비 · 준비물 · 메모(내용 한 줄) */}
                    {hasChips?(
                      <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:5,marginTop:items.length||extraMk.length?-2:0,minWidth:0}}>
                        {holidayOn&&!noSched&&holidayPill}
                        {feeOn.length>0&&pill("fee",`학원비 ${feeOn.map(a=>acKindLabel(a)).join("·")}`)}
                        {supOn&&pill("supply","준비물")}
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
          acKindLabel={acKindLabel} isFeePaidOn={isFeePaidOn}
          onToday={()=>pickDate(null)} onOpenMemos={()=>setMemoList(true)}
          onAddMemo={()=>setMemoSheet({memo:null})}
          onAcAction={(kind,ac,ds)=>{ if(kind==="memo"){ setMemoSheet({memo:null}); return; } onDayAction&&onDayAction(kind,ac,ds); }}/>
        </div>
      )}

      {/* 메모 관리 — 그날 메모 목록(누르면 수정) + ＋ 메모 추가 (여러 날·반복은 메모 창 안에서) */}
      <MemoManageSheet open={memoList&&!memoSheet} date={effSelDate} dn={selInfo.dn} th={th}
        memos={getAllMemos?getAllMemos():(getMemosForDate?getMemosForDate(effSelDate):[])}
        onAdd={()=>setMemoSheet({memo:null})} onEdit={(mm)=>setMemoSheet({memo:mm})} onClose={()=>setMemoList(false)}/>

      {/* 메모 추가·수정 창 (2026-11-27) — 닫거나 저장하면 메모 관리 목록으로 돌아간다 */}
      {memoSheet&&(
        (()=>{
          /* 목록에서 고른 메모는 그 메모의 날짜로 연다 (한 번 메모·옛 메모) — 반복 메모는 고른 날 기준 */
          const mm=memoSheet.memo, one=mm&&(mm.legacy||!mm.repeat||mm.repeat==="none");
          const ds=one&&mm.date?mm.date:effSelDate;
          const dnOf=["일","월","화","수","목","금","토"][parseLocal(ds).getDay()];
          return (
            <MemoSheet dateStr={ds} dn={dnOf} memo={mm} th={th} CT={CT}
              onClose={()=>setMemoSheet(null)}
              onSave={(v)=>{ onSaveMemo&&onSaveMemo(ds,mm,v); setMemoSheet(null); }}
              onDelete={(scope)=>{ onDeleteMemo&&onDeleteMemo(ds,mm,scope); setMemoSheet(null); }}/>
          );
        })()
      )}

      {/* [사용자 확정 2026-11-30] 카드 아래 관리 메뉴 — 메모 관리 > · 방학 기간 관리 > (결석·보충 관리 ⌄ 는 App 이 이어서 그린다) */}
      <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:12}}>
        <ManageMenuButton label="메모 관리" icon="memo" th={th} onClick={()=>setMemoList(true)}/>
        <ManageMenuButton label="방학 기간 관리" icon="vacation" th={th} onClick={onVacation}/>
      </div>
    </div>
  );
}
