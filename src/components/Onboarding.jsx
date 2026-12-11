import { useState } from "react";
import ChildFace from "./parent/ChildFace.jsx";
import PhotoCropSheet from "./parent/PhotoCropSheet.jsx";

// 코치마크 직후 1회, 또는 설정에서 호출. onPick(skinId) 으로 선택 전달.
/* ════════════════════════════════════════════════════════════════════════
   SECTION 8. 진입/온보딩 플로우 컴포넌트
   ════════════════════════════════════════════════════════════════════════ */

export function ModeSelect({ onPick }){
  const wrap={position:"fixed",inset:0,zIndex:9998,background:"linear-gradient(160deg,#F3EEF7,#FBF1F3)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"24px",wordBreak:"keep-all"};
  const panel={width:"100%",maxWidth:360,background:"linear-gradient(170deg,#FBF8FC,#F7EFF4)",borderRadius:30,padding:"30px 18px 30px",boxSizing:"border-box",boxShadow:"0 18px 50px rgba(60,52,90,0.2)"};
  const pill={fontSize:13,fontWeight:800,color:"#9A8FA8",background:"#fff",padding:"6px 16px",borderRadius:999,boxShadow:"0 2px 8px rgba(0,0,0,0.05)"};
  const card=(bg,shadow)=>({flex:1,minWidth:0,borderRadius:24,padding:"20px 14px 18px",cursor:"pointer",background:bg,boxShadow:shadow,display:"flex",flexDirection:"column",border:"3px solid transparent"});
  const chip=(bg,col)=>({fontSize:11,fontWeight:700,padding:"5px 10px",borderRadius:999,textAlign:"center",background:bg,color:col});
  return (
    <div style={wrap}>
      <div style={panel}>
        <div style={{display:"flex",justifyContent:"center",marginBottom:22}}><span style={pill}>🎒 아이용 · 처음 왔어요!</span></div>
        <div style={{textAlign:"center",marginBottom:24,paddingTop:8}}>
          <p style={{fontSize:23,fontWeight:900,color:"#2D2536",margin:0,letterSpacing:"-0.5px"}}>어떤 게임이 좋아요?</p>
          <p style={{fontSize:13.5,fontWeight:600,color:"#9A8FA8",margin:"8px 0 0",lineHeight:1.55}}>마음에 드는 세계를 골라주세요.<br/>한 번 고르면 바꿀 수 없으니 신중하게!</p>
        </div>
        <div style={{display:"flex",gap:13}}>
          {/* 탐험 게임 */}
          <div style={card("linear-gradient(155deg,#3A3470,#2E2F5C)","0 10px 24px rgba(58,52,112,0.32)")} onClick={()=>onPick("dungeon")}>
            <div style={{fontSize:11,fontWeight:800,letterSpacing:1,color:"#FFD166",marginBottom:6}}>1번</div>
            <div style={{fontSize:40,lineHeight:1,marginBottom:8}}>🧭</div>
            <div style={{fontSize:18,fontWeight:900,color:"#fff",letterSpacing:"-0.5px"}}>탐험<br/>게임</div>
            <div style={{fontSize:12.5,fontWeight:600,color:"#C5C8E8",marginTop:9,lineHeight:1.5,flex:1}}>탐험가가 되어<br/>탐험을 떠나요</div>
            <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:14}}>
              <span style={chip("rgba(255,209,102,0.18)","#FFD166")}>🧭 미션</span>
              <span style={chip("rgba(255,209,102,0.18)","#FFD166")}>🗺️ 탐험 떠나기</span>
            </div>
          </div>
          {/* 베이커리 게임 */}
          <div style={card("linear-gradient(155deg,#E85A77,#D6455A)","0 10px 24px rgba(214,69,90,0.32)")} onClick={()=>onPick("cute")}>
            <div style={{fontSize:11,fontWeight:800,letterSpacing:1,color:"#FFE3EC",marginBottom:6}}>2번</div>
            <div style={{fontSize:40,lineHeight:1,marginBottom:8}}>🧁</div>
            <div style={{fontSize:18,fontWeight:900,color:"#fff",letterSpacing:"-0.5px"}}>베이커리<br/>게임</div>
            <div style={{fontSize:12.5,fontWeight:600,color:"#FFE3EC",marginTop:9,lineHeight:1.5,flex:1}}>달콤한 가게에서<br/>도장을 모아요</div>
            <div style={{display:"flex",flexDirection:"column",gap:6,marginTop:14}}>
              <span style={chip("rgba(255,255,255,0.22)","#FFFFFF")}>🎀 오늘 할 일</span>
              <span style={chip("rgba(255,255,255,0.22)","#FFFFFF")}>⭐ 도장 꾹</span>
            </div>
          </div>
        </div>
        <div style={{textAlign:"center",fontSize:12,color:"#A0A6C0",marginTop:22,fontWeight:600}}>탭하면 그 모드로 시작해요</div>
      </div>
    </div>
  );
}

