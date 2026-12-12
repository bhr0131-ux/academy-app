import { DEFAULT_SKIN, CHARACTER_EVOLUTIONS } from "./gameData.jsx";


/* ════════════════════════════════════════════════════════════════════════
   SECTION 4.5. 탐험 모드 AI 일러스트 캐릭터 (남아/여아 × 진화 5단계)
   ────────────────────────────────────────────────────────────────────────
   - 380px WebP를 base64로 내장(오프라인 동작·단일 파일 배포 유지)
   - 진화 단계는 CHARACTER_EVOLUTIONS minLevel(1/5/9/13/17)과 1:1
   - 무대 표시 크기: 단계별로 키가 커짐 (120→172px)
   - 베이커리 모드/스킨 장착 시엔 기존 이모지 아바타 유지
   ════════════════════════════════════════════════════════════════════════ */
export const ADV_CHAR_STAGE_OF=(level)=>{
  let idx=0;
  CHARACTER_EVOLUTIONS.forEach((e,i)=>{ if(level>=e.minLevel) idx=i; });
  return idx+1; // 1~5
};
export const ADV_CHAR_SIZE={1:220,2:229,3:236,4:241,5:247}; // 2차 축소 피드백 반영 (245~275에서 약 -10% 추가)
/* ── 무대 위 펫 가로 위치 ────────────────────────────────────────────────
   [사용자 확정 2026-09-26] 펫을 **캐릭터 몸 오른쪽에서 이만큼 띄운다**.
   예전엔 단계별 고정표(PET_DX = {1:62,2:76,3:86,4:98,5:102})였는데, 그 표는
   "진화할수록 원화 폭이 넓어진다"를 전제로 손으로 맞춘 값이었다. 성장 캐릭터
   원화를 새로 받으면서 그 전제가 깨졌다 — 새 원화는 3단계가 제일 넓고(162px)
   4단계가 제일 좁다(125px). 그래서 1단계에서는 펫이 부츠에 겹치고(-3px)
   4단계에서는 36px 이나 떨어져 있었다.
   이제 표를 안 쓰고 **그려진 캐릭터 폭을 재서** 반폭 + 이 값으로 자리를 잡는다.
   원화가 또 바뀌어도 다시 맞출 일이 없다.
   (아바타 모드는 정사각 캔버스라 폭이 거의 안 변해서 예전 값 62 를 그대로 쓴다) */
export const PET_GAP_FROM_CHAR = 16;   // 캐릭터 몸 오른쪽 끝 ~ 펫 사이 여백
export const PET_DX_AVATAR     = 62;   // 아바타(꾸미기) 모드 — 고정
export const PET_DX_FALLBACK   = 88;   // 아직 캐릭터를 못 쟀을 때(첫 한 프레임). 겹치는 것보다 먼 게 낫다
// 홈 무대 아바타(꾸미기) 정사각 캔버스 크기 — 성장 캐릭터와 비연동(독립 조정 가능).
// 캔버스 내 캐릭터 실높이는 80%라 체감 높이 ≈ 값×0.8 (예: 289 → 약 231px).
export const AVATAR_HOME_SIZE={1:289,2:300,3:309,4:316,5:325};
// 베이커리는 셰프 모자 탓에 몸 비중이 작아 단계별로 약간 상향 보정 (특히 3단계: 캔버스 폭 43%로 가장 슬림)
export const BAKERY_CHAR_SIZE={1:232,2:248,3:264,4:270,5:282}; // 시안B 동일 기준

// ── 탐험 모드 무대 기본 배경 ────────────────────────────────
// 이미지는 Capacitor public/assets 폴더에 두고 경로로 참조 (base64 임베드 X → App.jsx 경량 유지).
// 지금은 1장. 나중에 성별/진화단계별로 늘릴 땐 ADV_STAGE_BG_OF 안만 바꾸면 됨.
// [사용자 확정 2026-08-03] 그림 교체 — 산·호수·모래사장 풍경.
//   (파일명·상수명은 예전 초원 그림 때 지은 이름 그대로 둔다. 경로가 바뀌면 이미 받아 둔
//    캐시·다른 참조가 함께 흔들리므로, 이름은 유지하고 그림만 갈아 끼운다.)
//   크기는 1024×2139 = 1:2.09 — 무대 칸이 세로로 아주 길어서(폰 폭에 상관없이 1:2.08~2.09)
//   2:3 그림을 쓰면 objectFit:cover가 양옆을 28% 잘라 먹었다. 칸 비율에 맞춰 잘림을 없앴다.
//   그림 자체가 이미 시안 톤이라 색 보정 없이 받은 그대로 넣는다.
export const ADV_STAGE_BG_MEADOW = "/assets/stage-adventure-meadow.webp";
// (g=성별 'boy'|'girl', stage=진화단계 1~5) → 배경 경로. 지금은 항상 같은 1장.
export const ADV_STAGE_BG_OF = (g, stage) => ADV_STAGE_BG_MEADOW;
// 프리로드 대상 목록 (아래 이미지 프리로드 useEffect에서 사용)
export const ADV_STAGE_BG_ALL = [ADV_STAGE_BG_MEADOW];
/* 꾸미기 배경 중 '무대 그림을 통째로 바꾸는' 것들의 경로 (프리로드용).
   DECOR_BGS 는 아래에 선언돼 있어 여기서 못 읽는다 → 파일 목록만 따로 둔다. */
export const DECOR_STAGE_BG_ALL = ["/assets/stage-bg-deepsea.webp", "/assets/stage-bg-dino.webp", "/assets/stage-bg-space.webp", "/assets/stage-bg-jungle.webp", "/assets/stage-bg-island.webp", "/assets/stage-bg-forest.webp"];

/* 성장 캐릭터 이미지 — /public/assets/ 경로 방식 (base64 내장 폐지)
   파일 규칙: /assets/growth-characters/{테마}/{성별}/stage-{단계}.webp
   이미지 교체 시 같은 파일명으로 덮어쓰기만 하면 됨(코드 수정 불필요). */
export const CHAR_IMG = (theme,gender,stage)=>`/assets/growth-characters/${theme}/${gender}/stage-${stage}.webp?v=6`; // v=2: 2026-07-21 갇힌 배경 제거판 캐시 무효화 · v=6: 2026-09-26 탐험 남녀 5단계 새 원화
export const _charSet = (theme)=>({
  boy:  {1:CHAR_IMG(theme,"boy",1), 2:CHAR_IMG(theme,"boy",2), 3:CHAR_IMG(theme,"boy",3), 4:CHAR_IMG(theme,"boy",4), 5:CHAR_IMG(theme,"boy",5)},
  girl: {1:CHAR_IMG(theme,"girl",1),2:CHAR_IMG(theme,"girl",2),3:CHAR_IMG(theme,"girl",3),4:CHAR_IMG(theme,"girl",4),5:CHAR_IMG(theme,"girl",5)},
});
export const ADV_CHAR_IMG = _charSet("adventure");
export const BAKERY_CHAR_IMG = _charSet("bakery");
/* 앉기(쉬는) 포즈 — 사용자 원화 v2 2026-08-14, 남녀 각 한 장.
   [사용자 확정] 무대 캐릭터를 바꾸는 게 아니라, '오늘은 탐험 장소가 없어요' ·
   '오늘은 미션이 없어요!' 빈 칸의 이모지(😴 · 🗒️) 자리에 대신 넣는다.
   엄마용 홈·달력의 '일정 없는 날' 빈 칸도 같은 그림을 쓴다 (높이만 다르다).
   [사용자 확정 2026-08-14] v1은 안장에 올라타 고삐를 쥔 '라이드 포즈'였다 —
   쉬는 자리에 쓰는 그림인데 타고 있는 모양이라 어울리지 않아 통째로 바꿨다.
   새 포즈는 땅에 앉아 한 손을 뒤로 짚고 다리를 뻗은 자세다.
   여기 한 곳만 보므로, 그림을 갈아 끼울 땐 같은 파일명으로 덮어쓰면 네 자리가 같이 바뀐다.
   탐험 스킨 전용 — 베이커리(디저트) 앉기 원화는 없다. */
export const ADV_SIT_IMG = {
  boy:  "/assets/expedition/char/common-sit.webp?v=2",
  girl: "/assets/expedition/char/girl-sit.webp?v=2",
};
export const ADV_SIT_EMPTY_H = 108;   // 빈 칸 안에서 그릴 높이(px) — 이모지 38~42px 자리를 대신한다
// 베이커리 모드 캐릭터 (남아/여아 × 5단계) — 진화 구간은 탐험과 동일(1/5/9/13/17)


export const LEVEL_UP_REWARDS = {
  5:40, 10:80, 15:150, 20:300
};

