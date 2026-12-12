import { C, CAMP_SHEET, mixWhite } from "../../data/tokens.js";
import EmojiIcon, { EmojiText } from "../EmojiIcon.jsx";
import { PET_STAGES, petView, PET_STAGE_IMG, PET_STREAK_STAGES, nextPetStreakGoal } from "../../data/gameData.jsx";

/* ════════════════════════════════════════════════════════════════════════
   PetSheet — 나의 펫 (캐릭터 탭에서 열리는 바텀시트, 캠프 개편 4/6)
   ────────────────────────────────────────────────────────────────────────
   아코디언에 있던 펫 소개 카드를 그대로 옮겼다 — 큰 이모지, 이름·설명,
   성장 단계 줄(지나온 단계만 컬러), 안내 상자, 탐험 스킨의 반짝이 배경까지
   원본 그대로. 데이터·성장 로직은 App에 있고 여기는 보여 주기만 한다.

   [사용자 지적 2026-08-25] "이제 밝은 수채화 그림으로 바꿨는데 이것만 어두워" —
   탐험(dark) 쪽 헤더·배경·펫 소개 카드를 리스킨 전 어두운 남색/밤하늘 톤에서
   CAMP_SHEET 밝은 크림 팔레트로 바꿨다. 반짝이 배경은 남기되 색만 밝은 카드에
   맞춰 금빛으로. 베이커리(cute) 쪽은 그대로.

   props
     open, onClose
     dark    : 탐험 스킨이면 true
     stage   : getPetStage(childId)
     skin    : kidSkin ("dungeon" | "cute") — petView 분기용
     pet     : App의 getPet(childId) 결과 {emoji,name,desc,img,stage} — 있으면 이걸 그대로
               쓴다. 펫 스킨을 장착했으면(완성형) img가 비어 있어 스킨 이모지로 그려진다.
               안 주면(구버전 호환) 이 컴포넌트가 직접 petView로 계산한다 — 스킨은 반영 안 됨.
     themeMain : th.main (배경 그라데이션에 살짝 섞는 테마색)
     boxName, boxEmoji : TM.box / TM.boxEmoji (스킨별 상자 이름 — 지금은 안 쓴다, 호출부 호환용)
     streak, best : 지금 연속 일수 / 최고 연속 일수 — [사용자 확정 2026-11-27] 펫은 연속 달성으로 진화
   ════════════════════════════════════════════════════════════════════════ */
