/* ════════════════════════════════════════════════════════════════════════
   GlanceTable — '오늘 일정 한눈에 보기' 표 (홈 화면과 공유 이미지가 같은 걸 쓴다)
   ────────────────────────────────────────────────────────────────────────
   [사용자 요청 2026-12-23] 공유 이미지는 늘 지금 홈 디자인 그대로 — 그래서 그리는 코드를 하나로 모았다.
   홈 디자인을 바꾸면 여기만 고치면 공유 이미지도 같이 바뀐다.

   props
     alerts     : ParentHomeTab 의 homeAlerts (rows · list · fee · badge · allDone/keepList …)
     title      : '오늘 일정 한눈에 보기' 등
     shareBtn   : 제목 오른쪽 공유 동그라미 (공유 이미지에선 없음)
     isToday    : 학원비 줄 '(오늘)' 표시
     interactive: true 면 줄을 누르면 a.go · 계좌 복사 버튼 (공유 이미지에선 false — 그림만)
     onToast
   ════════════════════════════════════════════════════════════════════════ */
import { Fragment } from "react";
import { C, FS, FW, RAD } from "../../data/tokens.js";
import HitArea from "./HitArea.jsx";
import { copyText } from "../../utils/dates.js";

const DONE_INK = "#149A79";

/* 아이가 넣은 미션 표시 — 이름 뒤 작은 빨간 '아' 뱃지 (사용자 확정 2026-12-02) */
export function KidMark(){
  return <span title="아이가 추가" aria-label="아이가 추가" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:16,height:16,marginLeft:3,
    borderRadius:"50%",background:C.red,color:"#fff",fontSize:10,fontWeight:FW.bold,lineHeight:1,verticalAlign:"0.1em",fontFamily:"inherit"}}>아</span>;
}

export default function GlanceTable({ alerts = [], title, shareBtn = null, isToday = false, interactive = true, onToast }){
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
                <p style={{margin:0,fontSize:"17.2px",fontWeight:400,letterSpacing:"-0.2px",color:TITLE}}>{title}</p>
                <span style={{position:"absolute",right:0,top:"50%",transform:"translateY(-50%)",display:"flex"}}>{shareBtn}</span>
              </div>
              <div style={{borderTop:`1px solid ${LINE}`,borderBottom:`1px solid ${LINE}`}}>
              {alerts.map((a,i)=>{ const last=i===alerts.length-1; return (
                <div key={i} {...(interactive?{role:"button",tabIndex:0,onClick:a.go,onKeyDown:e=>{ if(e.key==="Enter"){ a.go&&a.go(); } },"aria-label":`${a.label||a.name} 확인`}:{})}
                  className={interactive?"jelly-tap":undefined} style={{display:"flex",alignItems:"stretch",cursor:interactive?"pointer":"default",textAlign:"left"}}>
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
                            {interactive&&<button type="button" aria-label="계좌 복사" onClick={e=>{ e.stopPropagation(); copyText(f.account).then(ok=>onToast&&onToast(ok?"계좌번호를 복사했어요":"복사할 수 없어요")); }}
                              style={{position:"relative",border:"none",background:"none",padding:0,width:20,height:20,display:"inline-flex",alignItems:"center",justifyContent:"center",color:"#55585F",cursor:"pointer"}}>
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg><HitArea/>
                            </button>}</span>}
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
}