export const LEVEL_DESCRIPTION = {
  1:"탐험을 시작한 초보 탐험가",
  2:"씩씩하게 발걸음을 내디딘 산책가",
  3:"반짝이는 눈으로 주변을 살피는 여행자",
  4:"지도를 보며 척척 길을 찾는 길잡이",
  5:"푸른 숲속을 누비는 용감한 모험가",
  6:"숲속에 멋진 캠프를 차린 캠핑 대장",
  7:"시원한 강물을 건너는 씩씩한 탐험대",
  8:"높은 산꼭대기까지 오른 멋진 도전자",
  9:"넓은 바다로 힘차게 나아간 항해사",
  10:"숨겨진 보물섬을 찾아낸 탐험왕",
  11:"신비한 정글을 헤쳐 나가는 탐험대장",
  12:"넓은 사막도 씩씩하게 건너는 여행자",
  13:"열기구를 타고 하늘 높이 오른 비행사",
  14:"포근한 구름 위를 날아다니는 모험가",
  15:"일곱 빛깔 무지개를 건너는 여행자",
  16:"반짝이는 별빛을 따라가는 길잡이",
  17:"로켓을 타고 우주로 떠난 우주인",
  18:"신비로운 여러 행성을 누비는 여행자",
  19:"빛나는 은하수를 이끄는 멋진 대장",
  20:"모두가 부러워하는 전설의 대탐험가"
};

export const REWARD_GRADES = [
  { id:"common",    name:"일반", color:"#888888" },
  { id:"rare",      name:"희귀", color:"#4A90E2" },
  { id:"epic",      name:"영웅", color:"#9B59B6" },
  { id:"legendary", name:"전설", color:"#FF9F43" },
];

export const getRewardGrade=(reward)=>REWARD_GRADES.find(g=>g.id===(reward.grade||"common"))||REWARD_GRADES[0];

/* [사용자 확정 2026-11-26] 예전 기본 보상 이름의 띄어쓰기 고침 — 이미 저장된 보상 목록에도
   보여 줄 때만 고쳐 쓴다(저장 값은 안 건드린다). 부모가 직접 고친 이름은 그대로 둔다. */
export const REWARD_TITLE_FIX = { "가고싶은 여행지": "가고 싶은 여행지" };
export const fixRewardTitles = (list) => Array.isArray(list)
  ? list.map(r => (r && REWARD_TITLE_FIX[r.title]) ? { ...r, title: REWARD_TITLE_FIX[r.title] } : r)
  : list;

export const DEFAULT_REWARDS = [
  { id:1,  title:"사탕 하나",              point:30,    emoji:"🍬", grade:"common"    },
  { id:2,  title:"좋아하는 간식",          point:50,    emoji:"🍪", grade:"common"    },
  { id:3,  title:"엄마랑 놀이 15분",       point:90,    emoji:"🧸", grade:"common"    },
  { id:4,  title:"아이스크림",             point:100,   emoji:"🍦", grade:"rare"      },
  { id:5,  title:"영상 20분",              point:120,   emoji:"📺", grade:"rare"      },
  { id:6,  title:"편의점 간식 고르기",     point:160,   emoji:"🏪", grade:"rare"      },
  { id:7,  title:"놀이터 데이트",          point:230,   emoji:"🛝", grade:"epic"      },
  { id:8,  title:"다이소 쇼핑",            point:260,   emoji:"🛒", grade:"epic"      },
  { id:9,  title:"주말 특별 간식",         point:480,   emoji:"🧁", grade:"epic"      },
  { id:10, title:"작은 장난감",            point:700,   emoji:"🧸", grade:"legendary" },
  { id:11, title:"키즈카페",               point:1100,  emoji:"🎡", grade:"legendary" },
  { id:12, title:"큰 선물 도전권",         point:1800,  emoji:"🎁", grade:"legendary" },
];

// 🎒 초등 저학년 보상 세트
export const REWARDS_ELEM_LOW = [
  { id:1,  title:"좋아하는 간식",          point:40,    emoji:"🍪", grade:"common"    },
  { id:2,  title:"편의점 간식 고르기",     point:60,    emoji:"🏪", grade:"common"    },
  { id:3,  title:"다이소 쇼핑",            point:90,    emoji:"🛒", grade:"common"    },
  { id:4,  title:"영상 30분",              point:120,   emoji:"📺", grade:"rare"      },
  { id:5,  title:"게임 30분",              point:140,   emoji:"🎮", grade:"rare"      },
  { id:6,  title:"문구·캐릭터 용품",       point:180,   emoji:"✏️", grade:"rare"      },
  { id:7,  title:"외식 메뉴 선택권",       point:230,   emoji:"🍕", grade:"epic"      },
  { id:8,  title:"용돈 2,000원",           point:260,   emoji:"💰", grade:"epic"      },
  { id:9,  title:"영화관 데이트",          point:310,   emoji:"🎬", grade:"epic"      },
  { id:10, title:"갖고 싶은 장난감",       point:400,   emoji:"🎁", grade:"legendary" },
  { id:11, title:"키즈카페/원하는곳 소풍", point:600,   emoji:"🚌", grade:"legendary" },
  { id:12, title:"큰 선물 도전권",         point:1000,  emoji:"🛍️", grade:"legendary" },
];

// 🎒 초등 고학년 보상 세트
export const REWARDS_ELEM_HIGH = [
  { id:1,  title:"좋아하는 간식",          point:30,    emoji:"🍪", grade:"common"    },
  { id:2,  title:"용돈 1,000원",           point:60,    emoji:"💰", grade:"common"    },
  { id:3,  title:"용돈 2,000원",           point:110,   emoji:"💰", grade:"common"    },
  { id:4,  title:"영상 30분",              point:150,   emoji:"📺", grade:"rare"      },
  { id:5,  title:"게임 30분",              point:170,   emoji:"🎮", grade:"rare"      },
  { id:6,  title:"문구·굿즈 사기",         point:260,   emoji:"✏️", grade:"rare"      },
  { id:7,  title:"용돈 5,000원",           point:290,   emoji:"💵", grade:"epic"      },
  { id:8,  title:"외식·배달 메뉴 선택",    point:340,   emoji:"🍕", grade:"epic"      },
  { id:9,  title:"용돈 10,000원",          point:530,   emoji:"💸", grade:"epic"      },
  { id:10, title:"가고 싶은 여행지",       point:700,   emoji:"✈️", grade:"legendary" },
  { id:11, title:"갖고 싶은 장난감",       point:800,   emoji:"🎁", grade:"legendary" },
  { id:12, title:"큰 선물 도전권",         point:1000,  emoji:"🛍️", grade:"legendary" },
];

// 📚 중학생 이상 보상 세트 — 전부 현금 / 포인트는 누진 비례(큰 보상일수록 약간 더 이득 → 모아서 받게 유도), 큰 보상은 큰맘 먹고 받도록 기간↑
export const REWARDS_TEEN = [
  { id:1,  title:"용돈 1,000원",      point:40,    emoji:"💰", grade:"common"    },
  { id:2,  title:"용돈 3,000원",      point:110,   emoji:"💰", grade:"common"    },
  { id:3,  title:"용돈 5,000원",      point:180,   emoji:"💰", grade:"common"    },
  { id:4,  title:"용돈 10,000원",     point:340,   emoji:"💵", grade:"rare"      },
  { id:5,  title:"용돈 20,000원",     point:600,   emoji:"💵", grade:"rare"      },
  { id:6,  title:"용돈 25,000원",     point:750,   emoji:"💵", grade:"rare"      },
  { id:7,  title:"용돈 30,000원",     point:880,   emoji:"💸", grade:"epic"      },
  { id:8,  title:"용돈 40,000원",     point:1000,  emoji:"💸", grade:"epic"      },
  { id:9,  title:"용돈 50,000원",     point:1250,  emoji:"💸", grade:"epic"      },
  { id:10, title:"용돈 70,000원",     point:1800,  emoji:"🤑", grade:"legendary" },
  { id:11, title:"용돈 85,000원",     point:2100,  emoji:"🤑", grade:"legendary" },
  { id:12, title:"용돈 100,000원",    point:2400,  emoji:"🤑", grade:"legendary" },
];

// 연령대 → 보상 세트 매핑
export const REWARD_SETS_BY_AGE = {
  kid:      { label:"어린이용",     emoji:"🧸", rewards:DEFAULT_REWARDS    },
  elemLow:  { label:"초등 저학년",  emoji:"🎒", rewards:REWARDS_ELEM_LOW   },
  elemHigh: { label:"초등 고학년",  emoji:"🎽", rewards:REWARDS_ELEM_HIGH  },
  teen:     { label:"고학년 이상",   emoji:"💸", rewards:REWARDS_TEEN       },
};
export const getRewardsByAge=(age)=>(REWARD_SETS_BY_AGE[age]||REWARD_SETS_BY_AGE.kid).rewards;

/* [사용자 확정 2026-08-27] 상자 보상을 절반으로 내렸다 (18~36 → 9~18 등).
   상자가 코인 수입의 47% 를 차지해 '매일 미션을 하는 것'보다 상자를 여는 쪽이
   더 큰 보상이었다. 미션 코인을 1.5배로 올리면서(QUEST_COIN_MUL) 이쪽을 줄여
   총수입은 거의 그대로 두고(+3%) 상자 비중만 23% 로 낮춘다 — 상자는 계속
   '열어 보는 재미'로 남고, 보상의 중심은 미션으로 옮긴다. */
