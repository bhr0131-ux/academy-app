/* ════════════════════════════════════════════════════════════════════════
   EtcTab — 엄마용 '기타' 화면 (설정 모음)
   ────────────────────────────────────────────────────────────────────────
   App.jsx 안에 있던 기타 탭을 그대로 옮겼다 (CLAUDE.md 규칙 3 — 화면을 고칠 때
   그 화면을 조금씩 컴포넌트로 뺀다). 그리기만 하고 저장은 하지 않는다 —
   백업·초기화·템플릿은 전부 App이 들고 있고, 여기는 눌림만 위로 알린다.

   [사용자 확정 2026-08-18] 옮기면서 점검에서 나온 것을 다 반영했다.
     · 굵기가 빠져 있던 곳(400)과 600 을 척도(900/800/700)로
     · 척도 밖 글자(12 · 11)와 모서리(12 · 18)를 FS·RAD 로
     · 버튼 치수를 큰 것(btnMain) / 작은 것(btnSmall) 두 벌로만
     · 카드 사이 간격 12 → 14 (홈·학원비·결석과 같은 값)
     · 위험구역의 생 hex 8개를 C.red 한 계열로
     · 앱 정보 카드만 달랐던 패딩·테두리를 다른 카드와 같게
     · 제목 이모지를 선 아이콘으로 (다른 탭은 2026-08-11 에 이미 바꿨다)
     · 문자관리의 '카드 안에 또 카드'를 한 단계 낮춰 옅은 칸으로

   props (D 하나로 받는다 — RewardTab·XpAdjustCard 와 같은 방식)
     th, CT, TM        : 아이 테마색 / 박스색 세트 / 용어 세트
     childId, children, kidSkin, getSkin, bakeryEnabled, skinChosen
     onOpenGuide()     : 사용 가이드 다시 보기
     onOpenModeSelect(): 게임 디자인 선택 (베이커리 출시 전에는 안 보임)
     smsOpen, setSmsOpen, templates, onNewTmpl(), onEditTmpl(t), onDeleteTmpl(id)
     onPinChange(), onOpenExternal(url) — 앱 밖 링크(PIN 확인 후 연다), onRecoverySetup(), recoveryQuestion
     backup            : {lastDate, daysSince, daysSinceInstall, nudgeDays, nudgeFirstDays,
                          onExport, onShare, isNative, onImport(file)}
                         앱(isNative)에서는 '휴대폰에 백업하기'(onExport) + '백업 파일 보내기'(onShare) 두 버튼,
                         웹에서는 '데이터 백업하기'(onExport = 파일 다운로드) 하나.
     onResetChild(), onResetAll()
     family, familyDefaultNick, onCopyText(txt), showToast(msg) — 가족 공유 카드 (2026-12-08)
   ════════════════════════════════════════════════════════════════════════ */

import { useState } from "react";
import { C, FS, FW, RAD, gameCard, SHADOW, SHADOW_PM, SUB_LABEL } from "../../data/tokens.js";
import CareIcon from "./CareIcons.jsx";
import EmojiIcon from "../EmojiIcon.jsx";
import SmsTemplateList from "./SmsTemplateList.jsx";
import FamilyShareCard from "./FamilyShareCard.jsx";

