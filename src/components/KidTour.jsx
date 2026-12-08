import { useEffect, useRef, useState } from "react";
import ParentGuide from "./parent/ParentGuide.jsx";
import { GearPreview } from "./KidGuide.jsx";

/* ════════════════════════════════════════════════════════════════════════
   아이 화면 첫 안내 — 엄마 가이드처럼 실제 화면을 짚으며 (사용자 확정 2026-12-08)
   ────────────────────────────────────────────────────────────────────────
   엄마 가이드 마지막 '아이용 화면 구경' → 샘플 아이의 아이용 화면에서 시작한다
   (샘플로 바꾸고 되돌리는 일은 App 이 한다. 여기서는 단계만 진행).

     0 아이와 함께 보아요 (가운데 말풍선)
     1 탐험 탭 네모 + 설명                         [다음]
     2 미션 탭 네모 — 눌러서 넘어간다
     3 첫 미션 동그라미 — 눌러서 체크하면 넘어간다 (남은 미션이 없으면 설명만)
     4 띠링 보상 연출을 멈춰 두고 '점수·코인을 얻어요'  [다음]
     5 보상 탭 네모 — 눌러서 넘어간다
     6 레벨 가방 — 점수로 레벨이 오르고 아이템을 받아요  [다음]
     7 첫 줄(꾸미기·선물 상점·저축) — 코인을 쓰는 곳      [다음]
     8 마무리 인사 (가운데 말풍선) — [사용자 요청 2026-12-08] 갑자기 끝나지 않게    [시작하기]

   짚는 자리는 data-guide 이름: kid-tab-area|today|growth (HomeSheet), kid-mission-check (App 미션 목록),
   kid-level-bag · kid-section-0 (camp/CharacterGrid).

   props
     childTab, setChildTab     : 아이 화면 탭
     doneCount                 : 오늘 끝낸 미션 수 — 늘면 체크한 것으로 본다
     hasPending                : 지금 체크할 수 있는 오늘 미션이 있는가
     cheerOn                   : 띠링 연출이 떠 있는가
     onHoldCheer(bool)         : 띠링 연출을 저절로 사라지지 않게 잡아 두기
     onClearCheer()            : 잡아 둔 연출 닫기
     onFinish()                : 끝(건너뛰기 포함)
     TM                        : 용어 (coin·xp 이름)
     gender                    : 7단계 장비 그림 성별 ("boy"|"girl") — 우리 아이 기준
     childName                 : 마무리 인사에 쓰는 우리 아이 이름
   ════════════════════════════════════════════════════════════════════════ */

const ACCENT = "#F97316";   // 기존 아이 안내(KidGuide)와 같은 오렌지
const TOTAL = 9;