export const TREASURE_REWARD_TABLE = {
  normal:{
    name:"보물상자",          // [사용자 확정 2026-12-06] '일반상자'(📦 택배 상자) → '보물상자' + 상자 그림 (등급·수치·저장 키 normalBox 는 그대로)
    emoji:"🧰",               // = TREASURE_CHEST — EmojiIcon 이 public/assets/emoji/treasure-chest.svg 로 그린다
    min:9,
    max:18,
    headerGrad:"linear-gradient(135deg,#94A3B8,#CBD5E1)"
  },
  rare:{
    name:"희귀상자",
    emoji:"🎁",
    min:21,
    max:36,
    headerGrad:"linear-gradient(135deg,#3B82F6,#60A5FA)"
  },
  legend:{
    name:"전설상자",
    emoji:"👑",
    min:54,
    max:84,
    headerGrad:"linear-gradient(135deg,#F59E0B,#FDE68A)"
  }
};

// 베이커리(cute) 모드: 보물창고 → 디저트상자 컨셉에 맞춘 상자 이름/이모지.
// (등급 구조·보상 수치는 그대로, 표시용 name/emoji 만 교체)
export const BAKERY_BOX_MAP = {
  normal:{ name:"기본 상자", emoji:"📦", headerGrad:"linear-gradient(135deg,#F9C5D6,#FDE7EF)" },
  rare:  { name:"달콤 상자", emoji:"🎁", headerGrad:"linear-gradient(135deg,#F78FB3,#FAD0C4)" },
  legend:{ name:"스페셜 상자", emoji:"💝", headerGrad:"linear-gradient(135deg,#F5B301,#FFD98E)" },
};
// 상자 종류(normal/rare/legend)의 표시 정보를 현재 스킨에 맞춰 반환.
export const getBoxInfo = (boxType, skin=DEFAULT_SKIN) => {
  const base = TREASURE_REWARD_TABLE[boxType] || TREASURE_REWARD_TABLE.normal;
  if(skin==="cute"){
    const b = BAKERY_BOX_MAP[boxType];
    if(b) return { ...base, name:b.name, emoji:b.emoji, ...(b.headerGrad?{headerGrad:b.headerGrad}:{}) };
  }
  return base;
};

export const getRandomTreasureCoin=(boxType)=>{
  const table=TREASURE_REWARD_TABLE[boxType]||TREASURE_REWARD_TABLE.normal;
  return Math.floor(Math.random()*(table.max-table.min+1))+table.min;
};

export const UI_TEXT = {
  tabs:{
    area:"🗺️ 탐험",
    quest:"⚔️ 미션",
    character:"🧙 내 캐릭터",
  },
  section:{
    heroStatus:"HERO STATUS",
    dailyDungeon:"TODAY MISSION",
    todayQuest:"⚔️ 오늘의 미션",
    questList:"📜 미션 목록",
    itemShop:"🛒 선물 상점",
    titleBook:"👑 상장 보관함",
    treasureStorage:"🎁 보물창고",
    xpHistory:"⭐ 점수 통장",
  },
  status:{
    ready:"READY",
    clear:"CLEAR",
    failed:"FAILED",
  },
  label:{
    totalXp:"누적 점수",
    coin:"보유 코인",
    streak:"연속 성공",
    badge:"업적",
    box:"보물상자",
    nextLevel:"NEXT LEVEL",
  },
  button:{
    open:"열기 ▼",
    close:"닫기 ▲",
    requestBuy:"🎁 받을래요!",
    pending:"기다리는 중...",
    needCoin:"코인이 더 필요해요",
    equip:"장착",
    equipped:"EQUIPPED",
    fail:"실패",
    cancelFail:"실패 취소",
  },
  message:{
    noQuest:"등록된 미션이 없어요",
    restDay:"오늘은 미션이 없어요!",
    needMoreCoin:"코인이 더 필요해요",
    waitingApproval:"엄마가 확인하고 있어요!",
  }
};

export const LEGENDARY_TITLES = [
  { id:"gold_hunter",      name:"황금 탐험가",   emoji:"🥇", rarity:"legendary", condition:"전설상자 드롭", award:"전설상자에서 빛나는 보물을 찾아낸 행운의 탐험가에게 이 상장을 드립니다 🥇", description:"전설상자에서만 획득 가능" },
  { id:"dragon_knight",    name:"용감한 개척자", emoji:"🛡️", rarity:"legendary", condition:"전설상자 드롭", award:"전설상자에서 용기의 증표를 얻은 탐험가에게 이 상장을 드립니다 🛡️", description:"전설상자에서만 획득 가능" },
  { id:"shadow_assassin",  name:"밤하늘 탐험가", emoji:"🌙", rarity:"legendary", condition:"전설상자 드롭", award:"전설상자에서 신비한 밤하늘의 비밀을 만난 탐험가에게 이 상장을 드립니다 🌙", description:"전설상자에서만 획득 가능" },
];

export const TITLE_RARITY = {
  common:    { name:"일반", color:"#64748B", bg:"#F8FAFC",  icon:"⚪", grad:"linear-gradient(180deg,#F8F9FC 0%,#EEF1F7 100%)", borderClr:"#D9DEE8", dgrad:"linear-gradient(180deg,#D9DEE8 0%,#C9D0DD 100%)", glow:"0 0 10px rgba(217,222,232,0.30)" },
  rare:      { name:"희귀", color:"#3B82F6", bg:"#EFF6FF",  icon:"🔵", grad:"linear-gradient(180deg,#EEF5FF 0%,#DDEBFF 100%)", borderClr:"#6EA9FF", dgrad:"linear-gradient(180deg,#B8CAE8 0%,#9DB5DB 100%)", glow:"0 0 12px rgba(110,169,255,0.35)" },
  epic:      { name:"영웅", color:"#9333EA", bg:"#FAF5FF",  icon:"🟣", grad:"linear-gradient(180deg,#F3EEFF 0%,#E5DAFF 100%)", borderClr:"#A287FF", dgrad:"linear-gradient(180deg,#AFA7D9 0%,#978ED0 100%)", glow:"0 0 13px rgba(162,135,255,0.40)" },
  legendary: { name:"전설", color:"#F59E0B", bg:"#FFF7ED",  icon:"👑", grad:"linear-gradient(180deg,#FFF6D7 0%,#FFE7A2 100%)", borderClr:"#FFD86B", dgrad:"linear-gradient(180deg,#D7C38A 0%,#C8AF63 100%)", glow:"0 0 16px rgba(255,216,107,0.45)" },
};

export const DEFAULT_TITLES = [
  { id:"rookie", name:"꼬마 탐험가", emoji:"⛺", condition:"기본 상장", award:"드디어 탐험의 첫걸음을 내디딘 꼬마 탐험가에게 이 상장을 드립니다 ⛺", rarity:"common" },   // [사용자 확정 2026-12-02] 노란 리본 이모지(U+1F397)는 추모 상징으로 읽힐 수 있어 텐트로
  { id:"first_quest", name:"첫걸음 탐험가", emoji:"👣", condition:"첫 미션 완료", award:"첫 번째 임무를 용감하게 해낸 탐험가에게 이 상장을 드립니다 👣", rarity:"common" },
  { id:"quest_10_title", name:"미션 입문자", emoji:"🎯", condition:"미션 10개 완료", award:"임무를 10개나 완수한 멋진 탐험가에게 이 상장을 드립니다 🎯", rarity:"common" },
  { id:"xp_100_title", name:"반짝 새싹", emoji:"🌱", condition:"100점 달성", award:"점수 100을 모으며 쑥쑥 자라난 탐험가에게 이 상장을 드립니다 🌱", rarity:"common" },
  { id:"reward_1_title", name:"첫 쇼핑러", emoji:"🛒", condition:"첫 보상 구매", award:"열심히 모은 코인으로 첫 보상을 받은 탐험가에게 이 상장을 드립니다 🛒", rarity:"common" },

  { id:"quest_hunter", name:"미션 탐험가", emoji:"🎯", condition:"미션 50개 완료", award:"임무를 50개나 끝까지 해낸 멋진 탐험가에게 이 상장을 드립니다 🎯", rarity:"rare" },
  { id:"homework_master", name:"숙제왕", emoji:"📚", condition:"숙제 30개 완료", award:"숙제를 30개나 완수한 성실한 탐험가에게 이 상장을 드립니다 📚", rarity:"rare" },
  { id:"streak_3_title", name:"꾸준한 아이", emoji:"🔥", condition:"5일 연속 성공", award:"5일 연속 하루도 빠지지 않은 꾸준한 탐험가에게 이 상장을 드립니다 🔥", rarity:"rare" },
  { id:"xp_500_title", name:"성실 수련생", emoji:"📘", condition:"500점 달성", award:"점수 500을 모으며 꾸준히 성장한 탐험가에게 이 상장을 드립니다 📘", rarity:"rare" },
  { id:"reward_3_title", name:"알뜰 쇼핑러", emoji:"🏷️", condition:"보상 5번 구매", award:"코인을 알뜰하게 모아 보상을 5번 받은 탐험가에게 이 상장을 드립니다 🏷️", rarity:"rare" },

  { id:"streak_master", name:"불꽃 루틴러", emoji:"⚡", condition:"10일 연속 성공", award:"10일 연속 임무를 해낸 불꽃 같은 탐험가에게 이 상장을 드립니다 ⚡", rarity:"epic" },
  { id:"quest_100_title", name:"집중의 신", emoji:"🧠", condition:"미션 100개 완료", award:"임무를 100개나 완수한 집중력 뛰어난 탐험가에게 이 상장을 드립니다 🧠", rarity:"epic" },
  { id:"champion", name:"탐험 대장", emoji:"🏅", condition:"Lv.10 달성", award:"마침내 10레벨에 도달한 자랑스러운 탐험 대장에게 이 상장을 드립니다 🏅", rarity:"epic" },
  { id:"xp_3000_title", name:"빛나는 성장러", emoji:"🌟", condition:"3000점 달성", award:"점수 3000을 모으며 눈부시게 성장한 탐험가에게 이 상장을 드립니다 🌟", rarity:"epic" },
  { id:"reward_30_title", name:"쇼핑 마스터", emoji:"💳", condition:"보상 30번 구매", award:"보상을 30번이나 받은 진정한 쇼핑 마스터에게 이 상장을 드립니다 💳", rarity:"epic" },

  { id:"legend", name:"전설의 탐험가", emoji:"👑", condition:"Lv.20 달성", award:"마침내 20레벨에 도달하여 모두의 모범이 된 전설의 탐험가에게 이 상장을 드립니다 👑", rarity:"legendary" },
  { id:"streak_30_title", name:"30일 전설", emoji:"☄️", condition:"30일 연속 성공", award:"30일 연속이라는 전설적인 기록을 세운 탐험가에게 이 상장을 드립니다 ☄️", rarity:"legendary" },
  { id:"treasure_master", name:"보물 사냥꾼", emoji:"💰", condition:"보물상자 50개 오픈", award:"보물상자를 50개나 열어젖힌 최고의 보물 사냥꾼에게 이 상장을 드립니다 💰", rarity:"legendary" },
  { id:"world_class", name:"월드클래스", emoji:"🌍", condition:"12000점 달성", award:"점수 12000을 모은 세계 최고 수준의 탐험가에게 이 상장을 드립니다 🌍", rarity:"legendary" },
  { id:"quest_700_title", name:"미션의 신화", emoji:"🌌", condition:"미션 700개 완료", award:"임무를 700개나 완수하여 신화를 써낸 탐험가에게 이 상장을 드립니다 🌌", rarity:"legendary" },
];