export default function EtcTab({ D }) {
  const {
    th, CT, TM, childId, children = [], kidSkin, getSkin, bakeryEnabled, skinChosen, askPin,
    onOpenGuide, onOpenModeSelect,
    smsOpen, setSmsOpen, templates = [], onNewTmpl, onEditTmpl, onDeleteTmpl,
    onPinChange, onOpenNavOrder, navOrderCustom = false, onOpenExternal, onRecoverySetup, recoveryQuestion, sfx,
    backup = {}, onResetChild, onResetAll,
    family, familyDefaultNick, onCopyText, showToast,
    joinCode = "", onClearJoinCode = () => {}, onFamilyModal = () => {},   // 초대 링크(?join=코드)로 들어온 코드 (2026-12-08)
  } = D;
  /* [2026-10-30] 개인정보처리방침 — 플레이스토어 정책상 앱 안에서도 볼 수 있어야 한다.
     public/privacy.html 을 앱 안 창(iframe)으로 띄운다 — 앱 밖으로 나가지 않아 PIN 이 필요 없다. */
  const [privacyOpen, setPrivacyOpen] = useState(false);

  /* ── 한 벌로 쓰는 치수 ────────────────────────────────────────────────
     카드는 전부 같은 껍데기, 버튼은 큰 것/작은 것 두 벌뿐이다. */
  const card   = { ...gameCard, padding:"15px 16px", marginBottom:14,
                   border:`1px solid ${th.main}22`, boxShadow:SHADOW_PM.sm };
  const title  = { fontSize:FS.title, fontWeight:FW.bold, margin:"0 0 3px", color:C.text,
                   display:"flex", alignItems:"center", gap:7 };
  /* [사용자 확정 2026-11-27] 카드 설명 문구는 굵지 않게 — 이 앱 글꼴(카페24)은 굵기가 하나뿐이라 굵어 보였다.
     설명만 시스템 글꼴 보통 굵기(SUB_LABEL)로, 13px. */
  const sub    = { fontSize:13, ...SUB_LABEL, margin:0, lineHeight:1.5 };
  const btnMain= { width:"100%", padding:12, borderRadius:RAD.md, fontSize:FS.body,
                   fontWeight:FW.bold, cursor:"pointer", fontFamily:"inherit", boxSizing:"border-box" };
  const btnSmall={ padding:"5px 11px", borderRadius:RAD.sm, fontSize:FS.sub,
                   fontWeight:FW.semi, cursor:"pointer", fontFamily:"inherit" };
  const rowBtn = { width:"100%", border:"none", background:"transparent", padding:0,
                   display:"flex", justifyContent:"space-between", alignItems:"center",
                   cursor:"pointer", textAlign:"left", fontFamily:"inherit" };
  const pill   = { fontSize:FS.tag, fontWeight:FW.semi, color:th.main, background:th.light,
                   padding:"5px 10px", borderRadius:RAD.sm, whiteSpace:"nowrap", flexShrink:0 };
  const ico    = (name)=>(<span style={{color:th.main,display:"flex",flexShrink:0}}><CareIcon name={name} size={15}/></span>);

  const { lastDate=null, daysSince=null, daysSinceInstall=null,
          nudgeDays=30, nudgeFirstDays=15, onExport, onShare, isNative=false, onImport } = backup;

  /* [사용자 확정 2026-12-05] 설정을 6개 묶음 카드로 — 사용 설정 · 보호자 설정 · 데이터 관리 · 도움말 · 데이터 초기화 · 앱 정보.
     묶음 안 항목은 얇은 선으로 나눈 목록 줄(오른쪽에 버튼·토글·›). */
  const groupTitle = (icon, label, extra) => (
    <p className="pm-title" style={{...title,margin:"0 0 4px",...extra}}>{icon}{label}</p>
  );
  const Row = ({ label, desc, right, onClick, first }) => {
    const inner = (<>
      <span style={{flex:1,minWidth:0}}>
        <span style={{display:"block",fontSize:FS.body,fontWeight:FW.semi,color:C.text}}>{label}</span>
        {desc && <span style={{display:"block",fontSize:FS.tag,...SUB_LABEL,marginTop:2,lineHeight:1.45}}>{desc}</span>}
      </span>
      {right}
    </>);
    const st = {width:"100%",display:"flex",alignItems:"center",gap:10,padding:"11px 2px",background:"none",border:"none",
      borderTop:first?"none":`1px solid ${C.border}`,fontFamily:"inherit",textAlign:"left",minHeight:46,boxSizing:"border-box"};
    return onClick
      ? <button onClick={onClick} className="jelly-tap" style={{...st,cursor:"pointer"}}>{inner}</button>
      : <div style={st}>{inner}</div>;
  };
  const chev = <span aria-hidden="true" style={{flexShrink:0,color:C.sub,fontSize:FS.body}}>›</span>;

  return (
    <div>
      {/* ① 사용 설정 — 효과음 · 하단 탭 순서 · (게임 디자인 선택: 베이커리 출시 후, 아직 안 고른 아이만) */}
      {(sfx || onOpenNavOrder || (bakeryEnabled && !skinChosen)) && (
        <div style={card}>
          {groupTitle(ico("setting"),"사용 설정")}
          {sfx && (
            <Row first label="효과음 켜기/끄기"
              right={
                <button type="button" role="switch" aria-label="효과음" aria-checked={sfx.on} onClick={sfx.toggle}
                  style={{flexShrink:0,width:52,height:30,borderRadius:999,border:"none",cursor:"pointer",position:"relative",
                    background:sfx.on?th.main:"#CBD5E1",transition:"background .2s"}}>
                  <span style={{position:"absolute",top:3,left:sfx.on?25:3,width:24,height:24,borderRadius:"50%",background:"#fff",
                    boxShadow:"0 1px 3px rgba(0,0,0,0.25)",transition:"left .2s"}}/>
                </button>}/>
          )}
          {/* [사용자 확정 2026-11-30] 하단 탭 순서 변경 — 홈·설정은 고정, 가운데 셋만 */}
          {onOpenNavOrder && <Row first={!sfx} label="하단 탭 순서 변경" onClick={onOpenNavOrder} right={<span style={pill}>{navOrderCustom ? "바꿈" : "변경"}</span>}/>}
          {/* [사용자 확정 2026-08-17] '보상 연령대'는 아이 추가·수정 화면에서 고른다 */}
          {bakeryEnabled && !skinChosen && (
            <Row first={!sfx && !onOpenNavOrder} label={`${children.find(c=>c.id===childId)?.name||"아이"} 게임 디자인 선택`}
              desc={`현재: ${getSkin(kidSkin).name} · 한 번 선택하면 변경할 수 없어요`} onClick={onOpenModeSelect} right={<span style={pill}>선택</span>}/>
          )}
        </div>
      )}

      {/* (옮김 2026-12-05 사용자 확정) 수동 코인 조정 → 미션 탭 '보상' 서브탭 (그곳은 비밀번호로 들어온다) */}
      {/* (뺐음 2026-11-25 사용자 확정) '문자관리' 칸 — 학원 문자 창의 '문자 관리' 버튼과 겹친다 */}

      {/* ② 가족 공유 [사용자 확정 2026-12-08] — 6자리 가족 코드 + 닉네임으로 기기끼리 실시간 공유 */}
      {family && (
        <FamilyShareCard family={family} th={th} card={card} title={title} defaultNick={familyDefaultNick}
          onCopy={onCopyText} showToast={showToast} askPin={askPin} kids={children} initialJoinCode={joinCode} onClearJoinCode={onClearJoinCode} onModalChange={onFamilyModal}/>
      )}

      {/* ③ 보호자 설정 (예전 '보안') */}
      <div style={card}>
        {groupTitle(ico("lock"),"보호자 설정")}
        {[{label:"비밀번호 변경",on:onPinChange},
          {label:recoveryQuestion?"비밀번호 찾기 질문/답 변경":"비밀번호 찾기 질문/답 설정",on:onRecoverySetup}].map((r,i)=>(
          <Row key={i} first={i===0} label={r.label} onClick={r.on} right={chev}/>
        ))}
      </div>

      {/* ④ 도움말 — 사용 가이드 다시 보기 · 버그 신고 & 개선 제안(오픈채팅방)
          [사용자 확정 2026-08-16] '학부모 오픈채팅' → '버그 신고'. 들어가는 곳은 같은 카카오톡 오픈채팅방 */}
      <div style={card}>
        {groupTitle(ico("guide"),"도움말")}
        <Row first label="사용 가이드 다시 보기" onClick={onOpenGuide} right={<span style={pill}>보기</span>}/>
        <div style={{borderTop:`1px solid ${C.border}`,padding:"11px 2px 2px"}}>
          <p style={{margin:0,fontSize:FS.body,fontWeight:FW.semi,color:C.text}}>버그 신고 & 개선 제안</p>
          {/* 문구 사용자 확정 2026-11-25 */}
          <p style={{...sub,fontSize:FS.tag,margin:"2px 0 10px",lineHeight:1.55}}>여러분의 제보로 더 나은 서비스를 만들 수 있어요.<br/>불편함을 느끼셨다면 잠시만 시간을 내주세요<EmojiIcon emoji="🙏" size={14} style={{verticalAlign:"-0.15em",marginLeft:3}}/></p>
          <button
            onClick={()=>onOpenExternal("https://open.kakao.com/o/g6H6WgFi",{noPin:true})}   /* 오픈채팅은 비밀번호 없이 (사용자 확정 2026-11-26) */
            style={{...btnMain,border:`1.5px solid ${th.main}35`,background:th.light,color:th.main,
              display:"flex",alignItems:"center",justifyContent:"center",gap:7}}>
            <CareIcon name="sms" size={15}/> 카카오톡 오픈채팅방 입장하기
          </button>
        </div>
      </div>

      {/* ⑤ 데이터 관리 */}
      <div style={card}>
        <p className="pm-title" style={{...title,margin:"0 0 10px"}}>{ico("save")}데이터 관리</p>

        {/* 마지막 백업 상태 배너 */}
        {(()=>{
          const never = lastDate===null;
          const stale = !never && daysSince!==null && daysSince>=nudgeDays;
          // 백업 이력이 없어도 설치 15일 전이면 경고하지 않고 순한 안내로 (신규 잔소리 방지)
          const earlyNew = never && daysSinceInstall!==null && daysSinceInstall<nudgeFirstDays;
          const warn = (never && !earlyNew) || stale;
          const txt = earlyNew ? "기록이 쌓이면 백업을 안내해 드릴게요"
                    : never    ? "아직 백업한 적이 없어요"
                    : daysSince===0 ? "오늘 백업했어요 ✓"
                    : `마지막 백업: ${daysSince}일 전`;
          return (
            /* [사용자 확정 2026-12-05] 박스는 경고(백업 필요)일 때만 — 평소 상태는 아이콘 + 글자 한 줄 */
            <div style={{display:"flex",alignItems:"flex-start",gap:8,marginBottom:10,
              ...(warn?{padding:"9px 12px",borderRadius:RAD.md,background:`${C.red}12`,border:`1px solid ${C.red}44`}:{padding:"0 2px"})}}>
              <span style={{color:warn?C.red:C.sub,display:"flex",flexShrink:0,marginTop:1}}>
                <CareIcon name={warn?"warn":"save"} size={14}/>
              </span>
              <span style={{fontSize:FS.sub,fontWeight:FW.semi,color:warn?C.red:C.sub,lineHeight:1.45,wordBreak:"keep-all"}}>
                {txt}{warn&&<><br/><span style={{fontWeight:FW.normal}}>기기를 바꾸거나 앱을 지우면 기록이 사라져요. 백업을 권장해요.</span></>}
              </span>
            </div>
          );
        })()}

        {/* [사용자 요청 2026-11-16] 앱에서는 '휴대폰에 백업'을 기본으로, 공유창은 따로 뺀다.
            [사용자 확정 2026-11-16] 버튼 이름에 '백업'을 꼭 넣는다 — '휴대폰에 저장'만으로는 무엇을 저장하는지 몰랐다. */}
        <button onClick={onExport}
          style={{...btnMain,border:"none",background:th.main,color:"#fff",marginBottom:9}}>{/* 과한 그라데이션 대신 단색 테마 버튼 (사용자 확정 2026-11-26) */}
          {isNative ? "휴대폰에 백업하기" : "데이터 백업하기"}
        </button>
        {isNative && onShare && (
          <button onClick={onShare}
            style={{...btnMain,border:`1.5px solid ${th.main}35`,background:"#fff",color:th.main,marginBottom:9}}>
            백업 파일 보내기 (카톡·드라이브)
          </button>
        )}

        <label style={{...btnMain,display:"block",border:`1.5px solid ${th.main}35`,background:th.light,color:th.main,textAlign:"center"}}>
          데이터 복원하기
          <input type="file" accept="application/json"
            onChange={e=>{ const f=e.target.files?.[0]; e.target.value=""; onImport(f); }}   /* 같은 파일을 다시 골라도 반응하게 (2026-12-04) */ style={{display:"none"}}/>
        </label>

        {/* [2026-11-16] 저장 위치를 실제 경로대로 적는다 — 삼성 '내 파일'의 '문서' 칸은 폴더가 아니라
            문서 종류 파일만 모아 보여 줘서 백업 파일(.json)이 안 보일 수 있다. */}
        <p style={{fontSize:FS.tag,fontWeight:FW.normal,color:C.sub,lineHeight:1.5,margin:"9px 0 0"}}>
          {isNative && <>※ 백업 파일은 내 파일 → 내장 저장공간 → Documents → 미션팡 폴더에 저장돼요.<br/>
          ※ 폰을 잃어버리면 백업 파일도 함께 사라지니, 가끔은 '백업 파일 보내기'로 드라이브에도 보관해 주세요.<br/></>}
          ※ 백업 파일로 다른 기기에서도 복원하여 사용할 수 있어요.
          {/* (2026-11-27 사용자 확정) '백업 파일에는 비밀번호·찾기 답이 들어 있어요' 안내 문구는 뺐다 */}
        </p>
      </div>

      {/* ⑥ 데이터 초기화 (예전 '위험 구역', 이름 바꿈 2026-12-05) — [사용자 확정 2026-08-18] 생 hex 8개를 쓰던 것을 C.red 한 계열로.
          되돌릴 수 없는 자리라 빨강은 그대로 두되, 앱이 쓰는 빨강 하나만 쓴다.
          두 버튼은 '이 아이만'(연함) / '전부'(진함) 로 무게를 나눈다. */}
      <div style={{...card,border:`1px solid ${C.red}40`,background:`${C.red}06`}}>
        <p className="pm-title" style={{...title,color:C.red,margin:"0 0 4px"}}>
          <span style={{color:C.red,display:"flex",flexShrink:0}}><CareIcon name="warn" size={15}/></span>데이터 초기화
        </p>
        <p style={{...sub,color:C.red,margin:"0 0 12px",opacity:0.85}}>
          초기화는 되돌릴 수 없어요. 미리 데이터 백업을 권장해요.
        </p>
        <button onClick={onResetChild}
          style={{...btnMain,border:`1.5px solid ${C.red}40`,background:"#fff",color:C.red,marginBottom:9}}>
          현재 아이 초기화
        </button>
        <button onClick={onResetAll}
          style={{...btnMain,border:`1.5px solid ${C.red}55`,background:`${C.red}12`,color:C.red}}>
          전체 데이터 초기화
        </button>
      </div>

      {/* ⑦ 앱 정보 — 다른 카드와 같은 패딩·테두리 (사용자 점검: 이 카드만 달랐다) */}
      <div style={{...card,marginBottom:0,textAlign:"center"}}>
        <p className="pm-title" style={{...title,justifyContent:"center",margin:"0 0 6px"}}>{ico("info")}앱 정보</p>
        <p className="pm-title" style={{fontSize:19,fontWeight:FW.bold,color:C.text,margin:"2px 0 4px",letterSpacing:-0.3}}>미션팡</p>{/* 앱 이름은 '앱 정보' 제목보다 한 단계 크게 (2026-11-27) */}
        <p style={{fontSize:FS.tag,fontWeight:FW.normal,color:C.sub,margin:"0 0 6px"}}>버전 1.0</p>
        <p style={{fontSize:FS.tag,fontWeight:FW.normal,color:C.sub,margin:0,lineHeight:1.5}}>
          학원 일정과 아이의 숙제를 게임처럼 관리하는 플래너
        </p>
        {/* [사용자 확정 2026-08-17] 보상 그림으로 Twemoji 를 쓴다 — CC-BY 4.0 은
            저작자 표시를 요구하므로 여기 한 줄로 밝힌다 (자세한 건
            public/assets/emoji/NOTICE.txt).
            [2026-09-27] 보상 말고 학원 종류·재화 그림에도 쓰게 되어 '보상 그림' → '이모지 그림'. */}
        <p style={{fontSize:FS.tag,fontWeight:FW.normal,color:C.sub,opacity:0.7,margin:"8px 0 0",lineHeight:1.5}}>
          이모지 그림: Twemoji © Twitter, Inc and other contributors · CC-BY 4.0
          {/* [2026-12-07] 발견 도감 그림 — MIT 는 저작권 표시를 요구한다 (자세한 건 public/assets/discovery/NOTICE.txt) */}
          <br/>발견 도감 그림: Fluent Emoji © Microsoft Corporation · MIT
        </p>
        <button onClick={()=>setPrivacyOpen(true)}
          style={{...btnSmall,marginTop:10,border:`1px solid ${th.main}35`,background:th.light,color:th.main}}>
          개인정보처리방침
        </button>
      </div>

      {privacyOpen && (
        <div onClick={()=>setPrivacyOpen(false)}
          style={{position:"fixed",inset:0,zIndex:1000,background:"rgba(20,20,40,0.55)",
                  display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
          <div onClick={e=>e.stopPropagation()}
            style={{width:"100%",maxWidth:480,height:"82vh",background:"#fff",borderRadius:RAD.lg,
                    overflow:"hidden",display:"flex",flexDirection:"column",boxShadow:SHADOW_PM.sm}}>
            <iframe title="개인정보처리방침" src="/privacy.html"
              style={{flex:1,width:"100%",border:"none",background:"#fbf8f3"}}/>
            <button onClick={()=>setPrivacyOpen(false)}
              style={{...btnMain,borderRadius:0,border:"none",background:th.grad,color:"#fff"}}>
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
