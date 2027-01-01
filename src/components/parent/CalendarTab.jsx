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
import { hasClassOnDay, getDayPlan, feeDueDay, acActiveOn, acsOnDate } from "../../data/sampleData.js";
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
import WeekTimetable from "./WeekTimetable.jsx";



export default function CalendarTab({
  th, CT, childId, childGender, curAc = [], curAbs = [],
  calDate, setCalDate, calDays = [], calSelDate, setCalSelDate,
  calView, setCalView,
  onGoDaily,   // [사용자 요청 2026-12-09] [일일] → 홈 탭(그 날짜)으로
  dayMemos = {}, setDayMemos, memoEdit, setMemoEdit, memoDraft, setMemoDraft,
  mKey, isVacationDay, isHolidayRestDay = () => false, getDailyEntry, getWeeklySchedule, acKindLabel, toggleMakeup, isFeePaidOn,
  onSms, onVacation,
  dayOk = () => true,   // [사용자 요청 2026-12-27] 요일 제한 보호자 — 고르지 않은 요일은 달력·시간표·요약에서 가린다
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
  const shiftDs=(ds,n)=>{ const d=new Date(ds.replace(/-/g,"/")); d.setDate(d.getDate()+n); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };
  /* [사용자 요청 2026-12-27] 요일 제한 — 정하지 않은 요일은 고를 수 없다: 그 방향으로 가장 가까운 허용 요일로 */
  const nearOk=(ds,dir=1)=>{ let x=ds; for(let i=0;i<7&&!dayOk(x);i++) x=shiftDs(x,dir); return x; };
  const effSelDate=nearOk(calSelDate||TODAY);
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
    const acList=acsOnDate(curAc,effSelDate).filter(a=>hasClassOnDay(a,dn)&&acActiveOn(a,effSelDate));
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
      <div style={{background:"#FFFFFF",border:"none",borderRadius:16,padding:"10px 10px 10px",boxShadow:SHADOW_PM.sm}}>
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
        getMemosForDate={getMemosForDate} getEventsForDate={getEventsForDate} acKindLabel={acKindLabel} th={th} dayOk={dayOk}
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
      {/* [사용자 요청 2026-12-27] 주간 = 시간표형(타임테이블) — WeekTimetable.jsx (예전 요일별 목록은 git 기록에) */}
      {calView==="week"&&(()=>{
        const byDay={}; getWeeklySchedule(childId,weekMon).forEach(r=>{ byDay[r.day]=r.items; });
        return (
          <WeekTimetable weekMon={weekMon} weekDays={WEEK_DAYS} byDay={byDay} addDays={addDays} childId={childId} curAc={curAc} curAbs={curAbs}
            getHolidayName={getHolidayName} feeDueDay={feeDueDay} getMemosForDate={getMemosForDate} getEventsForDate={getEventsForDate}
            isVacationDay={isVacationDay} isHolidayRestDay={isHolidayRestDay} acKindLabel={acKindLabel} pickWeekDay={pickWeekDay}
            effSelDate={effSelDate} TODAY={TODAY} th={th} markColors={MARK_COLORS} dayOk={dayOk}/>
        );
      })()}

      </div>{/* ── 달력 카드 끝 ── */}

      {/* ── 선택한 날짜 요약 (월간·주간 모두 — 2026-12-04 부터 주간에서도 요일을 누르면 여기에 뜬다) ──
          [사용자 확정 2026-11-30] 학원 아코디언 카드·알림 줄·메모 줄을 요약 카드 한 장(스케줄 / 숙제·미션 / 메모·기타)으로 바꿨다.
          [＋ 메모]는 아래 [메모 관리 >] 로 옮겼다. */}
      {(
        <div ref={summaryRef} style={{scrollMarginBottom:90}}>
        {/* [사용자 요청 2026-12-27] 정하지 않은 요일은 막힌 티 없이 — 일정이 없는 날처럼 (학원·결석·메모·일정 없이 넘긴다) */}
        {(()=>{ const ok=dayOk(effSelDate); return <CalendarDaySummary date={effSelDate} dn={selInfo.dn} childId={childId} curAc={ok?acsOnDate(curAc,effSelDate):[]} curAbs={ok?curAbs:[]} th={th}
          isVacationDay={isVacationDay} isHolidayRestDay={isHolidayRestDay} getDailyEntry={ok?getDailyEntry:()=>({})} getMemosForDate={ok?getMemosForDate:()=>[]}
          getEventsForDate={ok?getEventsForDate:()=>[]} onEditEvent={canManage?(ev)=>setEvSheet({ev}):undefined}
          acKindLabel={acKindLabel} isFeePaidOn={isFeePaidOn}
          onToday={()=>pickDate(null)} onOpenMemos={canManage?()=>setMemoList(true):undefined}
          onAddMemo={canManage?()=>setMemoSheet({memo:null}):undefined}
          onAcAction={!canManage?undefined:(kind,ac,ds)=>{ if(kind==="memo"){ setMemoSheet({memo:null,acId:ac.id}); return; } onDayAction&&onDayAction(kind,ac,ds); }}/>; })()}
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