// ── 베이커리(cute) 상장 치환 — 탐험 상장 id 와 1:1 매칭 ──
// 등급·획득조건(condition은 표시용)·rarity는 그대로, 이름/이모지만 교체.
export const BAKERY_TITLE_MAP = {
  // common
  rookie:           { name:"반죽 도우미",     emoji:"🥄", condition:"기본 상장", award:"드디어 베이커리의 첫걸음을 내디딘 반죽 도우미에게 이 상장을 드립니다 🥄" },
  first_quest:      { name:"쿠키 굽기 초보",  emoji:"🍪", condition:"첫 미션 완료", award:"첫 번째 미션을 맛있게 해낸 꼬마 제빵사에게 이 상장을 드립니다 🍪" },
  quest_10_title:   { name:"첫 오븐 졸업",    emoji:"🧁", condition:"미션 10개 완료", award:"미션을 10개나 완성하며 첫 오븐을 멋지게 졸업한 제빵사에게 이 상장을 드립니다 🧁" },
  xp_100_title:     { name:"첫 반죽 친구",    emoji:"🌱", condition:"100점 달성", award:"점수 100을 모으며 쑥쑥 자라난 제빵사에게 이 상장을 드립니다 🌱" },
  reward_1_title:   { name:"첫 쿠키 손님",    emoji:"🛒", condition:"첫 보상 구매", award:"열심히 모은 코인으로 첫 보상을 받은 제빵사에게 이 상장을 드립니다 🛒" },
  // rare
  quest_hunter:     { name:"미션 사냥꾼",     emoji:"🍳", condition:"미션 50개 완료", award:"미션을 50개나 완성한 솜씨 좋은 미션 사냥꾼에게 이 상장을 드립니다 🍳" },
  homework_master:  { name:"디저트 장인",     emoji:"🎀", condition:"숙제 30개 완료", award:"숙제를 30개나 완수한 성실한 디저트 장인에게 이 상장을 드립니다 🎀" },
  streak_3_title:   { name:"개근 제빵사",     emoji:"🔥", condition:"5일 연속 성공", award:"5일 연속 하루도 빠지지 않은 개근 제빵사에게 이 상장을 드립니다 🔥" },
  xp_500_title:     { name:"성실한 제빵사",   emoji:"📖", condition:"500점 달성", award:"점수 500을 모으며 꾸준히 성장한 제빵사에게 이 상장을 드립니다 📖" },
  reward_3_title:   { name:"알뜰 단골손님",   emoji:"🏷️", condition:"보상 5번 구매", award:"코인을 알뜰하게 모아 보상을 5번 받은 단골손님에게 이 상장을 드립니다 🏷️" },
  // epic
  streak_master:    { name:"꾸준한 제빵사",   emoji:"🥐", condition:"10일 연속 성공", award:"10일 연속 미션을 해낸 따끈따끈한 제빵사에게 이 상장을 드립니다 🥐" },
  quest_100_title:  { name:"케이크 마스터",   emoji:"🎂", condition:"미션 100개 완료", award:"미션을 100개나 완성한 솜씨 뛰어난 케이크 마스터에게 이 상장을 드립니다 🎂" },
  champion:         { name:"10레벨 챔피언",   emoji:"🎖️", condition:"Lv.10 달성", award:"마침내 10레벨에 도달한 자랑스러운 10레벨 챔피언에게 이 상장을 드립니다 🎖️" },
  xp_3000_title:    { name:"무지개 제빵사",   emoji:"🌈", condition:"3000점 달성", award:"점수 3000을 모으며 눈부시게 성장한 제빵사에게 이 상장을 드립니다 🌈" },
  reward_30_title:  { name:"쿠키 수집가",     emoji:"🛍️", condition:"보상 30번 구매", award:"보상을 30번이나 받은 진정한 쿠키 수집가에게 이 상장을 드립니다 🛍️" },
  // legendary (default)
  legend:           { name:"디저트 왕국의 주인", emoji:"👑", condition:"Lv.20 달성", award:"마침내 20레벨에 도달하여 모두가 사랑하는 디저트 왕국의 주인에게 이 상장을 드립니다 👑" },
  streak_30_title:  { name:"한 달 개근왕",   emoji:"🌹", condition:"30일 연속 성공", award:"30일 연속이라는 전설적인 기록을 세운 한 달 개근왕에게 이 상장을 드립니다 🌹" },
  treasure_master:  { name:"베이커리 사장님", emoji:"💰", condition:"디저트상자 50개 오픈", award:"디저트상자를 50개나 열어본 어엿한 베이커리 사장님에게 이 상장을 드립니다 💰" },
  world_class:      { name:"월드클래스 셰프", emoji:"✨", condition:"12000점 달성", award:"점수 12000을 모은 세계 최고의 월드클래스 셰프에게 이 상장을 드립니다 ✨" },
  quest_700_title:  { name:"신화의 레시피",   emoji:"📜", condition:"미션 700개 완료", award:"미션을 700개나 완성하여 신화를 써낸 제빵사에게 이 상장을 드립니다 📜" },
  // legendary (보물상자 전용)
  gold_hunter:      { name:"황금 크루아상",   emoji:"🥨", condition:"스페셜 상자에서 획득", award:"스페셜 상자에서 황금 크루아상을 찾아낸 행운의 제빵사에게 이 상장을 드립니다 🥨", description:"스페셜 상자에서만 획득 가능" },
  dragon_knight:    { name:"전설의 오븐 기사", emoji:"🔥", condition:"스페셜 상자에서 획득", award:"스페셜 상자에서 전설의 오븐을 만난 제빵사에게 이 상장을 드립니다 🔥", description:"스페셜 상자에서만 획득 가능" },
  shadow_assassin:  { name:"한밤의 제빵 요정", emoji:"🌙", condition:"스페셜 상자에서 획득", award:"스페셜 상자에서 신비한 밤의 요정을 만난 제빵사에게 이 상장을 드립니다 🌙", description:"스페셜 상자에서만 획득 가능" },
};
// 상장 객체를 현재 스킨에 맞춰 이름/이모지만 치환
export const titleView = (t, skin) => {
  if(!t) return t;
  if(skin==="cute"){
    const b = BAKERY_TITLE_MAP[t.id];
    if(b) return { ...t, name:b.name, emoji:b.emoji, ...(b.condition?{condition:b.condition}:{}), ...(b.award?{award:b.award}:{}), ...(b.description?{description:b.description}:{}) };
  }
  return t;
};