/* [사용자 확정 2026-12-07] 두 장짜리 설명 팝업(CoachmarkOverlay)을 뺐다 —
   엄마 화면 위에서 실제 버튼을 짚어 주는 가이드(parent/ParentGuide.jsx)로 바꿨다.
   되돌릴 일은 git 히스토리에서 꺼낸다. */

export function OnboardingFlow({ onFinish }){
  const TH={ main:"#3B7ECD", grad:"linear-gradient(135deg,#3B7ECD,#80A9DA)", faint:"#EEF4FB" };
  const [step,setStep]=useState(0);
  const [celebrating,setCelebrating]=useState(false);   // 마지막 '준비 완료' 잠깐 보여 주기
  /* [사용자 확정 2026-09-28] 아이 이름 넣기 전에 보호자가 엄마인지 아빠인지 먼저 고른다.
     고른 쪽으로 엄마용 화면 곳곳의 '엄마' 글자가 바뀐다 (App.jsx PT 참고). */
  const [parentGender,setParentGender]=useState("mom");   // mom | dad
  const [childName,setChildName]=useState("");
  const [gender,setGender]=useState("boy");
  const [age,setAge]=useState("");  // kid | elem | teen
  /* [사용자 요청 2026-12-11] 이름 넣을 때 프로필 사진도 (선택) — 앱 안 자르기 화면을 거쳐 128px 로 */
  const [photo,setPhoto]=useState("");
  const [cropFile,setCropFile]=useState(null);
  const [photoMsg,setPhotoMsg]=useState("");
  const inp={width:"100%",padding:"15px 16px",borderRadius:14,border:"1.5px solid #E3E8F0",fontSize:17,boxSizing:"border-box",outline:"none",fontWeight:600};
  /* [사용자 확정 2026-12-08] 제목 22→20, 안내 아래 여백 24→16 — 키보드가 올라와도 이름 아래 질문까지 보이게 */
  const lbl={fontSize:20,fontWeight:900,color:"#1A1A35",margin:"0 0 6px",lineHeight:1.3};
  /* whiteSpace:pre-line — 안내 문장에 \n 을 넣어 문장 단위로 줄을 나눈다 (사용자 확정 2026-08-11) */
  const sub={fontSize:14,color:"#8890B0",margin:"0 0 16px",fontWeight:600,lineHeight:1.5,whiteSpace:"pre-line"};

  const steps=[
    { kind:"welcome" },
    /* [사용자 확정 2026-09-28] 기본값 mom 이 이미 골라져 있어 그냥 넘어가도 되고,
       아빠면 눌러서 바꾸면 된다 — 강제로 고르게 하지 않는다.
       [사용자 확정 2026-11-21] 첫 사용을 줄이려고 '보호자' 한 장을 빼고, 아이 이름 화면 아래에
       같은 크기의 질문으로 합쳤다 (화면 7 → 6). */
    { kind:"input", title:"아이의 이름이 무엇인가요?", sub:"아이 화면과 미션에 표시돼요.", canNext:()=>childName.trim().length>0 },
    { kind:"age", title:"아이의 연령대를 골라주세요", sub:"연령대에 맞는 보상 목록을 자동으로 준비해드려요. 나중에 바꿀 수 있어요.", canNext:()=>age!=="" },
    /* [사용자 확정 2026-12-07] 학원·준비물·미션 입력 단계를 뺐다 — 첫 등록은 실제 화면 위
       인터랙티브 가이드(ParentGuide)가 학원 관리 탭·미션 탭을 짚어 가며 함께 한다. */
  ];
  const cur=steps[step];
  const isLast=step===steps.length-1;

  /* [사용자 확정 2026-08-11] 마지막에 다섯 칸을 한 장에 몰아 설명하던 화면을 뺐다 —
     바로 뒤에 칸을 하나씩 짚어 주는 안내가 이어져서 같은 말을 두 번 했다.
     대신 '준비 완료'만 잠깐 띄우고 넘어간다. */
  const next=()=>{
    if(isLast){ setCelebrating(true); setTimeout(finish,1500); }
    else setStep(s=>s+1);
  };
  const prev=()=>setStep(s=>Math.max(0,s-1));
  const finish=()=>onFinish({ childName, gender, parentGender, age, photo });

  if(celebrating) return (
    <div style={{position:"fixed",inset:0,zIndex:9999,background:"#fff",display:"flex",flexDirection:"column",
      alignItems:"center",justifyContent:"center",padding:24,wordBreak:"keep-all",animation:"navMenuFade .2s ease both"}}>
      <div style={{fontSize:58,marginBottom:14}}>🎉</div>
      <h2 style={{fontSize:23,fontWeight:900,color:"#1A1A35",margin:0,textAlign:"center",lineHeight:1.35}}>
        {childName.trim()||"우리 아이"}의 미션팡 준비 완료!
      </h2>
    </div>
  );

  return (
    <div style={{position:"fixed",inset:0,zIndex:9999,background:"#fff",display:"flex",flexDirection:"column",wordBreak:"keep-all"}}>
      {cur.kind!=="welcome"&&(
        <div style={{padding:"16px 22px 0"}}>
          <div style={{height:5,borderRadius:99,background:"#EEF1F6",overflow:"hidden"}}>
            <div style={{width:`${(step/(steps.length-1))*100}%`,height:"100%",background:TH.grad,borderRadius:99,transition:"width .3s"}}/>
          </div>
        </div>
      )}

      <div style={{flex:1,overflowY:"auto",padding:"32px 24px",display:"flex",flexDirection:"column"}}>
        {cur.kind==="welcome"&&(
          <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center",textAlign:"center"}}>
            <div style={{fontSize:64,marginBottom:18}}>🌱</div>
            <h2 style={{fontSize:25,fontWeight:900,color:"#1A1A35",margin:"0 0 32px",lineHeight:1.3}}>미션팡에 오신 걸<br/>환영해요</h2>
            <p style={{fontSize:15,fontWeight:600,color:"#8890B0",lineHeight:1.8,margin:0}}>
              동기부여가 고민이었던 부모님도,<br/>
              숙제가 재미없던 아이도,<br/>
              미션팡과 함께해요.<br/><br/>
              작은 미션이 쌓여 아이의 큰 성장을 만들어요.
            </p>
          </div>
        )}

        {cur.kind==="input"&&(
          <div>
            <p style={lbl}>{cur.title}</p>
            <p style={sub}>{cur.sub}</p>
            {/* [사용자 요청 2026-12-11] 프로필 사진 (선택) — 안 넣으면 성별에 맞는 캐릭터 얼굴 */}
            <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:14}}>
              <span style={{width:64,height:64,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",background:TH.faint}}>
                <ChildFace child={{gender,photo}} size={photo?64:50}/>
              </span>
              <div style={{minWidth:0}}>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  <label style={{padding:"8px 13px",borderRadius:10,border:`1.5px solid ${TH.main}40`,background:TH.faint,color:TH.main,fontSize:14,fontWeight:800,cursor:"pointer"}}>
                    📷 {photo?"사진 바꾸기":"사진 넣기"}
                    <input type="file" accept="image/*" style={{display:"none"}} onChange={e=>{
                      const f=e.target.files&&e.target.files[0]; e.target.value=""; setPhotoMsg("");
                      if(!f) return; if(!/^image\//.test(f.type||"image/")){ setPhotoMsg("사진 파일이 아니에요"); return; }
                      setCropFile(f); }}/>
                  </label>
                  {photo&&<button onClick={()=>setPhoto("")} style={{padding:"8px 13px",borderRadius:10,border:"1.5px solid #E3E8F0",background:"#fff",color:"#8890B0",fontSize:14,fontWeight:800,cursor:"pointer"}}>빼기</button>}
                </div>
                <p style={{margin:"6px 0 0",fontSize:12.5,fontWeight:600,color:photoMsg?"#E5484D":"#8890B0",lineHeight:1.4}}>
                  {photoMsg||"선택이에요. 안 넣으면 캐릭터 얼굴로 보여요. 나중에 바꿀 수 있어요."}
                </p>
              </div>
            </div>
            {/* [사용자 확정 2026-12-08] 키보드의 완료(Enter)는 다음 장으로 넘기지 않고 키보드만 닫는다 —
                이름만 치고 바로 넘어가 아래 성별·보호자 질문을 못 보는 일이 있었다 */}
            <input autoFocus value={childName} onChange={e=>setChildName(e.target.value)} placeholder="예: 연우" style={inp}
              enterKeyHint="done" onKeyDown={e=>{ if(e.key==="Enter"&&!e.nativeEvent.isComposing) e.currentTarget.blur(); }}/>
            <div style={{display:"flex",gap:10,marginTop:12}}>
              {[{k:"boy",t:"👦 남자아이"},{k:"girl",t:"👧 여자아이"}].map(g=>(
                <button key={g.k} onClick={()=>setGender(g.k)} style={{flex:1,padding:14,borderRadius:14,border:`2px solid ${gender===g.k?TH.main:"#E3E8F0"}`,background:gender===g.k?`${TH.main}12`:"#fff",color:gender===g.k?TH.main:"#8890B0",fontSize:15,fontWeight:800,cursor:"pointer"}}>{g.t}</button>
              ))}
            </div>
            {/* [사용자 확정 2026-11-21] 보호자 질문을 따로 한 장 두지 않고 이름 아래에 같은 크기의 질문으로.
                엄마·아빠 순서, 기본은 엄마 (그냥 넘어가도 된다) */}
            {/* [2026-12-08] 질문 사이 40→28, 엄마·아빠 칸은 그림·글자를 한 줄로 (높이 약 80→52) */}
            <p style={{...lbl,marginTop:28}}>보호자는 누구인가요?</p>
            <div style={{height:12}}/>
            <div style={{display:"flex",gap:10}}>
              {[{k:"mom",e:"👩",t:"엄마"},{k:"dad",e:"👨",t:"아빠"}].map(p=>(
                <button key={p.k} onClick={()=>setParentGender(p.k)}
                  style={{flex:1,padding:"12px 14px",borderRadius:14,border:`2px solid ${parentGender===p.k?TH.main:"#E3E8F0"}`,
                    background:parentGender===p.k?`${TH.main}12`:"#fff",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
                  <span style={{fontSize:24,lineHeight:1}}>{p.e}</span>
                  <span style={{fontSize:16,fontWeight:900,color:parentGender===p.k?TH.main:"#1A1A35"}}>{p.t}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {cur.kind==="age"&&(
          <div>
            <p style={lbl}>{cur.title}</p>
            <p style={sub}>{cur.sub}</p>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {[
                {k:"kid",      emoji:"🧸", t:"어린이용",     d:"사탕, 놀이터, 키즈카페 등"},
                {k:"elemLow",  emoji:"🎒", t:"초등 저학년",  d:"간식, 놀이, 소액 용돈 등"},
                {k:"elemHigh", emoji:"🎽", t:"초등 고학년",  d:"용돈, 게임, 굿즈 등"},
                {k:"teen",     emoji:"💸", t:"고학년 이상",  d:"현금만 (1천~10만원)"},
              ].map(a=>(
                <button key={a.k} onClick={()=>setAge(a.k)} style={{display:"flex",alignItems:"center",gap:14,padding:"16px 18px",borderRadius:16,border:`2px solid ${age===a.k?TH.main:"#E3E8F0"}`,background:age===a.k?`${TH.main}12`:"#fff",cursor:"pointer",textAlign:"left",width:"100%"}}>
                  <span style={{fontSize:30,flexShrink:0}}>{a.emoji}</span>
                  <span style={{flex:1,minWidth:0}}>
                    <span style={{display:"block",fontSize:17,fontWeight:900,color:age===a.k?TH.main:"#1A1A35"}}>{a.t}</span>
                    <span style={{display:"block",fontSize:13,fontWeight:600,color:"#8890B0",marginTop:2}}>{a.d}</span>
                  </span>
                  {age===a.k&&<span style={{flexShrink:0,fontSize:18,color:TH.main,fontWeight:900}}>✓</span>}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {cropFile&&(
        <PhotoCropSheet file={cropFile} th={TH} zIndex={10000}
          onDone={url=>{ setPhoto(url); setCropFile(null); }}
          onCancel={()=>setCropFile(null)}
          onError={m=>{ setPhotoMsg(m); setCropFile(null); }}/>
      )}
      <div style={{padding:"16px 24px 28px",display:"flex",gap:10}}>
        {step>0&&(
          <button onClick={prev} style={{flex:1,padding:16,borderRadius:14,border:"1.5px solid #E3E8F0",background:"#fff",color:"#8890B0",fontSize:16,fontWeight:800,cursor:"pointer"}}>← 뒤로</button>
        )}
        <button onClick={next} disabled={cur.canNext&&!cur.canNext()}
          style={{flex:2,padding:16,borderRadius:14,border:"none",background:(cur.canNext&&!cur.canNext())?"#C8D0DE":TH.grad,color:"#fff",fontSize:16,fontWeight:900,cursor:(cur.canNext&&!cur.canNext())?"default":"pointer",boxShadow:(cur.canNext&&!cur.canNext())?"none":`0 6px 18px ${TH.main}40`}}>
          {cur.kind==="welcome"?"시작하기":isLast?"미션팡 시작하기":"다음"}
        </button>
      </div>
    </div>
  );
}

/* [삭제 2026-08-16] GuideModal 을 파일에서 뺐다 (사용자 확정).
   'reward'(보상 탭 안내)와 'welcome'(엄마 권한 안내)을 차례로 없앤 뒤로 부르는 곳이
   한 군데도 없었고, 기본 'guide' 갈래는 원래부터 쓰이지 않았다.
   되돌릴 일은 git 히스토리에서 꺼낸다(CLAUDE.md 규칙 6과 같은 방침). */