export default function KidTour({ childTab, setChildTab, doneCount = 0, hasPending = false, cheerOn = false,
  onHoldCheer = () => {}, onClearCheer = () => {}, onFinish, TM = {}, gender = "boy", childName = "" }) {
  const [step, setStep] = useState(0);
  const baseDone = useRef(null);
  const [noMission, setNoMission] = useState(false);   // 3단계에 들어설 때 체크할 미션이 없었다
  const coin = TM.coin || "코인", xp = TM.xp || "점수";

  /* 단계마다 화면 맞추기 */
  useEffect(() => {
    if (step === 1) setChildTab("area");
    if (step === 3) {
      baseDone.current = doneCount;
      setNoMission(!hasPending);
      onHoldCheer(true);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  /* 눌러서 넘어가는 단계 — 실제로 탭이 바뀌거나 미션이 체크되면 다음으로 */
  useEffect(() => {
    if (step === 2 && childTab === "today") setStep(3);
    if (step === 5 && childTab === "growth") setStep(6);
  }, [step, childTab]);
  useEffect(() => {
    if (step === 3 && !noMission && baseDone.current != null && (doneCount > baseDone.current || cheerOn)) {
      const t = setTimeout(() => setStep(4), 350);   // 띠링이 먼저 뜨고 말풍선이 따라 나온다
      return () => clearTimeout(t);
    }
    return undefined;
  }, [step, doneCount, cheerOn, noMission]);

  const finish = () => { onHoldCheer(false); onClearCheer(); onFinish && onFinish(); };
  const next = () => setStep((s) => s + 1);

  let g;
  switch (step) {
    case 0: g = { target: null, text: "아이와 함께 보아요! 👀",
      sub: "샘플 아이 화면으로 아이용 화면을 같이 둘러봐요.\n미션을 하나 직접 해 볼 거예요.", onNext: next, nextLabel: "좋아요" }; break;
    case 1: g = { target: "kid-tab-area", text: "🗺️ 탐험 탭",
      sub: "오늘 갈 학원과 시간,\n챙길 준비물을 한눈에 볼 수 있어요.", onNext: next, holeClick: false }; break;
    case 2: g = { target: "kid-tab-today", text: "🎯 미션 탭을 눌러 볼까요?",
      sub: "오늘 해야 할 미션이 여기 모여 있어요." }; break;
    case 3: g = noMission
      ? { target: null, text: "미션을 끝내면 동그라미를 눌러요",
          sub: `동그라미를 누르면 띠링! ⭐${xp}와 💎${coin}을 받아요.`, onNext: () => setStep(5) }
      : { target: "kid-mission-check", text: "동그라미를 눌러\n미션을 완료해 보세요!" }; break;
    /* [사용자 요청 2026-12-08] 띠링 단계도 어둡게 깐다 — 띠링 팝업은 어둠 위로 올리고(App), 말풍선은 그 바로 아래에 꼭지로 잇는다 */
    case 4: g = { target: null, centerArrow: true, centerTop: Math.round(window.innerHeight / 2 + 72),
      text: `띠링! 미션을 하면\n⭐${xp}와 💎${coin}을 얻어요`,
      sub: `모은 ${xp}와 ${coin}은 보상 탭에서 써요.`,
      onNext: () => { onHoldCheer(false); onClearCheer(); next(); } }; break;
    case 5: g = { target: "kid-tab-growth", text: "🎁 보상 탭을 눌러 볼까요?",
      sub: `모은 ${xp}와 ${coin}을 쓰는 곳이에요.` }; break;
    case 6: g = { target: "kid-level-bag", text: `⭐${xp}를 모으면 레벨이 올라가요`,
      sub: "레벨이 오르면 멋진 탐험 장비(아이템)를\n선물로 받아요!", onNext: next, holeClick: false,
      extra: <GearPreview gender={gender} compact /> }; break;
    case 7: g = { target: "kid-section-0", text: `💎${coin}은 여기서 써요`,
      sub: "꾸미기 상점에서 옷·장비를, 선물 상점에서\n엄마가 정한 보상을 사요. 저축으로 불릴 수도 있어요!",
      onNext: next, holeClick: false }; break;
    default: g = { target: null, text: "둘러보기 끝! 🎉",
      sub: `이제 ${childName ? `${childName}의` : "우리 아이"} 화면으로 가요.\n미션을 해내고 ⭐${xp}와 💎${coin}을 모아 보세요!\n\n엄마 화면은 오른쪽 위 [엄마모드] 버튼으로 돌아갈 수 있어요.`,
      onNext: finish, nextLabel: "시작하기 🎉" };
  }

  return (
    <ParentGuide key={step} target={g.target} text={g.text} sub={g.sub} stepNo={step + 1} total={TOTAL} accent={ACCENT}
      onNext={g.onNext} nextLabel={g.nextLabel || "다음"} holeClick={g.holeClick !== false}
      dim={g.dim !== false} centerTop={g.centerTop ?? null} extra={g.extra || null} centerArrow={!!g.centerArrow}
      onSkip={finish} skipLabel="건너뛰기" />
  );
}