// ══════════════════════════════════════════════════════════════
// 꾸미기(데코) 시스템 — 모자 / 테두리 / 배경 3종
// 구조: 카탈로그(기본 제공)는 전역 상수. 가격은 DECOR_PRICE 등 이 파일의 값으로만 정한다
// (예전엔 부모가 가격을 고칠 수 있었다 — 그 저장값 v6_decor_prices 를 읽는 코드만 남아 있다). 보유/장착은 아이별.
// 스킨별 이모지·이름이 약간 다름 → bakery 필드로 치환(없으면 공통).
// ══════════════════════════════════════════════════════════════
export const DECOR_RARITY = {
  common:    { color:"#94A3B8" },
  rare:      { color:"#3B82F6" },
  epic:      { color:"#9333EA" },
  legendary: { color:"#F59E0B" },
};
// 테두리: 프로필 액자 테두리 색/광택 (emoji 는 상점 표시용 아이콘)
// glow 는 탐험(다크 무대)용, glowCute 는 베이커리(밝은 크림 무대)용 — 모드별로 빛번짐 색을 다르게 둔다.
// 장비/모자: 상점에서 구매·보유·장착 가능. 캐릭터 외형은 진화 일러스트로만 표현되므로
// 장착해도 캐릭터 위에 이모지로 표시되지는 않는다(getEquipped 에서 hat 그룹은 null 반환).
// 탐험 = 장비(도구), 베이커리 = 모자(머리 장식)로 같은 id를 이름/이모지만 치환해 재사용.
export const DECOR_HATS = [
  { id:"hat_light",   emoji:"🔦", name:"꼬마 손전등",  price:0,   rarity:"common",    weapon:true, bakery:{ emoji:"🍒", name:"체리 핀" } },
  { id:"hat_axe",     emoji:"🎒", name:"탐험가 배낭",  price:80,  rarity:"common",    weapon:true, bakery:{ emoji:"🎀", name:"리본" } },
  { id:"hat_tophat",  emoji:"🧭", name:"나침반",      price:270, rarity:"rare",      weapon:true, bakery:{ emoji:"🍓", name:"딸기 모자" } },
  { id:"hat_star",    emoji:"🚲", name:"자전거",      price:400, rarity:"rare",      weapon:true, bakery:{ emoji:"🌸", name:"벚꽃 머리띠" } },
  { id:"hat_goggles", emoji:"📷", name:"카메라",      price:580, rarity:"epic",      weapon:true, bakery:{ emoji:"💎", name:"보석 티아라" } },
  { id:"hat_flame",   emoji:"🗺️", name:"보물 지도",   price:720, rarity:"legendary", weapon:true, bakery:{ emoji:"🎂", name:"케이크 모자" } },
];
// 베이커리 모드 모자 진열 순서(탐험과 분리). 가격·등급은 아래 슬롯 테이블을 따름.
export const BAKERY_HAT_ORDER = ["hat_light","hat_tophat","hat_star","hat_axe","hat_goggles","hat_flame"];
export const BAKERY_HAT_PRICE = { hat_light:0, hat_tophat:80, hat_star:270, hat_axe:400, hat_goggles:580, hat_flame:870 };
export const BAKERY_HAT_RARITY = { hat_light:"common", hat_tophat:"common", hat_star:"rare", hat_axe:"rare", hat_goggles:"epic", hat_flame:"legendary" };
/* [사용자 확정 2026-08-26] 테두리는 상점에서 삭제됐다 —
   "구매하는 테두리는 장착했을때 지금 배경에 안어울리는것같아".
   목록은 남겨 둔다: 이미 산 아이의 코인을 App 로드 시 이 가격으로 돌려주기 때문
   (모자(hat) 때와 같은 방식). 화면 어디에도 그리지 않는다.
   ※ themed(테마색 입히기) 런타임 생성기 themedBorder() 는 함께 삭제했다. */
export const DECOR_BORDERS = [
  // 테두리 4종 — 테마색(탐험:다이아 / 베이커리:루비) · 실버 · 골드 · 무지개
  { id:"bd_theme",   emoji:"💎", name:"테마",    price:120, rarity:"rare",      shimmer:true, themed:true, grad:"linear-gradient(115deg,#22D3EE 0%,#A5F3FC 22%,#FFFFFF 40%,#7DD3FC 58%,#67E8F9 76%,#C7F9FF 92%,#38BDF8 100%)", glow:"rgba(34,211,238,0.72)", glowCute:"rgba(120,200,220,0.36)" },
  { id:"bd_silver",  emoji:"🥈", name:"실버",    price:220, rarity:"rare",      shimmer:true, grad:"linear-gradient(115deg,#8A909C 0%,#C7CCD4 20%,#FFFFFF 38%,#D5D9E0 52%,#9CA3AF 70%,#EAECF0 86%,#B6BBC4 100%)", glow:"rgba(190,196,206,0.7)", glowCute:"rgba(150,156,168,0.35)" },
  { id:"bd_gold",    emoji:"🥇", name:"골드",    price:400, rarity:"epic",      shimmer:true, grad:"linear-gradient(115deg,#C8860B 0%,#F5C542 18%,#FFF6C9 36%,#FBD24E 52%,#E0A21A 70%,#FFE89B 86%,#D9A323 100%)", glow:"rgba(245,180,30,0.78)", glowCute:"rgba(232,165,40,0.4)" },
  { id:"bd_legend",  emoji:"🌈", name:"무지개",  price:660, rarity:"legendary", rainbow:true, grad:"linear-gradient(115deg,#FF5E8A,#FF9F43,#FFE14D,#4ADE80,#38BDF8,#A78BFA,#FF5E8A)", glow:"rgba(167,139,250,0.75)", glowCute:"rgba(190,160,235,0.4)", bakery:{ emoji:"🌈", name:"무지개빛" } },
];
// 배경: 프로필 카드 배경 장식 (장식 이모지 + 은은한 그라데이션 오버레이)
// 기본(base) = 탐험 톤, bakery = 베이커리 톤. decorView 가 cute 일 때 bakery 필드로 치환.
// darkStage: 장착 시 무대가 밤하늘 톤(어두움)으로 바뀌는 배경 — 무대 위 글씨(응원문구 등)를 밝은색으로 반전하는 기준.
/* ── 꾸미기 가격 사다리 [사용자 확정 2026-08-27] ──────────────────────────
   "꾸미기 가격이 너무 저렴해서 쉽게 구매가능해. 실제 보상이랑 비교하면서 올리자"

   기준은 실물 보상(DEFAULT_REWARDS)이다. 두 가지는 같은 코인 지갑을 쓰므로
   꾸미기가 싸면 실물 보상이 멀어지고, 비싸면 꾸미기가 그림의 떡이 된다.
     · 꾸미기는 한 번 사면 영구히 갖는다 / 실물 보상은 한 번 쓰면 사라진다
       → 같은 등급이면 꾸미기를 실물 보상 '최고가'보다 위에 둔다.
     · 등급     실물 보상        꾸미기     모으는 날(하루 미션 3개 = 56코인)
       ⚪ 일반   30~90           200        3.6일
       🟢 희귀   100~160         350        6.2일
       🟣 영웅   230~480         600       10.7일
       🟡 전설   700~1,800       950       17.0일

   [중요] 항목마다 숫자를 직접 적지 말고 이 표를 쓸 것 — 예전에 칸마다 값이
   제각각이어서 같은 영웅인데 아바타 250 · 배경 450으로 1.8배씩 벌어져 있었다.
   특정 항목만 다르게 하고 싶을 때만 숫자를 직접 적는다.
   부모가 고친 값(decPrices)이 있으면 그게 항상 이깁니다.
   ※ 은퇴한 테두리(DECOR_BORDERS)는 환불 계산용이라 예전 가격 그대로 둔다.
   ※ 베이커리 전용 값(BAKERY_BGS·BAKERY_HAT_PRICE)은 그 모드가 꺼져 있어 안 건드렸다. */
/* [사용자 확정 2026-11-17] 꾸미기가 비싸다 → 전체 20% 인하 (200·350·600·950 → 160·280·480·640, 전설은 사용자 요청으로 640).
   아바타 꾸미기·배경·펫 스킨이 모두 이 값을 쓴다. 이미 산 아이템은 그대로 보유하고, 차액은 돌려주지 않는다.
   은퇴 아이템 환불액(RETIRED_*)·테두리 환불 목록은 산 당시 가격이라 따로 두고 건드리지 않는다.
   (v6_decor_prices 는 예전 '가격 수정' 기능의 흔적이다 — 지금은 그 값을 바꾸는 화면이 없다.) */
export const DECOR_PRICE = { common:160, rare:280, epic:480, legendary:640 };