export default function PetSheet({ open, onClose, dark, stage = 0, skin = "dungeon", pet: petProp,
  themeMain = "#60A8FF", boxName = "보물상자", boxEmoji = "🎁", streak = 0, best = 0, children }) {
  if (!open) return null;

  const pet = petProp || petView(PET_STAGES[stage], stage, skin);
  const isMax = stage >= PET_STAGES.length - 1;
  const cute = skin === "cute";

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 4000,
      background: "rgba(20,16,32,0.55)", backdropFilter: "blur(3px)", WebkitBackdropFilter: "blur(3px)",
      display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <div onClick={e => e.stopPropagation()} style={{ width: "100%", maxWidth: 460, maxHeight: "calc(var(--am-vh, 100vh) * 0.88)",
        overflow: "hidden", background: dark ? CAMP_SHEET.bodyBg : "#fff", borderRadius: "24px 24px 0 0",
        display: "flex", flexDirection: "column", boxShadow: "0 -12px 40px rgba(0,0,0,0.3)" }}>

        <div style={{ padding: "16px 20px 14px",
          background: dark ? CAMP_SHEET.headerBg : "linear-gradient(160deg,#FDE7EF,#F9C5D6)",
          color: dark ? CAMP_SHEET.headerText : "#6B4A5C", flexShrink: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <p style={{ margin: 0, fontSize: 19, fontWeight: 900 }}>{cute ? "🦄" : "🐾"} 나의 펫</p>
              <p style={{ margin: "4px 0 0", fontSize: 12.5, fontWeight: 700,
                color: dark ? CAMP_SHEET.headerTextSub : "#8A6B7A" }}>
                <EmojiIcon emoji="🔥" size={12.5} style={{verticalAlign:"-0.18em",marginRight:3}}/>연속 성공을 이어가면 펫이 자라요
              </p>
            </div>
            <button onClick={onClose} aria-label="닫기" style={{ border: "none", cursor: "pointer",
              background: dark ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.6)",
              color: dark ? "#fff" : "#6B4A5C", borderRadius: 10, width: 30, height: 30,
              fontSize: 15, fontWeight: 900, flexShrink: 0 }}>✕</button>
          </div>
        </div>

        {/* 펫 소개 — 아코디언에 있던 카드 그대로 */}
        <div style={{ padding: "16px 16px 28px", overflowY: "auto" }}>
          <div style={{ position: "relative", overflow: "hidden", textAlign: "center",
            background: cute
              ? `linear-gradient(160deg, ${mixWhite(themeMain, 0.90)}, ${mixWhite(themeMain, 0.80)})`
              : `linear-gradient(135deg, ${mixWhite(themeMain, 0.90)}, #FFF8E8)`,
            border: cute ? `1px solid ${themeMain}2A` : "2px solid rgba(230,190,110,0.4)",
            boxShadow: cute ? "none" : "inset 0 1px 0 rgba(255,255,255,0.6), 0 8px 22px rgba(160,120,40,0.14)",
            borderRadius: 16, padding: "22px 16px" }}>
            {!cute && (
              <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.5,
                backgroundImage: `radial-gradient(1.5px 1.5px at 20% 25%, rgba(255,255,255,0.9), transparent), radial-gradient(1.3px 1.3px at 75% 20%, rgba(240,180,60,0.7), transparent), radial-gradient(1.2px 1.2px at 85% 60%, rgba(255,255,255,0.7), transparent), radial-gradient(1.4px 1.4px at 35% 78%, rgba(240,180,60,0.6), transparent)` }} />
            )}
            <div style={{ position: "relative" }}>
              {!cute && pet.img ? (
                <img src={pet.img} alt={pet.name} draggable={false}
                  style={{ display: "block", height: 64, width: "auto", margin: "0 auto 8px",
                    filter: "drop-shadow(0 0 8px rgba(255,220,120,0.8))" }}/>
              ) : (
                <div style={{ lineHeight: 1, margin: "0 0 8px",
                  filter: cute ? "none" : "drop-shadow(0 0 8px rgba(255,220,120,0.8))" }}><EmojiIcon emoji={pet.emoji} size={64}/></div>
              )}
              <p style={{ fontSize: 18, fontWeight: 900, color: cute ? C.text : CAMP_SHEET.text, margin: "0 0 3px" }}>{pet.name}</p>
              <p style={{ fontSize: 13.5, fontWeight: 700, color: cute ? C.sub : CAMP_SHEET.textSub,
                margin: "0 0 12px", lineHeight: 1.45 }}><EmojiText>{pet.desc}</EmojiText></p>
              <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 12 }}>
                {PET_STAGES.map((p, i) => {
                  const pv = petView(p, i, skin);
                  const dim = { opacity: i <= stage ? 1 : 0.25, filter: i <= stage ? "none" : "grayscale(1)" };
                  return !cute && PET_STAGE_IMG[i]
                    ? <img key={i} src={PET_STAGE_IMG[i]} alt={pv.name} draggable={false}
                        style={{ display: "block", height: 19, width: "auto", ...dim }}/>
                    : <EmojiIcon key={i} emoji={pv.emoji} size={19} style={dim}/>;
                })}
              </div>
              <div style={{ background: cute ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.55)",
                borderRadius: 10, padding: "9px 12px", fontSize: 12, fontWeight: 700,
                color: cute ? C.sub : CAMP_SHEET.textSub, lineHeight: 1.5,
                border: `1px solid ${cute ? themeMain + "1A" : "rgba(230,190,110,0.4)"}` }}>
                {/* 펫 스킨을 끼고 있으면 그 동물의 한 줄로 바뀐다(pet.maxMsg) —
                    스킨은 최종 진화 뒤에만 낄 수 있어서 isMax 쪽에서만 본다. */}
                {isMax
                  ? <EmojiText>{pet.maxMsg || (cute ? "🏆 최종 성장 완료! 최고의 펫이에요" : "🏆 최종 진화 완료! 최고의 펫이에요")}</EmojiText>
                  : (<>
                      <EmojiText>{`🔥 연속 ${PET_STREAK_STAGES.join("일·")}일 달성 시 ${cute ? "자라요" : "진화해요"}`}</EmojiText>
                      <div style={{ marginTop: 4, fontWeight: 900, color: cute ? C.text : CAMP_SHEET.text }}>
                        다음 {cute ? "성장" : "진화"}: 연속 {nextPetStreakGoal(stage)}일 <span style={{ fontWeight: 700, opacity: 0.8 }}>(지금 {streak}일 · 최고 {best}일)</span>
                      </div>
                    </>)}
              </div>
            </div>
          </div>
          {/* [사용자 확정 2026-11-30] 펫(최종 진화 시 해제) — 꾸미기 상점에서 옮겨 왔다 (App 이 그려 넘긴다) */}
          {children}
        </div>
      </div>
    </div>
  );
}