export const DECOR_BGS = [
  /* [사용자 확정 2026-08-12] 원화 탑재 — 이로써 꾸미기 배경 여섯 판이 모두 원화가 됐다.
     안개 낀 연민트빛 숲, 가운데 큰 나무, 왼쪽에 하얀 여우, 빛나는 버섯, 반짝임, 가운데로 난 길.
     tint 는 초록 0.28 이었는데 이 그림은 이미 연민트로 옅게 깔려 있어 진한 초록을 덮으면
     안개가 탁해진다 → 같은 결의 연민트를 아주 옅게만.
     darkStage 는 끈다 — 위쪽이 거의 흰빛이라 무대 문구를 크림색으로 반전하면 안 읽힌다.
     원화가 없는 bakery(벚꽃 배경)는 예전 그대로라 거기에만 darkStage 를 남긴다.
     deco 목록은 손대지 않았다 — 지금 장식 이모지는 화면에서 통째로 꺼 둔 상태라
     (HeroStage 의 SHOW_BG_DECO_EMOJI) 눈으로 맞춰 볼 수가 없다. 다시 켤 때 그림 보고 고른다. */
  { id:"bg_sakura",  emoji:"🌲", name:"마법 숲",     price:DECOR_PRICE.common,  rarity:"common",    img:"/assets/stage-bg-forest.webp", deco:["🌲","🍄","✨","🦋","🐿️","🦌"],            tint:"rgba(200,180,245,0.10)",   bakery:{ emoji:"🌸", name:"벚꽃 배경", deco:["🌸","🌷","🌸"], tint:"rgba(251,207,232,0.4)", darkStage:true } },
  /* [사용자 확정 2026-08-12] 이름은 '깊은 바다'.
     (2026-08-11 에 '별빛 심해'로 바꿨다가 되돌렸다 — 다시 바꾸지 말 것)
     img 가 있는 배경은 무대에 그 원화를 한 장 덮는다 — 지금 있는 SVG 바다 풍경 위에.
     그림 파일이 없으면 덮는 장만 사라지고 예전 바다가 그대로 보인다.

     deco·tint 를 원화(해저 신전 · 수면 빛줄기 · 모랫길)에 맞춰 조절 —
       · 🌊 파도 둘 : 물속 장면인데 수면 파도가 떠다니면 말이 안 된다 → 뺀다
       · 🐚 조개    : 원화 모랫바닥에 이미 그려져 있다 → 겹쳐서 지저분해진다 → 뺀다
       · 🫧 기포    : 원화에서 기포가 좌우로 올라간다 → 같은 결이라 남기고 맨 앞(메인)으로
       · ✨ 추가    : 아치 포털과 파란 크리스털이 빛난다 → 그 반짝임을 이어받는다
       · 🐠 🐬 🐙  : 원화엔 물고기가 없어 이 셋이 생기를 맡는다
     tint 는 위에서 내려오는 방향 그대로 두되, 원화 위쪽이 이미 가장 진한 파랑이라
     같은 파랑을 0.32 로 덮으면 빛줄기가 죽는다 → 빛줄기와 같은 밝은 청록으로 바꾸고
     세기를 절반 아래로 (수면에서 빛이 드는 느낌을 더하는 쪽으로).

     [원화 v6 로 교체 2026-08-12] 전체가 한 톤 밝아지고 물색이 옅어진 판이라 위 조절을 다시 잡았다.
       · 🐬 고래   : v6 위쪽에 고래가 크게 그려져 있다 → 겹치니 뺀다
       · 🫧 기포   : 좌우로 올라가는 기포 줄기가 v5보다 훨씬 촘촘하다 → 여섯에서 하나만 남긴다
       · 🐠 🐙 ✨ : 그림에 없는 것들이라 그대로 두고 생기를 맡긴다
     tint 도 0.16 → 0.10 (밝아진 물색 위에 같은 세기로 덮으면 뿌옇게 뜬다).
     darkStage 는 끈다 — v6 위쪽이 흰 빛줄기라 무대 문구를 크림색으로 반전하면 안 읽힌다.
     bakery(무지개 배경)는 원화가 없는 예전 그대로라 거기에만 darkStage 를 남긴다. */
  /* [원화 v7 로 교체 2026-08-12] 그림이 또 크게 바뀌었다 — 바위 협곡 사이로 난 넓은 모랫길,
     위쪽에 큰 고래 실루엣, 가운데 바다거북, 좌우에 산호·해초·조개, 멀리 작은 물고기 떼.
     v6에 촘촘하던 기포 줄기는 이 판에 아예 없다 → 🫧 를 다시 앞으로 올린다.
     🐬 는 v6부터 그림에 있어 계속 뺀 상태고, 🐙 ✨ 는 그림에 없어 그대로.

     [원화 v8 로 교체 2026-08-12] v7과 구도는 같고 생물이 늘었다 — 주황·은색 물고기가
     앞쪽에 여럿 그려지고 왼쪽 아래에 해마가 들어왔다. 대신 v7에 있던 조개가 빠졌다.
       · 🐠 제거 — 이제 물고기가 그림에 또렷하게 여럿 있다(v7 은 멀리 실루엣뿐이었다)
       · 🐚 추가 — 그림에서 빠진 자리를 대신 채운다 */
  { id:"bg_rainbow", emoji:"🌊", name:"깊은 바다",   price:DECOR_PRICE.rare,  rarity:"rare",      img:"/assets/stage-bg-deepsea.webp", deco:["🫧","🐙","✨","🫧","🐚"],       tint:"rgba(150,225,250,0.10)",  bakery:{ emoji:"🌈", name:"무지개 배경", deco:["🌈","🧁","🍰"], tint:"rgba(196,181,253,0.32)", darkStage:true } },
  /* [사용자 확정 2026-08-12] 원화 탑재. 그림에 이미 들어 있는 것은 장식에서 뺀다 —
     야자·큰 잎·덤불(🌴 🍃 🌿)이 화면을 가득 채우고, 큰부리새(🦜)·나무늘보·코끼리까지
     다 그려져 있다. 남는 건 그림에 없으면서 정글다운 것들:
     🐒 원숭이(나무늘보는 있어도 원숭이는 없다) · 🐍 뱀 · 🌺 꽃(그림에 꽃이 하나도 없다).
     tint 는 초록 0.30 이었는데 원화가 이미 초록으로 꽉 차 있어 같은 색을 덮으면 탁해진다 →
     연한 초록을 아주 옅게만.
     darkStage 도 끈다 — 위쪽이 밝은 하늘·연둣빛이라 무대 문구를 크림색으로 반전하면 안 읽힌다.
     원화가 없는 bakery(민트 정원)는 예전 그대로라 거기에만 darkStage 를 남긴다. */
  { id:"bg_jungle",  emoji:"🌴", name:"정글 원정대", price:DECOR_PRICE.rare,  rarity:"rare",      img:"/assets/stage-bg-jungle.webp", deco:["🐒","🌺","🐍","🌺","🐒"],       tint:"rgba(120,200,130,0.10)",   bakery:{ emoji:"🍃", name:"민트 정원", deco:["🍃","🌿","🍵"], tint:"rgba(167,243,208,0.34)", darkStage:true } },
  /* [사용자 확정 2026-08-11] 원화 탑재. 그림에 이미 들어 있는 것은 장식에서 뺀다 —
     공룡 둘·화산·고사리·바위·발자국·구름이 다 그려져 있다. 남는 건 그림에 없으면서
     공룡 섬다운 것들: 알·뼈·바람에 날리는 잎.
     tint 는 올리브 0.30 이었는데 이 그림 위쪽은 밝은 하늘색이라 올리브를 덮으면 탁해진다 →
     하늘과 같은 연한 파랑을 아주 옅게.
     darkStage 도 끈다 — 위쪽이 밝은 하늘이라 무대 문구를 크림색으로 반전하면 안 읽힌다. */
  { id:"bg_dino",    emoji:"🦕", name:"공룡 섬",     price:DECOR_PRICE.epic,  rarity:"epic",      img:"/assets/stage-bg-dino.webp", deco:["🥚","🍃","🦴","🥚","🍃"],            tint:"rgba(165,220,250,0.12)",  bakery:{ emoji:"🥚", name:"초코에그 섬", deco:["🥚","🍫","🌴"], tint:"rgba(180,120,80,0.30)", darkStage:true } },
  /* [사용자 확정 2026-08-12] 원화 탑재. 그림에 이미 들어 있는 것은 장식에서 뺀다 —
     섬·바위·야자수·폭포·모랫길·바다, 그리고 동굴 안에서 빛나는 보물상자와 오른쪽 아래 조개까지
     다 그려져 있다. 남는 건 그림에 없으면서 보물섬다운 것들:
     🗺️ 보물지도 · 🏴‍☠️ 해적기 · ⚓ 닻 · 🦀 게(모래사장에 어울리는데 그림엔 없다).
     tint 는 골드 0.30 이었는데 이 그림 위쪽은 밝은 하늘색이라 골드를 덮으면 탁해진다 →
     하늘과 같은 연한 파랑을 아주 옅게 (공룡 섬과 같은 판단).
     darkStage 도 끈다 — 위쪽이 밝은 하늘이라 무대 문구를 크림색으로 반전하면 안 읽힌다.
     원화가 없는 bakery(푸딩 섬)는 예전 그대로라 거기에만 darkStage 를 남긴다. */
  { id:"bg_star",    emoji:"🏝️", name:"보물섬",     price:DECOR_PRICE.epic,  rarity:"epic",      img:"/assets/stage-bg-island.webp", deco:["🗺️","🏴‍☠️","⚓","🦀","🗺️"],          tint:"rgba(165,220,250,0.10)",  bakery:{ emoji:"🍮", name:"푸딩 섬", deco:["🍮","🏝️","🌴"], tint:"rgba(253,224,71,0.30)", darkStage:true } },
  /* [사용자 확정 2026-08-12] 원화 탑재 (v3 — v2와 같은 구도를 더 맑게 다시 그린 판).
     아래쪽 지구의 둥근 지평선이 그대로 아이가 서는 바닥이 된다.
     이 그림은 장식으로 넣던 것을 거의 다 이미 그리고 있다 —
     🚀 로켓 · 🪐 토성 · 🌎 지구 · 🌙 달 · ⭐ 별 · 🌌 은하가 전부 화면 안에 있다.
     그래서 남길 게 없다시피 하다 → 그림에 없는 셋만 남긴다: ☄️ 혜성 · 🛸 비행접시 · 🌠 별똥별.
     (셋 다 '지나가는 것'이라 정지된 그림 위에서 움직임을 맡기에도 맞다)
     tint 는 남색 0.32 였는데 원화 자체가 이미 짙은 남보라라 같은 색을 덮으면 그림이 뭉갠다 →
     아주 옅게만 (달 지면의 연보랏빛을 살리는 정도).
     darkStage 는 그대로 켠다 — 위쪽이 짙은 밤하늘이라 응원문구는 크림색이 맞다. */
  { id:"bg_cloud",   emoji:"🚀", name:"우주 탐사",   price:DECOR_PRICE.legendary, rarity:"legendary", darkStage:true, img:"/assets/stage-bg-space.webp", deco:["☄️","🛸","🌠","☄️","🛸"],       tint:"rgba(140,150,235,0.12)",  bakery:{ emoji:"☁️", name:"솜사탕 구름", deco:["☁️","☁️","🍬"], tint:"rgba(186,230,253,0.35)" } },
];
// 베이커리 전용 배경 6슬롯 (탐험 4슬롯과 분리). deco[0]=메인(가장 자주 등장). 종류 4개↑면 무대카드 전체에 고르게 분산됨.
export const BAKERY_BGS = [
  { id:"bbg_sakura",    emoji:"🌸", name:"벚꽃 마을",         price:110,  rarity:"common",    deco:["🌸","🏡","🌷","🌿"],          tint:"rgba(251,207,232,0.42)", bakeryOnly:true },
  { id:"bbg_strawberry",emoji:"🍓", name:"딸기 농장",         price:250,  rarity:"common",    deco:["🍓","🏡","🌿","🍓"],          tint:"rgba(254,202,202,0.40)", bakeryOnly:true },
  { id:"bbg_starcandy", emoji:"🌟", name:"별사탕 왕국",       price:300,  rarity:"rare",      deco:["🌟","⭐","🍬","🍭"],          tint:"rgba(253,224,71,0.30)",  bakeryOnly:true },
  { id:"bbg_choco",     emoji:"🍫", name:"초콜릿 공장",       price:350,  rarity:"rare",      deco:["🍫","🍩","🍪","🍰"],          tint:"rgba(180,120,80,0.32)",  bakeryOnly:true },
  { id:"bbg_heaven",    emoji:"👼", name:"천상의 베이커리",   price:450,  rarity:"epic",      deco:["👼","☁️","🧁","🍰","✨"],     tint:"rgba(224,231,255,0.40)", bakeryOnly:true },
  { id:"bbg_rainbow",   emoji:"🌈", name:"무지개 케이크 왕국",price:560, rarity:"legendary", deco:["🌈","🎂","🧁","🍭","⭐"],     tint:"rgba(196,181,253,0.36)", bakeryOnly:true },
];
// 펫 스킨: 펫이 최종 진화(전설의 드래곤/유니콘) 했을 때 잠금 해제. 장착하면 펫 대신 이 동물 이모지로 보임(완성형).
// 캐릭터 스킨과 동일한 구조 — petskin:true. 탐험/베이커리 공용 이모지(동물은 두 모드 모두 자연스러움).
// [사용자 원화 2026-08-25] 6종 전부 그림을 받았다 — decorView가 베이커리로
// 넘어갈 때 img를 걸러내므로 탐험 전용, 베이커리는 이모지 그대로.
/* desc / maxMsg — 펫 스킨을 끼면 '나의 펫' 시트의 소개 문구와 맨 아래 한 줄도
   그 동물 것으로 바뀐다 (사용자 확정 2026-09-26). 예전엔 이름·그림만 바꿔서,
   유니콘을 끼고도 "전설로 남을 위대한 존재"(드래곤 5단계 설명)와
   "🏆 최종 진화 완료! 최고의 펫이에요"가 그대로 떴다.
   [베이커리] 지금은 꺼져 있다(BAKERY_ENABLED=false). 다시 켜면 이름이 달라지므로
   (불꽃 여우 → 솜사탕 여우) 그때 bakery 쪽에 desc·maxMsg 를 따로 넣어 주면 된다. */
export const DECOR_PET_SKINS = [
  { id:"pk_fox",       emoji:"🦊",   name:"불꽃 여우",     price:DECOR_PRICE.rare, rarity:"rare",      petskin:true, img:"/assets/petskin/fox.webp",
    desc:"작은 불꽃을 품은 장난꾸러기",     maxMsg:"🔥 너의 도전에 뜨거운 응원을 보내요!",       bakery:{ name:"솜사탕 여우" } },
  { id:"pk_panda",     emoji:"🐼",   name:"대나무 판다",   price:DECOR_PRICE.rare, rarity:"rare",      petskin:true, img:"/assets/petskin/panda.webp",
    desc:"대나무 숲의 느긋한 친구",         maxMsg:"🎋 천천히 가도 좋아요. 늘 함께할게요!",      bakery:{ name:"마시멜로 판다" } },
  { id:"pk_rabbit",    emoji:"🐰",   name:"질풍 토끼",     price:DECOR_PRICE.epic, rarity:"epic",      petskin:true, img:"/assets/petskin/rabbit.webp",
    desc:"바람보다 빠른 꼬마 모험가",       maxMsg:"💨 새로운 도전도 신나게 뛰어넘어요!",        bakery:{ emoji:"🐦", name:"노래하는 새" } },
  { id:"pk_butterfly", emoji:"🦋",   name:"신비한 나비",   price:DECOR_PRICE.epic, rarity:"epic",      petskin:true, img:"/assets/petskin/butterfly.webp",
    desc:"작은 날개에 담긴 신비한 빛",      maxMsg:"✨ 너의 하루에 반짝임을 더해줘요!",          bakery:{ emoji:"🐰", name:"딸기 토끼" } },
  { id:"pk_lion",      emoji:"🦁",   name:"용맹한 사자",   price:DECOR_PRICE.legendary, rarity:"legendary", petskin:true, img:"/assets/petskin/lion.webp",
    desc:"작은 몸에 담긴 커다란 용기",      maxMsg:"🛡️ 어려운 도전 앞에서도 네 곁을 지켜요!",    bakery:{ name:"꿀빛 사자" } },
  { id:"pk_dragon",    emoji:"🦄",   name:"전설의 유니콘", price:DECOR_PRICE.legendary, rarity:"legendary", petskin:true, img:"/assets/petskin/unicorn.webp",
    desc:"무지갯빛 꿈을 품은 특별한 친구",  maxMsg:"🌈 너와 함께하는 매일이 마법 같아요!",       bakery:{ emoji:"🦋", name:"반짝 나비" } },
];
// 베이커리 모드 펫 스킨 표시 순서 (탐험 순서와 분리). 가격·등급은 슬롯(탐험) 값을 그대로 따름.
// 순서: 솜사탕여우→마시멜로판다→노래하는새→반짝나비→딸기토끼→꿀빛사자
export const BAKERY_PETSKIN_ORDER = ["pk_fox","pk_panda","pk_rabbit","pk_dragon","pk_butterfly","pk_lion"];
export const DECOR_GROUPS = [
  { key:"hat",     label:"모자",     icon:"🎩", items:DECOR_HATS },
  { key:"border",  label:"테두리",   icon:"💎", items:DECOR_BORDERS },   // 상점에서 제외 (환불 계산용으로만 남김)
  { key:"bg",      label:"배경",     icon:"🌸", items:DECOR_BGS },
  { key:"petskin", label:"펫",       icon:"🐾", items:DECOR_PET_SKINS, lockUntilMaxPet:true },
];
/* ── 순수 규칙: 미션 누적 개수에 따른 보물상자 적립 계산 ──────────
   입력: 현재 아이의 treasure 상태, 이번에 보상 처리할 questKey
   출력: { next(=갱신된 treasure), earned(=이번에 받은 상자등급|null), nextCount }
        이미 보상된 questKey면 changed:false로 알려 호출부가 조기 반환하게 한다.
   적립 규칙(누적 10/30/50의 배수에서 상자 지급)을 한곳에 못박아, 화면 어디서
   호출하든 동일하게 동작하고 단독 테스트가 가능하다. */
export const TREASURE_MILESTONE = { normal:10, rare:30, legend:50 };   // [사용자 확정 2026-12-12] 8/20/32 → 10/30/50 (상자가 너무 자주 나와서)

/* ── rewardedQuestKeys 정리 (사용자 확정 2026-08-15) ──────────────────────
   이 배열은 '이미 상자를 준 미션'을 기억해 중복 지급을 막는다. 그런데 미션을
   하나 끝낼 때마다 문자열이 하나씩 영구히 쌓여, 저장 용량의 16%를 차지하며
   무한히 커졌다(아이2·학원3 기준 1년에 26만 글자).

   대신 '이 날짜 이전은 전부 처리 끝'이라는 경계선 하나(rewardedBefore)를 두고,
   경계선보다 오래된 키는 버린다. 판정은
     이미 목록에 있거나  또는  키의 날짜가 경계선보다 이전  → 이미 준 것
   이라 오래된 미션을 다시 체크해도 상자가 또 나오지 않는다(정확히 같은 동작).

   경계선이 없는 기존 사용자는 다음 미션을 끝내는 순간 자동으로 정리된다
   (별도 마이그레이션 없음, 저장 키도 그대로 v6_treasure).                  */
export const TREASURE_KEY_KEEP_DAYS = 120;
const _questKeyDate = (k) => { const m = /(\d{4}-\d{2}-\d{2})/.exec(k || ""); return m ? m[1] : null; };
const _shiftDays = (ymd, n) => {
  const [y,m,d] = String(ymd).split("-").map(Number);
  const dt = new Date(y, m-1, d + n);
  return `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,"0")}-${String(dt.getDate()).padStart(2,"0")}`;
};

/* 다음 상자까지 남은 미션 수와 그때 받을 상자 — 캐릭터 탭 보물창고 칸의 목표 문구용
   [사용자 확정 2026-11-21] (지급 규칙은 아래 computeQuestTreasure 와 같다 — 겹치면 더 좋은 상자) */
export const nextTreasureGoal = (cur) => {
  const c = Math.max(0, Math.floor(Number(cur && cur.completedQuestCount) || 0));
  const M = TREASURE_MILESTONE;
  const left = Math.min(...[M.normal, M.rare, M.legend].map(m => m - (c % m)));
  const at = c + left;
  const type = at % M.legend === 0 ? "legend" : at % M.rare === 0 ? "rare" : "normal";
  return { left, type };
};

export const computeQuestTreasure = (cur, questKey, today) => {
  const base = cur || { completedQuestCount:0, normalBox:0, rareBox:0, legendBox:0, rewardedQuestKeys:[] };
  const keys = base.rewardedQuestKeys || [];
  const qDate = _questKeyDate(questKey);
  const alreadyOld = !!(base.rewardedBefore && qDate && qDate < base.rewardedBefore);
  if (!questKey || keys.includes(questKey) || alreadyOld) {
    return { changed:false, next:base, earned:null, nextCount:Number(base.completedQuestCount||0) };
  }
  const nextCount = Number(base.completedQuestCount||0) + 1;
  let earned = null;
  if (nextCount % TREASURE_MILESTONE.legend === 0) earned = "legend";
  else if (nextCount % TREASURE_MILESTONE.rare === 0) earned = "rare";
  else if (nextCount % TREASURE_MILESTONE.normal === 0) earned = "normal";
  /* 경계선을 오늘에서 KEEP_DAYS 만큼 뒤로 잡고, 그보다 오래된 키는 버린다.
     today 를 안 넘기면(예전 호출부·테스트) 정리하지 않고 예전처럼 쌓기만 한다. */
  const cutoff = today ? _shiftDays(today, -TREASURE_KEY_KEEP_DAYS) : null;
  const merged = [...keys, questKey];
  const kept = cutoff
    ? merged.filter((k) => { const d = _questKeyDate(k); return !d || d >= cutoff; })
    : merged;
  const nextBefore = cutoff
    ? (base.rewardedBefore && base.rewardedBefore > cutoff ? base.rewardedBefore : cutoff)
    : base.rewardedBefore;

  const next = {
    ...base,
    completedQuestCount: nextCount,
    normalBox: Number(base.normalBox||0) + (earned==="normal"?1:0),
    rareBox:   Number(base.rareBox||0)   + (earned==="rare"?1:0),
    legendBox: Number(base.legendBox||0) + (earned==="legend"?1:0),
    rewardedQuestKeys: kept,
    ...(nextBefore ? { rewardedBefore: nextBefore } : {}),
  };
  return { changed:true, next, earned, nextCount };
};

export const ALL_DECOR = [...DECOR_HATS, ...DECOR_BORDERS, ...DECOR_BGS, ...BAKERY_BGS, ...DECOR_PET_SKINS];
export const getDecorById = (id) => ALL_DECOR.find(d=>d.id===id) || null;

/* ── 순수 규칙: 데코가 장착될 그룹 키 판정 ──────────────────────────
   DECOR_GROUPS에 속하면 그 그룹 key, 베이커리 전용 배경(BAKERY_BGS)은 "bg"로 간주.
   App 상태와 무관한 순수 함수라 단독 테스트·재사용 가능. */
export const getDecorGroupKey = (decorId) => {
  const grp = DECOR_GROUPS.find(g=>g.items.some(it=>it.id===decorId));
  if (grp) return grp.key;
  if (BAKERY_BGS.some(b=>b.id===decorId)) return "bg";
  return null;
};

/* ── 순수 규칙: 이 데코가 '펫 최종 진화' 잠금 대상인가 ──────────────
   [2026-09-26] 잠금 규칙이 화면(DecorShopSheet)에만 있었다. 잠긴 그룹은 카드를
   아예 안 그려서 지금은 누를 버튼이 없지만, 그건 화면 사정이다 — 화면을 고치다
   버튼이 노출되면 구매 쪽에 막을 것이 없어 그냥 사진다.
   규칙은 데이터에 두고 화면·구매 양쪽이 같은 것을 본다. */
export const decorNeedsMaxPet = (decorId) => {
  const grp = DECOR_GROUPS.find(g => g.items.some(it => it.id === decorId));
  return !!(grp && grp.lockUntilMaxPet);
};

/* ── 순수 규칙: 데코 구매 결과 계산 ────────────────────────────────
   입력: 현재 보유목록/장착맵(해당 아이분), 살 데코id
   출력: 다음 보유목록, 다음 장착맵, 장착된 그룹키
   코인 차감·토스트 같은 부수효과는 호출부(App)가 담당. 여기선 "무엇이 어떻게
   바뀌는가"라는 규칙만 한곳에 모은다. */
export const computeDecorPurchase = (ownedList = [], equippedMap = {}, decorId) => {
  const nextOwned = [...ownedList, decorId];
  const groupKey = getDecorGroupKey(decorId);
  const nextEquipped = groupKey
    ? { ...equippedMap, [groupKey]: decorId }   // 구매 즉시 자동 장착
    : equippedMap;
  return { nextOwned, nextEquipped, groupKey };
};
// 스킨에 맞춰 이름/이모지/장식 치환한 데코 객체 반환
export const decorView = (d, skin) => {
  if(!d) return d;
  if(skin==="cute" && d.bakery){
    // 원화(img)는 그 모드 전용이다 — 베이커리로 넘어올 때 탐험 그림이 딸려오면
    // '무지개 배경'인데 심해 그림이 뜬다. bakery 쪽에 img 가 있으면 그것만 쓴다.
    const { img, ...rest } = d;
    return { ...rest, ...d.bakery };
  }
  return d;
};

// ── 모드별 용어(재화·아이콘) ─────────────────────────────
// 탐험: ⭐ 점수 / 💎 코인 / 🎁 보물상자
// 베이커리: ⭐ 점수 / 🍪 쿠키 / 🎀 디저트상자 / 🎁 디저트 보관함
/* [사용자 확정 2026-08-16] 'XP'(탐험) · '경험치'(베이커리) 를 '점수' 로 통일했다 —
   영어 약자는 아이 어머니에게 바로 읽히지 않는다.
   xp     : 이름으로 쓸 때   → "누적 점수", "점수 통장", "수동 점수 조정"
   xpUnit : 숫자 뒤 단위     → "+10점", "50점 남음"   (숫자와 붙여 쓴다)
   둘을 나눈 이유: 하나로 두면 "+10 점수" 나 "누적 점" 중 하나가 반드시 어색해진다. */
export const TERMS = {
  dungeon: {
    xp:"점수", xpUnit:"점", xpEmoji:"⭐",
    coin:"코인", coinEmoji:"💎",
    box:"보물상자", boxEmoji:"🎁",
    book:"보물창고", bookEmoji:"🎁",
  },
  cute: {
    xp:"점수", xpUnit:"점", xpEmoji:"⭐",
    coin:"쿠키", coinEmoji:"🍪",
    box:"디저트상자", boxEmoji:"🎀",
    book:"디저트 보관함", bookEmoji:"🧁",
  },
};
export const getTerms = (skin) => TERMS[skin] || TERMS.dungeon;

/* ── 보호자 호칭 (엄마/아빠) ─────────────────────────────────────────
   [사용자 확정 2026-09-28] 처음 시작할 때(온보딩) 엄마/아빠를 고르게 하고,
   고른 쪽으로 엄마용 화면 곳곳의 '엄마' 글자를 바꾼다. 저장 키는 v6_parent_gender
   (새 키 — 기존 저장에는 없던 값이라 안 읽히면 기본값 mom 으로 시작한다).
   우측 상단 뱃지는 글자가 박힌 그림 자체가 둘이다 — btn-parent.webp(엄마모드) /
   btn-parent-dad.webp(아빠모드). App.jsx 헤더 버튼에서 parentGender 로 고른다. */
export const PARENT_TERMS = {
  mom: { role:"엄마", roleMode:"엄마모드", chip:"엄마용", emoji:"👩" },
  dad: { role:"아빠", roleMode:"아빠모드", chip:"아빠용", emoji:"👨" },
};
export const getParentTerms = (role) => PARENT_TERMS[role] || PARENT_TERMS.mom;

/* 공휴일 표는 src/data/holidays.js 로 옮겼다 (2025~2036, 12년치).
   여기서 다시 내보내는 이유 — 이미 여러 화면이 characters.js 에서 가져다 쓰고 있어서
   불러오는 쪽을 안 건드리려고. 새 코드는 holidays.js 에서 바로 가져다 쓰면 된다. */
export { HOLIDAYS, getHolidayName } from "./holidays.js";

