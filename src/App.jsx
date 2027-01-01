import { CLOSE_BTN, DAYS, FS, FW, RAD, CTRL_H, DAY_COLORS, GENDER_THEME, CHILD_THEME_COLORS, C, mixWhite, mixBlack, headerTone, bandTone, softTint, dungeonTone, KID_PAPER, mixHex, makeThemeColors, SHADOW, SHADOW_PM, CHARACTER_CARD, GAME_MODAL_STYLE, PALETTE, parentTheme, DEFAULT_HOMEWORK_SCORE, MISSION_COIN_MAX, MANUAL_COIN_MAX, REWARD_POINT_MIN, EXTRA_QUEST_ID, EXTRA_QUEST_ICON, DEV_PIN, QUEST_COIN_MUL, RECOVERY_QUESTIONS, PREMIUM_ENABLED, FOUNDING_USER_IS_PREMIUM, FREE_THEME_COUNT, CAMP_SHEET, SUB_LABEL } from "./data/tokens.js";
import { DEFAULT_LEVELS, levelView, SKINS, DEFAULT_SKIN, BAKERY_ENABLED, getSkin, getAcademyTheme, IslandMap, ACADEMY_KINDS, ACADEMY_KIND_CUSTOM, getAcademyKind, guessAcademyKind, kindImgSrc, CHARACTER_EVOLUTIONS, PET_STAGES, PET_STAGE_IMG, PET_STREAK_STAGES, petStageForStreak, nextPetStreakGoal, EVOLUTION_MESSAGES, BAKERY_EVOLUTIONS, evoView, petView, evoMsgView } from "./data/gameData.jsx";
import { ADV_CHAR_STAGE_OF, ADV_CHAR_SIZE, AVATAR_HOME_SIZE, BAKERY_CHAR_SIZE, ADV_STAGE_BG_OF, ADV_STAGE_BG_ALL, DECOR_STAGE_BG_ALL, ADV_CHAR_IMG, BAKERY_CHAR_IMG, ADV_SIT_IMG, ADV_SIT_EMPTY_H, LEVEL_UP_REWARDS, LEVEL_DESCRIPTION, REWARD_GRADES, getRewardGrade, DEFAULT_REWARDS, REWARD_SETS_BY_AGE, getRewardsByAge, getBoxInfo, getRandomTreasureCoin, UI_TEXT, LEGENDARY_TITLES, TITLE_RARITY, DEFAULT_TITLES, titleView, DECOR_RARITY, BAKERY_HAT_ORDER, BAKERY_HAT_PRICE, BAKERY_HAT_RARITY, BAKERY_BGS, BAKERY_PETSKIN_ORDER, DECOR_GROUPS, TREASURE_MILESTONE, computeQuestTreasure, nextTreasureGoal, getDecorById, computeDecorPurchase, decorNeedsMaxPet, decorView, getTerms, getParentTerms, getHolidayName, fixRewardTitles } from "./data/characters.js";
import { openDatePicker, HIDDEN_DATE_INPUT, IS_IOS } from "./utils/datePicker.js";
import "./styles/parentTypography.css";   // 엄마 모드 글씨 (2026-12-05) — .pm-type 안에서만
import "./styles/kidTypography.css";      // 아이 모드 글씨·터치 영역 (2026-12-07) — .km-type 안에서만
import { TODAY, refreshToday, parseLocal, toStr, fmt, addDays, todayDN, getCalDays, getDN, newId, save, load, setSaveErrorHandler, clearAllStorage, smsLink, copyText, DEFAULT_CHILDREN } from "./utils/dates.js";
import { useSyncState } from "./utils/useSyncState.js";
import useFamilySync, { FAMILY_ACCESS_KEY } from "./utils/useFamilySync.js";
import { FULL_ACCESS, canOpenTab, dayAllowed } from "./data/familyRoles.js";
import { FAMILY_ID_KEY, FAMILY_CODE_KEY, FAMILY_NICK_KEY, FAMILY_PENDING_KEY } from "./utils/familySync.js";
import { loadOrMigrateDaily, saveDailyShards, dirtyMonths } from "./utils/dailyStore.js";
import { buildSampleData, SAMPLE_TMPL, EMPTY_AC, EMPTY_ABS, makeupTimeText, hasClassOnDay, getScheduleForDay, getClassTime, getClassDuration, getSchedules, getShuttleText, getShuttleArrive, parseShuttle, joinShuttle, getRemainLabel, toKoreanTime, getDayPlan, feeDueDay, acActiveOn, acOnDate, acsOnDate, SCHED_FIELDS } from "./data/sampleData.js";
import { CharacterSectionHeader, GameModalHeader, GameModalButton, KidCoachmark } from "./components/helpers.jsx";
import { ModeSelect, OnboardingFlow } from "./components/Onboarding.jsx";
import FamilyStartScreen from "./components/FamilyStartScreen.jsx";
import FamilyNoKidsScreen from "./components/FamilyNoKidsScreen.jsx";
import ParentGuide from "./components/parent/ParentGuide.jsx";
import AvatarViewer from "./components/AvatarViewer.jsx";
import EquipmentShop from "./components/EquipmentShop.jsx";
import AvatarResetModal from "./components/AvatarResetModal.jsx";
import RewardTab from "./components/parent/RewardTab.jsx";
import EtcTab from "./components/parent/EtcTab.jsx";
import { KEEP_MONTHS_MEMO_VAC_ABS, retentionCutoff, pruneMemoList, pruneDayMemos, pruneVacations, pruneAbsences } from "./data/retention.js";
import NavOrderSheet, { NavOrderHint } from "./components/parent/NavOrderSheet.jsx";
import { NAV_ORDER_KEY, NAV_HINT_KEY, NAV_MID_DEFAULT, NAV_HINT_MIN_VISITS, normalizeNavOrder, isDefaultNavOrder, fullNavOrder } from "./data/navOrder.js";
import TimeField from "./components/parent/TimeField.jsx";
import AcAccordion from "./components/parent/AcAccordion.jsx";
import AbsenceTab from "./components/parent/AbsenceTab.jsx";
import { CHILD_NAME_MAX, ACADEMY_NAME_MAX, MISSION_TEXT_MAX, REWARD_TITLE_MAX } from "./data/inputLimits.js";
import DayItemsSheet from "./components/parent/DayItemsSheet.jsx";
import HomeMemoPopup from "./components/parent/HomeMemoPopup.jsx";
import AcademyManageTab from "./components/parent/AcademyManageTab.jsx";
import ManageItemModal from "./components/parent/ManageItemModal.jsx";
import MissionSupplyManage from "./components/parent/MissionSupplyManage.jsx";
import SegmentTabs from "./components/parent/SegmentTabs.jsx";
import SmsTemplateList from "./components/parent/SmsTemplateList.jsx";
import RepeatMissionSheet, { RepeatMissionChips } from "./components/parent/RepeatMissionSheet.jsx";
import DiscoveryBook from "./components/DiscoveryBook.jsx";
import { REPEAT_MISSION_KEY, REPEAT_MISSION_MAX, getRepeatList, normalizeRepeat, addRepeatMission, editRepeatMission,
         removeRepeatMission, applyRepeatToEntry, isRepeatInEntry } from "./data/repeatMissions.js";
import { DISCOVERY_KEY, DISCOVERIES, recordDiscovery, getDiscoveryOn, getDiscovery, getTodayHint, getCollectedCount, rollEvent, DISCO_EVENTS, rollMapAnimals, rollRainbow, rollSparkT } from "./data/discoveries.js";
import HomeSheet from "./components/HomeSheet.jsx";
import ParentNav, { PARENT_NAV_H } from "./components/parent/ParentNav.jsx";
import AcademyKindPicker from "./components/parent/AcademyKindPicker.jsx";
import FeePaySheet, { payMethodLabel } from "./components/parent/FeePaySheet.jsx";
import ChildFace from "./components/parent/ChildFace.jsx";
import CoinStepper from "./components/parent/CoinStepper.jsx";
import ChildSwitchSheet from "./components/parent/ChildSwitchSheet.jsx";
import MonthFeeSheet from "./components/parent/MonthFeeSheet.jsx";
import VacOverlapSheet from "./components/parent/VacOverlapSheet.jsx";
import { isLongVacKind, gaehakOf, daysBetween, GAEHAK_NOTICE_DAYS, VAC_OVERLAP_SEEN_KEY } from "./data/longVacation.js";
import { FEE_TYPES, feeTypeOf, monthFeeOf, monthKey, countClassesInMonth, classDaysOf, hasFeeSetup, feeLabel, feeActiveIn } from "./data/feeCalc.js";
import ResetAllConfirmModal from "./components/parent/ResetAllConfirmModal.jsx";
import PhotoCropSheet from "./components/parent/PhotoCropSheet.jsx";
import CareIcon from "./components/parent/CareIcons.jsx";
import EmojiIcon, { EmojiText } from "./components/EmojiIcon.jsx";
import { REWARD_EMOJI } from "./data/rewardEmoji.js";
import SectionHead from "./components/parent/SectionHead.jsx";
import XpAdjustCard from "./components/parent/XpAdjustCard.jsx";
import MissionOverview from "./components/parent/MissionOverview.jsx";
import { ManageMenuButton } from "./components/parent/CalendarDaySummary.jsx";
import CalendarTab from "./components/parent/CalendarTab.jsx";
import ParentHomeTab from "./components/parent/ParentHomeTab.jsx";
import FeeTab from "./components/parent/FeeTab.jsx";
import RewardApprovals from "./components/parent/RewardApprovals.jsx";
import AdventureMap from "./components/AdventureMap.jsx";
import { getMapWalker } from "./data/mapWalkers.js";
import ExpeditionTrack from "./components/ExpeditionTrack.jsx";
import DevToolsPanel from "./components/DevToolsPanel.jsx";
import DevExpeditionPreview from "./components/DevExpeditionPreview.jsx";
import { SupplyCheckModal, MissionCheckModal, RewardApproveModal } from "./components/parent/TodayCareModals.jsx";
import { isNativeApp, shareBackupFile, saveBackupToDevice, installBackButton } from "./utils/native.js";
import { playSfx, setSfxEnabled } from "./utils/sfx.js";
import CharacterGrid from "./components/camp/CharacterGrid.jsx";
import LevelSheet from "./components/camp/LevelSheet.jsx";
import DecorShopSheet, { DecorGroup } from "./components/camp/DecorShopSheet.jsx";
import StreakShieldCard from "./components/camp/StreakShieldCard.jsx";
import StreakSheet from "./components/camp/StreakSheet.jsx";
import TitleSheet from "./components/camp/TitleSheet.jsx";
import HistorySheet from "./components/camp/HistorySheet.jsx";
import PetSheet from "./components/camp/PetSheet.jsx";
import TreasureSheet from "./components/camp/TreasureSheet.jsx";
import BankSheet from "./components/camp/BankSheet.jsx";
import { BANK_KEY, BANK_MAX_SLOTS, BANK_MAX_AMOUNT, BANK_MIN_AMOUNT, getBankProduct, bankInterest, depositInterest, bankAddDays, getChildBank, emptyBank, bankClockBack, bankTotal, bankMaturedCount, josa } from "./data/bank.js";
import ItemShopSheet from "./components/camp/ItemShopSheet.jsx";
import HeroStage from "./components/HeroStage.jsx";
import AdventureJournalCard from "./components/AdventureJournalCard.jsx";
import AdventureSpotPicker from "./components/AdventureSpotPicker.jsx";
import DiscoveryMemo from "./components/DiscoveryMemo.jsx";
import DiscoveryIcon from "./components/DiscoveryIcon.jsx";
import PageFlip from "./components/PageFlip.jsx";
import KidGuide from "./components/KidGuide.jsx";
import KidTour from "./components/KidTour.jsx";
import { GameEventModal, TreasureResultModal, QuestFailModal, PastQuestModal, TreasureOpeningOverlay } from "./components/KidGameModals.jsx";
import { SAMPLE_CHILD_ID, SAMPLE_HINT_KEY, isSampleChild, buildSampleChild } from "./data/sampleChild.js";
import { DAY_MOOD_KEY, DAY_MOOD_SKIP, DAY_MOOD_DELAY_MS } from "./data/dayMood.js";
import { MIND_CHARGE_SEEN_KEY, WEEKLY_REPORT_SEEN_KEY, REPORT_AUTO_DAY, REPORT_AUTO_HOUR, POPUP_DELAY_MS, needMindCharge, pickMindLine, computeWeeklyReport, weekMonday } from "./data/weeklyReport.js";
import MindChargeModal from "./components/MindChargeModal.jsx";
import WeeklyReportModal from "./components/WeeklyReportModal.jsx";
import { computeGreetMetrics, pickGreet, GREET_FONT_MAX, GREET_FONT_MIN, GREET_FONT_3LINE } from "./data/greetPick.js";
import DayMoodModal from "./components/DayMoodModal.jsx";
import { STREAK_SHIELD_KEY, STREAK_SHIELD_PRICE, normShield, initialShield, useOwnedShield, countStreak, applyAutoShield, answerShieldAsk, findRecoverableMiss, applyShieldPurchase, shieldAskOk } from "./data/streakShield.js";
import {
  AVATAR_OWNED_KEY, AVATAR_EQUIPPED_KEY, CHAR_DISPLAY_MODE_KEY,
  LEGACY_AVATAR_OWNED_KEY, computeAvatarMigration,
  CHAR_DISPLAY_GROWTH, CHAR_DISPLAY_AVATAR, DEFAULT_CHAR_DISPLAY_MODE,
  getDefaultEquipped, computeAvatarPurchase, computeAvatarEquipToggle,
  computeCharDisplayToggle, normalizeOwned, normalizeEquipped, getAvatarItem,
  AVATAR_RESET_KEY, computeAvatarRefund, getRefundInfo, itemLabel, itemEmoji, GROWTH_GEAR,
  GROWTH_GEAR_KEY, computeGrowthGrant, isGrowthGear, getGrowthGearLevel, growthStageOfLevel, computeWearItems, GROWTH_REFUND_KEY, computeGrowthRefund,
  shopNewBaseline, getNewShopItemIds,
} from "./data/avatarEquipment.js";

import { Fragment, useState, useEffect, useRef, useMemo } from "react";
/* ════════════════════════════════════════════════════════════════════════
   개발자 도구 플래그
   ────────────────────────────────────────────────────────────────────────
   DEV_MODE = true  → 설정에 개발용 치트 패널 노출(XP/코인/상자 무한 지급,
                      테스트 데이터 생성 등). 개발·디버깅 중에만 켠다.
   DEV_MODE = false → 치트 패널 숨김 + 치트 함수 진입 차단(이중 방어).
                      ※ 배포 시 반드시 false 로 둘 것.
   주의: 정식 "위험구역" 초기화(resetGameData/resetAllAppData)는 사용자 기능이라
        이 플래그와 무관하게 항상 동작한다.
   ════════════════════════════════════════════════════════════════════════ */
const DEV_MODE = true; // ★ 2026-11-17 사용자 요청으로 다시 켬. 출시용 AAB 전엔 반드시 false (tools/update-harang-app.ps1 가 앱 폴더에서 끌지 묻는다) — 끄기 전 사용자 확인

/* 미션 보상의 코인 — XP(=point)는 그대로 두고 코인만 QUEST_COIN_MUL 배 (tokens.js 주석 참고).
   지급하는 곳과 "💎 +N 코인"이라고 보여 주는 곳이 반드시 같은 값을 써야 해서 함수로 뺐다.
   [주의] 미션 체크를 풀면 음수로 들어온다. 부호를 떼고 반올림한 뒤 다시 붙이지 않으면
   JS 반올림이 -7.5 → -7, +7.5 → +8 로 어긋나 껐다 켰다 할 때마다 코인이 1씩 샌다. */
const questCoin = (p) => Math.sign(Number(p||0)) * Math.round(Math.abs(Number(p||0)) * QUEST_COIN_MUL);

/* ════════════════════════════════════════════════════════════════════════
   SECTION 10. STATE LAYER (도메인별 초기값)

   목적: App()의 useState 초기값을 도메인별 객체(initX)로 묶어 한곳에서 관리한다.
         각 필드는 App 안에서 useState(initX.field) 형태로 개별 상태가 된다.
   원칙:
     - 저장 키(v6_*)·백업 포맷은 절대 바꾸지 않는다 (기존 데이터 호환).
     - 초기값만 여기 모으고, 실제 로드된 값은 App 초기화 effect에서 setXxx로 주입.

   설계 메모: 과거 9개 useReducer로 묶었으나, "한 사건→여러 도메인 변경"
   핸들러가 소수(8개)뿐이라 reducer의 이점 없이 보일러플레이트만 늘어
   useState로 환원했다. 복합 게임 로직(보물상자·구매·레벨업 등)은 reducer가
   아니라 App 밖 순수 함수(applyXxx)로 분리해 일관성·테스트성을 확보한다.
   ════════════════════════════════════════════════════════════════════════ */

// ── 도메인별 초기값 ───────────────────────────────────────────────
const initChildren = {
  children: DEFAULT_CHILDREN,
  childId: "child_1",
  skinByChild: {},
  lastLevelByChild: {},
  childForm: { name:"", gender:"boy", theme:CHILD_THEME_COLORS[0], rewardAge:"kid", photo:"" },
  editingChild: null,
  showChildMgr: false,
};
const initAcademy = {
  academies: {}, absences: {}, paidStatus: {}, vacations: {},
  newAc: EMPTY_AC, editTarget: null,
  supplyInput: "", showAcMore: false,
  vacForm: { academyId:"", start:"", end:"" }, showVacModal: null,
};
const initDaily = {
  dailyData: {}, baseSeededKeys: {},
  dailyHwInput: "", dailySupInput: "", dailyTodoInput: "",
  dailyHwPoint: DEFAULT_HOMEWORK_SCORE, dailyTodoPoint: DEFAULT_HOMEWORK_SCORE,
  showDailyModal: null, showPastMissionModal: null,
};
const initReward = {
  scoreData: {}, rewardData: {}, rewardRequests: {},
  rewardForm: { title:"", point:300, emoji:"🎁", grade:"common" },
  editingRewardId: null, showRewardModal: false,
  openRewardId: null, openRewardShop: false,
  xpAdjustInput: "", xpAdjustLabel: "", xpAdjustSign: "+",
};
const initProgress = {
  petData: {},
  selectedTitles: {}, seenTitles: {}, earnedTitleIds: {}, specialTitles: {},
  treasureData: {},
  ownedDecor: {}, equippedDecor: {}, decorPrices: {},
  unlockedBadgeIds: [], bestStreakData: {},
};
const initSms = {
  templates: SAMPLE_TMPL, editTmpl: { title:"", body:"" },
  smsDraft: "", showSmsModal: null, openSmsManage: false, showTmplEdit: null,
};
const initAuth = {
  appMode: "child",
  parentGender: "mom",   // 온보딩에서 고른 값 (mom|dad) — 새 키(v6_parent_gender), 기본 mom
  parentPin: "1234", pinInput: "",
  oldPinInput: "", newPinInput: "", newPinConfirm: "", showPinChangeModal: false,
  recoveryQuestion: "", recoveryAnswer: "", // 비밀번호 복구용 질문/답
  newRecoveryQ: "", newRecoveryA: "", // 비번 변경 모달 입력값
  showRecoveryModal: false, recoveryAnswerInput: "", // 복구(찾기) 모달
  showRecoverySetupModal: false, setupRecoveryQ: "", setupRecoveryA: "", // 복구질문 설정/변경 모달
  setupVerifyInput: "", setupVerifyBy: "answer", // 복구질문 바꾸기 전 본인 확인 (answer: 지금 복구 답 · pin: 지금 비밀번호)
  showResetPinModal: false, resetNewPin: "", resetNewPinConfirm: "", // 복구 성공 후 새 PIN만 설정
  isPaidPremium: false, installInfo: null,
};
const initOnboarding = {
  showOnboarding: false, showCoachmark: false, showKidCoachmark: false, showModeSelect: false,
  firstTipPending: false, firstTipSeen: false,
  pinHintSeen: false,
  sfxOn: true,   // 효과음 켜기/끄기 — 새 키 v6_sfx_on (사용자 확정 2026-11-18, 기본 켜짐)
};
/* '더보기' 안에 묶인 화면들 (사용자 확정 2026-08-09: 하단 메뉴 5칸으로 줄이면서 통합) */
/* [사용자 확정 2026-08-19] 달력을 '더보기' 밖으로 꺼내 미션 옆 칸으로 올렸다.
   학원 칸이 빠지면서 아래 바에 자리가 하나 남아 있었다.
   남은 셋은 학원비 → 결석·보충 → 기타 순서 그대로 둔다. */
/* [사용자 확정 2026-10-02] 기타를 하단 칸으로 꺼내고 달력을 더보기 안으로 넣었다 */
// [사용자 확정 2026-11-23] '학원비'는 홈 '전체 학원' 아래로 합쳐서 여기서 뺐다
const MORE_TABS = [{ k:"calendar", l:"달력" }, { k:"absence", l:"결석·보충" }];
const isMoreTab = (t) => MORE_TABS.some(m => m.k === t);

/* 엄마용을 되살려 주는 시간 (사용자 요청: '잠깐' 다른 앱 갔다 온 경우).
   이보다 오래 지났으면 PIN을 다시 받도록 아이용으로 시작한다. */
const PARENT_RESUME_MS = 3 * 60 * 1000;

/* [사용자 확정 2026-12-03] 코인은 마이너스(빚)가 될 수 있다 — 미션 체크를 받아 코인을 다 쓴 뒤 체크를 풀면
   예전엔 0에서 멈춰 쓴 만큼이 공짜가 됐다. 이제 체크를 풀면 그만큼 마이너스로 내려가고(undoQuestReward),
   그 뒤 받는 코인은 빚부터 갚는다(−15 + 10 = −5). 쓰는 쪽(구매·저금)은 예전처럼 0 아래로 안 내려간다 —
   어차피 '가진 코인 ≥ 가격' 검사가 먼저 막으니 마이너스일 때는 아무것도 살 수 없다. */
const addCoinKeepDebt = (cur, delta) => {
  const c = Number(cur) || 0, d = Number(delta) || 0;
  return d >= 0 ? c + d : Math.max(Math.min(c, 0), c + d);
};
/* 수업 한 번의 최대 길이(분) — 2026-12-03 A8 */
const MAX_CLASS_MIN = 720;   /* [사용자 요청 2026-12-15] 종일반을 위해 10시간 → 12시간 */
/* [사용자 요청 2026-12-15] 학원 창 시작~종료 시간 입력 — 저장은 그대로 time + duration(분).
   종료 시간은 화면에서만 계산해 보여 주고, 고치면 duration 으로 바꿔 저장한다. */
const hmToMin = (t) => { const m=/^(\d{1,2}):(\d{2})$/.exec(t||""); return m?Number(m[1])*60+Number(m[2]):null; };
const minToHm = (n) => { const t=((n%1440)+1440)%1440; return `${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`; };
const endOfClass = (time, dur) => { const s=hmToMin(time); return s==null||!(Number(dur)>0) ? "" : minToHm(s+Number(dur)); };
/* '으로/로' — 받침이 없거나 ㄹ 받침이면 '로' ('수학'으로, '미술'로, '영어'로) — 2026-12-03 A14 */
const roJosa = (w) => {
  const ch = String(w || "").trim().slice(-1), code = ch.charCodeAt(0) - 0xAC00;
  if (!(code >= 0 && code <= 11171)) return "(으)로";
  const jong = code % 28;
  return jong === 0 || jong === 8 ? "로" : "으로";
};
/* '을/를' — 받침이 있으면 '을' */
const eulJosa = (w) => {
  const code = String(w || "").trim().slice(-1).charCodeAt(0) - 0xAC00;
  if (!(code >= 0 && code <= 11171)) return "을(를)";
  return code % 28 === 0 ? "를" : "을";
};
const initUi = {
  childTab: "area",
  showChildRewards: false,
  showChildXP: false,
  showParentTodayQuest: false,
  /* [사용자 확정 2026-08-16] '보상 관리'는 접히지 않는 자리가 됐다 —
     늘 펼쳐 두므로 여닫는 상태값 자체가 없어졌다. */
  showParentXpAdjust: false,
  openTitle: false,
  openLevel: false,
  openTreasure: false,
  openPet: false,
  openHistory: false,
  openStreak: false,
  pastQuestBlockModal: null,
  questResultModal: null,
  charCheer: null,
  treasureModal: null,
  openingTreasure: false,
  showSettingsModal: false,
  showDevTools: false,
  showAcademyCopyModal: false,
  copySourceChildId: "",
  copySelectedAcademyIds: [],
  eventModal: null,
  eventQueue: [],
  childDate: TODAY,
  showDecorShop: false,
  tab: "home",
  dayMemos: {},
  feeMonth: (new Date().getMonth()+1),
  calDate: (new Date()),
  calSelDate: null,
  homeDate: TODAY,
  showAddAcModal: false,
  showDetailModal: null,
  showAbsModal: false,
  newAbs: {...EMPTY_ABS},   // getter(date)를 지금 값으로 펼쳐 담는다 — 원본은 공유하지 않는다
  toast: "",
};




/* ════════════════════════════════════════════════════════════════════════
   SECTION 11. App() — 메인 컴포넌트
   ════════════════════════════════════════════════════════════════════════ */

export default function App() {
  const [loaded,setLoaded] = useState(false);
  /* [사용자 요청 2026-12-08] 가족 초대 링크(?join=123456) — 처음 켤 때 한 번 읽고 주소창에서 지운다(새로고침해도 다시 안 뜨게).
     저장하지 않는 화면 상태다. 실제 연결 창은 설정 탭의 가족 공유 카드가 띄운다. */
  const [pendingJoinCode,setPendingJoinCode] = useState(()=>{
    try{
      const j=new URLSearchParams(window.location.search).get("join");
      if(j&&/^\d{6}$/.test(j)){ window.history.replaceState({}, "", window.location.pathname); return j; }
    }catch(e){ /* 주소를 못 읽는 환경 */ }
    return "";
  });
  // 내 캐릭터 탭 섹션 열림/닫힘
  // ── 꾸미기(데코) 시스템 ──
  // (꾸미기 가격관리 섹션 제거됨 — 카탈로그 기본가로 자동 운영)

  // 아이 목록 상태
  // 현재 선택된 아이의 스킨 (아이별로 다름). 미설정이면 기본 스킨.
  // ── 도메인 A: children (아이 목록/선택/스킨/폼) ─────────────────────
  const [children,         setChildren]         = useState(initChildren.children);
  const [childId,          setChildId]          = useState(initChildren.childId);
  const [skinByChild,      setSkinByChild]      = useState(initChildren.skinByChild);
  /* 레벨업 판정 기준선은 거울(lastLevelRef)에서 읽는다 — 같은 틱에 두 번 들어와도 두 번째가 첫 번째 결과를 본다 (QA② 2026-12-10) */
  const [lastLevelByChild, setLastLevelByChild, lastLevelRef] = useSyncState(initChildren.lastLevelByChild);
  const [childForm,        setChildForm]        = useState(initChildren.childForm);
  const [editingChild,     setEditingChild]     = useState(initChildren.editingChild);
  const [showChildMgr,     setShowChildMgr]     = useState(initChildren.showChildMgr);

  // ── 도메인 B: academy (학원/결석/결제/휴원/폼) ─────────────────────
  const [academies,   setAcademies]   = useState(initAcademy.academies);
  const [absences,    setAbsences]    = useState(initAcademy.absences);
  const [paidStatus,  setPaidStatus]  = useState(initAcademy.paidStatus);
  const [vacations,   setVacations]   = useState(initAcademy.vacations);
  const [newAc,       setNewAc]       = useState(initAcademy.newAc);
  const [editTarget,  setEditTarget]  = useState(initAcademy.editTarget);
  const [supplyInput, setSupplyInput] = useState(initAcademy.supplyInput);
  /* [사용자 확정 2026-11-21] 학원 수정 창 안 준비물 칸 — '항상' 버튼(기본 꺼짐)을 켜고 추가하면 항상 챙길 준비물,
     끄고 추가하면 그날(홈에서 보던 날짜) 준비물. 저장(수정 완료)을 눌러야 반영된다. */
  const [acSupAlways, setAcSupAlways] = useState(false);
  const [acDaySup,    setAcDaySup]    = useState([]);
  const [daySupplyEdit, setDaySupplyEdit] = useState(null);
  const [dayMissionEdit, setDayMissionEdit] = useState(null);   // 홈 [미션 수정] 시트 {acId,date} (2026-11-30)
  const [showTmplManager, setShowTmplManager] = useState(false);   // 문자 창의 '템플릿 관리' 팝업 (2026-11-22)   // 홈 오늘 학원 카드의 [준비물 수정] {acId,date} (2026-11-22)
  const [showAcMore,  setShowAcMore]  = useState(initAcademy.showAcMore);
  const [acSecFee,    setAcSecFee]    = useState(false); // 상세: 학원비·납부
  const [acSecInfo,   setAcSecInfo]   = useState(false); // 상세: 학원정보
  const [acSecMemo,   setAcSecMemo]   = useState(false); // 상세: 메모
  const [acSecSup,    setAcSecSup]    = useState(false); // 추가 정보: 준비물 (화면 상태만, 2026-12-07)
  const [acSecShuttle,setAcSecShuttle]= useState(false); // 추가 정보: 셔틀버스 (화면 상태만, 2026-12-07)
  const [acSecEnrolled, setAcSecEnrolled] = useState(false); // 추가 정보: 학원 등록월 (화면 상태만, 2026-12-08)
  const [acMoreOpen, setAcMoreOpen] = useState(false);       // 학원 창 '추가 정보 (선택)' 펼침 — 접으면 내용 있는 줄만 (화면 상태만, 2026-12-08)
  const [acGuideDaysOk, setAcGuideDaysOk] = useState(false); // 첫 가이드 학원 추가 창: 요일을 '다 골랐어요'로 넘겼는지 (화면 상태만, 2026-12-09)
  const [acGuideTimeOk, setAcGuideTimeOk] = useState(false); // 첫 가이드 학원 추가 창: 시간 단계를 넘겼는지 (화면 상태만, 2026-12-08)
  const [vacForm,     setVacForm]     = useState(initAcademy.vacForm);
  const [showVacModal,setShowVacModal]= useState(initAcademy.showVacModal);

  // ── 도메인 C: daily (일별 숙제/준비물/할일 + 입력) ────────────────
  /* 연타 안전 — 판단용 읽기는 dailyRef 로 한다 (utils/useSyncState.js 주석 참고) */
  const [dailyData,           setDailyData, dailyRef] = useSyncState(initDaily.dailyData);
  const lastSavedDailyRef=useRef(null);   // 마지막으로 저장한 일별 데이터 — 바뀐 달만 골라내는 기준
  const [baseSeededKeys,      setBaseSeededKeys]      = useState(initDaily.baseSeededKeys);
  const [dailyHwInput,        setDailyHwInput]        = useState(initDaily.dailyHwInput);
  const [dailySupInput,       setDailySupInput]       = useState(initDaily.dailySupInput);
  const [dailyTodoInput,      setDailyTodoInput]      = useState(initDaily.dailyTodoInput);
  const [editingDailyItem,    setEditingDailyItem]    = useState(null); // {kind:'hw'|'todo', id} 수정 중인 미션
  const [editingDailyText,    setEditingDailyText]    = useState("");   // 수정 중 텍스트
  const [editingDailyPoint,   setEditingDailyPoint]   = useState("");   // 수정 중 점수(보상탭에서만)
  const [dailyHwPoint,        setDailyHwPoint]        = useState(initDaily.dailyHwPoint);
  const [dailyTodoPoint,      setDailyTodoPoint]      = useState(initDaily.dailyTodoPoint);
  const [showDailyModal,      setShowDailyModal]      = useState(initDaily.showDailyModal);
  /* 미션 창에서 실제로 바꾼 것이 있나 — 창을 열 때 false, 미션·준비물·반복을 넣거나 고치면 true (2026-11-26) */
  const dailyDirtyRef=useRef(false);
  const dailyOpenRef=useRef(false);
  useEffect(()=>{ const open=!!showDailyModal; if(open&&!dailyOpenRef.current) dailyDirtyRef.current=false; dailyOpenRef.current=open; },[showDailyModal]);
  const [dailyKind,          setDailyKind]           = useState("hw");
  /* [사용자 확정 2026-11-22] 미션 반복 설정 — 새 키 v6_mission_rules (기존 미션 저장은 그대로).
     missionRules[아이id] = [{id, acId, text, point, type:"class"|"daily"|"days", days:["월",…], start:"YYYY-MM-DD"}]
     반복 미션은 그 날짜를 볼 때 그날 미션 칸(일별 기록)에 한 번 만들어 넣는다(ruleId 표시).
     그날 지운 반복 미션은 entry.skipRules 에 적어 다시 안 만든다. '한 번'은 규칙 없이 그날만. */
  const [missionRules,       setMissionRules]        = useState({});
  /* [사용자 확정 2026-11-30] 요일 반복 준비물 — 새 키 v6_supply_rules = { [아이id]: [{id, acId, text, days:["월",…], start}] }
     '학원 가는 날마다' 준비물은 예전대로 학원의 baseSupplies(항상). 요일 규칙은 보는 날짜에 그날 준비물로 넣는다
     (반복 미션과 같은 방식) — entry.supRuleMap = {규칙id: 넣은 이름} 으로 한 번만 넣고, 그날 지우면 다시 안 넣는다. */
  const [supplyRules,        setSupplyRules, supplyRulesRef] = useSyncState({});
  const [manageItem,         setManageItem]          = useState(null);   // 미션·준비물 관리 탭 추가·수정 창
  /* [사용자 확정 2026-11-27] 날짜 메모 여러 개 + 반복 — 새 키 v6_memos (옛 v6_dm 은 그대로 두고 읽기 폴백).
     memoList[아이id] = [{id, text, date:"YYYY-MM-DD", repeat:"none"|"weekly"|"monthly", skip:["YYYY-MM-DD",…]}]
       · weekly  : date 부터 같은 요일마다 / monthly : date 부터 매월 같은 날
       · skip    : 반복 메모를 '이 날짜만 삭제'한 날
     옛 메모(dayMemos[mKey], 날짜당 글 하나)는 그 날짜의 첫 메모로 함께 보여 주고,
     고치면 그때 이 목록으로 옮긴다(옛 키의 저장 방식은 건드리지 않는다). */
  const [memoList,           setMemoList]            = useState({});
  /* [사용자 확정 2026-12-27] 캘린더 ＋ 로 넣는 '일정' — 메모와 따로. 새 키 v6_events (모양은 메모와 같다 + color·allDay·time·endTime·place·detail)
     eventList[아이id] = [{id, text, date, repeat, ..., skip:[]}] */
  const [eventList,          setEventList]           = useState({});
  const [missionRepeat,      setMissionRepeat]       = useState({type:"once",days:[],dates:[]});
  const [missionCoin,        setMissionCoin]         = useState(null);   // 미션 창 코인 칸 — null 이면 점수에 맞춰 자동(10점→15)   // 미션 편집 팝업에서 고른 종류 (숙제|할 일)
  /* [사용자 확정 2026-08-16] 학원 고르기를 팝업 대신 '미션 추가·관리' 버튼 아래로 펼친다 —
     팝업을 한 번 더 띄우지 않고 목록에서 바로 학원을 고른다. */
  const [missionPickOpen, setMissionPickOpen] = useState(false);
  const [showPastMissionModal,setShowPastMissionModal]= useState(initDaily.showPastMissionModal);
  const [kidAddAcId,          setKidAddAcId]          = useState("");      // 아이용 미션추가: 선택 학원
  const [kidAddText,          setKidAddText]          = useState("");      // 아이용 미션추가: 입력 텍스트
  const [showKidAddModal,     setShowKidAddModal]     = useState(false);   // 아이용 미션추가 모달

  // ── 도메인 D: reward (점수/보상/구매요청/XP조정) ──────────────────
  const [scoreData,      setScoreData, scoreRef] = useSyncState(initReward.scoreData);
  const [rewardData,     setRewardData, rewardRef] = useSyncState(initReward.rewardData);
  /* [사용자 확정 2026-08-17] 보상을 온 가족이 나눠 쓰던 것을 아이별로 나눈다 —
     7살과 13살 형제에게 같은 보상 목록을 주는 게 맞지 않았다.
       · 목록  : v6_reward 의 키를 "shared" → 아이 id 로. 저장 키도 모양(객체 지도)도
                 그대로라 save/load 로직은 안 건드린다 (CLAUDE.md 8).
                 자기 목록이 아직 없는 아이는 옛 "shared" 를 그대로 읽는다 (CLAUDE.md 9) —
                 쓸 때만 자기 키에 담기므로 옛 데이터는 지워지지 않는다.
       · 연령대: 새 키 v6_reward_age_by_child = {아이id: 연령대}.
                 없으면 옛 단일 값(v6_reward_age_group)을 모두에게 적용해 읽는다. */
  const [rewardAgeByChild, setRewardAgeByChild] = useState({});   // {아이id: kid|elemLow|elemHigh|teen|custom}
  const [rewardAgeFallback, setRewardAgeFallback] = useState("kid"); // 옛 단일 값 (아이별 값이 없을 때)

  /* 그 아이의 보상 목록. 아직 자기 목록이 없으면 옛 공용 목록("shared")을 그대로 본다 —
     아이별로 나누기 전에 쓰던 데이터가 그대로 살아 있다. */
  const getChildRewards=(cid=childId)=>fixRewardTitles(rewardRef.current[cid]||rewardRef.current["shared"]||DEFAULT_REWARDS);
  // 그 아이의 보상 연령대. 아이별 값이 없으면 옛 단일 값을 쓴다.
  const getChildRewardAge=(cid=childId)=>rewardAgeByChild[cid]||rewardAgeFallback;
  // 지금 보고 있는 아이의 연령대 (화면 여러 곳이 이 값 하나를 본다)
  const rewardAgeGroup=getChildRewardAge(childId);
  // 아이 하나의 연령대를 저장 (새 키에만 담는다 — 옛 키는 폴백으로 남겨 둔다)
  const setChildRewardAge=(cid,age)=>setRewardAgeByChild(prev=>{
    const next={...prev,[cid]:age};
    save("v6_reward_age_by_child",next);
    return next;
  });
  /* 연령대 변경 확인 모달 — {age, cid}. [사용자 확정 2026-08-17] 아이 정보 수정에서도
     연령대를 바꿀 수 있게 되면서, 지금 보고 있는 아이가 아닌 다른 아이를 고칠 수 있다.
     그래서 어느 아이의 목록을 갈아 끼우는지 함께 들고 다닌다. */
  const [pendingAgeChange, setPendingAgeChange] = useState(null);
  const [rewardMgrOpen, setRewardMgrOpen] = useState(false);          // 미션 탭 아래 '보상 관리' 펼침 (2026-11-24)
  const [showRewardApprove, setShowRewardApprove] = useState(false);  // 홈 '보상 승인' 시트 (2026-11-24)
  const [pendingRewardDel, setPendingRewardDel] = useState(null); // 보상 삭제 확인 (보상 객체) — 사용자 확정 2026-12-04
  const [pendingReject,    setPendingReject]    = useState(null); // 보상 구매 거절 확인 모달용 (요청 객체)
  /* [사용자 확정 2026-08-16] 홈의 '오늘 챙길 일' 보상승인 칩을 누르면 보상 탭으로 보내지 않고
     이 팝업으로 그 자리에서 승인한다 — 승인 하나 하려고 비밀번호를 넣는 게 번거로웠다.
     보상 탭의 '구매 승인 대기' 칸은 그대로 둔다(둘이 같은 RewardApprovals 를 쓴다). */
  const [childResetOn, setChildResetOn] = useState({});   // [2026-12-04] 아이별 '현재 아이 초기화' 날짜
  const [pendingRestore, setPendingRestore] = useState(null); // 백업 복원 확인 모달용 (파싱된 데이터)
  const [lastBackupDate, setLastBackupDate] = useState(null); // 마지막 백업 날짜 (YYYY-MM-DD), 없으면 null
  const [lastNudgeDate, setLastNudgeDate] = useState(null); // 마지막으로 백업 권유를 띄운 날짜 (YYYY-MM-DD), 없으면 null
  const [showBackupNudge, setShowBackupNudge] = useState(false); // 백업 권유 모달 표시 여부
  const [backupNudgeChecked, setBackupNudgeChecked] = useState(false); // 이번 세션에서 넛지 체크를 이미 했는지
  const [rewardRequests, setRewardRequests, rewardReqRef] = useSyncState(initReward.rewardRequests);
  const [rewardForm,     setRewardForm]     = useState(initReward.rewardForm);
  const [editingRewardId,setEditingRewardId]= useState(initReward.editingRewardId);
  const [showRewardModal,setShowRewardModal]= useState(initReward.showRewardModal);
  /* [사용자 확정 2026-08-17] 보상 그림 44칸을 늘 펼쳐 두니 팝업의 절반을 먹었다 →
     평소엔 고른 그림 한 칸만 보이고, 눌러야 아래로 펼쳐진다.
     팝업을 열 때마다 접힌 채로 시작한다 (추가·수정 어느 쪽으로 들어와도). */
  const [rewardEmojiOpen,setRewardEmojiOpen]= useState(false);
  /* [사용자 확정 2026-08-17] 아이 추가의 '보상 연령대' 다섯 칸도 늘 펼쳐 두니 화면을
     많이 먹었다 → 보상 그림과 같은 방식으로, 고른 것 한 줄만 보이고 눌러야 펼쳐진다. */
  const [childAgeOpen,setChildAgeOpen]= useState(false);
  const [openRewardId,   setOpenRewardId]   = useState(initReward.openRewardId);
  const [openRewardShop, setOpenRewardShop] = useState(initReward.openRewardShop);
  const [xpAdjustInput,  setXpAdjustInput]  = useState(initReward.xpAdjustInput);
  const [xpAdjustLabel,  setXpAdjustLabel]  = useState(initReward.xpAdjustLabel);
  const [xpAdjustSign,   setXpAdjustSign]   = useState(initReward.xpAdjustSign);

  // ── 도메인 E: progress (펫/칭호/보물/꾸미기/뱃지/기록) ────────────
  /* [정리 2026-08-28] 펫 단계도 연타 안전 상태로 (utils/useSyncState.js).
     상자·코인은 이미 거울을 쓰는데 펫만 남아 있었다. 아래 진화 처리에서 '지금 몇 단계인지'를
     렌더 전 값으로 읽어, 전설상자 두 개를 같은 틱에 열면 둘 다 같은 단계를 보고
     같은 숫자를 써넣어 한 칸만 올랐다(덜 오름 — 더 오르지는 않는다).
     여는 순간 연출 화면이 덮어 실제로 일어나긴 어렵지만, 남겨 둘 이유도 없어 맞춰 둔다. */
  const [petData,          setPetData, petRef]  = useSyncState(initProgress.petData);
  const [selectedTitles,   setSelectedTitles]   = useState(initProgress.selectedTitles);
  const [seenTitles,       setSeenTitles]       = useState(initProgress.seenTitles);
  const [earnedTitleIds,   setEarnedTitleIds]   = useState(initProgress.earnedTitleIds);
  const [specialTitles,    setSpecialTitles]    = useState(initProgress.specialTitles);
  /* [버그 수정 2026-08-27] 보물상자도 연타 안전 상태로 바꾼다 (utils/useSyncState.js).
     코인·보유 데코는 이미 거울을 쓰는데 상자만 빠져 있어서, 상자 1개일 때
     '열기'를 같은 순간에 두 번 누르면 둘 다 옛 개수(1)를 보고 통과했다.
     개수는 Math.max(0,…) 라 0에서 멈추지만 코인 보상은 두 번 들어갔다
     (실측: 상자 1개로 12 + 15 = 27코인, 내역 2건). */
  const [treasureData,     setTreasureData, treasureRef] = useSyncState(initProgress.treasureData);
  const [ownedDecor,       setOwnedDecor, ownedDecorRef] = useSyncState(initProgress.ownedDecor);
  /* [버그 수정 2026-09-26] 장착 데코도 동기 거울을 둔다 — buyDecor 가 구매 규칙을 계산할 때
     이 값을 읽는데, 한 틱에 두 번 사면 두 번째가 옛 값을 보고 첫 번째 자동 장착을 덮어썼다. */
  const [equippedDecor,    setEquippedDecor, equippedDecorRef] = useSyncState(initProgress.equippedDecor);
  // ── 꾸미기 아바타 장비 시스템 (신규, 아이별 맵. 기존 decor와 별개) ──
  const [avatarOwned,      setAvatarOwned, avatarOwnedRef] = useSyncState({});   // { [childId]: string[] }
  const [avatarEquipped,   setAvatarEquipped, avatarEquippedRef] = useSyncState({});   // { [childId]: {slot:itemId} }
  /* 레벨 성장 장비 지급 기록 (새 키 v6_growth_gear_granted, 2026-11-27) — { [childId]: string[] }
     null = 아직 불러오기 전(지급 판단을 하지 않는다) */
  const [growthGranted,    setGrowthGranted, growthGrantedRef] = useSyncState(null);
  /* 샘플 아이 안내('샘플은 ＋에서 삭제가 가능해요')를 봤는지 — 새 키 v6_sample_hint_seen, 1회 (2026-11-27) */
  const [sampleHintSeen,   setSampleHintSeen]  = useState(true);
  /* [사용자 확정 2026-11-30] 펫 만렙 뒤 보상 탭 '나의 펫' 카드에 '펫 구매 가능!' — 한 번 열어 보면 끝 (새 키 v6_petshop_hint {cid:true}) */
  const [petShopSeen,      setPetShopSeen]     = useState({});
  const [mindSeen,         setMindSeen]        = useState(null);   // v6_mind_charge_seen — 마음 충전소를 본 날 {아이:날짜}
  const [reportSeen,       setReportSeen]      = useState(null);   // v6_weekly_report_seen — 일요일 자동 리포트를 본 날 {아이:날짜}
  const [mindOpen,         setMindOpen]        = useState(null);   // 열린 마음 충전소 {cid,date,line}
  const [reportOpen,       setReportOpen]      = useState(null);   // 열린 주간 리포트 {cid,auto}
  const [dayMood,          setDayMood]         = useState(null);   // v6_day_mood — 오늘 하루 감정 스티커 {아이:{날짜:값}}
  const [moodAsk,          setMoodAsk]         = useState(null);   // 띄울 차례를 기다리는 감정 스티커 {cid,date}
  const [moodOpen,         setMoodOpen]        = useState(null);   // 지금 떠 있는 감정 스티커 {cid,date}
  /* [사용자 확정 2026-12-07] 보상 탭 '상장 보관함' NEW — 새 키 v6_title_new_seen {cid:[확인한 상장 id]}, null = 불러오기 전.
     기존 v6_seen_titles(seenTitles)는 지금 읽는 곳이 없어 값이 오래됐을 수 있어 쓰지 않는다 (기존 키 보호).
     기록이 없는 아이는 지금 받은 상장을 '확인함'으로 잡는다 (업데이트 직후 기존 상장에 NEW가 뜨지 않게) */
  const [titleNewSeen,     setTitleNewSeen]    = useState(null);
  /* [사용자 확정 2026-12-13] 꾸미기 상점 NEW — 새 키 v6_shop_new_seen {cid:{items:[칸을 눌러 본 id], menu:[보상 탭 칸 NEW 를 확인한 id]}}, null = 불러오기 전.
     기록 없는 아이는 지금 상점 아이템을 '본 것'으로 잡는다 (막 추가된 addedAt 아이템은 빼서 NEW 유지) */
  const [shopNewSeen,      setShopNewSeen]     = useState(null);
  const [guideHold,        setGuideHold]       = useState(false);
  /* [2026-12-08] 아이 화면 안내(KidTour) — 샘플 아이로 잠깐 바꿔 보여 준다. 끝나면 원래 아이로 되돌린다
     tour: { prev: 원래 아이 id | null, qLen: 시작할 때 쌓여 있던 팝업 수 } */
  const [kidTour,          setKidTour]         = useState(null);   // 아이 첫 안내를 띄울지 확인하는 중 — 게임 팝업 잠시 대기
  /* 성장 장비 1회 환불 표식 (새 키 v6_growth_gear_refund) — { [childId]: true }, null = 불러오기 전 */
  const [growthRefund,     setGrowthRefund, growthRefundRef]  = useSyncState(null);
  /* 꾸미기 전면 개편(2026-08-19) 환불 안내 — 앱을 켤 때 1회만 뜬다 */
  const [avatarResetNotice, setAvatarResetNotice] = useState(null);
  const [charDisplayMode,  setCharDisplayMode]  = useState({});   // { [childId]: "growth"|"avatar" }
  const [showEquipShop,    setShowEquipShop]    = useState(false);
  const [decorPrices,      setDecorPrices]      = useState(initProgress.decorPrices);
  const [unlockedBadgeIds, setUnlockedBadgeIds] = useState(initProgress.unlockedBadgeIds);
  const [bestStreakData,   setBestStreakData]   = useState(initProgress.bestStreakData);
  /* 🛡️ 연속 보호권 (새 키 v6_streak_shield, 2026-11-27) — { [childId]: {count, protected[], checkedThrough} }
     null = 불러오기 전(자동 사용 판단을 하지 않는다) */
  const [shieldData,       setShieldData, shieldRef] = useSyncState(null);

  // ── 도메인 F: sms (문자/템플릿) ──────────────────────────────────
  const [templates,    setTemplates]    = useState(initSms.templates);
  const [editTmpl,     setEditTmpl]     = useState(initSms.editTmpl);
  const [smsDraft,     setSmsDraft]     = useState(initSms.smsDraft);
  const [showSmsModal, setShowSmsModal] = useState(initSms.showSmsModal);
  const [openSmsManage,setOpenSmsManage]= useState(initSms.openSmsManage);
  const [showTmplEdit, setShowTmplEdit] = useState(initSms.showTmplEdit);

  // ── 도메인 G: auth (부모모드/PIN/프리미엄) ──────────────────────
  const [appMode,           setAppMode]           = useState(initAuth.appMode);
  const greetSeed=useMemo(()=>Math.random().toString(36).slice(2,8),[appMode]);   // 아이 화면 진입 세션마다 새 seed (큰 문구 섞기)
  const [parentGender,      setParentGender]      = useState(initAuth.parentGender);
  const [confirmDelAc, setConfirmDelAc] = useState(false); // 학원 수정 모달 내 삭제 2단계 확인
  const [parentPin,         setParentPin]         = useState(initAuth.parentPin);
  const [pinInput,          setPinInput]          = useState(initAuth.pinInput);
  const [oldPinInput,       setOldPinInput]       = useState(initAuth.oldPinInput);
  const [newPinInput,       setNewPinInput]       = useState(initAuth.newPinInput);
  const [newPinConfirm,     setNewPinConfirm]     = useState(initAuth.newPinConfirm);
  const [showPinChangeModal,setShowPinChangeModal]= useState(initAuth.showPinChangeModal);
  const [recoveryQuestion,  setRecoveryQuestion]  = useState(initAuth.recoveryQuestion);
  const [recoveryAnswer,    setRecoveryAnswer]    = useState(initAuth.recoveryAnswer);
  const [newRecoveryQ,      setNewRecoveryQ]      = useState(initAuth.newRecoveryQ);
  const [newRecoveryA,      setNewRecoveryA]      = useState(initAuth.newRecoveryA);
  const [showRecoveryModal, setShowRecoveryModal] = useState(initAuth.showRecoveryModal);
  const [recoveryAnswerInput,setRecoveryAnswerInput]= useState(initAuth.recoveryAnswerInput);
  const [showResetPinModal, setShowResetPinModal] = useState(initAuth.showResetPinModal);
  const [resetNewPin,       setResetNewPin]       = useState(initAuth.resetNewPin);
  const [resetNewPinConfirm,setResetNewPinConfirm]= useState(initAuth.resetNewPinConfirm);
  const [showRecoverySetupModal,setShowRecoverySetupModal]= useState(initAuth.showRecoverySetupModal);
  const [setupRecoveryQ,    setSetupRecoveryQ]    = useState(initAuth.setupRecoveryQ);
  /* [사용자 확정 2026-11-25] 비밀번호 찾기 질문에 '직접 입력' — 고르면 질문을 직접 쓴다 (저장은 예전처럼 질문 글자 그대로) */
  const [setupQCustom, setSetupQCustom] = useState(false);
  const [newQCustom,   setNewQCustom]   = useState(false);
  const recQPicker=(q,setQ,custom,setCustom)=>{
    const inpS={width:"100%",boxSizing:"border-box",padding:"12px 14px",borderRadius:12,border:`1px solid ${C.border}`,fontSize:15,fontWeight:700,outline:"none",background:"#F6F8FC",color:C.text,fontFamily:"inherit"};
    const isCustom=custom||(q&&!RECOVERY_QUESTIONS.includes(q));
    return (<>
      <select value={isCustom?"__custom__":q} onChange={e=>{ const v=e.target.value; if(v==="__custom__"){ setCustom(true); setQ(""); } else { setCustom(false); setQ(v); } }}
        style={{...inpS,marginBottom:isCustom?8:12}}>
        <option value="">질문을 선택하세요</option>
        {RECOVERY_QUESTIONS.map(x=><option key={x} value={x}>{x}</option>)}
        <option value="__custom__">직접 입력</option>
      </select>
      {isCustom&&<input type="text" value={q} onChange={e=>setQ(e.target.value.slice(0,40))} placeholder="질문을 직접 입력하세요 (예: 첫 직장 이름은?)" autoFocus
        style={{...inpS,marginBottom:12}}/>}
    </>);
  };
  const [setupRecoveryA,    setSetupRecoveryA]    = useState(initAuth.setupRecoveryA);
  const [setupVerifyInput,  setSetupVerifyInput]  = useState(initAuth.setupVerifyInput);
  const [setupVerifyBy,     setSetupVerifyBy]     = useState(initAuth.setupVerifyBy);
  const [isPaidPremium,     setIsPaidPremium]     = useState(initAuth.isPaidPremium);
  const [installInfo,       setInstallInfo]       = useState(initAuth.installInfo);
  // ── 엄마용은 PIN 없이 진입. 단, '보상' 탭과 '위험구역'만 PIN으로 보호 ──
  const [rewardUnlocked,    setRewardUnlocked]    = useState(false); // 보상탭: 세션 동안 1회 통과하면 유지
  const [gatePin,           setGatePin]           = useState("");    // 게이트 PIN 입력값(기존 pinInput과 분리)
  const [gateAction,        setGateAction]        = useState(null);  // PIN 통과 시 실행할 콜백({run, title})

  // ── 도메인 H: onboarding (온보딩/코치마크/1회성 안내) ────────────
  const [showOnboarding,        setShowOnboarding]        = useState(initOnboarding.showOnboarding);
  const [showCoachmark,         setShowCoachmark]         = useState(initOnboarding.showCoachmark);
  const [showKidCoachmark,      setShowKidCoachmark]      = useState(initOnboarding.showKidCoachmark);
  const [showModeSelect,        setShowModeSelect]        = useState(initOnboarding.showModeSelect);
  const [firstTipPending,       setFirstTipPending]       = useState(initOnboarding.firstTipPending);
  const [firstTipSeen,          setFirstTipSeen]          = useState(initOnboarding.firstTipSeen);
  // 온보딩 직후 첫 홈 화면에서 '학원 추가' → '미션·준비물 편집' 순서로 1회성 버튼 깜빡임 안내
  const [pinHintSeen,           setPinHintSeen]           = useState(initOnboarding.pinHintSeen);
  const [sfxOn,                 setSfxOn]                 = useState(initOnboarding.sfxOn);
  /* [사용자 확정 2026-11-21] 처음 꾸미기를 사서 입으면 '내아바타' 뱃지 옆에 "내 아바타를 눌러보세요 →" 안내.
     [사용자 확정 2026-11-21] 아이마다 따로 — 형제 중 한 명이 확인해도 다른 아이는 자기가 처음 살 때 본다.
     새 키 v6_avatar_hint_by_child = { [아이id]: "pending"(사고 아직 못 봄) | "done"(확인함) }.
     (첫 판 v6_avatar_hint 는 앱 전체 한 값이라 누구 것인지 몰라 읽지 않는다 — 키는 지우지 않고 둔다) */
  const [avatarHintMap,         setAvatarHintMap]         = useState({});
  const avatarHint=avatarHintMap[childId]||"";

  // ── 도메인 I: ui (범용 탭/모달/토글) ─────────────────────────────
  const [childTab,               setChildTab]               = useState(initUi.childTab);
  const [journalAcId,            setJournalAcId]            = useState(null); // 탐험일지 표시 학원 (null=시간 기준 자동)
  /* 오늘의 발견 — 지도 발견 지점을 지나간 날 하루 1개 (미션과 무관). 저장은 새 키(v6_discoveries)로만. */
  const [discoveryData,         setDiscoveryData]          = useState({});
  /* 은행(정기예금) — 사용자 확정 2026-11-20. 저장은 새 키(v6_bank)로만 (data/bank.js 참고) */
  /* useSyncState — '찾기'를 빠르게 두 번 눌러도 한 번만 받도록 판단은 bankRef(동기 거울)로 한다 */
  const [bankData,              setBankData,  bankRef]     = useSyncState({});
  const [openBank,              setOpenBank]               = useState(false);
  /* 반복 미션 — 자주 쓰는 미션을 저장해 두고 미션 추가 팝업에서 눌러 넣는다.
     저장은 새 키(v6_repeat_missions)로만. 기존 미션 저장(일별 entry)은 안 건드린다. */
  const [repeatMissions,        setRepeatMissions]         = useState({});
  const [showRepeatSheet,       setShowRepeatSheet]        = useState(false);
  const [dailyAcListOpen,       setDailyAcListOpen]        = useState(false);
  const [missionSub,            setMissionSub]             = useState("mission"); // [사용자 확정 2026-12-05] 미션 탭 서브탭: mission | supply | reward (화면 상태만, 저장 안 함)   // 미션 팝업 제목에서 학원 목록 펼침 (학원별 미션 추가)
  const [openDiscoveryBook,     setOpenDiscoveryBook]      = useState(false);
  /* (삭제됨) discoveryPop — 머리 위 말풍선 전용 상태였는데 말풍선을 빼며 같이 제거 (사용자 확정) */
  // 탐험일지 자동 선택: 아직 안 끝난 첫 수업(진행 중 포함) = 이번에 갈 학원. 다 끝났으면 마지막, 오늘이 아니면 첫 학원.
  const pickJournalAc = (list, dayName, isToday) => {
    if (!list.length) return null;
    const withT = list.map(ac => {
      const sc = getScheduleForDay(ac, dayName);
      const [h, m] = String(sc?.time || "23:59").split(":").map(Number);
      const st = (h || 0) * 60 + (m || 0);
      return { id: ac.id, st, en: st + (sc?.duration || 40) };
    }).sort((a, b) => a.st - b.st);
    if (!isToday) return withT[0].id;
    const now = new Date(); const nm = now.getHours() * 60 + now.getMinutes();
    return (withT.find(x => nm < x.en) || withT[withT.length - 1]).id;
  };
  const [showChildRewards,       setShowChildRewards]       = useState(initUi.showChildRewards);
  const [showChildXP,            setShowChildXP]            = useState(initUi.showChildXP);
  const [showParentTodayQuest,   setShowParentTodayQuest]   = useState(initUi.showParentTodayQuest);
  const [showParentXpAdjust,     setShowParentXpAdjust]     = useState(initUi.showParentXpAdjust);
  const [openTitle,              setOpenTitle]              = useState(initUi.openTitle);
  const [openLevel,              setOpenLevel]              = useState(initUi.openLevel); // 가방(레벨) 상세 시트
  const [bagEvent,               setBagEvent]               = useState(null);             // 가방 카드에 1분간 띄우는 소식
  const [holidayRest,            setHolidayRest]            = useState(null);             // 공휴일 '쉬는 학원 고르기' 시트 {name, ids:[]}
  const [moreTab,                setMoreTab]                = useState("calendar");       // '더보기' 안에서 마지막으로 본 칸
  const [moreMenuOpen,           setMoreMenuOpen]           = useState(false);            // '더보기' 눌러 위로 열리는 메뉴
  const [showKindPicker,         setShowKindPicker]         = useState(false);            // 학원 종류 고르기 시트
  const [homeAcOpen,             setHomeAcOpen]             = useState({});                // 엄마용 홈 '오늘의 학원' 펼친 카드
  const [vacOverlapSeen,setVacOverlapSeen]=useState(()=>{ try{ return JSON.parse(localStorage.getItem(VAC_OVERLAP_SEEN_KEY)||"{}")||{}; }catch{ return {}; } });   // [2026-12-31] 개학 겹침 팝업 본 기록 (새 키, 이 기기만)
  const [vacOverlapLater,setVacOverlapLater]=useState(false);   // '나중에' — 이번 실행 동안만 닫기
  const [monthFeeAsk,setMonthFeeAsk]=useState(null);   // [2026-12-30] '매달 달라요' 그달 금액 넣기 {acId}
  const [feeEdit,                setFeeEdit]                = useState(null);             // 학원비 입력 팝업 {id,fee,payDay}
  /* [사용자 확정 2026-08-09] 학원비 납부 기록 — '언제 얼마를 어떻게 냈나'.
     기존 납부 여부(v6_paid)는 그대로 두고 새 키에만 쌓는다. 기록이 없어도
     납부 여부는 예전과 똑같이 동작하므로 기존 사용자 데이터는 영향이 없다. */
  const [payInfo,                setPayInfo]                = useState({});               // {`cid-월-학원id`:{date,amount,method,memo}}
  const [paySheet,               setPaySheet]               = useState(null);             // 납부 처리 바텀시트 {acId}
  const [feeMenu,                setFeeMenu]                = useState(null);             // 학원비 카드 ⋮ 더보기 (학원 id)
  const [feeDelAsk,              setFeeDelAsk]              = useState(null);             // 학원비 삭제 확인 (학원 id) — 2026-12-03 A7
  const [absTimeEdit,            setAbsTimeEdit]            = useState(null);             // 보충 시간 입력 중인 결석 기록 id
  const [makeupPick,             setMakeupPick]             = useState(null);             // 보충 결과(완료/불참) 고르는 중인 결석 기록 id
  const [absMenu,                setAbsMenu]                = useState(null);             // 결석 카드 ⋮ 더보기
  const [absFilter,              setAbsFilter]              = useState("all");            // 결석 요약 칸 필터 all|pending|done
  const [calView,                setCalView]                = useState("month");          // 달력 보기 — 월간 | 주간
  const [memoEdit,               setMemoEdit]               = useState(null);             // 메모 쓰는 중인 날짜 키
  const [memoDraft,              setMemoDraft]              = useState("");
  const childStripRef = useRef(null);
  const [showChildSwitch,setShowChildSwitch]=useState(false);
  const [resetAllAsk,setResetAllAsk]=useState(false);   // [사용자 요청 2026-12-15] 전체 초기화 전 백업 확인 창   // [사용자 요청 2026-12-11] 아이 선택 시트
  /* 아이 선택 줄 오른쪽 페이드 — 넘쳐 있고 아직 끝까지 안 밀었을 때만 (2026-11-26) */
  const [childFade, setChildFade] = useState(false);
  const updateChildFade = () => { const b = childStripRef.current; if (!b) return; setChildFade(b.scrollWidth - b.clientWidth - b.scrollLeft > 4); };
  useEffect(()=>{ const t=setTimeout(updateChildFade,60); window.addEventListener("resize",updateChildFade); return ()=>{ clearTimeout(t); window.removeEventListener("resize",updateChildFade); }; },[children.length,childId,appMode]);                                                       // 엄마용 아이 선택 줄 (가운데 맞추기용)
  /* [버그 수정 2026-08-16] 아이 모드 오른쪽 위 '아이 전환' 목록.
     예전에는 뱃지 그림 위에 투명 <select>를 겹쳐 브라우저 기본 목록을 띄웠는데,
     PC에서는 그 목록이 뱃지(폭 52px) 왼쪽 끝에 붙어 오른쪽으로 펼쳐지는 바람에
     430px 앱 화면 밖 — 화면 끄트머리 — 에 걸쳐 떠 버렸다(사용자 제보).
     이제 앱이 직접 그리는 목록을 뱃지 오른쪽에 맞춰 아래로 편다. 앱 안이라 절대 안 삐져나온다. */
  const [childPickOpen,          setChildPickOpen]          = useState(false);            // 아이 전환 목록 열림
  // 엄마용으로 나갔다 돌아왔을 때 목록이 열린 채로 남지 않게 한다
  useEffect(()=>{ if(appMode!=="child") setChildPickOpen(false); },[appMode]);
  // 보상 팝업을 열 때마다 그림 고르기는 접힌 채로 (추가·수정 어느 쪽이든)
  useEffect(()=>{ if(showRewardModal) setRewardEmojiOpen(false); },[showRewardModal]);
  // 아이 팝업도 마찬가지 — 열 때마다 연령대 고르기는 접힌 채로
  useEffect(()=>{ if(showChildMgr) setChildAgeOpen(false); },[showChildMgr]);
  const [openTreasure,           setOpenTreasure]           = useState(initUi.openTreasure);
  const [openPet,                setOpenPet]                = useState(initUi.openPet);
  const [openHistory,            setOpenHistory]            = useState(initUi.openHistory);
  const [openStreak,             setOpenStreak]             = useState(initUi.openStreak);
  const [pastQuestBlockModal,    setPastQuestBlockModal]    = useState(initUi.pastQuestBlockModal);
  const [questResultModal,       setQuestResultModal]       = useState(initUi.questResultModal);
  const [charCheer,              setCharCheer]              = useState(initUi.charCheer);
  const [treasureModal,          setTreasureModal]          = useState(initUi.treasureModal);
  const [openingTreasure,        setOpeningTreasure]        = useState(initUi.openingTreasure);
  const [showSettingsModal,      setShowSettingsModal]      = useState(initUi.showSettingsModal);
  const [vacPastN, setVacPastN] = useState(10);
  /* 캘린더 [결석·보충 관리 ›] 바텀시트 (2026-12-03, 저장 안 함) — anyModalOpen 이 읽으므로 앞쪽에 선언한다 */
  const [absMgrOpen,setAbsMgrOpen]=useState(false);
  const [homeMemoAcId, setHomeMemoAcId] = useState("");   // 학원 카드 [메모 추가]로 열 때 그 학원 (2026-12-09, 저장 안 함)
  const [homeMemoOpen, setHomeMemoOpen] = useState(false);   // 홈 [메모] 줄 → 홈 위에 메모 관리 팝업 (2026-12-03, 저장 안 함)
  const [memoOpenReq, setMemoOpenReq] = useState(false);   // 홈 '메모' 줄 → 캘린더 [메모 관리] 바로 열기 (2026-12-03, 저장 안 함)   // 방학 창 '지난 방학' 보이는 개수 (2026-11-30, 저장 안 함)
  /* [사용자 확정 2026-11-30] 메모·방학·결석 2년 보관 — 앱을 켜고 불러오기가 끝나면 한 번,
     2년 지난 기록만 뺀다 (data/retention.js). 뺀 결과는 각자의 기존 저장 effect 가 같은 키에 저장한다. */
  const retentionDoneRef=useRef(false);
  useEffect(()=>{
    if(!loaded||retentionDoneRef.current||!KEEP_MONTHS_MEMO_VAC_ABS) return;
    retentionDoneRef.current=true;
    const cut=retentionCutoff(TODAY);
    setMemoList(p=>pruneMemoList(p,cut));
    setEventList(p=>pruneMemoList(p,cut));   // 일정도 메모와 같은 보관 규칙
    setDayMemos(p=>pruneDayMemos(p,cut));
    setVacations(p=>pruneVacations(p,cut));
    setAbsences(p=>pruneAbsences(p,cut));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[loaded]);
  /* [사용자 확정 2026-11-30] 하단 탭 순서 — 가운데 셋(v6_nav_order) · 1회 안내(v6_nav_hint {visits,done}) */
  const [navOrder,      setNavOrder]      = useState(NAV_MID_DEFAULT);
  const [navHint,       setNavHint]       = useState(null);   // 불러오기 전엔 null — 안내를 띄우지 않는다
  const [showNavOrder,  setShowNavOrder]  = useState(false);
  const [showDevTools,           setShowDevTools]           = useState(initUi.showDevTools);
  /* 미션 배경 점검 미리보기 (개발자 도구 전용) — 저장 안 함, 열릴 때마다 새로 */
  const [showExpPreview,         setShowExpPreview]         = useState(false);
  // 엄마용 홈 '오늘 챙길 일' 확인 팝업 — 값은 보고 있는 날짜(YYYY-MM-DD), 닫히면 null
  const [showSupplyCheck,        setShowSupplyCheck]        = useState(null);
  const [showMissionCheck,       setShowMissionCheck]       = useState(null);
  const [showAcademyCopyModal,   setShowAcademyCopyModal]   = useState(initUi.showAcademyCopyModal);
  const [copySourceChildId,      setCopySourceChildId]      = useState(initUi.copySourceChildId);
  const [copySelectedAcademyIds, setCopySelectedAcademyIds] = useState(initUi.copySelectedAcademyIds);
  const [eventModal,             setEventModal]             = useState(initUi.eventModal);
  const [eventQueue,             setEventQueue]             = useState(initUi.eventQueue);
  const [childDate,              setChildDate]              = useState(initUi.childDate);
  const [showDecorShop,          setShowDecorShop]          = useState(initUi.showDecorShop);
  const [tab,                    setTab]                    = useState(initUi.tab);
  const [dayMemos,               setDayMemos]               = useState(initUi.dayMemos);
  const [feeMonth,               setFeeMonth]               = useState(initUi.feeMonth);
  const [feeYear,                setFeeYear]                = useState(new Date().getFullYear());   // 학원비 보는 해 (2026-11-27 해 넘김)
  const [absMonth,               setAbsMonth]               = useState(()=>TODAY.slice(0,7)); // 결석 탭 월 필터 (YYYY-MM)
  const [calDate,                setCalDate]                = useState(initUi.calDate);
  const [calSelDate,             setCalSelDate]             = useState(initUi.calSelDate);
  const [homeDate,               setHomeDate]               = useState(initUi.homeDate);
  const [rewardDate,             setRewardDate]             = useState(TODAY);
  const [showAddAcModal,         setShowAddAcModal]         = useState(initUi.showAddAcModal);
  const [showDetailModal,        setShowDetailModal]        = useState(initUi.showDetailModal);
  const [showAbsModal,           setShowAbsModal]           = useState(initUi.showAbsModal);
  /* [사용자 확정 2026-12-05] 결석 창을 '보충 일정 등록'으로도 쓴다 — 보충은 결석 기록에 붙는 값이라
     기존 결석(보충 미정)을 골라 보충 날짜를 넣거나, 새 결석 기록과 함께 넣는다. (화면 상태만, 저장 키 없음) */
  const [absMakeupMode,          setAbsMakeupMode]          = useState(false);
  /* [사용자 요청 2026-12-09] 결석·보충 창 [결석 | 보충] 탭 — 화면 상태만(저장 안 함).
     absAcLock: 학원 카드·캘린더 학원 줄에서 연 창(학원 고정 → 선택칸 대신 배지) / absBase: 누른 날짜 / absMkPick: 결석 탭 보충일 "none"(미정)|"date" */
  const [absAcLock, setAbsAcLock] = useState(false);
  const [absBase,   setAbsBase]   = useState("");
  const [absMkPick, setAbsMkPick] = useState("none");
  const [makeupLinkId,           setMakeupLinkId]           = useState("");      // "" = 새 결석 기록
  const [newAbs,                 setNewAbs]                 = useState(initUi.newAbs);
  const [toast,                  setToast]                  = useState(initUi.toast);

  /* 베이커리 미출시 동안엔 저장값이 'cute'여도 탐험으로 표시한다.
     저장값은 건드리지 않으므로 BAKERY_ENABLED를 켜면 그대로 복귀한다. */
  const kidSkin = !BAKERY_ENABLED ? DEFAULT_SKIN
    : (skinByChild[childId] && SKINS[skinByChild[childId]]) ? skinByChild[childId] : DEFAULT_SKIN;
  // 현재 아이의 스킨을 바꾸는 헬퍼 (모드 선택 시 사용)
  const setKidSkin = (skin)=> setSkinByChild(prev=>({...prev,[childId]:skin}));

  // 설치 정보: 첫 실행 시점·창립 사용자 여부 (향후 유료 전환 시 "이 날짜 이전 = 평생 무료" 분기용)
  // 결제(프리미엄) 상태: 인앱결제 성공 시 true 로 저장. 결제 연동 전까지는 항상 false.

  // 모달

  // 아이 관리 모달

  // 방학 데이터: { "childId-academyId": [{id, start, end}] }

  // 로드
  // ── 캐릭터 일러스트 프리로드 ──
  //  base64 이미지는 첫 렌더 때 디코딩되며 메인 스레드를 잡아 화면 일부가 늦게 뜬다.
  //  마운트 직후 백그라운드에서 미리 디코딩해두면 무대가 뜰 때 즉시 표시된다.
  useEffect(()=>{
    let cancelled=false;
    const urls=[];
    [ADV_CHAR_IMG,BAKERY_CHAR_IMG].forEach(set=>{
      ["boy","girl"].forEach(g=>{
        for(let s=1;s<=5;s++){ const u=set?.[g]?.[s]; if(u) urls.push(u); }
      });
    });
    // 쉬는 날 앉기 포즈도 같이 — 미션이 0개인 날엔 이 그림이 무대의 주인공이다
    ["boy","girl"].forEach(g=>{ const u=ADV_SIT_IMG?.[g]; if(u) urls.push(u); });
    // 탐험 모드 무대 기본 배경(초원 등)도 프리로드 — 첫 진입 시 배경이 늦게 뜨는 것 방지
    ADV_STAGE_BG_ALL.forEach(u=>{ if(u) urls.push(u); });
    DECOR_STAGE_BG_ALL.forEach(u=>{ if(u) urls.push(u); });
    // requestIdleCallback 이 있으면 유휴 시간에, 없으면 다음 프레임에 순차 디코딩
    const run=()=>{
      urls.forEach(u=>{
        if(cancelled) return;
        const im=new Image();
        im.decoding="async";
        im.src=u;
        if(im.decode) im.decode().catch(()=>{});
      });
    };
    const ric=(typeof window!=="undefined"&&window.requestIdleCallback)
      ? window.requestIdleCallback(run,{timeout:1200})
      : setTimeout(run,60);
    return ()=>{
      cancelled=true;
      if(typeof window!=="undefined"&&window.cancelIdleCallback&&typeof ric==="number") window.cancelIdleCallback(ric);
      else clearTimeout(ric);
    };
  },[]);

  useEffect(()=>{
    (async()=>{
      const ch=await load("v6_children"), ac=await load("v6_ac"), ab=await load("v6_abs"),
            p=await load("v6_paid"), dm=await load("v6_dm"),
            bsk=await load("v6_base_seeded"),
            petD=await load("v6_pet"), discD=await load(DISCOVERY_KEY), bankD=await load(BANK_KEY),
            repeatD=await load(REPEAT_MISSION_KEY), rulesD=await load("v6_mission_rules"), memosD=await load("v6_memos"), eventsD=await load("v6_events"), supRulesD=await load("v6_supply_rules"),
            tmpl=await load("v6_tmpl"), cid=await load("v6_cid"), vac=await load("v6_vac"),
            pin=await load("v6_parent_pin"), pgender=await load("v6_parent_gender"), score=await load("v6_score"),
            reward=await load("v6_reward"), rewardReq=await load("v6_reward_requests"),
            badges=await load("v6_unlocked_badges"),
            lastLv=await load("v6_last_level"), selectedTitle=await load("v6_selected_titles"),
            treasure=await load("v6_treasure"),
            seenTitlesData=await load("v6_seen_titles"),
            earnedTitlesData=await load("v6_earned_titles"),
            specialTitleData=await load("v6_special_titles"),
            bestStreak=await load("v6_best_streak");
      let ownedDec=await load("v6_owned_decor");
      let equipDec=await load("v6_equipped_decor");
      const decPrices=await load("v6_decor_prices");
      // ── 꾸미기 아바타 데이터 로드 (v2 키. 없으면 빈 값→기본값 폴백) ──
      const avOwned=await load(AVATAR_OWNED_KEY);
      let avEquip=await load(AVATAR_EQUIPPED_KEY);
      // ── v1→v2 마이그레이션 (1회, 읽기 폴백) ──
      //  v2 데이터가 아직 없고 구 키(v6_avatar_owned)에 기록이 있으면:
      //   · v2 카탈로그에도 있는 아이템(배경 3종) → 보유 그대로 이전
      //   · 없어진 구 아이템 → 구매가만큼 코인 환불 (아래 score 반영부에서 처리)
      //  구 키는 읽기만 하고 절대 수정·삭제하지 않는다. (CLAUDE.md 준수)
      let avOwnedMerged=avOwned, avRefunds=null;
      if(!avOwned){
        const legacyOwned=await load(LEGACY_AVATAR_OWNED_KEY);
        if(legacyOwned && typeof legacyOwned==="object"){
          avOwnedMerged={}; avRefunds={};
          for(const lcid of Object.keys(legacyOwned)){
            const mig=computeAvatarMigration(legacyOwned[lcid]);
            avOwnedMerged[lcid]=mig.carryOwned;
            if(mig.refund>0) avRefunds[lcid]=mig.refund;
          }
        }
      }
      // ── 은퇴(판매 중단) 아이템 정리: 보유 제거 + 구매가 환불 (멱등: 정리 저장 후엔 재실행 안 됨) ──
      //  카탈로그에서 뺀 아이템을 이미 구매한 아이가 코인을 잃지 않도록 보호한다.
      //  환불은 아래 기존 avRefunds 반영부(꾸미기 상점 개편 환불)를 그대로 재사용한다.
      /* [2026-08-20] 사파리 부츠·가방·딸기 구두를 뺐다(사용자 확정) — 산 아이에게 값만큼 돌려준다.
         그림은 지우지 않아서(비행사 모자와 같은 방식) 다시 넣을 때 그대로 쓴다.
         [2026-10-02] 여아 하늘 나들이 옷(top_sky)도 사용자 요청으로 뺐다 — 같은 방식으로 350코인 환불.
         [2026-10-03] 남아 꼬마해적 신발(shoes_pirate_kid)을 잠깐 뺐다가 같은 날 되살려 목록에서 다시 지웠다.
         [2026-10-03] 대신 남아 옛 해적 신발(shoes_pirate)을 사용자 요청으로 뺐다 — 200코인 환불. */
      const RETIRED_AVATAR_ITEMS={ shoes_boots_desert:140, shoes_boots_ribbon:150, background_forest:120, background_galaxy:300, shoes_boots_green:100, back_backpack:250, shoes_picnic:180, top_sky:350, shoes_pirate:200 }; // { 은퇴 아이템 id: 환불 코인 } (배경은 아바타 꾸미기에서 제거됨 — 구 꾸미기 상점 배경과 중복. background_sky는 무료라 환불 없이 normalize에서 정리)
      let retiredRows=null;
      if(avOwnedMerged && typeof avOwnedMerged==="object"){
        let retiredTouched=false;
        const cleanedOwned={};
        for(const ocid of Object.keys(avOwnedMerged)){
          const list=Array.isArray(avOwnedMerged[ocid])?avOwnedMerged[ocid]:[];
          const back=[];                                   // 이 아이에게 돌려준 것들 (안내 팝업용)
          cleanedOwned[ocid]=list.filter(iid=>{
            const refundAmt=RETIRED_AVATAR_ITEMS[iid];
            if(refundAmt!==undefined){
              avRefunds=avRefunds||{};
              avRefunds[ocid]=(avRefunds[ocid]||0)+refundAmt;
              if(refundAmt>0) back.push({id:iid,...getRefundInfo(iid),price:refundAmt});
              retiredTouched=true;
              return false;
            }
            return true;
          });
          if(back.length){
            retiredRows=retiredRows||[];
            retiredRows.push({childId:ocid,items:back,sum:back.reduce((a,b)=>a+b.price,0)});
          }
        }
        if(retiredTouched){
          avOwnedMerged=cleanedOwned;
          save(AVATAR_OWNED_KEY,cleanedOwned); // 즉시 저장 → 다음 실행에서 중복 환불 방지
          /* 장착 중이었으면 그 슬롯도 비운다 — normalizeEquipped 가 '보유한 것만' 남기므로
             화면은 알아서 맞지만, 저장값에도 남겨 두면 다음에 되살릴 때 헷갈린다. */
          if(avEquip && typeof avEquip==="object"){
            const gone=new Set(Object.keys(RETIRED_AVATAR_ITEMS));
            const cleanedEq={};
            for(const ecid of Object.keys(avEquip)){
              const m=(avEquip[ecid]&&typeof avEquip[ecid]==="object")?{...avEquip[ecid]}:{};
              for(const k of Object.keys(m)) if(gone.has(m[k])) m[k]=null;
              cleanedEq[ecid]=m;
            }
            avEquip=cleanedEq; save(AVATAR_EQUIPPED_KEY,cleanedEq);
          }
        }
      }
      /* ── [2026-08-19] 꾸미기 전면 개편: 산 아바타 아이템 전액 환불 + 보유·장착 초기화 ──
         사용자 확정 — 상점을 사파리 세트 기준으로 새로 채우기로 해서, 지금까지 산 것을
         한 번에 코인으로 돌려주고 보유·장착을 비운다(새 상점에서 다시 산다).
         새 키(AVATAR_RESET_KEY) 하나로 1회만 실행한다. 기존 키·로직은 손대지 않는다
         (CLAUDE.md 8·9). 환불 코인은 아래 avRefunds 반영부가 그대로 처리한다. */
      let avatarResetRows=null;
      {
        const resetDone=await load(AVATAR_RESET_KEY);
        if(!resetDone){
          const rawOwned=(avOwnedMerged&&typeof avOwnedMerged==="object")?avOwnedMerged:{};
          const rows=[];
          for(const rcid of Object.keys(rawOwned)){
            const {items,sum}=computeAvatarRefund(rawOwned[rcid]);
            if(items.length){
              rows.push({childId:rcid,items,sum});
              avRefunds=avRefunds||{};
              avRefunds[rcid]=(avRefunds[rcid]||0)+sum;
            }
          }
          if(rows.length) avatarResetRows=rows;
          // 보유·장착 비우기 (돌려줬으므로 다시 사야 한다)
          const clearedOwned={}, clearedEquip={};
          const rawEq=(avEquip&&typeof avEquip==="object")?avEquip:{};
          for(const ocid of Object.keys(rawOwned)) clearedOwned[ocid]=[];
          for(const ecid of new Set([...Object.keys(rawEq),...Object.keys(rawOwned)])) clearedEquip[ecid]=getDefaultEquipped();
          avOwnedMerged=clearedOwned; avEquip=clearedEquip;
          save(AVATAR_OWNED_KEY,clearedOwned);
          save(AVATAR_EQUIPPED_KEY,clearedEquip);
          save(AVATAR_RESET_KEY,"1");   // 1회 표식 — 다음 실행부터 건너뛴다
        }
      }
      const avMode=await load(CHAR_DISPLAY_MODE_KEY);
      const savedSkinMap=await load("v6_kid_skin_map"); // 아이별 스킨 맵 (신규)
      const savedSkin=await load("v6_kid_skin");         // 단일 스킨 (구버전, 마이그레이션용)
      // ── 구 '꾸미기 상점'에서 뺀 카테고리(hat·border) 제거: 보유 기록 삭제 + 코인 환불 ──
      //  hat    : 신규 '아바타 꾸미기'와 중복되어 제외.
      //  border : [사용자 확정 2026-08-26] "구매하는 테두리는 장착했을때 지금 배경에
      //           안어울리는것같아" → '삭제'. 무대를 감싸던 프레임이 수채화 배경과 겉돌았다.
      //  이미 구매한 아이의 코인은 돌려준다. 가격은 아이 스킨(탐험/베이커리)·부모
      //  오버라이드(decPrices)를 반영해 산정 (베이커리 슬롯가는 모자에만 있다).
      //  멱등: 보유목록에서 해당 아이템을 지우고 즉시 저장하므로 다음 실행에선 환불 대상이 없다.
      //  (avRefunds 반영부에서 코인+내역 처리 — RETIRED_AVATAR_ITEMS 방식과 동일)
      //  ※ 저장 키(v6_owned_decor / v6_equipped_decor)와 save/load 로직은 그대로다 —
      //    지워지는 것은 은퇴한 아이템 id뿐이다 (CLAUDE.md 8).
      {
        const hatItems=(DECOR_GROUPS.find(g=>g.key==="hat")?.items)||[];
        const borderItems=(DECOR_GROUPS.find(g=>g.key==="border")?.items)||[];
        const hatIdSet=new Set(hatItems.map(h=>h.id));
        const retiredItems=[...hatItems,...borderItems];
        const retiredIdSet=new Set(retiredItems.map(h=>h.id));
        const retiredPriceFor=(id,skin)=>{
          const ov=decPrices?.[id];
          if(ov===0||ov>0) return Number(ov);                 // 부모 오버라이드 우선
          const base=retiredItems.find(h=>h.id===id);
          if(!base) return 0;
          return (skin==="cute"&&hatIdSet.has(id)) ? (BAKERY_HAT_PRICE[id]??base.price) : base.price;
        };
        if(ownedDec && typeof ownedDec==="object"){
          let retiredTouched=false;
          const cleanedOwnedDec={};
          for(const dcid of Object.keys(ownedDec)){
            const list=Array.isArray(ownedDec[dcid])?ownedDec[dcid]:[];
            const skin=(savedSkinMap&&savedSkinMap[dcid])||savedSkin||DEFAULT_SKIN;
            const kept=[]; let refund=0;
            for(const id of list){
              if(retiredIdSet.has(id)){ refund+=retiredPriceFor(id,skin); retiredTouched=true; }
              else kept.push(id);
            }
            cleanedOwnedDec[dcid]=kept;
            if(refund>0){ avRefunds=avRefunds||{}; avRefunds[dcid]=(avRefunds[dcid]||0)+refund; }
          }
          if(retiredTouched){
            ownedDec=cleanedOwnedDec;
            save("v6_owned_decor",cleanedOwnedDec);           // 즉시 저장 → 중복 환불 방지
            if(equipDec && typeof equipDec==="object"){        // 장착된 hat·border 슬롯도 정리
              const cleanedEqDec={};
              for(const ecid of Object.keys(equipDec)){
                const m=(equipDec[ecid]&&typeof equipDec[ecid]==="object")?{...equipDec[ecid]}:{};
                if("hat" in m) delete m.hat;
                if("border" in m) delete m.border;
                cleanedEqDec[ecid]=m;
              }
              equipDec=cleanedEqDec;
              save("v6_equipped_decor",cleanedEqDec);
            }
          }
        }
      }
      const sampleSeeded=await load("v6_sample_seeded");
      // ── 설치 정보 기록: 한 번도 기록된 적 없으면 최초 1회 저장 (향후 유료 전환 분기용) ──
      // installDate = 첫 실행일, isFoundingUser = 초기(무료 시작) 사용자 표식
      let inst=await load("v6_install_info");
      if(!inst || !inst.installDate){
        inst={ installDate:new Date().toISOString(), isFoundingUser:true };
        save("v6_install_info",inst); // 한 번 심으면 갱신·삭제 안 함
      }
      setInstallInfo(inst);
      /* 하단 탭 순서 + 앱 실행 횟수(1회 안내 조건) — 첫 실행의 이른 return 보다 앞에서 읽는다 */
      setNavOrder(normalizeNavOrder(await load(NAV_ORDER_KEY)));
      {
        const h=await load(NAV_HINT_KEY);
        const nh={ visits:((h&&h.visits)||0)+1, done:!!(h&&h.done) };
        save(NAV_HINT_KEY,nh); setNavHint(nh);
      }
      // (등록 학원 목록을 신규 사용자에게 펼쳐 주던 코드는 삭제 —
      //  2026-08-09 개편으로 '학원'이 하단 메뉴의 독립 칸이 되어 접히지 않는다.)
      // 결제(프리미엄) 상태 복원: 인앱결제 성공 시 저장된 값을 읽어온다.
      const paid=await load("v6_paid_premium");
      if(paid===true) setIsPaidPremium(true);
      // 완전 최초 실행(저장된 아이 데이터 없음)이면 온보딩 시작 (샘플 주입 안 함)
      if(!ch && !sampleSeeded){
        save("v6_sample_seeded","1");
        /* [버그 수정 2026-11-27] 첫 실행은 여기서 일찍 끝나서, 아래에서 읽는 새 기록들이 '불러오기 전(null)'으로 남았다
           → 성장 장비 지급·보호권 판단이 다음 실행까지 멈추고, 샘플 안내도 안 떴다. 빈 값으로 시작시킨다. */
        setGrowthGranted({}); setGrowthRefund({}); setShieldData({}); setSampleHintSeen(false);
        setLoaded(true);
        const onbDone=await load("v6_onboarding_done");
        if(!onbDone) setShowOnboarding(true);
        return;
      }
      /* [버그 수정 2026-12-03 · B3] 첫 실행에 v6_sample_seeded 를 바로 적어서, 환영 화면이나 온보딩 도중에
         앱을 닫으면 다음 실행부터 온보딩이 다시 안 떴다(기본 아이 '아이'로 바로 들어감).
         → 온보딩 완료 기록이 없고 '실제로 쓴 흔적'도 없으면 온보딩을 다시 연다.
         완료 기록 키가 생기기 전부터 쓰던 사용자는 학원·점수 기록이 있으니 여기 걸리지 않는다
         (온보딩을 마치면 아이·학원을 새로 만들기 때문에, 기록이 있는 사용자에게 띄우면 안 된다). */
      {
        const onbDone=await load("v6_onboarding_done");
        const hasAc=!!ac&&typeof ac==="object"&&Object.values(ac).some(l=>Array.isArray(l)&&l.length>0);
        const hasScore=!!score&&typeof score==="object"&&Object.values(score).some(v=>v&&Array.isArray(v.history)&&v.history.length>0);
        const fewKids=!Array.isArray(ch)||ch.length<=1;
        if(!onbDone&&!hasAc&&!hasScore&&fewKids){
          setGrowthGranted({}); setGrowthRefund({}); setShieldData({}); setSampleHintSeen(false);
          setLoaded(true);
          setShowOnboarding(true);
          return;
        }
      }
      if(ch) setChildren(ch);
      if(ac) setAcademies(ac); if(ab) setAbsences(ab);
      if(p) setPaidStatus(p); if(dm) setDayMemos(dm);
      /* 일별 데이터는 달별로 쪼개 저장한다 (utils/dailyStore.js).
         쪼갠 게 없으면 예전 키 v6_daily 에서 읽어 한 번 옮기고, 옮긴 걸 다시 읽어
         원본과 같은지 확인한 뒤에만 예전 키를 정리한다. */
      const _daily=await loadOrMigrateDaily(TODAY);
      setDailyData(_daily.dailyData);
      /* 방금 저장한(또는 이미 저장돼 있던) 상태를 기준선으로 잡아 둔다 —
         이러면 앱을 켤 때 전체를 다시 쓰지 않고, 이후 바뀐 달만 저장한다. */
      lastSavedDailyRef.current=_daily.dailyData;
      if(_daily.migrated&&!_daily.verified) console.warn("[일별 저장] 월별 분할 검증 실패 — 예전 키를 그대로 씁니다");
      if(_daily.removed?.length) console.info("[일별 저장] 보관 기간(1년)이 지난 "+_daily.removed.length+"개월 정리:",_daily.removed.join(", "));
      const payI=await load("v6_fee_pay_info"); if(payI) setPayInfo(payI);
      if(bsk) setBaseSeededKeys(bsk);
      if(petD) setPetData(petD);
      if(discD) setDiscoveryData(discD);
      if(bankD&&typeof bankD==="object") setBankData(bankD);
      if(savedSkinMap && typeof savedSkinMap==="object"){
        setSkinByChild(savedSkinMap);
      } else if(savedSkin && SKINS[savedSkin] && ch){
        // 구버전(단일 스킨) → 기존 모든 아이에 적용해 마이그레이션
        const migrated={}; ch.forEach(c=>{ migrated[c.id]=savedSkin; });
        setSkinByChild(migrated);
        save("v6_kid_skin_map",migrated);
      }
      if(tmpl) setTemplates(tmpl);
      if(cid) setChildId(cid);
      if(vac) setVacations(vac);
      if(pin) setParentPin(pin);
      if(pgender) setParentGender(pgender);
      const recQ=await load("v6_recovery_q");
      if(recQ) setRecoveryQuestion(recQ);
      const recA=await load("v6_recovery_a");
      if(recA) setRecoveryAnswer(recA);
      const lastBk=await load("v6_last_backup_date");
      if(lastBk) setLastBackupDate(lastBk);
      const lastNd=await load("v6_last_nudge_date");
      if(lastNd) setLastNudgeDate(lastNd);
      // ── 아바타 개편 환불 반영 (마이그레이션과 함께 1회만 실행됨) ──
      let scoreFinal=score;
      if(avRefunds && Object.keys(avRefunds).length){
        scoreFinal={...(score||{})};
        for(const rcid of Object.keys(avRefunds)){
          const cur=scoreFinal[rcid]||{xp:0,coin:0,history:[]};
          const amt=avRefunds[rcid];
          scoreFinal[rcid]={...cur,
            coin:addCoinKeepDebt(cur.coin??cur.balance??cur.total??0,amt),
            history:[...(cur.history||[]),{id:newId(),point:0,xp:0,coin:amt,date:TODAY,type:"avatar_refund",memo:`꾸미기 상점 개편 코인 환불 +${amt}`}]
          };
        }
        save("v6_score",scoreFinal); // 즉시 저장 (v2 키 생성 후엔 재실행 안 됨)
      }
      /* 환불 안내 팝업 — 코인을 넣은 뒤에 띄운다. 지금 등록된 아이 것만 보여 준다
         (지운 아이 몫도 코인은 돌려주지만 안내에 이름이 없으면 헷갈린다). */
      /* 전면 개편 환불(1회)과 은퇴 아이템 환불을 한 팝업에 합쳐서 보여 준다 */
      const noticeRows=(()=>{
        if(!avatarResetRows && !retiredRows) return null;
        const byChild=new Map();
        for(const r of [...(avatarResetRows||[]),...(retiredRows||[])]){
          const cur=byChild.get(r.childId)||{childId:r.childId,items:[],sum:0};
          cur.items=[...cur.items,...r.items]; cur.sum+=r.sum;
          byChild.set(r.childId,cur);
        }
        return [...byChild.values()];
      })();
      if(noticeRows){
        const chList=Array.isArray(ch)?ch:[];
        const rows=noticeRows
          .map(r=>({...r,childName:chList.find(c=>c.id===r.childId)?.name}))
          .filter(r=>!!r.childName);
        if(rows.length) setAvatarResetNotice({
          rows, total:rows.reduce((a,r)=>a+r.sum,0), multi:chList.length>1,
          full:!!avatarResetRows,   // 전면 개편이 낀 경우에만 '모두 환불' 이라고 쓴다
        });
      }
      if(scoreFinal) setScoreData(scoreFinal);
      if(reward) setRewardData(reward);
      if(rewardReq) setRewardRequests(rewardReq);
      if(badges) setUnlockedBadgeIds(badges);
      if(lastLv) setLastLevelByChild(lastLv);
      if(selectedTitle) setSelectedTitles(selectedTitle);
      if(treasure) setTreasureData(treasure);
      if(repeatD) setRepeatMissions(normalizeRepeat(repeatD,DEFAULT_HOMEWORK_SCORE));
      if(rulesD&&typeof rulesD==="object") setMissionRules(rulesD);
      if(supRulesD&&typeof supRulesD==="object") setSupplyRules(supRulesD);
      if(memosD&&typeof memosD==="object") setMemoList(memosD);
      if(eventsD&&typeof eventsD==="object") setEventList(eventsD);
      if(seenTitlesData) setSeenTitles(seenTitlesData);
      if(earnedTitlesData) setEarnedTitleIds(earnedTitlesData);
      if(specialTitleData) setSpecialTitles(specialTitleData);
      if(bestStreak) setBestStreakData(bestStreak);
      if(ownedDec) setOwnedDecor(ownedDec);
      if(equipDec) setEquippedDecor(equipDec);
      if(decPrices) setDecorPrices(decPrices);
      // ── 꾸미기 아바타 주입: 아이별로 normalize(손상·구버전 방어) ──
      {
        const rawOwned = (avOwnedMerged && typeof avOwnedMerged==="object") ? avOwnedMerged : {};
        const rawEquip = (avEquip && typeof avEquip==="object") ? avEquip : {};
        const rawMode  = (avMode  && typeof avMode ==="object") ? avMode  : {};
        const nextOwnedMap={}, nextEquipMap={}, nextModeMap={};
        const cids=new Set([
          ...Object.keys(rawOwned), ...Object.keys(rawEquip), ...Object.keys(rawMode),
        ]);
        for(const cid of cids){
          const o=normalizeOwned(rawOwned[cid]);
          nextOwnedMap[cid]=o;
          nextEquipMap[cid]=normalizeEquipped(rawEquip[cid], o);
          nextModeMap[cid]=(rawMode[cid]===CHAR_DISPLAY_AVATAR||rawMode[cid]===CHAR_DISPLAY_GROWTH)
            ? rawMode[cid] : DEFAULT_CHAR_DISPLAY_MODE;
        }
        setAvatarOwned(nextOwnedMap);
        setAvatarEquipped(nextEquipMap);
        setCharDisplayMode(nextModeMap);
      }
      const tipSeen=await load("v6_first_mission_tip_seen");
      if(tipSeen) setFirstTipSeen(true);
      const pinHint=await load("v6_pin_hint_seen");
      if(pinHint) setPinHintSeen(true);
      { const dm=await load(DAY_MOOD_KEY); setDayMood(dm&&typeof dm=="object"?dm:{}); }
      { const ms=await load(MIND_CHARGE_SEEN_KEY); setMindSeen(ms&&typeof ms=="object"?ms:{}); }
      { const rs=await load(WEEKLY_REPORT_SEEN_KEY); setReportSeen(rs&&typeof rs=="object"?rs:{}); }
      const shieldD=await load(STREAK_SHIELD_KEY);
      setShieldData(shieldD&&typeof shieldD==="object"?shieldD:{});
      setSampleHintSeen(!!(await load(SAMPLE_HINT_KEY)));
      { const ps=await load("v6_petshop_hint"); setPetShopSeen(ps&&typeof ps==="object"?ps:{}); }
      { const tn=await load("v6_title_new_seen"); setTitleNewSeen(tn&&typeof tn==="object"?tn:{}); }
      { const sn=await load("v6_shop_new_seen"); setShopNewSeen(sn&&typeof sn==="object"?sn:{}); }
      { const rs=await load("v6_child_reset_on"); setChildResetOn(rs&&typeof rs==="object"?rs:{}); }
      const gGranted=await load(GROWTH_GEAR_KEY);
      setGrowthGranted(gGranted&&typeof gGranted==="object"?gGranted:{});
      const gRefund=await load(GROWTH_REFUND_KEY);
      setGrowthRefund(gRefund&&typeof gRefund==="object"?gRefund:{});
      const avHint=await load("v6_avatar_hint_by_child");
      if(avHint&&typeof avHint==="object") setAvatarHintMap(avHint);
      const sfxSaved=await load("v6_sfx_on");          // 없으면(처음) 켜짐
      if(sfxSaved===false){ setSfxOn(false); setSfxEnabled(false); }
      const rAge=await load("v6_reward_age_group");
      if(rAge) setRewardAgeFallback(rAge);
      const rAgeBy=await load("v6_reward_age_by_child");
      if(rAgeBy) setRewardAgeByChild(rAgeBy);
      /* ── 마지막으로 보던 화면 되살리기 (사용자 요청 2026-08-09) ──
         지금까지 화면 위치(모드·탭)는 리액트 상태로만 들고 있어서, 다른 앱을 잠깐 쓰는 사이
         안드로이드가 웹뷰를 정리해 버리면 다시 켤 때 늘 아이용 탐험 탭에서 시작했다.
         새 키(v6_ui_last)에만 적고, 기존 저장 키는 건드리지 않는다 (CLAUDE.md 8·9).
         엄마용은 '잠깐 나갔다 온 경우'(PARENT_RESUME_MS)에만 되살린다 — PIN으로 가려 둔
         화면이라, 한참 지난 뒤에도 열려 있으면 아이가 그대로 들어갈 수 있다. */
      const lastUi=await load("v6_ui_last");
      if(lastUi&&typeof lastUi==="object"){
        if(["area","today","growth"].includes(lastUi.tab)) setChildTab(lastUi.tab);
        const gap=Date.now()-Number(lastUi.at||0);
        if(lastUi.mode==="parent"&&gap>=0&&gap<PARENT_RESUME_MS){
          setAppMode("parent");
          /* [2026-08-16] '학원' 탭을 없앴다. 마지막 화면으로 저장돼 있으면 그대로
             복원했을 때 아무것도 안 그려지고 하단에도 그 칸이 없어 갇힌다 → 홈으로 보낸다. */
          /* 미션 탭은 비밀번호로 여는 곳이라(2026-11-22) 되살리지 않고 홈으로 */
          /* [버그 수정 2026-11-24] 학원비·보상·더보기 칸이 없어졌다 — 그 탭이 마지막 화면으로 저장돼 있으면
             빈 화면에 갇힌다. 지금 하단에 있는 칸(홈·달력·결석·기타)만 되살리고 나머지는 홈으로 */
          if(typeof lastUi.ptab==="string") setTab(["home","academy","calendar","absence","etc"].includes(lastUi.ptab)?lastUi.ptab:"home");
        }
      }
      setLoaded(true);
    })();
  },[]);

  /* ── 자정 넘김 (사용자 보고 2026-08-15) ────────────────────────────────
     TODAY 는 앱을 켤 때 한 번만 계산되던 값이라, 폰에서 앱을 끄지 않고 날이 바뀌면
     출석·오늘의 미션·연속 달성·일별 저장 키가 계속 어제 날짜로 기록됐다.
     1분마다, 그리고 앱으로 돌아올 때 확인해서 날짜가 바뀌었으면
     TODAY 를 갱신하고(dates.js의 라이브 바인딩) 화면을 다시 그린다.
     '오늘'을 보고 있던 날짜 상태들만 새 날짜로 따라 옮긴다 —
     지난 날짜를 일부러 열어 둔 경우에는 건드리지 않는다.
     저장하지 않는다(새 키 없음). */
  /* 값은 안 쓴다 — 날짜가 바뀐 걸 알리려고 화면을 다시 그리게 하는 용도다. */
  const [dayStamp,setDayStamp]=useState(TODAY);
  useEffect(()=>{
    const check=()=>{
      const prev=TODAY;
      const next=refreshToday();
      if(!next) return;
      setChildDate(d=>d===prev?next:d);
      setHomeDate(d=>d===prev?next:d);
      setRewardDate(d=>d===prev?next:d);
      setAbsMonth(m=>m===prev.slice(0,7)?next.slice(0,7):m);
      /* [QA 2026-12-10] 12/31 밤에 켜 둔 앱이 1/1 로 넘어가도 달력·학원비 탭이 12월에 머물렀다 —
         '오늘이 있는 달'을 보고 있던 경우에만 새 달로 따라 옮긴다 (다른 달을 열어 둔 경우는 그대로) */
      const [py,pm]=prev.split("-").map(Number), [ny,nm]=next.split("-").map(Number);
      if(py!==ny||pm!==nm){
        setCalDate(d=>(d instanceof Date&&d.getFullYear()===py&&d.getMonth()+1===pm)?new Date(ny,nm-1,1):d);
        setFeeMonth(m=>{ if(m!==pm) return m; setFeeYear(y=>y===py?ny:y); return nm; });   // 같은 달을 보고 있을 때만 해도 함께
      }
      setCalSelDate(d=>d===prev?next:d);
      setDayStamp(next);
    };
    const id=setInterval(check,60000);
    const onVis=()=>{ if(!document.hidden) check(); };
    document.addEventListener("visibilitychange",onVis);
    window.addEventListener("focus",check);
    return ()=>{ clearInterval(id); document.removeEventListener("visibilitychange",onVis); window.removeEventListener("focus",check); };
  },[]);

  useEffect(()=>{ if(loaded) save("v6_children",children); },[children,loaded]);
  /* 마지막 화면 기록 — 탭·모드가 바뀔 때마다, 그리고 앱이 뒤로 넘어갈 때 한 번 더 (at 갱신용).
     at 은 '마지막으로 앱을 쓴 시각'이라, 엄마용을 켜 둔 채 한참 있다가 나가도
     나가는 순간이 기준이 된다. */
  const uiNowRef=useRef({mode:appMode,tab:childTab,ptab:tab});
  uiNowRef.current={mode:appMode,tab:childTab,ptab:tab};
  useEffect(()=>{ if(loaded) save("v6_ui_last",{...uiNowRef.current,at:Date.now()}); },[appMode,childTab,tab,loaded]);

  useEffect(()=>{
    if(!loaded) return;
    const stamp=()=>save("v6_ui_last",{...uiNowRef.current,at:Date.now()});
    const onVis=()=>{ if(document.hidden) stamp(); };
    document.addEventListener("visibilitychange",onVis);
    window.addEventListener("pagehide",stamp);
    return ()=>{ document.removeEventListener("visibilitychange",onVis); window.removeEventListener("pagehide",stamp); };
  },[loaded]);
  // 안전장치: 아이모드에 있는 동안에는 보상탭 잠금을 항상 유지(어떤 경로로 진입하든 PIN 재요구).
  useEffect(()=>{ if(appMode==="child" && rewardUnlocked) setRewardUnlocked(false); },[appMode,rewardUnlocked]);
  /* 안전장치 — 잠긴 채로 미션 탭에 와 있으면(어떤 길로든) 홈으로 (2026-11-22) */
  useEffect(()=>{ if(appMode==="parent" && tab==="mission" && !rewardUnlocked) setTab("home"); },[appMode,tab,rewardUnlocked]);
  useEffect(()=>{ if(loaded) save("v6_kid_skin_map",skinByChild); },[skinByChild,loaded]);
  useEffect(()=>{ if(loaded) save("v6_ac",academies); },[academies,loaded]);
  useEffect(()=>{ if(loaded) save("v6_abs",absences); },[absences,loaded]);
  useEffect(()=>{ if(loaded) save("v6_paid",paidStatus); },[paidStatus,loaded]);
  useEffect(()=>{ if(loaded) save("v6_fee_pay_info",payInfo); },[payInfo,loaded]);
  /* 고른 아이가 줄 밖으로 밀려 있으면 가운데로 끌어온다 (사용자 확정 2026-08-09).
     아이가 많을 때 지금 보고 있는 아이가 어디 있는지 매번 찾지 않아도 된다. */
  useEffect(()=>{
    const box=childStripRef.current; if(!box) return;
    const el=box.querySelector(`[data-child="${childId}"]`); if(!el) return;
    const to=el.offsetLeft-(box.clientWidth-el.offsetWidth)/2;
    box.scrollTo({left:Math.max(0,to),behavior:"smooth"});
  },[childId,appMode,children.length]);
  useEffect(()=>{ if(loaded) save("v6_dm",dayMemos); },[dayMemos,loaded]);
  /* [성능 2026-08-15] 예전엔 미션 하나 체크할 때마다 지금까지 쌓인 모든 날짜를
     통째로 문자열로 만들어 저장했다(400만 글자에서 176ms, 폰은 3~5배).
     이제 바뀐 달만 저장한다 — 몇 년을 써도 한 달치 쓰기로 고정된다.
     어느 달이 바뀌었는지는 직전 저장본과 참조 비교로 찾는다(문자열로 안 만든다). */
  useEffect(()=>{
    if(!loaded) return;
    const prev=lastSavedDailyRef.current;
    const dirty=dirtyMonths(prev,dailyData);
    lastSavedDailyRef.current=dailyData;
    if(dirty&&dirty.size===0) return;      // 실제로 바뀐 달이 없으면 저장 안 한다
    saveDailyShards(dailyData,dirty);
  },[dailyData,loaded]);
  useEffect(()=>{ if(loaded) save("v6_base_seeded",baseSeededKeys); },[baseSeededKeys,loaded]);
  useEffect(()=>{ if(loaded) save("v6_pet",petData); },[petData,loaded]);
  useEffect(()=>{ if(loaded) save(DISCOVERY_KEY,discoveryData); },[discoveryData,loaded]);
  useEffect(()=>{ if(loaded) save(BANK_KEY,bankData); },[bankData,loaded]);
  useEffect(()=>{ if(loaded) save(REPEAT_MISSION_KEY,repeatMissions); },[repeatMissions,loaded]);
  useEffect(()=>{ if(loaded) save("v6_mission_rules",missionRules); },[missionRules,loaded]);
  useEffect(()=>{ if(loaded) save("v6_supply_rules",supplyRules); },[supplyRules,loaded]);
  useEffect(()=>{ if(loaded) save("v6_memos",memoList); },[memoList,loaded]);
  useEffect(()=>{ if(loaded) save("v6_events",eventList); },[eventList,loaded]);
  /* 오늘의 발견 — 하루 1개. [사용자 확정] 미션과 무관하다.
     지도 위 아이가 '이전 학원을 마치고 이동하며 발견 지점을 지나간 순간'
     (AdventureMap의 시간 기준 판정 → onSparkPass) 기록한다.
     · 무엇이 나올지는 (아이, 날짜) 고정 시드라 다시 그려도 새로고침해도 안 바뀐다.
     · 이미 그날 기록이 있으면 아무것도 안 한다 (하루 1개 가드). */
  /* 수집품(오늘의 발견)이 열리는 첫 날 — 그 아이가 학원을 처음 등록한 날.
     [사용자 확정 2026-08-09] 날짜를 뒤로 넘기기만 해도 지나간 날마다 수집품이 계속 쌓였다.
     지난 날짜를 보는 건 '일정 확인'이지 탐험이 아니므로, 학원 등록 전 날짜에는 안 준다.
     등록일(createdAt)이 없는 예전 학원은 설치일을 기준으로 삼는다 — 설치일은
     첫 학원 등록일보다 이르면 이르지 늦지 않아, 기존 사용자가 쓰던 날짜를 잃지 않는다. */
  const discoveryStartOf=(cid)=>{
    const made=(academies[cid]||[]).map(a=>a.createdAt).filter(Boolean)
      .map(v=>{ const t=new Date(v); return isNaN(t)?null:toStr(t); }).filter(Boolean).sort();
    if(made.length) return made[0];
    const inst=installInfo?.installDate?new Date(installInfo.installDate):null;
    return (inst&&!isNaN(inst))?toStr(inst):TODAY;
  };
  /* 그 날짜에 수집품을 얻을 수 있는지 — **오늘 하루뿐**이다.
     [사용자 확정 2026-08-27] "오늘의 발견은 오늘만 나오는 거야."
     예전엔 d<=TODAY 라 날짜를 뒤로 넘기면 지나간 날의 발견이 그 자리에서 도감에 들어왔다.
     지도(AdventureMap)가 지난 날짜를 '이미 길을 다 걸은 것'으로 쳐서(mode==="past")
     들어가자마자 발견 지점을 지난 것이 되기 때문이다 — 하루씩 뒤로 넘기며 도감을
     채울 수 있었다. 앞날을 막아 둔 것과 같은 구멍이라 뒷날도 똑같이 막는다.
     ※ 이미 받아 둔 지난 날의 발견은 그대로 남는다 (기록을 지우는 게 아니다). */
  const canDiscoverOn=(cid,d)=>!!d && d===TODAY && d>=discoveryStartOf(cid);

  const handleSparkPass=(d)=>{
    if(!loaded||!childId) return;
    if(!canDiscoverOn(childId,d)) return;
    if(!getDiscoveryOn(discoveryData,childId,d)) playSfx("discovery");   // 오늘 처음 발견할 때만 반짝
    /* [정리 2026-08-15] 예전엔 렌더 시점의 discoveryData 로 '이미 있나'를 보고
       그 값에서 만든 결과를 통째로 덮어썼다. 한 틱에 두 번 불리면 뒤엣것이
       앞엣것을 지울 수 있는 모양이라, prev 기준으로 판단하고 바꾼다
       (giveTreasureForQuestOnce 와 같은 방식). 안 바뀌면 prev 를 그대로 돌려
       리렌더도 일어나지 않는다. */
    setDiscoveryData(prev=>{
      const {isNew,next}=recordDiscovery(prev,childId,d);
      return isNew?next:prev;
    });
    /* 펫 연결 발견의 "먹이 +1" 연출은 지도 발견 지점 위에서 나온다 (사용자 확정 —
       펫이 화면에 안 보일 때가 많아서. AdventureMap의 spark.gain). 펫 말풍선 ❤️는 유지. */
  };
  useEffect(()=>{ if(loaded) save("v6_tmpl",templates); },[templates,loaded]);
  useEffect(()=>{ if(loaded) save("v6_cid",childId); },[childId,loaded]);
  useEffect(()=>{ if(loaded) save("v6_vac",vacations); },[vacations,loaded]);
  useEffect(()=>{ if(loaded) save("v6_parent_pin",parentPin); },[parentPin,loaded]);
  useEffect(()=>{ if(loaded) save("v6_parent_gender",parentGender); },[parentGender,loaded]);
  useEffect(()=>{ if(loaded) save("v6_recovery_q",recoveryQuestion); },[recoveryQuestion,loaded]);
  useEffect(()=>{ if(loaded) save("v6_recovery_a",recoveryAnswer); },[recoveryAnswer,loaded]);

  // ── 백업 권유(넛지) 로직 ──
  // 규칙:
  //  · 백업 이력 있음 → 마지막 백업일 + 30일 경과 후, 그 이후 첫 진입에 권유
  //  · 백업 이력 없음 → 설치일 기준. 첫 안내는 15일째 이후 첫 진입(신규 잔소리 방지),
  //    안내한 뒤에도 백업 안 하면 마지막 안내일 + 30일 경과 후 첫 진입에 다시 안내
  //  · "정확히 N일째"가 아니라 "기준일 + 주기가 지났는지"로 판정하므로 그날을 놓쳐도 다음 진입에 뜸
  const BACKUP_NUDGE_DAYS = 30;       // 권유 주기
  const BACKUP_NUDGE_FIRST_DAYS = 15; // 신규(백업 이력 없음) 첫 안내 시점
  // 기준일로부터 경과 일수 계산 (날짜 없으면 null)
  const daysSince = (dateStr)=>{
    if(!dateStr) return null;
    const diff = Math.floor((new Date(TODAY) - new Date(dateStr)) / 86400000);
    return diff < 0 ? 0 : diff;
  };
  const daysSinceBackup  = daysSince(lastBackupDate);
  const daysSinceInstall = daysSince(installInfo?.installDate);
  const daysSinceNudge   = daysSince(lastNudgeDate);
  // 설치 시각으로부터 경과 시간(시간 단위). 신규 사용자 샘플 학원 버튼의 24시간 노출 판정용.
  // daysSinceInstall(날짜 기준)과 달리 설치한 '시각'부터 정확히 24시간을 본다.
  const hoursSinceInstall = (()=>{
    if(!installInfo?.installDate) return null;
    const diff = (Date.now() - new Date(installInfo.installDate).getTime()) / 3600000;
    return diff < 0 ? 0 : diff;
  })();
  // 엄마모드로 들어올 때 1회: 규칙에 맞으면 권유 모달 표시
  useEffect(()=>{
    if(!loaded) return;
    if(appMode!=="parent"){ setBackupNudgeChecked(false); return; } // 엄마모드 벗어나면 다음 진입 때 다시 체크 가능
    if(backupNudgeChecked) return; // 이번 진입에서 이미 체크함
    setBackupNudgeChecked(true);
    let needNudge = false;
    if(lastBackupDate!==null){
      // 백업한 적 있음 → 마지막 백업일 + 30일 경과 후 첫 진입
      needNudge = daysSinceBackup!==null && daysSinceBackup>=BACKUP_NUDGE_DAYS;
    } else if(daysSinceInstall!==null){
      // 백업한 적 없음
      if(lastNudgeDate===null){
        // 아직 한 번도 안내 안 함 → 설치 15일 경과 후 첫 진입
        needNudge = daysSinceInstall>=BACKUP_NUDGE_FIRST_DAYS;
      } else {
        // 이미 안내한 적 있음 → 마지막 안내일 + 30일 경과 후 첫 진입
        needNudge = daysSinceNudge!==null && daysSinceNudge>=BACKUP_NUDGE_DAYS;
      }
    }
    if(needNudge){
      setLastNudgeDate(TODAY);
      save("v6_last_nudge_date",TODAY); // 안내일 기록 → 다음 주기 계산 기준
      setTimeout(()=>setShowBackupNudge(true), 700);
    }
  },[appMode,loaded,backupNudgeChecked,lastBackupDate,daysSinceBackup,daysSinceInstall,lastNudgeDate,daysSinceNudge]);
  // 엄마모드 비번 안내를 본 것으로 기록 (다음부터 숨김)
  const markPinHintSeen=()=>{
    if(!pinHintSeen){ setPinHintSeen(true); save("v6_pin_hint_seen","1"); }
  };
  useEffect(()=>{ if(loaded) save("v6_score",scoreData); },[scoreData,loaded]);
  // ── 꾸미기 아바타 자동저장 (신규 키) ──
  useEffect(()=>{ if(loaded) save(AVATAR_OWNED_KEY,avatarOwned); },[avatarOwned,loaded]);
  useEffect(()=>{ if(loaded) save(AVATAR_EQUIPPED_KEY,avatarEquipped); },[avatarEquipped,loaded]);
  useEffect(()=>{ if(loaded) save(CHAR_DISPLAY_MODE_KEY,charDisplayMode); },[charDisplayMode,loaded]);
  useEffect(()=>{ if(loaded&&growthGranted) save(GROWTH_GEAR_KEY,growthGranted); },[growthGranted,loaded]);
  /* [사용자 확정 2026-11-27] 성장 장비 1회 환불 — 레벨 선물이 되기 전에 코인으로 산 성장 장비 값을 아이마다 한 번 돌려준다.
     장비는 그대로 둔다. 표식을 먼저 세워 두 번 돌려주지 않는다(동기 거울로 판단). */
  useEffect(()=>{
    if(!loaded||!growthRefund) return;
    const doneMap=growthRefundRef.current||{};
    const todo=children.filter(c=>!doneMap[c.id]);
    if(todo.length===0) return;
    const next={...doneMap};
    const msgs=[];
    for(const c of todo){
      next[c.id]=true;
      const g=c.gender==="girl"?"girl":"boy";
      const {total,ids}=computeGrowthRefund(scoreRef.current[c.id]?.history,g);
      if(total>0){
        refundCoin(c.id,total,`성장 장비 코인 환불 (${ids.map(id=>itemLabel(getAvatarItem(id),g)).join(", ")})`);
        msgs.push(`${c.name} ${TM.coinEmoji}${total}`);
      }
    }
    setGrowthRefund(next);
    save(GROWTH_REFUND_KEY,next);
    if(msgs.length) showToast(`🎁 성장 장비가 레벨 선물이 되어 산 값을 돌려줬어요 · ${msgs.join(" · ")}`,3200);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[loaded,growthRefund,children]);
  /* [사용자 확정 2026-11-27] 레벨 성장 장비 자동 지급 — 레벨에 오르면 그 레벨까지의 장비를 공짜로 옷장에 넣고 입힌다.
     산 장비를 입은 칸은 그대로 두고 옷장에만 넣는다(computeGrowthGrant). 한 번 준 건 기록해 다시 입히지 않는다.
     처음 기록을 만드는 아이(업데이트 직후·새 아이)는 조용히 채우고, 그 뒤 레벨업으로 받을 때만 알려 준다. */
  useEffect(()=>{
    if(!loaded||!growthGranted) return;
    const grantedMap=growthGrantedRef.current||{};
    let nextGranted=null, nextOwnedMap=null, nextEqMap=null;
    const gearEvents=[];
    for(const c of children){
      const cid=c.id;
      const g=c.gender==="girl"?"girl":"boy";
      const lv=getChildLevel(cid)?.level||1;
      const r=computeGrowthGrant(getAvatarOwned(cid),getAvatarEquipped(cid),grantedMap[cid]||[],lv,g);
      if(!r.changed) continue;
      nextGranted={...(nextGranted||grantedMap),[cid]:r.nextGranted};
      nextOwnedMap={...(nextOwnedMap||{}),[cid]:r.nextOwned};
      nextEqMap={...(nextEqMap||{}),[cid]:r.nextEquipped};
      /* [사용자 확정 2026-11-27] 레벨업으로 새로 받은 장비는 진화 단계별 축하 팝업으로 알린다(레벨업 팝업 뒤에 차례로).
         처음 기록을 만드는 아이(업데이트 직후·새 아이)는 조용히 채운다. */
      if(Array.isArray(grantedMap[cid])&&r.newly.length){
        const byLv={};
        for(const id of r.newly){ const lv=getGrowthGearLevel(id,g)||0; (byLv[lv]=byLv[lv]||[]).push(id); }
        for(const lv of Object.keys(byLv).map(Number).sort((a,b)=>a-b)){
          const ids=byLv[lv], held=ids.filter(id=>r.held.includes(id));
          const names=ids.map(id=>itemLabel(getAvatarItem(id),g));
          const last=names[names.length-1]; const code=last.charCodeAt(last.length-1)-0xAC00;
          const josa=(code>=0&&code<=11171&&code%28!==0)?"을":"를";
          const others=children.length>1?`${c.name} · `:"";
          /* [사용자 요청 2026-12-11] 폭죽 대신 방금 진화한 캐릭터 1장 + 'N단계 진화 선물!' */
          const _charImg=(kidSkin==="cute"?BAKERY_CHAR_IMG:ADV_CHAR_IMG)[g]?.[ADV_CHAR_STAGE_OF(lv)]||null;
          gearEvents.push({type:"gear",emoji:"🎉",cid,gender:g,ids,held,charImg:_charImg,
            title:`${growthStageOfLevel(lv)||""}단계 진화 선물!`,
            name:`${names.join(" · ")}${josa} 받았어요!`,
            desc:held.length===0
              ?`${others}Lv.${lv} 성장 선물이에요. 바로 입혀 줬어요!`
              :held.length===ids.length
                ?`${others}지금 입은 꾸미기는 그대로 두고 옷장에 넣었어요.\n바로 갈아입어 볼까요?`
                :`${others}입을 수 있는 건 바로 입혀 줬어요.\n${held.map(id=>itemLabel(getAvatarItem(id),g)).join(" · ")}은(는) 옷장에 넣었어요.`});
        }
      }
    }
    if(!nextGranted) return;
    setAvatarOwned(prev=>({...prev,...nextOwnedMap}));
    setAvatarEquipped(prev=>({...prev,...nextEqMap}));
    setGrowthGranted(nextGranted);
    if(gearEvents.length) setTimeout(()=>gearEvents.forEach(ev=>showGameEvent(ev)),200);   // 레벨업(진화) 팝업(50ms 뒤 큐에 들어감)보다 뒤에
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[loaded,growthGranted,children,scoreData,childId,avatarOwned]);   // avatarOwned: 백업 복원 뒤 빠진 성장 장비를 바로 메운다
  /* [버그 수정 2026-12-12] 아이폰에서 아이 화면 아래쪽이 깜빡였다 — 페이지 끝 너머(문서 바탕)는 흰색인데 화면은 아이보리라,
     끝까지 내려 통통 튈 때나 사파리 아래 주소창이 바탕색을 따라 바뀔 때 경계가 번쩍였다.
     → 문서 바탕을 지금 화면의 맨 아래 색과 같게 맞춘다 (아이 탐험: 종이 아래색 / 그 밖: 앱 바탕색) */
  useEffect(()=>{
    const col=appMode==="child"&&kidSkin!=="cute"?"#F3E7DA":appMode==="parent"?"#fff":C.bg;   /* 엄마 화면은 흰 바탕 (2026-12-18) */
    try{ document.documentElement.style.backgroundColor=col; document.body.style.backgroundColor=col; }catch(e){}
  },[appMode,kidSkin]);
  useEffect(()=>{ if(loaded) save("v6_reward",rewardData); },[rewardData,loaded]);
  useEffect(()=>{ if(loaded) save("v6_reward_requests",rewardRequests); },[rewardRequests,loaded]);
  useEffect(()=>{ if(loaded) save("v6_unlocked_badges",unlockedBadgeIds); },[unlockedBadgeIds,loaded]);
  useEffect(()=>{ if(loaded) save("v6_last_level",lastLevelByChild); },[lastLevelByChild,loaded]);
  useEffect(()=>{ if(loaded) save("v6_selected_titles",selectedTitles); },[selectedTitles,loaded]);
  useEffect(()=>{ if(loaded) save("v6_treasure",treasureData); },[treasureData,loaded]);
  useEffect(()=>{ if(loaded) save("v6_seen_titles",seenTitles); },[seenTitles,loaded]);
  useEffect(()=>{ if(loaded) save("v6_earned_titles",earnedTitleIds); },[earnedTitleIds,loaded]);
  useEffect(()=>{ if(loaded) save("v6_special_titles",specialTitles); },[specialTitles,loaded]);
  useEffect(()=>{ if(loaded) save("v6_best_streak",bestStreakData); },[bestStreakData,loaded]);
  useEffect(()=>{ if(loaded&&shieldData) save(STREAK_SHIELD_KEY,shieldData); },[shieldData,loaded]);
  useEffect(()=>{ if(loaded&&dayMood) save(DAY_MOOD_KEY,dayMood); },[dayMood,loaded]);
  useEffect(()=>{ if(loaded&&mindSeen) save(MIND_CHARGE_SEEN_KEY,mindSeen); },[mindSeen,loaded]);
  useEffect(()=>{ if(loaded&&reportSeen) save(WEEKLY_REPORT_SEEN_KEY,reportSeen); },[reportSeen,loaded]);
  useEffect(()=>{ if(loaded) save("v6_owned_decor",ownedDecor); },[ownedDecor,loaded]);
  useEffect(()=>{ if(loaded) save("v6_equipped_decor",equippedDecor); },[equippedDecor,loaded]);
  useEffect(()=>{ if(loaded) save("v6_decor_prices",decorPrices); },[decorPrices,loaded]);

  /* ── 가족 실시간 공유 (사용자 확정 2026-12-08) — utils/useFamilySync.js · utils/familySync.js ──
     올리는 값 묶음과 받은 값을 상태에 넣는 길만 여기서 잇는다. 기기 저장(v6_*)은 위의 기존 저장이 그대로 맡는다.
     효과음·하단 탭 순서·마지막 본 탭/날짜 같은 기기 개인 설정은 올리지 않는다. */
  const familyValues={
    children, parentPin, recoveryQuestion, recoveryAnswer, parentGender, rewardAgeByChild, templates, childResetOn,
    academies, vacations, absences, payInfo, paidStatus, dayMemos, memoList, eventList, repeatMissions, missionRules, supplyRules,
    rewardData, rewardRequests,
    scoreData, bankData, petData, bestStreakData, streakShield:shieldData, treasureData, unlockedBadgeIds, lastLevelByChild,
    selectedTitles, seenTitles, earnedTitleIds, specialTitles, ownedDecor, equippedDecor, decorPrices, avatarOwned, avatarEquipped,
    charDisplayMode, skinByChild, discoveryData, baseSeededKeys, growthGranted, growthRefund, petShopSeen, dayMood:dayMood||{},
  };
  const applyFamilyField=(k,v)=>{
    const obj=(x)=>x&&typeof x==="object"?x:{};
    switch(k){
      case "children": if(Array.isArray(v)&&v.length) setChildren(v); break;
      case "parentPin": setParentPin(v||"1234"); break;
      case "recoveryQuestion": setRecoveryQuestion(v||""); break;
      case "recoveryAnswer": setRecoveryAnswer(v||""); break;
      case "parentGender": if(v==="mom"||v==="dad") setParentGender(v); break;
      /* 아래 넷은 상태가 바뀌어도 저절로 저장되지 않는 값 — 받은 김에 기기에도 적는다 */
      case "rewardAgeByChild": setRewardAgeByChild(obj(v)); save("v6_reward_age_by_child",obj(v)); break;
      case "childResetOn": setChildResetOn(obj(v)); save("v6_child_reset_on",obj(v)); break;
      case "petShopSeen": setPetShopSeen(obj(v)); save("v6_petshop_hint",obj(v)); break;
      case "growthRefund": setGrowthRefund(obj(v)); save(GROWTH_REFUND_KEY,obj(v)); break;
      case "templates": if(Array.isArray(v)) setTemplates(v); break;
      case "academies": setAcademies(obj(v)); break;
      case "vacations": setVacations(obj(v)); break;
      case "absences": setAbsences(obj(v)); break;
      case "payInfo": setPayInfo(obj(v)); break;
      case "paidStatus": setPaidStatus(obj(v)); break;
      case "dayMemos": setDayMemos(obj(v)); break;
      case "memoList": setMemoList(obj(v)); break;
      case "eventList": setEventList(obj(v)); break;
      case "repeatMissions": setRepeatMissions(obj(v)); break;
      case "missionRules": setMissionRules(obj(v)); break;
      case "supplyRules": setSupplyRules(obj(v)); break;
      case "rewardData": setRewardData(obj(v)); break;
      case "rewardRequests": setRewardRequests(obj(v)); break;
      case "scoreData": setScoreData(obj(v)); break;
      case "bankData": setBankData(obj(v)); break;
      case "petData": setPetData(obj(v)); break;
      case "bestStreakData": setBestStreakData(obj(v)); break;
      case "streakShield": setShieldData(obj(v)); break;
      case "dayMood": setDayMood(obj(v)); break;
      case "treasureData": setTreasureData(obj(v)); break;
      case "unlockedBadgeIds": if(Array.isArray(v)) setUnlockedBadgeIds(v); break;
      case "lastLevelByChild": setLastLevelByChild(obj(v)); break;
      case "selectedTitles": setSelectedTitles(obj(v)); break;
      case "seenTitles": setSeenTitles(obj(v)); break;
      case "earnedTitleIds": setEarnedTitleIds(obj(v)); break;
      case "specialTitles": setSpecialTitles(obj(v)); break;
      case "ownedDecor": setOwnedDecor(obj(v)); break;
      case "equippedDecor": setEquippedDecor(obj(v)); break;
      case "decorPrices": setDecorPrices(obj(v)); break;
      case "avatarOwned": setAvatarOwned(obj(v)); break;
      case "avatarEquipped": setAvatarEquipped(obj(v)); break;
      case "charDisplayMode": setCharDisplayMode(obj(v)); break;
      case "skinByChild": setSkinByChild(obj(v)); break;
      case "discoveryData": setDiscoveryData(obj(v)); break;
      case "baseSeededKeys": setBaseSeededKeys(obj(v)); break;
      case "growthGranted": setGrowthGranted(obj(v)); break;
      default: break;
    }
  };
  /* 날짜 하나 — 그날 키만 받은 것으로 바꾼다 (다른 날은 그대로) */
  const applyFamilyDaily=(date,entries)=>{
    setDailyData(prev=>{
      const next={};
      for(const [k,v] of Object.entries(prev)) if(k.slice(-10)!==date) next[k]=v;
      return {...next,...(entries||{})};
    });
  };
  const family=useFamilySync({ loaded, values:familyValues, dailyData,
    applyField:applyFamilyField, applyDaily:applyFamilyDaily, replaceDaily:(d)=>setDailyData(d&&typeof d==="object"?d:{}),
    onNotice:(m)=>showToast(m,2600) });
  /* [사용자 요청 2026-12-16] 가족 공유 권한 — 방장이 정한 역할·허용 아이·허용 화면 (연결 안 됨·방장·엄마아빠는 제한 없음)
     기기 화면에서만 가린다 — 가족 데이터는 그대로 다 받는다 */
  const famAccess=family.access||FULL_ACCESS;
  const famIds=famAccess.allowedChildIds;
  const allowedKids=(Array.isArray(famIds)&&famIds.length) ? children.filter(c=>famIds.includes(String(c.id))) : children;
  /* 허용된 아이가 모두 지워졌으면 다른 아이를 보여 주지 않고 안내 화면으로 막는다 (참여 직후 데이터를 받는 중엔 기다린다) */
  const noAllowedKids=famAccess.limited&&allowedKids.length===0&&!family.pending;
  const kidsView=allowedKids.length?allowedKids:(noAllowedKids?[]:children);
  const isKidOnly=famAccess.role==="child";
  const isGuest=famAccess.role==="guest";
  const canManageCal=!isGuest||!!famAccess.permissions?.calendarManage;
  /* [사용자 요청 2026-12-27] 요일 제한(이모·삼촌·돌봄선생님·기타) — 고르지 않은 요일은 홈·캘린더에서 가린다 */
  const dayOk=(ds)=>dayAllowed(famAccess,ds);
  /* [사용자 요청 2026-12-27] '요일 정해 주면 그 외 요일은 다 막기' — 학원 관리·미션·메모 관리·결석 목록도 정한 요일 것만.
     다른 요일 기록이 지워지지 않게, 요일이 정해진 보호자는 학원·미션을 보기만 한다 (고치기·추가는 막음) */
  const limDays=isGuest?(famAccess.permissions?.days||null):null;
  const DOW_KO=["일","월","화","수","목","금","토"];
  const dowKo=(ds)=>DOW_KO[new Date(String(ds).replace(/-/g,"/")).getDay()];
  const dayIn=(k)=>!limDays||limDays.includes(k);
  const limBlock=()=>showToast("지금은 볼 수만 있어요",2000);   // 숨긴 버튼에 닿았을 때의 안전망
  const acClassDayList=(a)=>a.useCustomSchedule?(a.schedules||[]).map(s=>s.day):(a.days||[]);
  const acDayOk=(a)=>{ const ds=acClassDayList(a); return !ds.length||ds.some(dayIn); };
  const limAc=(list)=>!limDays?list:list.filter(acDayOk).map(a=>({...a,days:(a.days||[]).filter(dayIn),
    schedules:(a.schedules||[]).filter(s=>dayIn(s.day)),shuttles:(a.shuttles||[]).filter(s=>!s.day||dayIn(s.day))}));
  const limMemos=(list)=>!limDays?list:(list||[]).filter(m=>{
    const rep=m.repeat||"none";
    if(rep==="none") return dayIn(dowKo(m.date));
    if(rep==="dates") return (m.dates||[]).some(d=>dayIn(dowKo(d)));
    if(rep==="weekly"){ const ds=(m.days&&m.days.length)?m.days:[new Date(String(m.date).replace(/-/g,"/")).getDay()]; return ds.some(n=>dayIn(DOW_KO[Number(n)]??n)); }
    return true; });
  const limAbs=(list)=>!limDays?list:(list||[]).filter(x=>dayIn(dowKo(x.date))||(x.makeupDate&&dayIn(dowKo(x.makeupDate))));   // 캘린더 관리(메모·방학·결석·보충 등록) 허용
  /* 받은 아이 목록에 지금 고른 아이가 없으면 첫 아이로 (허용된 아이 안에서) */
  useEffect(()=>{ if(kidsView.length&&!kidsView.some(c=>c.id===childId)) setChildId(kidsView[0].id); },[kidsView,childId]);
  /* 아이 역할 기기는 아이 화면만, 제한 보호자는 엄마 화면의 허용된 탭만 */
  useEffect(()=>{
    if(!loaded||showOnboarding) return;
    if(isKidOnly&&appMode!=="child") setAppMode("child");
    if(isGuest&&appMode==="child") setAppMode("parent");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[loaded,showOnboarding,isKidOnly,isGuest,appMode]);
  useEffect(()=>{ if(isGuest&&!canOpenTab(famAccess,tab)){ setTab("home"); window.scrollTo(0,0); } },[isGuest,famAccess,tab]);

  const showToast=(msg="저장됨 ✓",ms=1600)=>{ setToast(msg); setTimeout(()=>setToast(""),ms); };

  /* 저장 실패 알림 (사용자 보고 2026-08-15) — 예전엔 save() 가 오류를 조용히 삼켜서
     저장소가 꽉 차도 아무 표시 없이 기록만 안 남았다. 한 번만 알리고 그 뒤로는
     조용히 둔다 — 저장은 수시로 일어나서 매번 띄우면 화면을 덮는다.
     저장하지 않는다(새 키 없음). */
  const saveErrShownRef=useRef(false);
  useEffect(()=>{
    setSaveErrorHandler((info)=>{
      if(saveErrShownRef.current) return;
      saveErrShownRef.current=true;
      showToast(info.full
        ? "저장 공간이 가득 찼어요. 기록이 저장되지 않아요 ⚠️"
        : "저장에 실패했어요. 앱을 다시 켜 주세요 ⚠️", 6000);
    });
    return ()=>setSaveErrorHandler(null);
  },[]);

  /* [2026-10-27] 안드로이드 뒤로가기 — 팝업이 떠 있으면 팝업부터 닫고, 없을 때만 앱을 내린다.
     웹에서는 아무 것도 안 한다(utils/native.js). */
  /* [2026-11-14] 팝업이 없을 때 — 첫 탭이 아니면 첫 탭(엄마용 '홈' / 아이용 '탐험')으로 먼저 가고,
     첫 탭에서 한 번 더 눌러야 앱을 내린다 (안드로이드 앱의 보통 동작).
     탭 바에서 홈을 누른 것과 같게 처리한다 — 미션·보상 밖으로 나가면 엄마 권한 잠금이 다시 걸린다. */
  const backToFirstTabRef=useRef(null);
  backToFirstTabRef.current=()=>{
    if(appMode==="parent"){
      if(tab==="home") return false;
      setMoreMenuOpen(false); if(rewardUnlocked) setRewardUnlocked(false); setTab("home");
      return true;
    }
    if(childTab!=="area"){ setChildTab("area"); return true; }
    return false;
  };
  useEffect(()=>installBackButton(()=>backToFirstTabRef.current?.()),[]);

  // 온보딩 완료: 입력값을 실제 데이터에 반영 → 홈 진입 → 코치마크
  const finishOnboarding=(data)=>{
    // data = { childName, gender, parentGender, age, acKind, acKindLabel, acName, acDays:[], acTime,
    //          acDuration, supply, mission, missionKind }
    const cid="child_1";
    setChildren([{ id:cid, name:(data.childName||"우리 아이").trim(), gender:data.gender||"boy", ...(data.photo?{photo:data.photo}:{}) }]);
    setChildId(cid);
    setParentGender(data.parentGender||"mom");

    // 연령대에 맞는 보상 세트 적용 (kid|elem|teen)
    // [사용자 확정 2026-09-28] 기본 보상 중 하나("엄마랑 놀이 15분")가 고른 호칭을
    // 그대로 따라가게 글자를 바꿔 둔다 — 이후엔 그냥 보상 데이터라 자유롭게 고칠 수 있다.
    const onbPT = getParentTerms(data.parentGender||"mom");
    const ageRewards=getRewardsByAge(data.age).map(r=>({
      ...r, title: r.title.includes("엄마") ? r.title.replaceAll("엄마", onbPT.role) : r.title,
    }));
    /* [사용자 확정 2026-11-27] 샘플 아이도 같은 연령대 보상으로 */
    setRewardData({ [cid]:ageRewards, [SAMPLE_CHILD_ID]:ageRewards });
    setRewardAgeByChild({ [cid]:data.age||"kid", [SAMPLE_CHILD_ID]:data.age||"kid" });
    save("v6_reward_age_by_child",{ [cid]:data.age||"kid", [SAMPLE_CHILD_ID]:data.age||"kid" });
    // 옛 단일 키도 함께 남긴다 — 예전 버전으로 되돌려도 화면이 비지 않는다
    save("v6_reward_age_group",data.age||"kid");

    let acId=null;
    // 학원은 '종류'가 있어야 만든다 — 이름은 선택이다 (앱의 학원 등록과 같은 규칙)
    if(data.acKind){
      acId="ac_"+Date.now();
      /* [2026-08-11] 첫 등록에서도 화면이 쓰는 값을 다 채워 둔다.
         이름을 비우면 종류 이름을 그대로 쓴다 — saveAcademy 와 같은 규칙이다.
         준비물·반복 숙제는 비워 둘 수 있고, 넣으면 그 학원 가는 날마다 보인다. */
      const kLabel=(data.acKindLabel||"").trim();
      const newAcademy={ ...EMPTY_AC, id:acId, name:(data.acName||"").trim()||kLabel,
        kind:data.acKind, kindLabel:kLabel,
        days:(data.acDays&&data.acDays.length)?data.acDays:[], time:data.acTime||"16:00",
        duration:Number(data.acDuration)||40,
        /* [버그 수정 2026-12-03 · B8] 입력칸 안내가 '예: 교재, 악보'인데 한 덩어리로 저장됐다 → 쉼표로 나눈다(같은 것은 한 번) */
        baseSupplies:[...new Set((data.supply||"").split(/[,，、]/).map(x=>x.trim()).filter(Boolean))],
        baseHomeworks:[],   // '숙제 즐겨찾기'는 없앴다 (2026-11-30) — 빈 칸만 남겨 저장 모양은 그대로
        /* [2026-11-26] 첫 학원도 색상 팔레트의 첫 색 — 팔레트 밖 색(#6C63FF)이면
           학원 수정 창의 색상 원 중 고른 것(링·체크)이 하나도 안 보였다 */
        color:PALETTE[0] };
      setAcademies({ [cid]:[newAcademy] });

      // 첫 미션 — 고른 종류(숙제|할 일)로 오늘 날짜에 하나
      const hw=[], todos=[];
      const m=(data.mission||"").trim();
      if(m&&data.missionKind!=="todo") hw.push({id:newId(),text:m,done:false,point:DEFAULT_HOMEWORK_SCORE});
      if(m&&data.missionKind==="todo") todos.push({id:newId(),text:m,done:false,point:DEFAULT_HOMEWORK_SCORE});
      if(hw.length||todos.length){
        const key=`${cid}-${acId}-${TODAY}`;
        setDailyData({ [key]:{homeworks:hw,todos,supplies:[]} });
      }
    }

    /* [사용자 확정 2026-11-27] 샘플 아이 — 만든 아이 옆에 하나 더. 기능을 골고루 눌러 볼 수 있게
       기관 10곳·미션·반복·메모·결석·휴원·학원비·점수·보상·펫까지 채운다 (data/sampleChild.js, 2026-12-15 개편).
       엄마용 화면 ＋(아이 관리)에서 지울 수 있다. */
    {
      const S=buildSampleChild(TODAY,ageRewards,petStageForStreak);
      const sc=SAMPLE_CHILD_ID;
      setChildren(prev=>prev.some(c=>c.id===sc)?prev:[...prev,S.child]);
      setAcademies(prev=>({...prev,[sc]:S.academies}));
      setAbsences(prev=>({...prev,[sc]:S.absences}));
      setDailyData(prev=>({...prev,...S.dailyData}));
      setMissionRules(prev=>({...prev,[sc]:S.missionRules}));
      /* [2026-12-15] 샘플 개편 — 요일 반복 준비물 · 휴원(재량휴업일·휴강) */
      setSupplyRules(prev=>({...prev,[sc]:S.supplyRules||[]}));
      setVacations(prev=>({...prev,...(S.vacations||{})}));
      setMemoList(prev=>({...prev,[sc]:S.memoList}));
      setRepeatMissions(prev=>({...prev,[sc]:S.repeatMissions}));
      setPaidStatus(prev=>({...prev,...S.paidStatus}));
      setPayInfo(prev=>({...prev,...S.payInfo}));
      setScoreData(prev=>({...prev,[sc]:S.scoreData}));
      setRewardRequests(prev=>({...prev,[sc]:S.rewardRequests}));
      setTreasureData(prev=>({...prev,[sc]:S.treasure}));
      setPetData(prev=>({...prev,[sc]:S.petStage}));
      setBestStreakData(prev=>({...prev,[sc]:S.bestStreak}));
      setShieldData(prev=>({...(prev||{}),[sc]:S.shield}));
      const own=normalizeOwned(S.avatarOwnedExtra);
      setAvatarOwned(prev=>({...prev,[sc]:own}));
      setAvatarEquipped(prev=>({...prev,[sc]:normalizeEquipped({...getDefaultEquipped(),...S.avatarEquipExtra},own)}));
    }

    save("v6_onboarding_done","1");
    setShowOnboarding(false);
    setAppMode("parent");      // 엄마모드 홈으로
    setTab("home");
    setShowCoachmark(true);    // 탭 설명 코치마크 시작
  };

  const showGameEvent=(event)=>{
    setEventQueue(prev=>[...prev,{
      id:newId(),
      type:"title",
      emoji:"🏆",
      title:"NEW EVENT",
      name:"",
      desc:"",
      reward:"",
      ...event
    }]);
  };

  const showQuestResult=({type="clear",xp=0,title=""})=>{
    // 미션 클리어는 화면을 가리는 팝업 대신 그 자리에서 이펙트로 피드백 (캐릭터 점프·코인 튀기·떠오르는 숫자)
    // 미션 실패만 명확한 인지를 위해 팝업으로 안내
    if(type==="clear") return;
    setQuestResultModal({type,xp,title});
    setTimeout(()=>setQuestResultModal(null),1300);
  };

  // 완료 순간 화면 중앙에 큰 보상 연출을 띄운다 (스크롤 위치와 무관하게 항상 보임, 아이 모드 전용)
  const CHEER_MSGS = ["대단해! 🎉","최고야! ⭐","멋지다! 💪","해냈어! 🔥","굿잡! 👍","완벽해! ✨","좋았어! 😆","척척박사! 🧠"];
  // 미션 완료 효과음 — 음원 파일 없이 Web Audio로 생성 (베이커리: 말랑 팝 / 탐험: 코인 획득)
  /* [2026-11-18] 효과음은 utils/sfx.js 로 모았다 (소리 켜기/끄기도 거기서 지킨다). 미션 완료 소리는 예전 그대로. */
  const playCompleteSound=()=>playSfx("complete",kidSkin);
  /* [2026-12-08] 아이 화면 안내(KidTour)가 '띠링' 화면에서 멈춰 설명할 때 — 저절로 사라지지 않게 잡아 둔다 */
  const cheerHoldRef=useRef(false);
  const cheerCharacter=(xp=DEFAULT_HOMEWORK_SCORE,coin=null)=>{
    const msg=CHEER_MSGS[Math.floor(Math.random()*CHEER_MSGS.length)];
    const hold=cheerHoldRef.current;
    setCharCheer({msg,xp,coin,key:Date.now(),hold});
    if(!hold) setTimeout(()=>setCharCheer(null),1300);
  };

  // 보상탭·위험구역 등 보호가 필요한 동작에 PIN을 요구하는 범용 게이트.
  // run: PIN 통과 시 실행할 함수, title: 모달에 표시할 안내 문구
  const askPin=(run,title)=>{ setGatePin(""); setGateAction({run,title}); };

  /* 미션 탭 이동 — 보상과 같은 잠금 뒤에 둔다.
     [사용자 확정 2026-08-10] 미션 관리를 보상 안에서 독립 탭으로 꺼냈는데,
     여기서 점수를 고치고 미션을 지울 수 있으므로 잠금까지 같이 풀어 두면
     아이가 엄마용으로 넘어와 자기 점수를 올릴 수 있다.
     대신 잠금은 보상과 하나로 공유한다 — 한 번 풀면 미션↔보상 사이는 다시 안 묻는다. */
  const parentLocked=()=>!rewardUnlocked;
  /* [사용자 확정 2026-11-22] 미션 탭 자체를 비밀번호로 잠근다 — 통과하면 엄마 권한(rewardUnlocked)도 함께 열려
     탭 안에서는 다시 묻지 않는다. 다른 탭으로 나가면 다시 잠긴다(아래 메뉴 go 가 끈다). */
  const goMissionTab=()=>{
    /* [2026-11-30] 이 탭에는 날짜 줄이 없다 — 추가는 늘 오늘 기준으로 시작 */
    if(!parentLocked()){ setRewardDate(TODAY); setTab("mission"); return; }
    askPin(()=>{ setRewardUnlocked(true); setRewardDate(TODAY); setTab("mission"); window.scrollTo(0,0); }, "미션 관리");
  };
  /* [2026-10-27] 앱 밖으로 나가는 링크(카카오 오픈채팅·네이버 지도)는 PIN 뒤에 둔다.
     엄마용 화면은 아이 화면에서 PIN 없이 넘어올 수 있어서, 아이가 두 번 만에
     외부 채팅방까지 갈 수 있었다(아동 대상 앱 정책 대비). 엄마 권한이 이미 열려 있으면
     다시 묻지 않는다. 통과해도 엄마 권한(rewardUnlocked)은 켜지 않는다 — 링크만 연다. */
  const openExternal=(url,{noPin=false}={})=>{
    const go=()=>window.open(url,"_blank","noopener,noreferrer");
    if(noPin||!parentLocked()){ go(); return; }
    askPin(go,"앱 밖으로 나가는 링크예요");
  };
  /* 미션 탭 안에서 엄마 권한 열기 — 통과하면 보상 탭과 같은 잠금(rewardUnlocked)을 쓴다.
     권한 구조 안내는 여기서 1회 띄운다(예전엔 탭에 들어올 때 띄웠다). */
  /* after: 비밀번호를 통과한 뒤 바로 이어서 할 일 (없으면 열기만 한다).
     [사용자 확정 2026-08-17] '지난 미션 관리'는 열고 나서 같은 자리를 한 번 더 눌러야
     목록이 떴다 — 비밀번호를 넣은 순간 바로 목록을 보여 준다. */
  const unlockParentPower=(after)=>{
    if(!parentLocked()) return;
    askPin(()=>{ setRewardUnlocked(true); if(typeof after==="function") after(); }, "미션 관리");
  };
  /* 보상 탭 '보상 추가·수정·삭제' — 미션 탭의 엄마 권한과 같은 스위치를 쓴다.
     탭에 들어오는 것 자체는 막지 않고, 목록을 고치려 할 때만 비밀번호를 받는다
     (사용자 확정 2026-08-16). */
  const unlockRewardManage=()=>{
    if(!parentLocked()) return;
    askPin(()=>{ setRewardUnlocked(true); }, "보상 관리");
  };

  /* 보상탭 이동 — 탭 바와 엄마용 홈 '오늘 챙길 일'의 보상승인 칩이 같이 쓴다.
     [사용자 확정 2026-08-16] 들어올 때 받던 PIN 을 뺐다. 엄마용으로 넘어올 때 이미
     한 번 받으므로 아이 손에 열릴 일이 없는데, 승인 한 번 하려고 두 번 묻는 꼴이었다.
     여기서 rewardUnlocked 를 켜지 않는 것이 중요하다 — 그 값은 미션 삭제·점수 수정을
     여는 '엄마 권한'과 같은 스위치라, 켜면 보상 탭에 들렀다는 이유로 미션까지 열린다. */
  /* 보상 탭으로. [사용자 확정 2026-08-17] 홈에서 아래로 내려온 상태로 넘어오면
     그 스크롤 자리가 남아 맨 위의 '구매 승인 대기'가 안 보였다 → 위로 올려 준다. */
  const goRewardTab=()=>{ setTab("reward"); window.scrollTo(0,0); };
  const submitGatePin=()=>{
    // 개발자 도구: DEV_MODE에서 DEV_PIN 입력 시 보상탭 대신 개발자 도구 진입
    if(DEV_MODE && gatePin===DEV_PIN){
      setGateAction(null); setGatePin("");
      setShowDevTools(true);
      showToast("개발자 도구 열림 🧪");
      return;
    }
    if(gatePin!==parentPin){ showToast("비밀번호가 달라요"); return; }
    markPinHintSeen();
    const act=gateAction;
    setGateAction(null); setGatePin("");
    act?.run?.();
  };

  /* [사용자 확정 2026-08-17] 네 자리를 다 눌렀는데 '확인'을 또 눌러야 했다 →
     맞으면 마지막 자리를 누르는 순간 바로 연다.
     틀렸을 때는 아무 일도 안 한다 — 고치는 동안 '비밀번호가 달라요'가 계속 뜨면
     오히려 방해다. 그때는 예전처럼 '확인'을 눌러 알려 준다.
     두 모달(아이 모드·엄마 모드)이 같은 gatePin 을 쓰므로 여기 한 곳이면 둘 다 된다. */
  useEffect(()=>{
    if(!gateAction||!gatePin) return;
    if(gatePin===parentPin||(DEV_MODE&&gatePin===DEV_PIN)) submitGatePin();
  },[gatePin,gateAction]);

  const addDevXP=(amount)=>{
    if(!DEV_MODE) return;
    addChildScore(childId,amount,`개발자 도구 점수 ${amount>=0?"+":""}${amount}`,"dev_xp");
    showToast(`⭐ 점수 ${amount>=0?"+":""}${amount}`);
  };

  const addDevCoin=(amount)=>{
    if(!DEV_MODE) return;
    setScoreData(prev=>{
      const cur=prev[childId]||{xp:0,coin:0,history:[]};
      return {...prev,[childId]:{...cur,
        coin:addCoinKeepDebt(cur.coin??cur.balance??cur.total??0,amount),
        history:[...(cur.history||[]),{id:newId(),point:amount,xp:0,coin:amount,date:TODAY,type:"dev_coin",memo:`개발자 도구 코인 ${amount>=0?"+":""}${amount}`}]
      }};
    });
    showToast(`💎 코인 ${amount>=0?"+":""}${amount}`);
  };

  // ── 개발자: 레벨 직접 설정 (해당 레벨 minScore로 XP 맞춤) ──
  //  · 레벨 상승 시엔 addChildScore로 올려서 레벨업/진화 팝업까지 정상 재현
  //  · 레벨 하락 시엔 팝업 없이 XP만 되돌림 (테스트 반복용)
  const setDevLevel=(targetLevel)=>{
    if(!DEV_MODE) return;
    const lv=DEFAULT_LEVELS.find(l=>l.level===targetLevel);
    if(!lv){ showToast("존재하지 않는 레벨"); return; }
    const curXp=getChildXP(childId);
    const delta=lv.minScore-curXp;
    if(delta===0){ showToast(`이미 Lv.${targetLevel}`); return; }
    if(delta>0){
      // 팝업(레벨업·진화) 재현을 위해 정규 경로로 가산
      addChildScore(childId,delta,`개발자 도구 레벨 → Lv.${targetLevel}`,"dev_level");
      showToast(`⬆️ Lv.${targetLevel} (${lv.minScore}점)`);
    }else{
      setScoreData(prev=>{
        const cur=prev[childId]||{xp:0,coin:0,history:[]};
        return {...prev,[childId]:{...cur,
          xp:Math.max(0,lv.minScore),
          history:[...(cur.history||[]),{id:newId(),point:delta,xp:delta,coin:0,date:TODAY,type:"dev_level",memo:`개발자 도구 레벨 → Lv.${targetLevel}`}]
        }};
      });
      showToast(`⬇️ Lv.${targetLevel} (${lv.minScore}점)`);
    }
  };

  // ── 개발자: 레벨 ±1 (진화 구간 경계 테스트용) ──
  const stepDevLevel=(dir)=>{
    if(!DEV_MODE) return;
    const curLv=getChildLevel(childId).level;
    const maxLv=Math.max(...DEFAULT_LEVELS.map(l=>l.level));
    const target=Math.min(maxLv,Math.max(1,curLv+dir));
    if(target===curLv){ showToast(dir>0?"이미 최고 레벨":"이미 Lv.1"); return; }
    setDevLevel(target);
  };

  const giveDevBox=(boxType)=>{
    if(!DEV_MODE) return;
    const cur=getChildTreasure(childId);
    const key=boxType==="legend"?"legendBox":boxType==="rare"?"rareBox":"normalBox";
    setTreasureData(prev=>({...prev,[childId]:{...cur,[key]:Number(cur[key]||0)+1}}));
    showToast(boxType==="legend"?"👑 전설상자 +1":boxType==="rare"?"🎁 희귀상자 +1":`${getBoxInfo("normal",kidSkin).emoji} ${getBoxInfo("normal",kidSkin).name} +1`);
  };

  // ── 개발자: 오늘의 발견 · 도감 테스트 ──────────────────────────────────
  /* 보는 날짜(childDate)의 발견을 즉시 기록 — 지도에서 지나간 것과 똑같은 룰(고정 시드) */
  const devDiscoverNow=()=>{
    if(!DEV_MODE) return;
    const d=childDate||TODAY;
    if(getDiscoveryOn(discoveryData,childId,d)){ showToast("이미 이날 발견이 있어요 — 먼저 지우세요"); return; }
    const {next,entry}=recordDiscovery(discoveryData,childId,d);
    setDiscoveryData(next);
    const dd=getDiscovery(entry.id);
    showToast(`${dd.emoji} ${dd.name} 발견!`);
  };
  /* 보는 날짜의 발견을 원하는 것으로 강제 교체 (전설 연출·펫 먹이 연출 테스트용) */
  const devDiscoverAs=(id)=>{
    if(!DEV_MODE) return;
    const d=childDate||TODAY;
    const log=(discoveryData?.[childId]?.log||[]).filter(e=>e.d!==d);
    setDiscoveryData({...discoveryData,[childId]:{...(discoveryData?.[childId]||{}),log:[...log,{d,id}]}});
    const dd=getDiscovery(id);
    showToast(`${dd.emoji} 이날 발견을 '${dd.name}'(으)로 바꿨어요`);
  };
  /* 보는 날짜의 발견 삭제 → ✨ 예고로 돌아가고, 다시 지나가면 재발견 (연출 반복 테스트) */
  const devClearTodayDiscovery=()=>{
    if(!DEV_MODE) return;
    const d=childDate||TODAY;
    const log=(discoveryData?.[childId]?.log||[]).filter(e=>e.d!==d);
    setDiscoveryData({...discoveryData,[childId]:{...(discoveryData?.[childId]||{}),log}});
    showToast("이날 발견을 지웠어요 — 오늘이면 탐험 탭에서 다시 발견돼요 (지난 날은 다시 안 생겨요)");
  };
  /* 지난 n일 발견 기록 심기 — 실제 룰과 같은 고정 시드라 날짜별 결과도 실제와 동일 */
  const devFillDiscoveryDays=(n)=>{
    if(!DEV_MODE) return;
    let data=discoveryData;
    for(let i=1;i<=n;i++){
      const ds=addDays(TODAY,-i);
      if(getDiscoveryOn(data,childId,ds)) continue;
      data=recordDiscovery(data,childId,ds).next;
    }
    setDiscoveryData(data);
    showToast(`지난 ${n}일 발견 기록을 심었어요`);
  };
  /* 도감 전 종류(58종) 채우기 — 종류마다 과거 날짜 하나씩 (완성 도장·진행바 테스트) */
  const devFillDiscoveryAll=()=>{
    if(!DEV_MODE) return;
    const log=DISCOVERIES.map((it,i)=>({d:addDays(TODAY,-(DISCOVERIES.length-i)),id:it.id}));
    setDiscoveryData({...discoveryData,[childId]:{...(discoveryData?.[childId]||{}),log}});
    showToast(`도감 ${DISCOVERIES.length}종을 모두 채웠어요`);
  };
  /* 현재 아이 도감 통째로 초기화 */
  const devResetDiscovery=()=>{
    if(!DEV_MODE) return;
    setDiscoveryData({...discoveryData,[childId]:{log:[]}});
    showToast("도감을 초기화했어요");
  };

  // ── 개발자: 연속 달성 N일 생성 (과거 N일치 미션을 전부 완료 처리 + 더미 보장) ──
  const setDevStreak=(days)=>{
    if(!DEV_MODE) return;
    const acList=getChildAcademies(childId);
    if(acList.length===0){ showToast("학원을 먼저 1개 등록하세요"); return; }
    const acId=acList[0].id;
    const base=Date.now();
    setDailyData(prev=>{
      const next={...prev};
      for(let i=0;i<days;i++){
        const d=addDays(TODAY,-i);
        // 그 날짜의 모든 학원 엔트리를 완료 처리(미완료가 하나라도 있으면 streak이 끊기므로)
        Object.keys(next).forEach(k=>{
          if(k.startsWith(`${childId}-`)&&k.endsWith(`-${d}`)){
            const e=next[k];
            next[k]={...e,
              homeworks:(e.homeworks||[]).map(h=>({...h,done:true,failed:false})),
              todos:(e.todos||[]).map(t=>({...t,done:true,failed:false})),
            };
          }
        });
        // 더미 1개 보장(그 날 미션이 아예 없던 경우 대비)
        const key=`${childId}-${acId}-${d}`;
        const ex=next[key]||{homeworks:[],todos:[],supplies:[]};
        next[key]={...ex,
          homeworks:(ex.homeworks||[]).map(h=>({...h,done:true,failed:false})),
          todos:[...(ex.todos||[]).map(t=>({...t,done:true,failed:false})),{id:base+i,text:`[테스트] 연속성공 ${i+1}`,done:true,point:DEFAULT_HOMEWORK_SCORE}],
        };
      }
      return next;
    });
    showToast(`🔥 연속 성공 ${days}일 생성`);
  };

  // ── 개발자: 최고기록만 직접 설정 ──
  const setDevBestStreak=(days)=>{
    if(!DEV_MODE) return;
    setBestStreakData(prev=>({...prev,[childId]:days}));
    showToast(`🏆 최고기록 ${days}일 설정`);
  };

  // ── 개발자: 연속 달성 진단 ──
  const diagnoseStreak=()=>{
    if(!DEV_MODE) return;
    const acList=getChildAcademies(childId);
    const acId=acList[0]?.id;
    const todayKey=`${childId}-${acId}-${TODAY}`;
    const todayEntry=dailyData[todayKey];
    const todayItems=getQuestItemsForDate(childId,TODAY);
    const success=isQuestSuccessDay(childId,TODAY);
    const streak=getQuestStreak(childId);
    const msg=[
      `학원ID: ${acId||"없음"}`,
      `오늘키 존재: ${todayEntry?"O":"X"}`,
      `오늘 todos: ${(todayEntry?.todos||[]).length}개`,
      `오늘 미션항목: ${todayItems.length}개`,
      `오늘 성공판정: ${success?"O":"X"}`,
      `연속: ${streak}일`,
    ].join(" / ");
    console.log("[연속진단]",{todayKey,todayEntry,todayItems,success,streak,dailyKeys:Object.keys(dailyData)});
    showToast(msg,5000);
  };

  const loadSampleData=()=>{
    if(!DEV_MODE) return;
    const cid=childId;  // 현재 선택된 아이에 적용
    const existingAcs=academies[cid]||[];
    const seq=existingAcs.filter(a=>/\(예시\)$/.test(a.name)).length+1;
    const sample=buildSampleData(seq,cid);
    const newAc=sample.academies[cid][0];
    // 현재 아이가 children에 없을 때만 추가 (보통은 이미 존재)
    setChildren(prev=>prev.some(c=>c.id===cid)?prev:[...prev,...sample.children]);
    setAcademies(prev=>({...prev,[cid]:[...(prev[cid]||[]),newAc]}));
    setDailyData(prev=>({...prev,...sample.dailyData}));
    const curName=(children.find(c=>c.id===cid)||{}).name||"";
    showToast(`🌱 ${curName?curName+" — ":""}샘플 학원 추가! (${newAc.name})`);
  };

  // 신규 사용자용: 설치 첫날 학원 등록 화면에서 샘플 학원 1개 채우기 (DEV_MODE 무관)
  // loadSampleData와 동일한 데이터를 쓰지만 출시 빌드에서도 동작하도록 게이트 없음
  const addStarterAcademy=()=>{
    const cid=childId;
    const existingAcs=academies[cid]||[];
    const seq=existingAcs.filter(a=>/\(예시\)$/.test(a.name)).length+1;
    const sample=buildSampleData(seq,cid);
    const newAc=sample.academies[cid][0];
    setChildren(prev=>prev.some(c=>c.id===cid)?prev:[...prev,...sample.children]);
    setAcademies(prev=>({...prev,[cid]:[...(prev[cid]||[]),newAc]}));
    setDailyData(prev=>({...prev,...sample.dailyData}));
    const curName=(children.find(c=>c.id===cid)||{}).name||"";
    showToast(`🌱 ${curName?curName+" — ":""}샘플 학원이 추가됐어요! (${newAc.name})`);
  };

  const generateTestData=(cid)=>{
    if(!DEV_MODE) return;
    setScoreData(prev=>({
      ...prev,
      [cid]:{
        xp:3000,
        coin:5000,
        history:[
          {
            id:newId(),
            point:3000,
            xp:3000,
            coin:5000,
            date:TODAY,
            type:"dev_test",
            memo:"테스트 데이터 생성"
          }
        ]
      }
    }));

    setTreasureData(prev=>({
      ...prev,
      [cid]:{
        completedQuestCount:150,
        normalBox:5,
        rareBox:3,
        legendBox:1
      }
    }));

    showToast("🧪 테스트 데이터 생성 완료!");
  };

  const generateLegendTestData=(cid)=>{
    if(!DEV_MODE) return;
    setScoreData(prev=>({
      ...prev,
      [cid]:{
        xp:12000,
        coin:10000,
        history:[
          {
            id:newId(),
            point:12000,
            xp:12000,
            coin:10000,
            date:TODAY,
            type:"dev_legend",
            memo:"전설 테스트 모드"
          }
        ]
      }
    }));

    setTreasureData(prev=>({
      ...prev,
      [cid]:{
        completedQuestCount:999,
        normalBox:10,
        rareBox:10,
        legendBox:10
      }
    }));

    showToast("👑 전설 테스트 모드 활성화!");
  };

  const unlockAllTitlesForDev=(cid)=>{
    if(!DEV_MODE) return;
    const allDefaultIds=DEFAULT_TITLES.map(t=>t.id);
    const allLegendaryIds=LEGENDARY_TITLES.map(t=>t.id);
    const allTitleIds=[...allDefaultIds,...allLegendaryIds];
    setSpecialTitles(prev=>({...prev,[cid]:allTitleIds}));
    setSeenTitles(prev=>({...prev,[cid]:allTitleIds}));
    setEarnedTitleIds(prev=>({...prev,[cid]:allTitleIds}));
    showToast("👑 모든 상장 받기");
  };

  const showDevEvent=(type)=>{
    if(!DEV_MODE) return;
    if(type==="level"){ showGameEvent({type:"level",emoji:"🎉",title:"레벨업!",name:"Lv.10 탐험 대장",desc:"레벨업 팝업 테스트",reward:"🎁 보너스\n⭐ +100점 · 💎 +100 코인"}); return; }
    if(type==="title"){ showGameEvent({type:"title",cert:true,emoji:"👑",title:"상장을 받았어요!",name:"황금 테스트러",desc:"임무를 50개나 끝까지 해낸 멋진 탐험가에게 이 상장을 드립니다",rarity:"epic",reward:"⭐ +100점 · 💎 +100 코인"}); return; }
    if(type==="gear"){ const g=(children.find(c=>c.id===childId)?.gender)==="girl"?"girl":"boy"; const ids=g==="girl"?["back_crossbag_girl"]:["back_xpack_boy","neck_camera"];
      showGameEvent({type:"gear",emoji:"🎉",cid:childId,gender:g,ids,held:[ids[0]],title:"4단계 진화 달성!",name:`${ids.map(id=>itemLabel(getAvatarItem(id),g)).join(" · ")}${g==="girl"?"을":"를"} 받았어요!`,desc:"지금 입은 꾸미기는 그대로 두고 옷장에 넣었어요.\n바로 갈아입어 볼까요?"}); return; }
    if(type==="pet"){ const cur=getPetStage(childId); const f=Math.min(cur,PET_STAGES.length-2); showPetEvolveEvents(children.find(x=>x.id===childId),f,f+1); return; }   // 데이터는 안 바꾸고 팝업만
    if(type==="box"){ showGameEvent({type:"box",emoji:getBoxInfo("normal",kidSkin).emoji,title:"보물상자 획득!",name:getBoxInfo("normal",kidSkin).name,desc:`미션 ${TREASURE_MILESTONE.normal}개 달성 보상이에요!`,reward:"🎁 보물창고에서 열어보세요"}); return; }
    if(type==="treasure"){ setTreasureModal({emoji:"👑",boxName:"전설상자",rewardCoin:777,titleReward:{id:"dev_title",name:"황금 테스트러",emoji:"👑",rarity:"legendary"},headerGrad:"linear-gradient(135deg,#F59E0B,#FDE68A)"}); return; }
  };

  // ── 개발자: 미션 10개 / 숙제 10개 일괄 추가 ──
  const addDevQuests=(cid,count=10)=>{
    if(!DEV_MODE) return;
    const date=childDate||TODAY;
    const entry=getDailyEntry(cid,EXTRA_QUEST_ID,date);
    const base=Date.now();
    const newTodos=Array.from({length:count},(_,i)=>({
      id:base+i,
      text:`미션 ${i+1}`,
      done:false,
      point:DEFAULT_HOMEWORK_SCORE
    }));
    setDailyEntry(cid,EXTRA_QUEST_ID,date,{...entry,todos:[...(entry.todos||[]),...newTodos]});
    showToast(`📝 미션 ${count}개 추가 완료! (기타 미션)`);
  };

  const addDevHomeworks=(cid,count=10)=>{
    if(!DEV_MODE) return;
    const date=childDate||TODAY;
    // 첫 번째 등록된 학원에 추가 (없으면 기타 미션에 추가)
    const firstAcademy=(academies[cid]||[])[0];
    const targetId=firstAcademy?firstAcademy.id:EXTRA_QUEST_ID;
    const targetName=firstAcademy?firstAcademy.name:"기타 미션";
    const entry=getDailyEntry(cid,targetId,date);
    const base=Date.now();
    const newHws=Array.from({length:count},(_,i)=>({
      id:base+i,
      text:`숙제 ${i+1}`,
      done:false,
      point:DEFAULT_HOMEWORK_SCORE
    }));
    setDailyEntry(cid,targetId,date,{...entry,homeworks:[...(entry.homeworks||[]),...newHws]});
    showToast(`📚 숙제 ${count}개 추가 완료! (${targetName})`);
  };

  /* [사용자 확정 2026-08-17] changeRewardAge 를 지웠다 — 기타 탭의 '보상 연령대' 카드가
     유일한 호출부였고, 그 카드를 없애면서 부르는 곳이 사라졌다.
     이제 아이 추가·수정 화면이 setPendingAgeChange({age,cid}) 로 바로 확인 모달을 띄운다. */
  // 확인 모달에서 '변경'을 누르면 실제 적용
  const applyAgeChange=(age,cid)=>{
    /* [사용자 확정 2026-08-17] 고른 그 아이의 목록만 바꾼다 — 형제 것은 안 건드린다 */
    const nm=children.find(c=>c.id===cid)?.name||"이 아이";
    if(age==="custom"){
      setRewardData(prev=>({...prev,[cid]:[]}));
      setChildRewardAge(cid,"custom");
      showToast(`✏️ ${nm}의 목록을 비웠어요`);
    } else {
      const set=REWARD_SETS_BY_AGE[age];
      if(set){
        setRewardData(prev=>({...prev,[cid]:set.rewards.map(r=>({...r}))}));
        setChildRewardAge(cid,age);
        showToast(`${set.emoji} ${nm} 보상을 '${set.label}'으로 바꿨어요`);
      }
    }
    setPendingAgeChange(null);
  };

  const resetGameData=(cid)=>{
    const nm=(children.find(c=>c.id===cid)?.name)||"이 아이";
    // 재확인 대신 PIN 입력으로 보호. PIN 통과 시에만 실제 초기화 진행.
    askPin(()=>{
    setScoreData(prev=>({...prev,[cid]:{xp:0,coin:0,history:[]}}));
    // 등록한 학원·미션은 유지하되, 완료 표시(done/failed)만 해제 → 업적·상장가 다시 해금되지 않도록
    setDailyData(prev=>{
      const next={...prev};
      Object.keys(next).forEach(key=>{
        if(!key.startsWith(`${cid}-`)) return;
        const e=next[key];
        next[key]={
          ...e,
          homeworks:(e.homeworks||[]).map(h=>({...h,done:false,failed:false})),
          todos:(e.todos||[]).map(t=>({...t,done:false,failed:false})),
        };
      });
      return next;
    });
    setTreasureData(prev=>({...prev,[cid]:{completedQuestCount:0,normalBox:0,rareBox:0,legendBox:0,rewardedQuestKeys:[]}}));
    setPetData(prev=>({...prev,[cid]:0}));
    setRewardRequests(prev=>({...prev,[cid]:[]}));
    setSelectedTitles(prev=>({...prev,[cid]:"rookie"}));
    setSpecialTitles(prev=>({...prev,[cid]:[]}));
    setSeenTitles(prev=>({...prev,[cid]:[]}));
    setEarnedTitleIds(prev=>({...prev,[cid]:[]}));
    /* [버그점검 2026-12-07] 상장 NEW 기록·'펫 구매 가능' 안내 기록도 이 아이 것만 지운다.
       남겨 두면 다시 받은 상장에 NEW가 안 뜬다 (기록이 빠지면 지금 상장을 기준으로 다시 잡힌다) */
    setTitleNewSeen(prev=>{ if(!prev||!(cid in prev)) return prev; const n={...prev}; delete n[cid]; return n; });
    setPetShopSeen(prev=>{ if(!(cid in prev)) return prev; const n={...prev}; delete n[cid]; save("v6_petshop_hint",n); return n; });
    setUnlockedBadgeIds(prev=>prev.filter(id=>!id.startsWith(`${cid}-`)));
    // 꾸미기 구매내역(보유)·장착·스킨까지 싹 초기화
    setOwnedDecor(prev=>({...prev,[cid]:[]}));
    setEquippedDecor(prev=>({...prev,[cid]:{}}));
    setSkinByChild(prev=>({...prev,[cid]:undefined}));
    // 연속기록·마지막 레벨 기록도 초기화
    setBestStreakData(prev=>({...prev,[cid]:0}));
    setShieldData(prev=>{ const n={...(prev||{})}; delete n[cid]; return n; });   // 보호권도 함께
    setDayMood(prev=>{ if(!prev||!(cid in prev)) return prev; const n={...prev}; delete n[cid]; return n; });   // 감정 기록도
    setLastLevelByChild(prev=>({...prev,[cid]:undefined}));
    setAvatarOwned(prev=>({...prev,[cid]:normalizeOwned([])}));
    setAvatarEquipped(prev=>({...prev,[cid]:getDefaultEquipped()}));
    setCharDisplayMode(prev=>({...prev,[cid]:DEFAULT_CHAR_DISPLAY_MODE}));
    setGrowthGranted(prev=>{ const n={...(prev||{})}; delete n[cid]; return n; });   // 레벨 장비도 다시 받게
    /* [버그 수정 2026-08-15] 오늘의 발견 도감이 빠져 있었다. 코인·꾸미기·아바타·보물은
       0으로 돌아가는데 도감만 그대로 남아, 초기화한 아이의 수집품이 계속 보였다.
       (발견 도감은 나중에 붙은 기능이라 백업·초기화 여러 곳에서 함께 누락돼 있었다) */
    setDiscoveryData(prev=>({...prev,[cid]:{log:[]}}));
    setBankData(prev=>({...prev,[cid]:emptyBank()}));   // 은행에 맡긴 코인도 함께 (코인이 0이 되니까)
    setAvatarHintMap(prev=>{ if(!(cid in prev)) return prev; const n={...prev}; delete n[cid]; save("v6_avatar_hint_by_child",n); return n; });   // 꾸미기를 다 비우니 첫 구매 안내도 다시
    /* [사용자 확정 2026-12-04] 초기화로 지난 날짜의 완료 표시도 풀리지만(아이용 기록 초기화),
       엄마용 '지난 미션 관리'에 예전 미션이 미처리로 되살아나 코인을 또 받는 일은 없게 —
       초기화한 날 이전 미션은 지난 미션 목록에서 뺀다 (새 키 v6_child_reset_on) */
    setChildResetOn(prev=>{ const n={...(prev||{}),[cid]:TODAY}; save("v6_child_reset_on",n); return n; });
    showToast("게임 데이터를 초기화했어요");
    }, `🧹 ${nm} 데이터 초기화`);
  };

  const resetAllAppData=()=>{
    /* [사용자 요청 2026-12-15] 전체 초기화해도 가족 공유 연결은 끊지 않는다.
       연결(또는 승인 대기) 중이면 화면 값을 비우지 않는다 — 비우는 순간 실시간 공유가 빈 값을
       가족 서버로 올려 다른 가족 기기의 기록까지 지워질 수 있다.
       대신 기기 저장소만 비우고 가족 연결 정보는 되살린 뒤 다시 연다 → 열리면 가족 데이터를 다시 받아온다.
       (처음 설정 화면은 건너뛴다 — 거기서 만드는 아이·샘플이 가족 쪽으로 올라가면 안 된다)
       이 기기에만 있는 설정(비밀번호·효과음·탭 순서·백업 기록 등)은 처음 상태로 돌아간다. */
    if(family?.connected||family?.pending){
      askPin(async()=>{
        const FAM_KEYS=[FAMILY_ID_KEY,FAMILY_CODE_KEY,FAMILY_NICK_KEY,FAMILY_PENDING_KEY,FAMILY_ACCESS_KEY];   // 권한도 남긴다 — 아이·제한 기기에서 초기화 직후 엄마 화면이 열리지 않게
        const keep={};
        for(const k of FAM_KEYS){ keep[k]=await load(k); }
        await clearAllStorage();
        for(const k of FAM_KEYS){ if(keep[k]!=null) await save(k,keep[k]); }
        await save("v6_onboarding_done","1"); await save("v6_sample_seeded","1");
        showToast("이 기기를 초기화했어요. 가족 공유 데이터를 다시 받아올게요 🔄");
        setTimeout(()=>{ try{ window.location.reload(); }catch{} },1300);
      }, "💣 앱 전체 초기화 (가족 공유 연결은 유지)");
      return;
    }
    askPin(()=>{
    clearAllStorage();
    setChildren(DEFAULT_CHILDREN); setChildId("child_1");
    setAcademies({}); setAbsences({}); setPaidStatus({}); setPayInfo({}); setDayMemos({});
    setDailyData({}); setScoreData({}); setRewardData({}); setRewardRequests({}); setRewardAgeByChild({});
    setBaseSeededKeys({});
    setPetData({});
    setSkinByChild({});
    setOwnedDecor({}); setEquippedDecor({}); setDecorPrices({});
    setAvatarOwned({}); setAvatarEquipped({}); setCharDisplayMode({}); setGrowthGranted({}); setShowEquipShop(false);
    setUnlockedBadgeIds([]); setLastLevelByChild({});
    setSelectedTitles({}); setTreasureData({}); setSeenTitles({});
    setEarnedTitleIds({});
    /* [버그점검 2026-12-07] 화면에 남은 값이 초기화 뒤 다시 저장되지 않게 (2026-08-15 와 같은 문제) */
    setTitleNewSeen({}); setPetShopSeen({});
    setSpecialTitles({}); setBestStreakData({}); setShieldData({}); setVacations({});
    /* [버그 수정 2026-08-15] 아래 네 가지가 빠져 있었다. clearAllStorage 가 저장소는
       비우지만 화면(메모리) 값은 그대로 남아, 초기화 뒤에 발견을 하나 하거나 값이
       바뀌는 순간 예전 것이 통째로 다시 저장됐다 — 지운 도감이 되살아난다. */
    setDiscoveryData({}); setBankData({}); setAvatarHintMap({}); setMissionRules({}); setSupplyRules({}); setRewardAgeFallback("kid");
    /* [버그 수정 2026-12-04] 없는 함수(setRewardAgeGroup)를 불러 초기화 직후 화면이 하얗게 멈췄다.
       메모·탭 순서·반복 미션·부모 성별·효과음도 화면 값이 남아 있어 함께 초기값으로 돌린다. */
    setMemoList({}); setEventList({}); setNavOrder(NAV_MID_DEFAULT); setRepeatMissions({}); setChildResetOn({}); setParentGender("mom"); setSfxOn(true);
    setRecoveryQuestion(""); setRecoveryAnswer("");
    setTemplates(SAMPLE_TMPL); setParentPin("1234");
    setLastBackupDate(null); setLastNudgeDate(null); // 백업·안내 기록도 초기화
    setShowDevTools(false); setShowSettingsModal(false); setAppMode("child"); setRewardUnlocked(false);
    showToast("앱 전체를 초기화했어요 🔄");
    /* [2026-12-04] 처음 설치한 것과 똑같이 — 잠깐 안내를 보여준 뒤 다시 열어 환영·초기 설정 화면부터 시작한다 */
    setTimeout(()=>{ try{ window.location.reload(); }catch{} },1300);
    }, "💣 앱 전체 초기화");
  };

  const exitParentMode=()=>{
    /* [사용자 확정 2026-12-08] 엄마 가이드 마지막 '아이용 화면 구경'으로 왔으면 아이 안내(샘플 아이 화면 투어)를 늘 보여 준다 */
    const fromGuide=showCoachmark&&!BAKERY_ENABLED;
    setShowCoachmark(false);   // [사용자 확정 2026-12-07] 엄마 화면 가이드 3단계 끝 — 아이용 보기를 누르면 가이드를 마친다
    setAppMode("child"); setPinInput(""); setRewardUnlocked(false);
    showToast("아이용 화면으로 바꿨어요 🎒");
    // 아이모드 첫 진입 흐름: 모드선택 먼저 → (모드 고르면) 코치마크를 그 모드에 맞춰 노출.
    // 가이드는 봤지만 모드를 아직 안 골랐으면 모드선택만 띄운다.
    const skinPicked=!!skinByChild[childId];   // 현재 아이가 모드를 골랐는지 (동기 판단)
    /* 베이커리 미출시 동안엔 모드 선택을 건너뛰고 탐험으로 바로 시작한다.
       스킨을 자동 저장하지 않는다 — 나중에 베이커리가 열리면 그때 선택 화면이 뜨도록. */
    if(BAKERY_ENABLED && !skinPicked){
      setShowModeSelect(true);                 // 즉시 모드선택 노출 (탐험 화면 깜빡임 방지)
    } else if(fromGuide){
      setGuideHold(true);
      setTimeout(()=>{ setShowKidCoachmark(true); setGuideHold(false); },400);
    } else {
      /* 안내를 띄울지 확인하는 동안(최대 0.4초) 게임 팝업 큐를 잡아 둔다 — 그 틈에 상장 팝업이 먼저 떠 안내를 덮었다 (2026-11-28) */
      setGuideHold(true);
      (async()=>{
        const seen=await load("v6_kid_guide_seen");
        if(!seen) setTimeout(()=>{ setShowKidCoachmark(true); setGuideHold(false); },400);   // 모드는 골랐는데 가이드 미시청(구버전 사용자)
        else setGuideHold(false);
      })();
    }
    // 보물상자 있으면 알림
    const total=getTotalTreasureCount(childId);
    if(total>0){
      setTimeout(()=>showToast(`${TM.boxEmoji} ${TM.box} ${total}개가 기다리고 있어요!`),800);
    }
  };

  const getChildAcademies=(cid)=>academies[cid]||[];

  const getWeeklySchedule=(cid,weekMon)=>{
    const list0=academies[cid]||[];
    return DAYS.map((day,i)=>{
      /* [2026-12-31] 주(월요일)를 주면 그 날짜 기준 일정 — 날짜 정해 바꾼 일정 반영 */
      const list=weekMon?acsOnDate(list0,addDays(weekMon,i)):list0;
      const items=list
        .filter(ac=>hasClassOnDay(ac,day))
        .map(ac=>({...ac,classTime:getClassTime(ac,day),duration:getClassDuration(ac,day),shuttle:getShuttleText(ac,day)}))
        .sort((a,b)=>(a.classTime||"").localeCompare(b.classTime||""));
      return {day,items};
    });
  };

  const toggleCopyAcademy=(academyId)=>{
    setCopySelectedAcademyIds(prev=>
      prev.includes(academyId)?prev.filter(id=>id!==academyId):[...prev,academyId]
    );
  };

  const acCopyingRef=useRef(false);
  const copyAcademiesToCurrentChild=()=>{
    if(!copySourceChildId){ showToast("가져올 아이를 선택해 주세요"); return; }
    if(copySelectedAcademyIds.length===0){ showToast("복사할 학원을 선택해 주세요"); return; }
    /* [2026-12-03 A3] 연속으로 누르거나 같은 학원을 다시 복사하면 그대로 또 들어갔다
       → 이름·요일·시작 시간이 같은 학원이 이미 있으면 빼고 복사한다. 연속 클릭은 창을 닫기 전까지 한 번만. */
    if(acCopyingRef.current) return;
    const sig=(a)=>`${String(a.name||"").trim()}|${[...(a.days||[])].sort().join(",")}|${a.time||""}|${a.useCustomSchedule?JSON.stringify(a.schedules||[]):""}`;
    const have=new Set((curAc||[]).map(sig));
    const selected=getChildAcademies(copySourceChildId).filter(ac=>copySelectedAcademyIds.includes(ac.id));
    const fresh=selected.filter(ac=>!have.has(sig(ac)));
    const skipped=selected.length-fresh.length;
    if(fresh.length===0){ showToast("이미 있는 학원이라 복사하지 않았어요"); return; }
    acCopyingRef.current=true;
    setAcademies(prev=>{
      const current=prev[childId]||[];
      /* [2026-12-30] '매달 달라요'의 달별 금액(monthFees)은 그 아이 것 — 복사하지 않는다 (방식·1회 수업료는 가져간다) */
      const copied=fresh.map(ac=>{ const {monthFees:_mf,...rest}=ac; return {...rest,id:newId(),createdAt:new Date().toISOString()}; });
      return {...prev,[childId]:[...current,...copied]};
    });
    setShowAcademyCopyModal(false);
    setCopySourceChildId("");
    setCopySelectedAcademyIds([]);
    showToast(skipped?`학원 ${fresh.length}곳 복사 완료 · 이미 있는 ${skipped}곳은 뺐어요`:"학원 복사 완료 📚");
  };

  /* 요일별 셔틀 한 칸 고치기.
     그 요일 항목이 아직 없으면(요일을 나중에 추가한 경우) 기본 장소·시간으로 만들어 준다 —
     예전에는 map 으로만 고쳐서, 없는 요일은 아무리 입력해도 저장되지 않았다. */
  /* 셔틀 기본 칸(장소·시간) 고치기.
     [사용자 지적 2026-08-17] 요일별을 켜 둔 채 기본을 바꿔도 요일별 칸이 그대로였다 —
     기본값은 켤 때 한 번만 채워 넣었기 때문이다. 이제 '기본을 그대로 쓰던 요일'은 같이 따라온다.
     따로 고쳐 둔 요일은 건드리지 않는다. 장소·시간을 따로 비교하므로, 시간만 고쳐 둔 요일도
     장소는 계속 기본을 따라간다. */
  const setBaseShuttle=(patch)=>setNewAc(p=>{
    const old={...parseShuttle(p.shuttleInfo||""),arrive:p.shuttleArrive||""};
    const next={...old,...patch};
    return {
      ...p,
      shuttleInfo:joinShuttle(next.time,next.place),
      shuttleArrive:next.arrive||"",
      shuttleSchedules:(p.shuttleSchedules||[]).map(s=>({
        ...s,
        time :(s.time ||"")===(old.time ||"") ? next.time  : s.time,
        place:(s.place||"")===(old.place||"") ? next.place : s.place,
        arrive:(s.arrive||"")===(old.arrive||"") ? next.arrive : s.arrive,
      })),
    };
  });

  const setShuttleDay=(day,patch)=>setNewAc(p=>{
    const list=p.shuttleSchedules||[];
    const base=parseShuttle(p.shuttleInfo||"");
    if(list.some(s=>s.day===day))
      return {...p,shuttleSchedules:list.map(s=>s.day===day?{...s,...patch}:s)};
    return {...p,shuttleSchedules:[...list,{day,time:base.time,place:base.place,arrive:p.shuttleArrive||"",memo:"",...patch}]};
  });

  const openNaverMapSearch=()=>{
    const q=newAc.name||"학원";
    openExternal(`https://map.naver.com/p/search/${encodeURIComponent(q)}`,{noPin:true});   // 지도는 비밀번호 없이 (사용자 확정 2026-11-26)
  };

  /* 주소록에서 선생님 연락처 가져오기 (브라우저 Contact Picker — 안드로이드 크롬 등에서만 된다)
     [버그 수정 2026-11-27] 주소록 화면에서 연락처를 누르지 않고 '완료'를 누르면 빈 목록이 돌아오는데,
     그때 아무 말 없이 끝나서 "안 가져와진다"로 보였다 → 고르는 방법을 알려 준다.
     번호는 비어 있지 않은 첫 번호를 쓰고, 이름·번호의 앞뒤 공백을 정리한다. */
  const pickTeacherContact=async()=>{
    if(!("contacts" in navigator)||!navigator.contacts?.select){
      showToast("이 기기에서는 주소록 불러오기를 지원하지 않아요");
      return;
    }
    let contacts;
    try {
      contacts=await navigator.contacts.select(["name","tel"],{multiple:false});
    } catch(e) {
      showToast("주소록을 열지 못했어요. 다시 눌러 주세요",2400);
      return;
    }
    const contact=contacts?.[0];
    if(!contact){ showToast("연락처를 한 번 눌러 ✓ 표시가 생긴 뒤 '완료'를 눌러 주세요",3200); return; }
    const pick=(v)=>(Array.isArray(v)?v:[v]).map(x=>String(x||"").trim()).find(Boolean)||"";
    const name=pick(contact.name);
    const tel=pick(contact.tel);
    if(!name&&!tel){ showToast("이 연락처에는 이름·번호가 없어요",2400); return; }
    setNewAc(prev=>({...prev,teacher:name||prev.teacher,phone:tel||prev.phone}));
    showToast(tel?"주소록에서 가져왔어요 📞":"이름만 가져왔어요 — 번호가 없는 연락처예요",2400);
  };

  const changeParentPin=()=>{
    if(!oldPinInput){ showToast("기존 비밀번호를 입력해 주세요"); return; }
    if(oldPinInput!==parentPin){ showToast("기존 비밀번호가 달라요"); return; }
    if(!newPinInput||newPinInput.length!==4){ showToast("새 비밀번호는 숫자 4자리로 입력해 주세요"); return; }
    if(newPinInput===parentPin){ showToast("지금과 다른 비밀번호를 입력해 주세요"); return; }
    if(newPinInput!==newPinConfirm){ showToast("새 비밀번호 확인이 달라요"); return; }
    // 복구 질문 필수: 기존에 등록된 게 없으면 이번에 반드시 입력해야 함
    const q=newRecoveryQ.trim(), a=newRecoveryA.trim();
    const hasExisting=!!(recoveryQuestion&&recoveryAnswer);
    if(!hasExisting&&(!q||!a)){ showToast("복구 질문과 답을 입력해 주세요"); return; }
    setParentPin(newPinInput);
    if(q&&a){ setRecoveryQuestion(q); setRecoveryAnswer(a); }
    setOldPinInput(""); setNewPinInput(""); setNewPinConfirm("");
    setNewRecoveryQ(""); setNewRecoveryA(""); setNewQCustom(false);
    setShowPinChangeModal(false);
    showToast("비밀번호가 변경됐어요 🔐");
  };

  // 복구질문 설정/변경 (기타탭 전용 모달)
  /* [보안 수정 2026-11-16 · 사용자 지적] 예전엔 누구나 복구 질문을 새로 정할 수 있었다.
     엄마용 화면은 아이도 PIN 없이 들어오므로, 아이가 복구 질문을 바꾼 뒤 '비밀번호를 잊으셨나요?'로
     비밀번호까지 바꿀 수 있었다. 이제 바꾸기 전에 본인 확인을 받는다.
       · 복구 질문이 이미 있으면: 지금 복구 질문의 답 (답이 기억 안 나면 지금 비밀번호로도 확인 가능)
       · 아직 없으면(처음 설정): 지금 비밀번호                                            */
  const closeRecoverySetup=()=>{
    setShowRecoverySetupModal(false); setSetupRecoveryQ(""); setSetupRecoveryA(""); setSetupQCustom(false);
    setSetupVerifyInput(""); setSetupVerifyBy("answer");
  };
  const saveRecoverySetup=()=>{
    const hasExisting=!!(recoveryQuestion&&recoveryAnswer);
    const by=hasExisting?setupVerifyBy:"pin";
    const v=setupVerifyInput.trim();
    if(by==="answer"){
      if(!v){ showToast("지금 복구 질문의 답을 먼저 입력해 주세요"); return; }
      if(v.toLowerCase()!==recoveryAnswer.trim().toLowerCase()){ showToast("지금 복구 질문의 답이 달라요"); return; }
    } else {
      if(!v){ showToast("지금 비밀번호를 먼저 입력해 주세요"); return; }
      if(v!==parentPin){ showToast("비밀번호가 달라요"); return; }
    }
    const q=setupRecoveryQ.trim(), a=setupRecoveryA.trim();
    if(!q){ showToast(setupQCustom?"질문을 입력해 주세요":"질문을 선택해 주세요"); return; }
    if(!a){ showToast("질문의 답을 입력해 주세요"); return; }
    setRecoveryQuestion(q); setRecoveryAnswer(a);
    closeRecoverySetup();
    showToast("비밀번호 찾기 질문/답이 저장됐어요 🔑");
  };

  // 복구 질문 정답 확인 → (PIN 노출 없이) 새 비밀번호 설정 모달로 이동
  const submitRecovery=()=>{
    if(!recoveryQuestion||!recoveryAnswer){
      showToast("등록된 복구 질문이 없어요"); return;
    }
    const inp=recoveryAnswerInput.trim().toLowerCase();
    const ans=recoveryAnswer.trim().toLowerCase();
    if(inp!==ans){ showToast("답이 일치하지 않아요"); return; }
    // 정답 → 기존 PIN은 보여주지 않고 곧장 새 PIN 설정
    setShowRecoveryModal(false);
    setRecoveryAnswerInput("");
    setGateAction(null); setGatePin("");
    setResetNewPin(""); setResetNewPinConfirm("");
    setShowResetPinModal(true);
  };

  // 복구 성공 후 새 비밀번호만 설정 (기존 PIN 불필요)
  const submitResetPin=()=>{
    if(!resetNewPin||resetNewPin.length!==4){ showToast("새 비밀번호는 숫자 4자리로 입력해 주세요"); return; }
    if(resetNewPin!==resetNewPinConfirm){ showToast("새 비밀번호 확인이 달라요"); return; }
    setParentPin(resetNewPin);
    setResetNewPin(""); setResetNewPinConfirm("");
    setShowResetPinModal(false);
    showToast("새 비밀번호로 변경됐어요 🔐");
  };

  // ── 결제(프리미엄) 처리 ─────────────────────────────────
  // RevenueCat 등 인앱결제가 성공하면 이 함수를 호출한다. (결제 검증은 결제 SDK가 담당)
  // (선택) 환불·구독해지 등으로 프리미엄을 회수해야 할 때

  /* how: "share" = 공유창으로 보내기 · 그 밖(기본) = 앱에서는 휴대폰에 바로 저장, 웹은 파일 다운로드 */
  const backupBusyRef=useRef(false);   // 앱에서 백업 공유·저장이 끝나기 전 두 번째 누름 막기
  const exportBackup=(how)=>{
    const backup={
      backupVersion:"1.0",
      appName:"academy-schedule-rpg",
      createdAt:new Date().toISOString(),

      children,
      childId,
      academies,
      absences,
      paidStatus,
      payInfo,
      dayMemos,
      dailyData,
      scoreData,
      rewardData,
      rewardRequests,
      unlockedBadgeIds,
      lastLevelByChild,
      selectedTitles,
      treasureData,
      seenTitles,
      earnedTitleIds,
      baseSeededKeys,
      petData,
      skinByChild,
      specialTitles,
      bestStreakData,
      streakShield:shieldData||{},
      dayMood:dayMood||{},
      vacations,
      templates,
      parentPin,
      recoveryQuestion,
      recoveryAnswer,
      installInfo,

      /* [버그 수정 2026-08-15] 아래 8가지가 백업에서 통째로 빠져 있었다.
         폰을 바꾸거나 앱을 지웠다 깔고 복원하면, 코인·보물상자·연속기록은 돌아오는데
         "그 코인으로 산 것"과 "매일 모은 것"은 하나도 안 돌아왔다(실측 확인).
           꾸미기 상점에서 산 테두리·배경(ownedDecor/equippedDecor/decorPrices)
           아바타 파츠(avatarOwned/avatarEquipped)와 캐릭터 표시 모드
           오늘의 발견 도감(discoveryData)
           보상 목록 연령대(rewardAgeGroup = 옛 단일 값 · rewardAgeByChild = 아이별)   */
      ownedDecor,
      equippedDecor,
      decorPrices,
      avatarOwned,
      avatarEquipped,
      charDisplayMode,
      discoveryData,
      /* 옛 단일 값도 함께 담는다 — 이 백업을 예전 버전에서 열어도 연령대가 비지 않는다 */
      rewardAgeGroup: rewardAgeFallback,
      rewardAgeByChild,
      /* [버그 수정 2026-10-27] 반복 숙제 목록·보호자 구분(엄마/아빠)이 백업에서 빠져 있어
         복원하면 반복 숙제가 사라지고 아빠 설정이 엄마로 돌아갔다. 항목만 추가 — 옛 백업도 그대로 복원된다. */
      repeatMissions,
      parentGender,
      /* 은행(2026-11-20) — 맡긴 코인은 지갑 코인(scoreData)과 따로 있어서 함께 담아야 복원 때 안 사라진다 */
      bankData,
      missionRules,  // 미션 반복 설정 (2026-11-22)
      supplyRules,   // 요일 반복 준비물 (2026-11-30)
      navOrder,      // 하단 탭 순서 (2026-11-30)
      memoList,      // 날짜 메모 여러 개·반복 (2026-11-27)
      eventList,     // 캘린더 일정 (2026-12-27)
      childResetOn   // 아이별 '현재 아이 초기화' 날짜 (2026-12-04) — 빠지면 복원 뒤 초기화 이전 지난 미션이 되살아나 코인을 또 받는다
    };

    const text=JSON.stringify(backup,null,2);
    const fileName=`academy-backup-${TODAY}.json`;
    const markDone=()=>{
      setLastBackupDate(TODAY);
      save("v6_last_backup_date",TODAY);
    };

    /* [버그 수정 2026-10-27] 안드로이드 앱(WebView)에서는 아래 '파일 다운로드'가 동작하지 않는데도
       "백업 완료"가 뜨고 마지막 백업 날짜까지 기록돼 30일 백업 권유도 멈췄다.
       앱에서는 휴대폰 공유창으로 내보내고, 보낼 곳을 고른 경우에만 완료로 기록한다(utils/native.js). */
    if(isNativeApp()){
      /* [2026-11-20 연타 점검] 앱에서는 공유창·저장이 뜨기까지 잠깐 걸린다. 그 사이 한 번 더 누르면
         공유창·저장이 두 번 시작돼 두 번째가 실패하거나 파일이 두 번 생길 수 있다 — 끝날 때까지 한 번만 받는다. */
      if(backupBusyRef.current) return;
      backupBusyRef.current=true;
      const done=()=>{ backupBusyRef.current=false; };
      const share=()=>shareBackupFile(text,fileName).finally(done).then(r=>{
        if(r.ok){ markDone(); showToast("백업 파일을 보냈어요 💾"); }
        else if(r.reason==="cancel") showToast("백업을 취소했어요 — 아직 저장되지 않았어요");
        else if(r.reason==="plugin") showToast("이 버전의 앱에서는 백업 파일을 만들 수 없어요. 앱을 업데이트해 주세요");
        else showToast("백업 파일을 만들지 못했어요. 다시 시도해 주세요");
      });
      if(how==="share"){ share(); return; }
      /* [사용자 요청 2026-11-16] 기본은 휴대폰에 바로 저장 — '내 파일 → 문서 → 미션팡'.
         같은 날 여러 번 저장해도 덮어쓰지 않게 시각을 붙인다. 저장이 안 되는 폰(Android 10 이하 등)은 공유창으로. */
      const d=new Date(), hm=`${String(d.getHours()).padStart(2,"0")}${String(d.getMinutes()).padStart(2,"0")}`;
      saveBackupToDevice(text,`missionpang-backup-${TODAY}-${hm}.json`).then(r=>{
        if(r.reason!=="plugin"&&!r.ok){ share(); showToast("이 폰에는 바로 저장이 안 돼요 — 보낼 곳을 골라 주세요"); return; }   // 공유창으로 넘길 땐 잠금 유지(share 가 푼다)
        done();
        if(r.ok){ markDone(); showToast(`휴대폰에 백업했어요 💾 내 파일 → Documents → ${r.folder}`); }
        else if(r.reason==="plugin") showToast("이 버전의 앱에서는 백업 파일을 만들 수 없어요. 앱을 업데이트해 주세요");
      }).catch(done);
      return;
    }

    const blob=new Blob([text],{
      type:"application/json"
    });

    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=url;
    a.download=fileName;
    a.click();
    URL.revokeObjectURL(url);

    markDone();
    showToast("데이터 백업 완료 💾");
  };

  const importBackup=(file)=>{
    if(!file) return;

    const reader=new FileReader();

    reader.onload=(e)=>{
      try{
        const data=JSON.parse(e.target.result);
        // 백업 파일 형식 최소 검증 (아무 JSON이나 들어오는 것 방지)
        if(!data || typeof data!=="object" || (!data.children && !data.academies && !data.dailyData)){
          showToast("복원 실패: 올바른 백업 파일이 아니에요");
          return;
        }
        // 검증 통과 → 확인 모달 띄움 (실제 적용은 applyRestore에서)
        setPendingRestore(data);
      }catch(err){
        showToast("복원 실패: 백업 파일을 확인해 주세요");
      }
    };

    reader.readAsText(file);
  };

  // 복원 확인 모달에서 "네"를 눌렀을 때 실제 데이터 적용
  const applyRestore=(data)=>{
    if(!data) return;
    try{
        setChildren(data.children||DEFAULT_CHILDREN);
        setChildId(data.childId||data.children?.[0]?.id||"child_1");
        setAcademies(data.academies||{});
        setAbsences(data.absences||{});
        setPaidStatus(data.paidStatus||{});
        setPayInfo(data.payInfo||{});   // 구버전 백업엔 없는 값 — 없으면 빈 값
        setDayMemos(data.dayMemos||{});
        setDailyData(data.dailyData||{});
        setScoreData(data.scoreData||{});
        setRewardData(data.rewardData||{});
        setRewardRequests(data.rewardRequests||{});
        setUnlockedBadgeIds(data.unlockedBadgeIds||[]);
        setLastLevelByChild(data.lastLevelByChild||{});
        setSelectedTitles(data.selectedTitles||{});
        setTreasureData(data.treasureData||{});
        setSeenTitles(data.seenTitles||{});
        setEarnedTitleIds(data.earnedTitleIds||{});
        setBaseSeededKeys(data.baseSeededKeys||{});
        setPetData(data.petData||{});
        setSkinByChild(data.skinByChild||{});
        setSpecialTitles(data.specialTitles||{});
        setBestStreakData(data.bestStreakData||{});
        if(data.navOrder!==undefined){ const o=normalizeNavOrder(data.navOrder); setNavOrder(o); save(NAV_ORDER_KEY,o); }   // 옛 백업이면 지금 순서 유지
        if(data.streakShield!==undefined) setShieldData(data.streakShield||{});   // 보호권이 없던 옛 백업이면 지금 값 유지
        if(data.dayMood!==undefined) setDayMood(data.dayMood||{});   // 감정 기록이 없던 옛 백업이면 지금 값 유지
        setVacations(data.vacations||{});
        setTemplates(data.templates||SAMPLE_TMPL);
        setParentPin(data.parentPin||"1234");
        if(data.recoveryQuestion!==undefined) setRecoveryQuestion(data.recoveryQuestion||"");
        if(data.recoveryAnswer!==undefined) setRecoveryAnswer(data.recoveryAnswer||"");

        /* 꾸미기·아바타·도감 — 백업 파일에 있을 때만 덮어쓴다.
           이 항목들이 없던 시절의 옛 백업을 복원할 때 지금 기기의 것을 지우면 안 된다. */
        if(data.ownedDecor!==undefined)     setOwnedDecor(data.ownedDecor||{});
        if(data.equippedDecor!==undefined)  setEquippedDecor(data.equippedDecor||{});
        if(data.decorPrices!==undefined)    setDecorPrices(data.decorPrices||{});
        if(data.avatarOwned!==undefined)    setAvatarOwned(data.avatarOwned||{});
        if(data.avatarEquipped!==undefined) setAvatarEquipped(data.avatarEquipped||{});
        if(data.charDisplayMode!==undefined)setCharDisplayMode(data.charDisplayMode||{});
        if(data.discoveryData!==undefined)  setDiscoveryData(data.discoveryData||{});
        if(data.rewardAgeGroup!==undefined){ setRewardAgeFallback(data.rewardAgeGroup||"kid"); save("v6_reward_age_group",data.rewardAgeGroup||"kid"); }
        /* 아이별 연령대는 새 백업에만 있다 — 없으면 위 옛 단일 값이 모든 아이에게 쓰인다 */
        if(data.rewardAgeByChild!==undefined){ setRewardAgeByChild(data.rewardAgeByChild||{}); save("v6_reward_age_by_child",data.rewardAgeByChild||{}); }
        /* 반복 숙제·보호자 구분 — 이 항목이 없는 옛 백업이면 지금 기기의 값을 그대로 둔다 */
        if(data.repeatMissions!==undefined) setRepeatMissions(normalizeRepeat(data.repeatMissions,DEFAULT_HOMEWORK_SCORE));
        if(data.parentGender==="mom"||data.parentGender==="dad") setParentGender(data.parentGender);
        /* 은행 — 은행이 없던 옛 백업이면 비운다. 지갑 코인(scoreData)은 백업 시점으로 돌아가는데
           맡긴 예금만 지금 것으로 남으면, 맡기느라 빠졌던 코인이 지갑에도 되살아나 두 번 생긴다. */
        setBankData(data.bankData&&typeof data.bankData==="object"?data.bankData:{});
        if(data.memoList!==undefined) setMemoList(data.memoList&&typeof data.memoList==="object"?data.memoList:{});
        if(data.eventList!==undefined) setEventList(data.eventList&&typeof data.eventList==="object"?data.eventList:{});
        /* [2026-12-04] 아이 초기화 날짜 — 백업 내용으로 교체한다. 옛 백업(이 값 없음)은 초기화 전 기록이라 빈 값이 맞다 */
        { const r=data.childResetOn, n={};
          if(r&&typeof r==="object") Object.entries(r).forEach(([k,v])=>{ if(typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)) n[k]=v; });
          setChildResetOn(n); save("v6_child_reset_on",n); }
        if(data.missionRules!==undefined) setMissionRules(data.missionRules&&typeof data.missionRules==="object"?data.missionRules:{});
        if(data.supplyRules!==undefined) setSupplyRules(data.supplyRules&&typeof data.supplyRules==="object"?data.supplyRules:{});

        // 설치 정보: 복원본과 현재 중 더 이른 설치일을 유지 (창립 사용자 자격 보존)
        if(data.installInfo?.installDate){
          setInstallInfo(prev=>{
            const cur=prev?.installDate;
            const inc=data.installInfo;
            const keepEarlier=(!cur || new Date(inc.installDate)<new Date(cur))?inc:prev;
            const merged={ installDate:keepEarlier.installDate, isFoundingUser:!!(inc.isFoundingUser||prev?.isFoundingUser) };
            save("v6_install_info",merged);
            return merged;
          });
        }

        /* [사용자 확정 2026-11-26] 방금 복원한 파일이 곧 그 시점의 백업이다 — 오늘을 마지막 백업일로 적어
           복원 직후 '백업하세요' 안내가 또 뜨지 않게 한다 (백업 안내 주기는 오늘부터 다시 센다) */
        setLastBackupDate(TODAY); save("v6_last_backup_date",TODAY);
        showToast("데이터 복원 완료 📂");
      }catch(err){
        showToast("복원 실패: 백업 파일을 확인해 주세요");
      }finally{
        setPendingRestore(null);
      }
  };

  // 현재 아이 정보
  const curChild = children.find(c=>c.id===childId) || children[0];

  /* 초대 링크로 들어왔으면 — 다 읽고(loaded) 첫 설정(온보딩)이 끝난 뒤 엄마 화면 › 설정 탭으로 데려간다.
     [사용자 요청 2026-12-08] 첫 사용 가이드는 끄지 않고, 가족 공유 창이 떠 있는 동안만 숨긴다(familyModalOpen) —
     연결 창을 닫거나 요청을 보내면 가이드가 이어진다. 승인돼 가족 데이터로 바뀌면 이미 한 단계는 저절로 건너뛴다 */
  const [familyModalOpen,setFamilyModalOpen]=useState(false);
  /* 첫 실행 시작 화면에서 고른 길 ("" = 아직 · "new" = 새 가족). 저장하지 않는 화면 상태 */
  const [startPick,setStartPick]=useState("");
  /* 시작 화면에서 참여 요청 → 방장 승인으로 연결되면 온보딩을 끝내고 역할에 맞는 화면으로 (아이는 아이 화면, 나머지는 홈) */
  useEffect(()=>{
    if(!showOnboarding||startPick==="new"||!family.connected) return;
    save("v6_onboarding_done","1");
    setShowOnboarding(false); setShowCoachmark(false);
    if(family.access?.role==="child"){ setAppMode("child"); }
    else { setAppMode("parent"); setTab("home"); }
    window.scrollTo(0,0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[showOnboarding,startPick,family.connected]);
  const [guideReplayStep,setGuideReplayStep]=useState(0);   // 사용 가이드 다시 보기 단계 (0 = 평소 — 데이터로 단계 판단)
  useEffect(()=>{ if(!showCoachmark) setGuideReplayStep(0); },[showCoachmark]);
  useEffect(()=>{
    if(!loaded||!pendingJoinCode||showOnboarding) return;
    setShowKidCoachmark(false); setShowSettingsModal(false);
    setAppMode("parent"); setTab("etc"); window.scrollTo(0,0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[loaded,pendingJoinCode,showOnboarding]);

  /* ── 아이 화면 안내(KidTour) 시작·끝 (사용자 확정 2026-12-08) ──
     안내가 켜지면(탐험 스킨) 샘플 아이 화면으로 바꿔 보여 주고, 끝나면 원래 아이로 되돌린다.
     안내 중 샘플 아이에게서 생긴 상장·레벨업 팝업은 원래 아이 화면에 뜨지 않게 버린다(시작 전에 쌓인 것은 둔다). */
  const sampleChildForTour=(showKidCoachmark&&kidSkin!=="cute")?(children.find(c=>isSampleChild(c))||null):null;
  useEffect(()=>{
    if(!showKidCoachmark||kidSkin==="cute"||kidTour) return;
    const sc=children.find(c=>isSampleChild(c)); if(!sc) return;
    setKidTour({prev:childId===sc.id?null:childId,qLen:eventQueue.length});
    if(childId!==sc.id) setChildId(sc.id);
    setChildTab("area"); setChildDate(TODAY); window.scrollTo(0,0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[showKidCoachmark,kidSkin]);
  const finishKidTour=()=>{
    cheerHoldRef.current=false; setCharCheer(null);
    const t=kidTour; setKidTour(null); setShowKidCoachmark(false); save("v6_kid_guide_seen","1");
    if(t&&t.prev){ setChildId(t.prev); setEventQueue(q=>q.slice(0,t.qLen)); }
    setChildTab("area"); setChildDate(TODAY); window.scrollTo(0,0);
  };
  const childGender = curChild?.gender==="girl" ? "girl" : "boy";   // 성별 갈리는 원화(앉기 포즈 등) 고를 때

  // ── 프리미엄 사용 가능 여부 (잠금 판단의 단일 기준) ──
  // PREMIUM_ENABLED 가 false 면 무조건 true (전 기능 무료).
  // true 로 켜진 뒤에는: 결제했거나 / 창립 사용자면 프리미엄 대우.
  const isFounding = !!installInfo?.isFoundingUser;
  const isPremiumUser = !PREMIUM_ENABLED || isPaidPremium || (FOUNDING_USER_IS_PREMIUM && isFounding);
  /* [사용자 확정 2026-08-10] 팝업이 하나라도 떠 있으면 하단 고정 메뉴를 감춘다.
     팝업 뒤에 남아 있으면 눌러도 화면이 안 바뀌어 고장난 것처럼 보인다.
     (아이 모드 팝업은 하단 메뉴가 없으므로 여기 넣지 않는다) */
  const anyModalOpen = !!(
    showSupplyCheck || showMissionCheck || showPastMissionModal || resetAllAsk ||
    showRewardModal || showPinChangeModal || showRecoverySetupModal || showRecoveryModal ||
    showResetPinModal || showVacModal || showChildMgr || showAcademyCopyModal ||
    paySheet || feeEdit || feeDelAsk || monthFeeAsk || showAddAcModal || showDetailModal ||
    showDailyModal || showSmsModal || showTmplEdit || showAbsModal || showKindPicker ||
    holidayRest || daySupplyEdit || dayMissionEdit || manageItem || showTmplManager || showNavOrder || homeMemoOpen ||
    (absMgrOpen && (tab==="calendar"||tab==="absence"))
  );
  // 특정 프리미엄 기능을 막아야 하는지 여부 (true 면 잠금 표시)
  const isLocked = () => !isPremiumUser;

  const getChildTheme = (child) => {
    if (!child) return GENDER_THEME.boy;
    return child.theme || GENDER_THEME[child.gender] || GENDER_THEME.boy;
  };
  const getGenderEmoji = (child) => GENDER_THEME[child?.gender]?.emoji || GENDER_THEME.boy.emoji;

  // 테마색은 탐험·베이커리 모두 아이가 고른 색을 그대로 쓴다(아이 구분 유지).
  /* 엄마 화면에서는 흰 글씨가 잘 읽히도록 테마색을 대비 3:1 까지만 진하게 (tokens.parentTheme, 2026-11-26) */
  const th = appMode==="parent" ? parentTheme(getChildTheme(curChild)) : getChildTheme(curChild);
  const _T = getSkin(kidSkin).text;      // 현재 아이모드 스킨의 텍스트 세트(탐험/베이커리)
  // 어린이용(미취학~초1) 연령대는 영문을 못 읽으므로 탐험모드 상태 라벨을 한글로 교체
  const T = (kidSkin!=="cute" && rewardAgeGroup==="kid")
    ? {..._T, clearShort:"완료", ready:"준비", clear:"완료", failed:"실패"}
    : _T;
  const TM = getTerms(kidSkin);          // 현재 아이모드 재화/아이콘 용어(탐험/베이커리)
  const PT = getParentTerms(parentGender); // 보호자 호칭(엄마/아빠) — 온보딩에서 고른 값
  const _skin = getSkin(kidSkin);
  const GP = _skin.paletteFn ? _skin.paletteFn(th.main) : _skin.palette;   // 테마색 적용 팔레트(없으면 정적)
  const ST = _skin.stamp || {on:false};  // 완료 도장(베이커리) 설정
  const CT = makeThemeColors(th.main);   // 현재 테마색에 맞춘 박스색 세트

  // '오늘 챙길 일' 팝업에 넘길 색 토큰·날짜 이름 (팝업은 그리기만 하므로 값으로 내려준다)
  const careTone={text:C.text,sub:C.sub,border:C.border,faint:CT.faint,
                  green:C.green,red:C.red,orange:C.orange,main:th.main};
  const dateLabelOf=(d)=>{
    if(d===TODAY) return "오늘";
    if(d===addDays(TODAY,1)) return "내일";
    if(d===addDays(TODAY,-1)) return "어제";
    const t=parseLocal(d); return `${t.getMonth()+1}월 ${t.getDate()}일`;
  };

  // ── 젤리 스타일 헬퍼 (베이커리 전용) ─────────────────────────
  // 색은 기존 톤(흰빛+테마 틴트) 유지, 형태만 말랑한 젤리로 통일.
  const jellyBox = (fallback={}, {radius=22}={}) => kidSkin==="cute"
    ? { position:"relative", borderRadius:radius,
        background:`linear-gradient(160deg, ${mixWhite(th.main,0.92)}, ${mixWhite(th.main,0.78)})`,
        border:"2px solid #fff",
        boxShadow:`0 10px 24px ${th.main}28, inset 0 2px 6px rgba(255,255,255,0.9), inset 0 -7px 14px ${th.main}1c` }
    : fallback;
  const jellyChip = (fallback={}, {radius=16}={}) => kidSkin==="cute"
    ? { borderRadius:radius,
        background:"linear-gradient(160deg, #ffffff, rgba(255,255,255,0.8))",
        border:"2px solid #fff",
        boxShadow:`0 5px 13px ${th.main}28, inset 0 1.5px 3px rgba(255,255,255,0.95)` }
    : fallback;
  // 통일된 젤리 진행바 (베이커리). fallbackFill 로 탐험/기타 색 유지.
  // ── 탐험 카드 '빛나는' 배경/오버레이 (탐험 전용) ───────────
  // 단조로운 남색 카드에 테마색 글로우 + 대각 광택을 더해 RPG 느낌으로.
  const dungeonShinyBg = kidSkin==="cute"
    ? `radial-gradient(120% 90% at 15% 0%, ${th.main}3a 0%, transparent 55%), radial-gradient(110% 80% at 100% 100%, ${dungeonTone(th.main,0)}88 0%, transparent 50%), linear-gradient(135deg, ${dungeonTone(th.main,28)}, ${dungeonTone(th.main,16)})`
    : GP.boxBg;
  const DungeonCardGlow = ()=> kidSkin==="cute" ? null : (
    <>
      {/* 대각 광택 스윕 */}
      <div style={{position:"absolute",top:0,left:"-30%",width:"55%",height:"100%",background:"linear-gradient(105deg, transparent, rgba(255,255,255,0.10), transparent)",transform:"skewX(-18deg)",pointerEvents:"none",animation:"shineMove 4.5s ease-in-out infinite"}}/>
      {/* 상단 모서리 골드 글로우 */}
      <div style={{position:"absolute",top:-30,right:-20,width:120,height:120,borderRadius:"50%",background:`radial-gradient(circle, ${GP.gold}26, transparent 70%)`,pointerEvents:"none"}}/>
      {/* 미세한 별빛 */}
      <div style={{position:"absolute",inset:0,pointerEvents:"none",opacity:0.5,backgroundImage:`radial-gradient(1.4px 1.4px at 22% 28%, rgba(255,255,255,0.5), transparent), radial-gradient(1.2px 1.2px at 68% 18%, ${GP.gold}aa, transparent), radial-gradient(1.3px 1.3px at 82% 62%, rgba(255,255,255,0.4), transparent), radial-gradient(1.2px 1.2px at 40% 78%, ${GP.neon}88, transparent)`}}/>
    </>
  );
  // 밤·숲속 캠프 무대 배경 — 하나로 연결된 풍경(동물의 숲 / 드림라이트 밸리 톤).
  // 구성: 밤하늘+작은 달+별 → 배경 전체에 깔린 둥근 숲 능선 2겹 → 부드러운 지면 → 캠핑 텐트+모닥불 → 캐릭터 발치 바닥빛(이전 대비 50%).
  // 전부 한 SVG 좌표계(0~400 x 0~240)로 그려 요소들이 같은 장면처럼 연결됨. 탐험 전용 / zIndex:0 / 캐릭터·텍스트는 위에 유지.
  const DungeonScenery = ()=>{
    if(kidSkin==="cute") return null;
    // 현재 아이의 성별/진화단계로 배경 선택 (지금은 항상 초원, 확장 시 ADV_STAGE_BG_OF만 수정)
    const _g = (children.find(c=>c.id===childId)?.gender)==="girl" ? "girl" : "boy";
    const _st = ADV_CHAR_STAGE_OF(getChildLevel(childId).level);
    const bgSrc = ADV_STAGE_BG_OF(_g, _st);
    return (
      <div style={{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none",zIndex:0,borderRadius:"inherit"}}>
        {/* 낮 초원 배경 이미지 — /assets 경로 참조 (Capacitor public/assets) */}
        <img src={bgSrc} alt="" draggable={false}
          style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"center 68%"}}/>
        {/* 하단 살짝 어둡게 — 캐릭터 발밑을 지면에 앉히고 하단 알약칩 가독성 확보 */}
        <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg, transparent 55%, rgba(30,60,40,0.12) 78%, rgba(20,45,30,0.26) 100%)"}}/>
        {/* 캐릭터 발치 바닥빛 — 떠 보임 방지용으로 아주 은은하게 */}
        <div style={{position:"absolute",bottom:"7%",left:"50%",transform:"translateX(-50%)",width:"52%",height:30,borderRadius:"50%",background:"radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.35), transparent 70%)",opacity:0.4}}/>
      </div>
    );
  };

  // 구매한 '탐험 배경' 6종의 뒷배경 풍경(SVG). 기본 캠프 무대 톤(깊은 남색) 위에 테마별 풍경을 깐다.
  // 떠다니는 이모지(아래 stageBgDeco 렌더)보다 뒤(zIndex:0), 캐릭터·텍스트보다 아래. 풍경은 은은하게(캐릭터가 주인공).
  const AdventureBgScenery = ({bgId})=>{
    const sc = GP.scenery||th.main;
    // 배경별 하늘 그라데이션 + 풍경 inner SVG (탐험=밤 톤 / 베이커리=파스텔 톤)
    const SK = {
      bg_sakura:  ["#16294C","#1C3A63"],
      bg_rainbow: ["#0E2746","#0A3A63"],
      bg_star:    ["#172A4D","#234A6E"],
      bg_jungle:  ["#16314A","#1E4A3C"],
      bg_dino:    ["#241E3A","#3A2A44"],
      bg_cloud:   ["#10173A","#1B1147"],
      // 베이커리(밝은 파스텔)
      bbg_sakura:     ["#FFE9F2","#FFD3E4"],
      bbg_strawberry: ["#FFEDE3","#FFD5CE"],
      bbg_starcandy:  ["#E9E4FF","#CFC3F5"],
      bbg_choco:      ["#F3E2D0","#E6C6A8"],
      bbg_heaven:     ["#EAF2FF","#D6E6FF"],
      bbg_rainbow:    ["#FFF0F7","#FBE3FF"],
    };
    const isBakery = bgId && bgId.startsWith("bbg_");
    if(!isBakery && kidSkin==="cute") return null;   // 탐험 풍경은 탐험 모드만
    const sky = SK[bgId];
    if(!sky) return null; // 정의 안 된 배경은 풍경 없음
    // 베이커리는 파스텔이라 테마색을 거의 안 섞고, 탐험은 8%만 섞음
    const mixF = isBakery ? 0.03 : 0.08;
    const skyTop = mixHex(sky[0], sc, mixF), skyBot = mixHex(sky[1], sc, mixF);
    const scenes = {
      // 🌲 마법 숲 — 안개 낀 침엽수 실루엣 여러 겹 + 초록 글로우
      bg_sakura:(<g>
        <defs>
          <linearGradient id="ab_s_far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#214a3a" stopOpacity=".5"/><stop offset="1" stopColor="#214a3a" stopOpacity="0"/></linearGradient>
          <linearGradient id="ab_s_front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#163826" stopOpacity=".9"/><stop offset="1" stopColor="#163826" stopOpacity=".15"/></linearGradient>
          <radialGradient id="ab_s_glow" cx="50%" cy="30%" r="60%"><stop offset="0" stopColor="#7CFFB0" stopOpacity=".08"/><stop offset="1" stopColor="#7CFFB0" stopOpacity="0"/></radialGradient>
        </defs>
        <rect width="400" height="240" fill="url(#ab_s_glow)"/>
        <g fill="url(#ab_s_far)">
          <path d="M40,150 l22,80 l-44,0 Z M40,180 l26,55 l-52,0 Z"/>
          <path d="M120,140 l24,90 l-48,0 Z M120,175 l28,60 l-56,0 Z"/>
          <path d="M300,148 l22,82 l-44,0 Z M300,180 l26,55 l-52,0 Z"/>
          <path d="M370,142 l24,88 l-48,0 Z"/>
        </g>
        <g fill="url(#ab_s_front)">
          <path d="M0,170 l30,70 l-60,0 Z M0,200 l34,40 l-68,0 Z"/>
          <path d="M210,160 l30,80 l-60,0 Z M210,195 l34,45 l-68,0 Z"/>
          <path d="M400,165 l30,75 l-60,0 Z"/>
        </g>
        <path d="M0,205 Q200,193 400,202 L400,240 L0,240 Z" fill="#13422c" opacity=".55"/>
      </g>),
      // 🌊 깊은 바다 — 빛줄기 + 해저 + 해초/산호
      bg_rainbow:(<g>
        <defs>
          <radialGradient id="ab_o_ray" cx="50%" cy="-10%" r="90%"><stop offset="0" stopColor="#9fe3ff" stopOpacity=".16"/><stop offset="1" stopColor="#9fe3ff" stopOpacity="0"/></radialGradient>
          <linearGradient id="ab_o_floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c2f52"/><stop offset="1" stopColor="#08243f"/></linearGradient>
        </defs>
        <rect width="400" height="240" fill="url(#ab_o_ray)"/>
        <g fill="#bfe9ff" opacity=".05">
          <path d="M60,0 L120,240 L90,240 L40,0 Z"/><path d="M200,0 L250,240 L228,240 L182,0 Z"/><path d="M330,0 L370,240 L350,240 L314,0 Z"/>
        </g>
        <path d="M0,206 Q120,196 220,204 Q320,210 400,200 L400,240 L0,240 Z" fill="url(#ab_o_floor)"/>
        <g stroke="#1f8f7a" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".45">
          <path d="M30,238 Q22,205 34,182 Q42,168 36,150"/><path d="M52,238 Q60,210 50,190"/>
          <path d="M360,238 Q352,206 364,184 Q372,170 366,154"/><path d="M382,238 Q390,212 380,192"/>
        </g>
        <g fill="#1c6f86" opacity=".45"><ellipse cx="120" cy="232" rx="34" ry="12"/><ellipse cx="290" cy="234" rx="30" ry="10"/></g>
      </g>),
      // 🏝️ 보물섬 — 달빛 바다 + 모래언덕 섬 + 야자수
      bg_star:(<g>
        <defs>
          <radialGradient id="ab_t_moon" cx="80%" cy="22%" r="30%"><stop offset="0" stopColor="#ffe7b0" stopOpacity=".2"/><stop offset="1" stopColor="#ffe7b0" stopOpacity="0"/></radialGradient>
          <linearGradient id="ab_t_sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a6f8a"/><stop offset="1" stopColor="#1c4f68"/></linearGradient>
          <linearGradient id="ab_t_sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9b878"/><stop offset="1" stopColor="#a8814a"/></linearGradient>
        </defs>
        <rect width="400" height="240" fill="url(#ab_t_moon)"/>
        <path d="M0,175 L400,175 L400,210 L0,210 Z" fill="url(#ab_t_sea)" opacity=".5"/>
        <g stroke="#bfe6f0" strokeWidth="1.5" opacity=".22" fill="none"><path d="M20,188 q14,-5 28,0 t28,0 t28,0"/><path d="M250,196 q14,-5 28,0 t28,0 t28,0"/></g>
        <path d="M0,202 Q120,178 250,196 Q330,206 400,190 L400,240 L0,240 Z" fill="url(#ab_t_sand)" opacity=".5"/>
        <g stroke="#16324a" strokeWidth="6" strokeLinecap="round" fill="none" opacity=".45"><path d="M64,232 Q58,205 70,186"/></g>
        <g fill="#16324a" opacity=".45"><path d="M70,184 q-26,-10 -40,2 q22,-2 40,6 q-14,-20 2,-34 q4,18 -2,26 q18,-14 36,-8 q-22,4 -36,8 Z"/></g>
      </g>),
      // 🌴 정글 원정대 — 잎사귀 캐노피 + 덤불 지면
      bg_jungle:(<g>
        <defs><radialGradient id="ab_j_ray" cx="30%" cy="-10%" r="80%"><stop offset="0" stopColor="#c6ff9e" stopOpacity=".1"/><stop offset="1" stopColor="#c6ff9e" stopOpacity="0"/></radialGradient></defs>
        <rect width="400" height="240" fill="url(#ab_j_ray)"/>
        <g fill="#1c5a3a" opacity=".65">
          <path d="M-10,-10 Q60,40 30,90 Q10,55 -20,40 Z"/><path d="M70,-10 Q120,46 86,96 Q70,55 44,38 Z"/>
          <path d="M410,-10 Q340,40 372,92 Q392,55 420,40 Z"/><path d="M330,-10 Q286,42 316,96 Q330,56 356,40 Z"/>
        </g>
        <g fill="#247a4c" opacity=".45">
          <path d="M20,-10 Q66,30 44,72 Q30,44 6,34 Z"/><path d="M370,-10 Q330,30 354,74 Q368,44 392,34 Z"/>
        </g>
        <path d="M0,206 Q80,190 160,202 Q260,214 400,198 L400,240 L0,240 Z" fill="#143f2b" opacity=".65"/>
        <g fill="#1c5a3a" opacity=".55"><ellipse cx="60" cy="232" rx="46" ry="16"/><ellipse cx="240" cy="236" rx="56" ry="16"/><ellipse cx="360" cy="232" rx="40" ry="14"/></g>
      </g>),
      // 🦕 공룡 섬 — 먼 능선 + 화산(용암빛) + 양치류
      bg_dino:(<g>
        <defs>
          <radialGradient id="ab_d_volc" cx="72%" cy="55%" r="30%"><stop offset="0" stopColor="#ff7a3c" stopOpacity=".26"/><stop offset="1" stopColor="#ff7a3c" stopOpacity="0"/></radialGradient>
          <linearGradient id="ab_d_mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2f4a"/><stop offset="1" stopColor="#241d33"/></linearGradient>
        </defs>
        <path d="M0,160 L70,120 L140,158 L210,118 L300,160 L360,128 L400,156 L400,240 L0,240 Z" fill="url(#ab_d_mt)" opacity=".5"/>
        <rect width="400" height="240" fill="url(#ab_d_volc)"/>
        <path d="M250,200 L300,120 L350,200 Z" fill="#2b2238" opacity=".75"/>
        <path d="M288,134 q12,8 24,0 q-4,14 -12,16 q-10,-4 -12,-16 Z" fill="#ff8a3c" opacity=".5"/>
        <path d="M0,206 Q120,194 240,204 Q330,210 400,200 L400,240 L0,240 Z" fill="#2a2440" opacity=".65"/>
        <g stroke="#3f7a52" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".35"><path d="M40,238 Q34,212 46,196 M60,238 Q66,214 56,198"/></g>
      </g>),
      // 🚀 우주 탐사 — 성운 + 고리 행성 + 별먼지
      bg_cloud:(<g>
        <defs>
          <radialGradient id="ab_u_neb" cx="30%" cy="35%" r="55%"><stop offset="0" stopColor="#7b5cff" stopOpacity=".2"/><stop offset="1" stopColor="#7b5cff" stopOpacity="0"/></radialGradient>
          <radialGradient id="ab_u_neb2" cx="78%" cy="60%" r="50%"><stop offset="0" stopColor="#ff5ea8" stopOpacity=".14"/><stop offset="1" stopColor="#ff5ea8" stopOpacity="0"/></radialGradient>
          <radialGradient id="ab_u_planet" cx="40%" cy="38%" r="62%"><stop offset="0" stopColor="#9fb8ff"/><stop offset="100%" stopColor="#37407a"/></radialGradient>
        </defs>
        <rect width="400" height="240" fill="url(#ab_u_neb)"/>
        <rect width="400" height="240" fill="url(#ab_u_neb2)"/>
        <g opacity=".45">
          <ellipse cx="78" cy="206" rx="58" ry="16" fill="none" stroke="#9fb8ff" strokeWidth="3" transform="rotate(-18 78 206)"/>
          <circle cx="78" cy="206" r="34" fill="url(#ab_u_planet)"/>
          <ellipse cx="78" cy="206" rx="58" ry="16" fill="none" stroke="#cdd9ff" strokeWidth="1.5" opacity=".7" transform="rotate(-18 78 206)"/>
        </g>
        <g fill="#fff" opacity=".6">
          <circle cx="120" cy="40" r="1.4"/><circle cx="220" cy="28" r="1.1"/><circle cx="300" cy="56" r="1.4"/><circle cx="350" cy="34" r="1.1"/><circle cx="180" cy="70" r="1.1"/><circle cx="60" cy="60" r="1.2"/><circle cx="270" cy="92" r="1.1"/>
        </g>
      </g>),
      // 🌸 벚꽃 마을 — 둥근 동산 + 벚나무 + 작은 집 (연하게)
      bbg_sakura:(<g opacity="0.6">
        <defs>
          <linearGradient id="bk_k_hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFEBC0"/><stop offset="1" stopColor="#A7D89A"/></linearGradient>
          <linearGradient id="bk_k_hill2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B9E0AE"/><stop offset="1" stopColor="#8FC788"/></linearGradient>
        </defs>
        <path d="M0,150 Q110,118 220,148 Q320,172 400,140 L400,240 L0,240 Z" fill="url(#bk_k_hill)" opacity=".7"/>
        <path d="M0,182 Q120,158 240,182 Q330,200 400,176 L400,240 L0,240 Z" fill="url(#bk_k_hill2)" opacity=".8"/>
        <g>
          <rect x="70" y="150" width="7" height="26" rx="2" fill="#9a6b4a"/>
          <g fill="#FFC1DC"><circle cx="73" cy="142" r="18"/><circle cx="58" cy="150" r="13"/><circle cx="90" cy="150" r="13"/></g>
          <rect x="320" y="146" width="7" height="26" rx="2" fill="#9a6b4a"/>
          <g fill="#FFB6D5"><circle cx="324" cy="138" r="16"/><circle cx="310" cy="146" r="11"/><circle cx="338" cy="146" r="11"/></g>
        </g>
        <g><rect x="180" y="150" width="40" height="26" rx="3" fill="#FFF3F8"/><polygon points="176,150 224,150 200,134" fill="#F2A6C2"/><rect x="194" y="160" width="12" height="16" rx="2" fill="#E58BB0"/></g>
      </g>),
      // 🍓 딸기 농장 — 들판 + 딸기밭 이랑 + 헛간 (연하게)
      bbg_strawberry:(<g opacity="0.58">
        <defs><linearGradient id="bk_b_field" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BFE3A8"/><stop offset="1" stopColor="#94CC82"/></linearGradient></defs>
        <path d="M0,158 Q120,140 240,158 Q330,172 400,150 L400,240 L0,240 Z" fill="url(#bk_b_field)" opacity=".8"/>
        <g stroke="#7FB56C" strokeWidth="3" opacity=".5"><path d="M0,200 L400,176"/><path d="M0,216 L400,192"/><path d="M0,232 L400,208"/></g>
        <g fill="#FF6B7E" opacity=".7"><circle cx="60" cy="206" r="4"/><circle cx="150" cy="214" r="4"/><circle cx="250" cy="200" r="4"/><circle cx="330" cy="210" r="4"/><circle cx="110" cy="226" r="4"/><circle cx="300" cy="226" r="4"/></g>
        <g><rect x="300" y="132" width="48" height="30" rx="2" fill="#E2685F"/><polygon points="296,132 352,132 324,116" fill="#C44C46"/><rect x="318" y="142" width="14" height="20" fill="#FBEAD7"/></g>
      </g>),
      // 🌟 별사탕 왕국 — 별가루 + 사탕 언덕 + 막대사탕 나무
      bbg_starcandy:(<g>
        <defs>
          <radialGradient id="bk_c_glow" cx="50%" cy="22%" r="55%"><stop offset="0" stopColor="#FFF6C9" stopOpacity=".5"/><stop offset="1" stopColor="#FFF6C9" stopOpacity="0"/></radialGradient>
          <linearGradient id="bk_c_hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F5C3E4"/><stop offset="1" stopColor="#D89AD0"/></linearGradient>
        </defs>
        <rect width="400" height="240" fill="url(#bk_c_glow)"/>
        <g fill="#FFE9A0" opacity=".8"><circle cx="50" cy="50" r="2"/><circle cx="120" cy="34" r="1.5"/><circle cx="210" cy="46" r="2"/><circle cx="300" cy="32" r="1.5"/><circle cx="360" cy="56" r="2"/><circle cx="160" cy="66" r="1.5"/></g>
        <path d="M0,176 Q110,150 230,176 Q330,196 400,168 L400,240 L0,240 Z" fill="url(#bk_c_hill)" opacity=".8"/>
        <g opacity=".85"><rect x="72" y="160" width="5" height="24" fill="#fff"/><circle cx="74" cy="156" r="13" fill="#FF9ED2"/></g>
        <g opacity=".85"><rect x="320" y="156" width="5" height="24" fill="#fff"/><circle cx="322" cy="152" r="12" fill="#9ED6FF"/></g>
      </g>),
      // 🍫 초콜릿 공장 — 쿠키 언덕 + 초콜릿 강 + 공장 굴뚝 (연하게)
      bbg_choco:(<g opacity="0.55">
        <defs>
          <linearGradient id="bk_ch_river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A5A38"/><stop offset="1" stopColor="#6B4226"/></linearGradient>
          <linearGradient id="bk_ch_hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C99A6B"/><stop offset="1" stopColor="#A6764A"/></linearGradient>
        </defs>
        <path d="M0,168 Q120,146 240,168 Q330,184 400,160 L400,240 L0,240 Z" fill="url(#bk_ch_hill)" opacity=".8"/>
        <path d="M0,206 Q120,196 240,208 Q330,216 400,202 L400,240 L0,240 Z" fill="url(#bk_ch_river)" opacity=".85"/>
        <g stroke="#B07A4E" strokeWidth="1.5" opacity=".4" fill="none"><path d="M30,216 q40,-4 80,0 t80,0"/></g>
        <g opacity="0.55">
          <rect x="280" y="120" width="60" height="48" rx="3" fill="#7E5536"/>
          <rect x="292" y="100" width="10" height="22" fill="#5E3D24"/><rect x="318" y="104" width="10" height="18" fill="#5E3D24"/>
          <g fill="#EFE2D4" opacity=".7"><circle cx="297" cy="92" r="7"/><circle cx="305" cy="84" r="6"/><circle cx="323" cy="96" r="6"/></g>
          <rect x="298" y="138" width="12" height="14" fill="#FFD98A"/><rect x="318" y="138" width="12" height="14" fill="#FFD98A"/>
        </g>
      </g>),
      // 👼 천상의 베이커리 — 빛기둥 + 솜구름 섬 + 구름 위 케이크
      bbg_heaven:(<g>
        <defs><radialGradient id="bk_h_light" cx="50%" cy="-10%" r="80%"><stop offset="0" stopColor="#FFF8D8" stopOpacity=".55"/><stop offset="1" stopColor="#FFF8D8" stopOpacity="0"/></radialGradient></defs>
        <rect width="400" height="240" fill="url(#bk_h_light)"/>
        <g fill="#FFF6D0" opacity=".22"><path d="M120,0 L160,240 L120,240 L90,0 Z"/><path d="M260,0 L300,240 L264,240 L228,0 Z"/></g>
        <g fill="#FFFFFF" opacity=".9">
          <ellipse cx="80" cy="180" rx="52" ry="22"/><ellipse cx="110" cy="172" rx="34" ry="20"/>
          <ellipse cx="320" cy="166" rx="46" ry="20"/><ellipse cx="296" cy="160" rx="30" ry="18"/>
          <ellipse cx="200" cy="210" rx="70" ry="24"/>
        </g>
        <g opacity=".85"><rect x="186" y="190" width="28" height="16" rx="3" fill="#FFE3EF"/><rect x="190" y="184" width="20" height="8" rx="3" fill="#FFC4DC"/><circle cx="200" cy="182" r="2.5" fill="#FF7DA8"/></g>
      </g>),
      // 🌈 무지개 케이크 왕국 — 무지개 아치 + 크림 언덕 + 케이크 성 (연하게)
      bbg_rainbow:(<g opacity="0.58">
        <defs><linearGradient id="bk_r_cream" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE9F4"/><stop offset="1" stopColor="#FAD0E8"/></linearGradient></defs>
        <g fill="none" strokeWidth="7" opacity=".5">
          <path d="M40,200 A160,160 0 0 1 360,200" stroke="#FF8FA8"/>
          <path d="M40,200 A152,152 0 0 1 360,200" stroke="#FFC36E" transform="translate(0,8)"/>
          <path d="M40,200 A144,144 0 0 1 360,200" stroke="#FFE879" transform="translate(0,16)"/>
          <path d="M40,200 A136,136 0 0 1 360,200" stroke="#9BE6A0" transform="translate(0,24)"/>
          <path d="M40,200 A128,128 0 0 1 360,200" stroke="#8FC8FF" transform="translate(0,32)"/>
          <path d="M40,200 A120,120 0 0 1 360,200" stroke="#C9A8FF" transform="translate(0,40)"/>
        </g>
        <path d="M0,190 Q120,168 240,190 Q330,206 400,182 L400,240 L0,240 Z" fill="url(#bk_r_cream)" opacity=".85"/>
        <g>
          <rect x="174" y="150" width="56" height="20" rx="4" fill="#FFD0E6"/>
          <rect x="184" y="134" width="36" height="18" rx="4" fill="#FFC0DC"/>
          <rect x="192" y="120" width="20" height="16" rx="4" fill="#FFB0D2"/>
          <circle cx="202" cy="116" r="3" fill="#FF7DA8"/>
        </g>
      </g>),
    };
    return (
      <div style={{position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none",zIndex:0,borderRadius:"inherit"}}>
        <div style={{position:"absolute",inset:0,background:`linear-gradient(180deg, ${skyTop} 0%, ${skyBot} 100%)`}}/>
        <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
          {scenes[bgId]}
        </svg>
      </div>
    );
  };
  // 베이커리 파스텔 풍경: 맑은 하늘 + 해 + 솜사탕 구름 + 제과점/케이크 언덕 실루엣 (테마색 반영)
  // 메인 프로필 카드 상단 배경으로 사용. 베이커리 전용.
  const BakeryScenery = ()=> kidSkin!=="cute" ? null : (()=>{
    const sky1 = mixWhite(th.main, 0.74);   // 하늘 상단(맑은 파스텔)
    const sky2 = mixWhite(th.main, 0.5);    // 하늘 아래(테마색 진하게)
    const hill2 = mixWhite(th.main, 0.3);   // 앞 지면
    const shop = mixWhite(th.main, 0.2);    // 제과점 실루엣
    return (
      <div style={{position:"absolute",top:0,left:0,right:0,height:"58%",overflow:"hidden",pointerEvents:"none",zIndex:0,borderRadius:"inherit"}}>
        {/* 파스텔 하늘 */}
        <div style={{position:"absolute",inset:0,background:`linear-gradient(180deg, ${sky1} 0%, ${sky2} 100%)`,opacity:0.55}}/>
        {/* 🌈 무지개 (우측 아치 — 바닥은 오른쪽 가까이, 동그란 아치 유지) */}
        <svg viewBox="0 0 200 200" preserveAspectRatio="xMaxYMax meet" style={{position:"absolute",top:0,right:0,width:"58%",height:"100%",opacity:0.5,pointerEvents:"none"}}>
          <g fill="none" strokeLinecap="round">
            <path d="M70,200 A130,130 0 0 1 200,70" stroke="#FF8FA3" strokeWidth="7"/>
            <path d="M82,200 A118,118 0 0 1 200,82" stroke="#FFC078" strokeWidth="7"/>
            <path d="M94,200 A106,106 0 0 1 200,94" stroke="#FFE08A" strokeWidth="7"/>
            <path d="M106,200 A94,94 0 0 1 200,106" stroke="#A0E0A8" strokeWidth="7"/>
            <path d="M118,200 A82,82 0 0 1 200,118" stroke="#8FC8F0" strokeWidth="7"/>
            <path d="M130,200 A70,70 0 0 1 200,130" stroke="#C8A8E8" strokeWidth="7"/>
          </g>
        </svg>
        {/* 반짝임 */}
        <div style={{position:"absolute",inset:0,opacity:0.6,backgroundImage:`radial-gradient(1.6px 1.6px at 20% 24%, #fff, transparent), radial-gradient(1.3px 1.3px at 44% 16%, #fff, transparent), radial-gradient(1.4px 1.4px at 70% 28%, #FFFBEB, transparent), radial-gradient(1.2px 1.2px at 86% 18%, #fff, transparent)`}}/>
        {/* ☁️ 솜사탕 구름 (통통하게 — 작은 덩어리 겹쳐 뭉게뭉게) */}
        <div style={{position:"absolute",top:"30%",left:"-4%",width:78,height:22,borderRadius:99,background:"#fff",opacity:0.78,filter:"blur(2px)",boxShadow:"14px -7px 0 -3px #fff, 34px -4px 0 -1px #fff"}}/>
        <div style={{position:"absolute",top:"18%",left:"60%",width:48,height:15,borderRadius:99,background:"#fff",opacity:0.62,filter:"blur(2px)",boxShadow:"11px -5px 0 -2px #fff"}}/>
        {/* 앞 지면 + 🏠 귀여운 집 (캐릭터 절반 지점부터 시작) SVG (하단) */}
        <svg viewBox="0 0 400 120" preserveAspectRatio="none" style={{position:"absolute",bottom:0,left:0,width:"100%",height:"68%"}}>
          {/* 🏠 귀여운 집 — 중앙(캐릭터 절반)부터 우측으로 */}
          <g opacity="0.95">
            {/* 몸체 */}
            <rect x="206" y="64" width="58" height="40" rx="3" fill={shop}/>
            {/* 삼각 지붕(처마 살짝 돌출) */}
            <polygon points="198,64 272,64 235,40" fill={mixWhite(th.main,0.1)}/>
            {/* 굴뚝 */}
            <rect x="252" y="44" width="9" height="16" rx="1.5" fill={mixWhite(th.main,0.1)}/>
            {/* 둥근 아치문 */}
            <path d="M226,104 v-15 a9,9 0 0 1 18,0 v15 z" fill={mixWhite(th.main,0.5)}/>
            {/* 창문 불빛 */}
            <rect x="212" y="74" width="11" height="11" rx="2" fill="#FFE08A" opacity="0.9"/>
            <rect x="247" y="74" width="11" height="11" rx="2" fill="#FFE08A" opacity="0.75"/>
          </g>
          {/* 앞 지면(둥근 케이크 언덕) */}
          <path d="M0,120 L0,98 Q90,84 180,100 Q270,114 360,96 L400,100 L400,120 Z" fill={hill2}/>
        </svg>
      </div>
    );
  })();
  const JellyBar = ({percent=0, height=14, fallbackTrack, fallbackFill, fallbackBorder, fallbackGlow})=>{
    const cute = kidSkin==="cute";
    const h = cute ? Math.max(height,14) : height;
    const fill = cute
      ? `linear-gradient(90deg, ${mixHex(th.main,"#000000",0.12)}, ${th.main})`
      : (fallbackFill||GP.accentBar||`linear-gradient(90deg, ${GP.gold}, ${mixWhite(th.main,0.25)} 55%, ${th.main})`);
    return (
      <div style={{height:h,borderRadius:999,overflow:"hidden",position:"relative",
        background:cute?"#F0D8E4":(fallbackTrack||"rgba(0,0,0,0.34)"),
        border:cute?`1px solid ${th.main}55`:(fallbackBorder||`1px solid ${th.main}55`),
        boxShadow:cute?`inset 0 2px 5px rgba(0,0,0,0.08)`:"inset 0 2px 6px rgba(0,0,0,0.5)"}}>
        {/* 빈 트랙: cute모드는 밝은 회색톤 베이스만, 어드벤처는 기존 유지 */}
        <div style={{position:"absolute",inset:0,pointerEvents:"none",opacity:cute?0:0.4,
          backgroundImage:cute
            ?`repeating-linear-gradient(115deg, ${th.main}1f 0 6px, transparent 6px 13px)`
            :`repeating-linear-gradient(115deg, rgba(255,255,255,0.10) 0 6px, transparent 6px 13px)`}}/>
        <div style={{position:"absolute",top:0,bottom:0,left:0,width:"38%",pointerEvents:"none",borderRadius:999,
          background:cute
            ?"transparent"
            :`linear-gradient(90deg, ${GP.gold}3a, transparent)`}}/>
        <div style={{width:`${percent}%`,height:"100%",borderRadius:999,position:"relative",overflow:"hidden",zIndex:1,
          background:fill,
          transition:"width 0.6s cubic-bezier(.34,1.4,.64,1)",
          boxShadow:cute?`0 0 8px ${th.main}55, inset 0 2px 3px rgba(255,255,255,0.55)`:(fallbackGlow||`0 0 12px ${th.main}, inset 0 1px 2px rgba(255,255,255,0.4)`)}}>
          {cute
            ?<>
              <div style={{position:"absolute",top:1.5,left:6,right:6,height:3,borderRadius:999,background:"rgba(255,255,255,0.35)"}}/>
              {/* 흐르는 광택 */}
              <div style={{position:"absolute",inset:0,background:"linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",backgroundSize:"40px 100%",animation:"gaugeShine 1.4s linear infinite"}}/>
              {/* 진행 끝 발광 */}
              {percent>3&&percent<100&&<div style={{position:"absolute",top:-1,bottom:-1,right:0,width:Math.max(6,h*0.7),background:"#fff",filter:"blur(3px)",opacity:0.85,animation:"barPulse 1.4s ease-in-out infinite"}}/>}
            </>
            :<>
              {/* 상단 하이라이트 줄 */}
              <div style={{position:"absolute",top:1,left:4,right:4,height:Math.max(2,h*0.3),borderRadius:999,background:"linear-gradient(180deg, rgba(255,255,255,0.5), transparent)"}}/>
              {/* 에너지 빗살 패턴 (충전 느낌) */}
              <div style={{position:"absolute",inset:0,opacity:0.45,backgroundImage:"linear-gradient(115deg, rgba(255,255,255,0.35) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0.35) 75%, transparent 75%)",backgroundSize:"24px 100%",animation:"barStripeMove 0.7s linear infinite"}}/>
              {/* 흐르는 광택 */}
              <div style={{position:"absolute",inset:0,background:"linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)",backgroundSize:"40px 100%",animation:"gaugeShine 1.1s linear infinite"}}/>
              {/* 진행 끝 펄스 발광 */}
              {percent>3&&percent<100&&<div style={{position:"absolute",top:-1,bottom:-1,right:0,width:Math.max(7,h*0.8),background:"#fff",filter:"blur(3.5px)",animation:"barPulse 1.3s ease-in-out infinite"}}/>}
            </>}
        </div>
      </div>
    );
  };
  // 테마 연동 카드 스타일 (상단도 살짝 테마톤 → light로 자연스러운 계단, 톤 점프 완화)
  const characterCardT = kidSkin==="cute"
    ? {
        ...CHARACTER_CARD,
        position:"relative",
        borderRadius:28,
        background:`linear-gradient(160deg, ${mixWhite(th.main,0.92)}, ${mixWhite(th.main,0.78)})`,
        border:"2px solid #fff",
        boxShadow:`0 12px 26px ${th.main}30, inset 0 2px 6px rgba(255,255,255,0.9), inset 0 -7px 15px ${th.main}1f`
      }
    : {
        ...CHARACTER_CARD,
        background:GP.boxBg,
        border:`1px solid ${GP.boxBorder}`,
        boxShadow:`0 8px 24px ${GP.boxShadowCol}, inset 0 1px 0 rgba(255,255,255,0.06)`,
        color:"#FFFFFF"
      };
  // [탐험] 캐릭터 탭 카드 — 즐기기·펫·상장 등 하단 카드를 청회색(Sky 계열)으로: 캐릭터 탭 테마와 통일.
  //        초록 숲 카드(characterCardT) 대신 채도 낮은 블루로, 베이커리는 기존 스타일 그대로.
  const skyCard=(c1,c2)=> kidSkin==="cute" ? characterCardT : {
    ...characterCardT,
    background:`linear-gradient(160deg, ${c1}, ${c2})`,
    border:"1px solid rgba(190,220,232,0.4)",
    boxShadow:"0 8px 24px rgba(60,90,105,0.30), inset 0 1px 0 rgba(255,255,255,0.08)",
  };
  const curAc = academies[childId]||[];
  /* 미션 목록처럼 학원 객체가 아니라 id·이름만 들고 다니는 자리에서 아이콘을 뽑는다.
     학원을 찾으면 등록할 때 고른 종류(kind)로, 못 찾으면 예전처럼 이름으로 추측한다. */
  const acIconOf=(acId,acName="")=>{
    /* '할일'(생활·일반)은 학원이 아니다 — 이름으로 추측하는 길을 타면 학원 기본값인
       '미지의 탐험 🏰'이 붙는다(옛 던전 모드 기본값). 먼저 걸러 낸다. */
    if(String(acId)===String(EXTRA_QUEST_ID)) return EXTRA_QUEST_ICON;
    const ac=(academies[childId]||[]).find(a=>a.id===acId);
    return getAcademyTheme(ac?.name||acName,kidSkin,ac?.kind||"").icon;
  };
  /* 탐험 탭에 쓰는 이름 — 학원 이름 대신 '종류'만 보여 준다 (사용자 확정 2026-08-09).
     아이 화면은 짧을수록 읽기 쉽고, 지도 말풍선·스팟 이름은 자리가 좁다.
     종류를 안 고른 예전 학원은 이름에서 되짚고, 그것도 안 되면 이름을 그대로 쓴다. */
  const acKindLabel=(ac)=>ac?.kindLabel
    || getAcademyKind(ac?.kind)?.label
    || guessAcademyKind(ac?.name||"")?.label
    || ac?.name || "";
  const curAbs = absences[childId]||[];
  /* [버그 수정 2026-08-12] 화면에 뿌릴 결석은 '학원이 아직 있는 것'만 (사용자 신고).
     증상 — 결석 탭은 0건인데 홈·달력에는 결석이 떴다.
     원인 — 학원을 지울 때 그 학원 결석도 함께 지우는데(deleteAcademy), 그 정리가
     Number(a.academyId)!==id 로 비교하고 있었다. 예시(샘플) 학원 id 는
     "sample_ac_1754..." 같은 글자라 Number()가 NaN 이 되어 조건이 늘 참 →
     결석만 남는 '주인 없는 기록'이 생겼다. (원인은 deleteAcademy 에서 String 비교로 고쳤다.
     여기는 이미 생겨 버린 기록 대응이다.)
     결석 탭은 원래 이 기록을 걸러서 0건으로 보여 줬는데 홈·달력은 안 걸렀다 →
     헤더 '결석'만 뜨고 안은 비어 있는 유령 칸이 나왔다(학원 이름 줄이 null 이라).
     홈·달력에도 이 목록을 넘겨 세 화면이 같은 것을 보게 한다.
     ※ 저장된 데이터는 건드리지 않는다 — 화면에서만 뺀다 (CLAUDE.md 8·11). */
  const curAbsLive = (()=>{
    const ids=new Set(curAc.map(a=>String(a.id)));
    return curAbs.filter(a=>ids.has(String(a.academyId)));
  })();
  const totalFee=(cid)=>(academies[cid]||[]).reduce((s,a)=>s+Number(a.fee||0),0);

  // 아이 관리 함수
  const saveChild=()=>{
    if(!childForm.name.trim()){ showToast("이름을 입력해 주세요"); return; }
    /* [사용자 확정 2026-12-03 · B13] 같은 이름의 아이가 둘이면 아이 선택 칩을 구분할 수 없다 */
    if(children.some(c=>c.id!==editingChild&&String(c.name||"").trim()===childForm.name.trim())){ showToast("같은 이름의 아이가 있어요"); return; }
    if(editingChild){
      setChildren(p=>p.map(c=>c.id===editingChild?{...c,name:childForm.name.trim(),gender:childForm.gender,theme:childForm.theme,photo:childForm.photo||""}:c));
      /* [사용자 확정 2026-08-17] 연령대를 바꿨으면 보상 목록을 통째로 갈아 끼운다 —
         직접 고친 보상도 사라지므로 한 번 묻는다 (기타 탭에 있던 확인과 같은 모달). */
      const newAge=childForm.rewardAge||"kid";
      if(newAge!==getChildRewardAge(editingChild)) setPendingAgeChange({age:newAge,cid:editingChild});
      showToast("수정됨 ✓");
    } else {
      const newChildId=`child_${Date.now()}`;
      setChildren(p=>[...p,{id:newChildId,name:childForm.name.trim(),gender:childForm.gender,theme:childForm.theme,...(childForm.photo?{photo:childForm.photo}:{})}]);
      /* [사용자 확정 2026-08-17] 고른 연령대로 이 아이만의 보상 목록을 만든다 —
         형제 목록은 건드리지 않는다. 'custom'이면 빈 목록으로 시작해 엄마가 직접 채운다. */
      const age=childForm.rewardAge||"kid";
      setRewardData(prev=>({...prev,[newChildId]:age==="custom"?[]:getRewardsByAge(age).map(r=>({...r}))}));
      setChildRewardAge(newChildId,age);
      setChildId(newChildId);
      showToast("추가됨 ✓");
    }
    setShowChildMgr(false); setEditingChild(null);
    setChildForm({name:"",gender:"boy",theme:CHILD_THEME_COLORS[0],rewardAge:"kid",photo:""});
  };
  /* [버그 수정 2026-08-15] 아이를 지워도 그 아이 데이터가 저장소에 그대로 남았다.
     실측: 아이 하나 삭제 후에도 10개 키(v6_ac·v6_score·v6_treasure·v6_pet·v6_abs·
     v6_owned_decor·v6_avatar_owned2·v6_avatar_equipped2·v6_char_display_mode·
     v6_discoveries)와 일별 데이터에 그 아이 기록이 남아 있었다. 화면에서는 영영
     닿을 수 없는데 용량만 차지한다.
     같은 파일의 deleteAcademy 가 이미 '지울 땐 딸린 데이터까지 함께 지운다'는
     방식을 쓰고 있어 그대로 따랐다.
     학원비 합계 같은 계산은 원래 아이별로 갈라져 있어(academies[cid]) 금액이
     틀리지는 않았다 — 용량 문제였다. */
  const deleteChild=(id)=>{
    if(children.length<=1){ showToast("마지막 아이는 삭제할 수 없어요"); return; }
    setChildren(p=>p.filter(c=>c.id!==id));
    if(childId===id) setChildId(children.find(c=>c.id!==id)?.id||"");

    /* 아이 id 자체가 열쇠인 저장소 — 그 칸만 덜어낸다.
       (academies[cid] · scoreData[cid] 처럼 아이별로 통째 나뉜 것들) */
    const dropKey=(setter)=>setter(p=>{ if(!p||!(id in p)) return p; const n={...p}; delete n[id]; return n; });
    /* [사용자 확정 2026-08-17] 보상 목록도 아이별이 되었으니 여기서 함께 덜어낸다.
       옛 공용 목록("shared")은 아이 id 가 아니라 그대로 남는다 — 자기 목록이 없는
       다른 아이의 폴백이라 지우면 안 된다. */
    [setAcademies,setAbsences,setScoreData,setRewardRequests,setRewardData,
     setTreasureData,setPetData,setSkinByChild,setSelectedTitles,setSeenTitles,setEarnedTitleIds,
     setSpecialTitles,setBestStreakData,setLastLevelByChild,setOwnedDecor,setEquippedDecor,
     setAvatarOwned,setAvatarEquipped,setCharDisplayMode,setDiscoveryData,setBankData,setMissionRules,setMemoList,setEventList,setGrowthGranted,setShieldData,setDayMood,
     setRepeatMissions,setSupplyRules].forEach(dropKey);
    /* 성장 장비 환불 표식은 저장 effect 없이 바로 저장하는 키라 여기서도 같이 저장한다 */
    setGrowthRefund(p=>{ if(!p||!(id in p)) return p; const n={...p}; delete n[id]; save(GROWTH_REFUND_KEY,n); return n; });   // 자주 쓰는 미션도 아이별 (2026-11-27 누락 보완)

    /* 열쇠 앞머리에 아이 id 가 붙는 저장소 — 접두어로 지운다.
         일별 미션   dailyData[`아이-학원-날짜`]     (dKey)
         날짜 메모   dayMemos[`아이-연-월-일`]        (mKey)
         학원비 납부 paidStatus[`아이-해-월-학원`] (pKey, 옛 `아이-월-학원` 도 같은 접두어)
         방학·휴원   vacations[`아이-학원`]           (vacKey)
       paidStatus·vacations 는 아이 id 가 열쇠인 줄 알고 처음엔 위쪽에 넣었다가
       실제 열쇠 모양을 확인하고 이쪽으로 옮겼다. */
    const dropPrefix=(setter)=>setter(p=>{
      const n={...p}; let hit=false;
      Object.keys(n).forEach(k=>{ if(k.startsWith(`${id}-`)){ delete n[k]; hit=true; } });
      return hit?n:p;
    });
    [setDailyData,setDayMemos,setPaidStatus,setPayInfo,setVacations,setBaseSeededKeys].forEach(dropPrefix);   // 납부 기록(payInfo)도 같은 열쇠 모양 (2026-11-27 누락 보완)

    // 아이별 보상 연령대 — 새 키라 저장까지 함께 갱신한다
    setRewardAgeByChild(prev=>{
      if(!(id in prev)) return prev;
      const n={...prev}; delete n[id];
      save("v6_reward_age_by_child",n);
      return n;
    });

    // 내 아바타 첫 구매 안내 기록도 그 아이 것만 덜어낸다 (새 키라 저장까지 함께)
    setAvatarHintMap(prev=>{ if(!(id in prev)) return prev; const n={...prev}; delete n[id]; save("v6_avatar_hint_by_child",n); return n; });

    showToast("삭제됨");
  };
  /* 아이 순서 바꾸기 — 배열 순서가 곧 화면 위 아이 선택 탭의 순서다 (사용자 확정 2026-08-10) */
  const moveChild=(idx,dir)=>{
    setChildren(prev=>{
      const to=idx+dir;
      if(to<0||to>=prev.length) return prev;
      const next=[...prev];
      [next[idx],next[to]]=[next[to],next[idx]];
      return next;
    });
  };
  const openAddChild=()=>{
    setEditingChild(null);
    /* [사용자 확정 2026-08-17] 연령대 기본값은 처음 등록한 아이의 것으로 —
       형제는 나이가 비슷한 경우가 많아, 매번 'kid' 부터 다시 고르는 건 헛품이다.
       아이가 아직 없으면(첫 아이) 예전처럼 'kid'. */
    const firstAge=children.length?getChildRewardAge(children[0].id):"kid";
    setChildForm({name:"",gender:"boy",theme:CHILD_THEME_COLORS[0],rewardAge:firstAge,photo:""});
    setShowChildMgr(true);
  };

  // dailyKey
  const dKey=(cid,aId,date)=>`${cid}-${aId}-${date}`;
  /* [버그 수정 2026-08-15] dailyData(state) 가 아니라 dailyRef(동기 거울)에서 읽는다.
     예전엔 미션 체크를 연타하면 두 번 다 '아직 안 함'을 읽어 보상이 두 배로 나갔다
     (10코인짜리 5연타 → +50 실측). 이제 두 번째 클릭이 첫 번째 결과를 본다. */
  const getDailyEntry=(cid,aId,date)=>dailyRef.current[dKey(cid,aId,date)]||{homeworks:[],supplies:[],todos:[]};
  const setDailyEntry=(cid,aId,date,entry)=>setDailyData(p=>({...p,[dKey(cid,aId,date)]:entry}));
  /* ── 미션 반복 설정 (2026-11-22) ───────────────────────────────────────
     규칙이 그 날짜에 해당하는지 — class: 그 학원 가는 날(정규·보충, 결석·휴원 제외) / daily: 매일 / days: 고른 요일 */
  const DN7=["일","월","화","수","목","금","토"];
  const ruleHits=(cid,rule,date)=>{
    /* [사용자 확정 2026-11-24] 특정 날짜도 반복 규칙으로 저장한다 — 고른 날짜에만 해당 (만든 날보다 앞 날짜도 된다) */
    if(rule&&rule.type==="dates") return (rule.dates||[]).includes(date);
    if(!rule||date<rule.start) return false;
    const dn=DN7[new Date(date.replace(/-/g,"/")).getDay()];
    if(rule.type==="daily") return true;
    if(rule.type==="days") return (rule.days||[]).includes(dn);
    if(rule.type==="class"){
      const acs=academies[cid]||[];
      return getDayPlan(acs,absences[cid]||[],date,dn,(acId)=>isVacationDay(cid,acId,date))
        .some(a=>String(a.id)===String(rule.acId)&&!a._absent);
    }
    return false;
  };
  /* 그 날짜들에 반복 미션을 만들어 넣는다 — 이미 있거나(ruleId) 그날 지운 것(skipRules)은 건너뛴다 */
  const materializeRules=(cid,dates,rulesOverride=null)=>{
    // rulesOverride — 방금 만들거나 고친 규칙(아직 state 에 안 들어간 것)을 바로 넣을 때
    const rules=rulesOverride||missionRules[cid]||[];
    if(!rules.length) return;
    setDailyData(prev=>{
      let next=prev, changed=false;
      for(const date of dates){
        if(!date) continue;
        for(const r of rules){
          /* [버그 수정 2026-11-23] 지운 학원의 '매일·요일' 규칙이 주인 없는 기록을 계속 만들었다 — 학원이 없으면 건너뛴다 */
          if(String(r.acId)!==String(EXTRA_QUEST_ID)&&!(academies[cid]||[]).some(a=>String(a.id)===String(r.acId))) continue;
          if(!ruleHits(cid,r,date)) continue;
          const k=dKey(cid,r.acId,date);
          const e=next[k]||{homeworks:[],supplies:[],todos:[]};
          if((e.skipRules||[]).includes(r.id)) continue;
          const isExtra=String(r.acId)===String(EXTRA_QUEST_ID);
          const list=isExtra?(e.todos||[]):(e.homeworks||[]);
          if(list.some(x=>x.ruleId===r.id)) continue;
          /* [사용자 확정 2026-12-04] 그날 같은 내용의 미션이 이미 있으면(한 번짜리·다른 규칙) 또 만들지 않는다 */
          if(list.some(x=>x.text===r.text)) continue;
          /* [사용자 확정 2026-11-23] 점수는 10점 고정 — 예전에 다른 점수로 만든 규칙은 그 점수에 맞던 코인을 그대로 준다 */
          const item={id:newId(),text:r.text,done:false,point:DEFAULT_HOMEWORK_SCORE,coin:r.coin!=null?r.coin:questCoin(r.point||DEFAULT_HOMEWORK_SCORE),ruleId:r.id};
          const ne=isExtra?{...e,todos:[...list,item]}:{...e,homeworks:[...list,item]};
          if(!changed){ next={...prev}; changed=true; }
          next[k]=ne;
        }
      }
      return changed?next:prev;
    });
  };
  /* 반복 끄기 — 규칙을 지우고, 내일 이후에 이미 만들어 둔 '아직 안 한' 것도 거둔다 (오늘 것은 둔다) */
  const stopMissionRule=(cid,ruleId)=>{
    setMissionRules(prev=>({...prev,[cid]:(prev[cid]||[]).filter(r=>r.id!==ruleId)}));
    setDailyData(prev=>{
      let next=prev, changed=false;
      for(const k of Object.keys(prev)){
        if(!k.startsWith(`${cid}-`)) continue;
        const d=k.slice(-10); if(!(d>TODAY)) continue;
        const e=prev[k];
        const hw=(e.homeworks||[]).filter(x=>!(x.ruleId===ruleId&&!x.done));
        const td=(e.todos||[]).filter(x=>!(x.ruleId===ruleId&&!x.done));
        if(hw.length!==(e.homeworks||[]).length||td.length!==(e.todos||[]).length){
          if(!changed){ next={...prev}; changed=true; }
          next[k]={...e,homeworks:hw,todos:td};
        }
      }
      return changed?next:prev;
    });
    showToast("반복을 껐어요");
  };
  /* ── 미션 탭 '전체 미션'의 ✎ 편집 (사용자 확정 2026-11-24) ─────────────
     하루 미션: 내용·코인을 고치고 지운다. 이미 완료한 미션은 코인 변경·삭제를 막는다
     (받은 코인과 체크를 풀 때 빠지는 코인이 어긋나지 않게 — 미션 창 ✎ 와 같은 규칙).
     반복 미션: 규칙의 내용·코인을 고치고, 오늘 이후 아직 안 한 그 규칙의 미션에도 같이 반영한다.
     지우기는 반복 끄기(stopMissionRule). */
  const questListKey=(it)=>it.kind==="homework"?"homeworks":"todos";
  const saveQuestItem=(cid,it,{text,coin})=>{
    const e=getDailyEntry(cid,it.academyId,it.date); const k=questListKey(it);
    let blocked=false;
    const L=(e[k]||[]).map(x=>{
      if(x.id!==it.id) return x;
      const nx={...x,text};
      if(coin!==itemCoin(x)){ if(x.done) blocked=true; else nx.coin=coin; }
      return nx;
    });
    setDailyEntry(cid,it.academyId,it.date,{...e,[k]:L});
    showToast(blocked?`완료한 미션은 ${TM.coin}을 바꿀 수 없어요`:"저장됨 ✓");
  };
  /* ══ [사용자 확정 2026-11-30] 미션·준비물 관리 탭 — 요일 반복 준비물 · 목록 · 추가/수정/삭제 ══════════════ */
  const fmtMD=(d)=>`${Number(d.slice(5,7))}월 ${Number(d.slice(8,10))}일`;
  /* 그 학원에 그날 가는지 (정규·보충, 결석·휴원 제외) — 반복 미션의 'class'와 같은 판단 */
  const acGoesOn=(cid,acId,date)=>getDayPlan(academies[cid]||[],absences[cid]||[],date,DN7[new Date(date.replace(/-/g,"/")).getDay()],(a)=>isVacationDay(cid,a,date))
    .some(a=>String(a.id)===String(acId)&&!a._absent);
  /* 요일 반복 준비물을 그 날짜들의 그날 준비물로 넣는다 — 한 번 넣은 날은 supRuleMap 에 적어 다시 안 넣는다 */
  const materializeSupplyRules=(cid,dates)=>{
    const rules=(supplyRulesRef.current||{})[cid]||[];
    if(!rules.length) return;
    setDailyData(prev=>{
      let next=prev, changed=false;
      for(const date of dates){
        if(!date) continue;
        const dn=DN7[new Date(date.replace(/-/g,"/")).getDay()];
        for(const r of rules){
          if(r.start&&date<r.start) continue;
          if(!(r.days||[]).includes(dn)) continue;
          const ac=(academies[cid]||[]).find(a=>String(a.id)===String(r.acId)); if(!ac) continue;
          if(!acGoesOn(cid,r.acId,date)) continue;
          const k=dKey(cid,r.acId,date);
          const e=next[k]||{homeworks:[],supplies:[],todos:[]};
          const map=e.supRuleMap||{};
          if(map[r.id]!==undefined) continue;
          const sup=e.supplies||[];
          const add=!(sup.includes(r.text)||(ac.baseSupplies||[]).includes(r.text));
          if(!changed){ next={...prev}; changed=true; }
          next[k]={...e,supplies:add?[...sup,r.text]:sup,supRuleMap:{...map,[r.id]:add?r.text:""}};
        }
      }
      return changed?next:prev;
    });
  };
  /* 규칙을 고치거나 지울 때 — 오늘 이후 그 규칙이 넣어 둔 준비물을 거둔다(고친 규칙은 다시 넣어진다) */
  const unmaterializeSupplyRule=(cid,ruleId)=>setDailyData(prev=>{
    let next=prev, changed=false;
    for(const k of Object.keys(prev)){
      if(!k.startsWith(`${cid}-`)||k.slice(-10)<TODAY) continue;
      const e=prev[k], map=e.supRuleMap||{};
      if(map[ruleId]===undefined) continue;
      const t=map[ruleId], sup=[...(e.supplies||[])];
      if(t){ const i=sup.indexOf(t); if(i>=0) sup.splice(i,1); }
      const m2={...map}; delete m2[ruleId];
      if(!changed){ next={...prev}; changed=true; }
      next[k]={...e,supplies:sup,supRuleMap:m2};
    }
    return changed?next:prev;
  });
  useEffect(()=>{
    if(!loaded||!childId) return;
    const ds=[...new Set([TODAY,homeDate,rewardDate,childDate,calSelDate,addDays(TODAY,1)])].filter(d=>d&&d>=TODAY);
    materializeSupplyRules(childId,ds);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[loaded,childId,supplyRules,academies,absences,vacations,homeDate,rewardDate,childDate,calSelDate,TODAY]);

  /* 관리 탭 목록 — 오늘부터의 것만 (지난 것은 '지난 미션 관리') */
  const buildManageRows=()=>{
    const cid=childId, prefix=`${cid}-`;
    const acOf=(id)=>curAc.find(a=>String(a.id)===String(id));
    const isLife=(id)=>String(id)===String(EXTRA_QUEST_ID);
    const repeatTextOf=(r)=>r.type==="class"?"학원 가는 날":r.type==="daily"?"매일":r.type==="dates"
      ?(r.dates||[]).filter(d=>d>=TODAY).sort().map(d=>`${Number(d.slice(5,7))}/${Number(d.slice(8,10))}`).join("·"):`매주 ${(r.days||[]).join("·")}`;
    const mRepeat=(missionRules[cid]||[]).filter(r=>r.type!=="dates"||(r.dates||[]).some(d=>d>=TODAY)).map(r=>{
      const a=isLife(r.acId)?null:acOf(r.acId);
      /* [사용자 요청 2026-12-11] 오늘 이미 한 반복 미션 — 취소선(done) 대신 '오늘 완료' 배지로 */
      const te=dailyData[`${cid}-${r.acId}-${TODAY}`]||{};
      const doneToday=[...(te.homeworks||[]),...(te.todos||[])].some(x=>String(x.ruleId)===String(r.id)&&x.done===true);
      return {doneToday,key:`mr:${r.id}`,src:"mrule",rule:r,acName:isLife(r.acId)?"생활 미션":(a?a.kindLabel||a.name:"(지운 학원)"),acColor:isLife(r.acId)?th.main:(a?a.color:C.sub),text:r.text,when:repeatTextOf(r),isLife:isLife(r.acId),isRepeat:true};
    });
    const life=[], acad=[], dsup=[];
    for(const [k,e] of Object.entries(dailyData)){
      if(!k.startsWith(prefix)) continue;
      const date=k.slice(-10); if(date<TODAY) continue;
      const acId=k.slice(prefix.length,k.length-11);
      const a=isLife(acId)?null:acOf(acId);
      if(!isLife(acId)&&!a) continue;
      [...(e.homeworks||[]).map(x=>({...x,kind:"homework"})),...(e.todos||[]).map(x=>({...x,kind:"todo"}))].forEach(x=>{
        if(x.ruleId) return;
        const row={key:`dq:${k}:${x.kind}:${x.id}`,src:"dq",item:{...x,academyId:acId,date},acName:isLife(acId)?"생활 미션":(a.kindLabel||a.name),acColor:isLife(acId)?th.main:a.color,text:x.text,when:fmtMD(date),done:!!x.done,date};
        (isLife(acId)?life:acad).push(row);
      });
      if(a){
        const ruleTexts=Object.values(e.supRuleMap||{}).filter(Boolean);
        const used=[...ruleTexts];
        (e.supplies||[]).forEach((t,idx)=>{ const j=used.indexOf(t); if(j>=0){ used.splice(j,1); return; }
          dsup.push({key:`ds:${k}:${idx}`,src:"dsup",acId,date,idx,acName:a.kindLabel||a.name,acColor:a.color,text:t,when:fmtMD(date)}); });
      }
    }
    const byDate=(x,y)=>x.date<y.date?-1:x.date>y.date?1:0;
    /* [사용자 요청 2026-12-11] 아직 안 한 미션이 먼저 — 일회성은 완료 여부 → 날짜, 반복은 오늘 완료 여부 */
    const notDoneFirst=(x,y)=>((x.done?1:0)-(y.done?1:0))||byDate(x,y);
    life.sort(notDoneFirst); acad.sort(notDoneFirst); dsup.sort(byDate);
    mRepeat.sort((x,y)=>(x.doneToday?1:0)-(y.doneToday?1:0));
    const sRepeat=[
      ...curAc.flatMap(a=>(a.baseSupplies||[]).map((t,i)=>({key:`bs:${a.id}:${i}`,src:"base",acId:a.id,text:t,acName:a.kindLabel||a.name,acColor:a.color,when:"학원 가는 날",isRepeat:true}))),
      ...((supplyRules[cid]||[]).map(r=>{ const a=acOf(r.acId); return a?{key:`sr:${r.id}`,src:"srule",rule:r,acId:r.acId,text:r.text,acName:a.kindLabel||a.name,acColor:a.color,when:`매주 ${(r.days||[]).join("·")}`,isRepeat:true}:null; }).filter(Boolean)),
    ];
    /* [사용자 확정 2026-12-03] 반복 미션을 생활·학원으로 나눠 각 섹션 맨 앞에 붙인다 (repeat 는 예전 호출부 호환용으로 남김) */
    return {missions:{repeat:mRepeat,lifeRepeat:mRepeat.filter(r=>r.isLife),acadRepeat:mRepeat.filter(r=>!r.isLife),life,acad},supplies:{repeat:sRepeat,dated:dsup}};
  };
  /* [사용자 요청 2026-12-27] 요일 제한 보호자 — 미션·준비물 목록도 정한 요일 것만 (반복 요일·날짜 글자도 정한 요일만) */
  const limRows=(rows)=>{
    if(!limDays) return rows;
    const acOk=(id)=>{ const a=curAc.find(x=>String(x.id)===String(id)); return !a||acDayOk(a); };
    const mdOk=(d)=>dayIn(dowKo(d));
    const mOk=(r)=>{ if(r.src==="mrule"){ const u=r.rule;
        if(u.type==="daily") return true;
        if(u.type==="class") return String(u.acId)===String(EXTRA_QUEST_ID)||acOk(u.acId);
        if(u.type==="dates") return (u.dates||[]).some(d=>d>=TODAY&&mdOk(d));
        return (u.days||[]).some(dayIn); }
      return !r.date||mdOk(r.date); };
    const mWhen=(r)=>{ if(r.src!=="mrule") return r; const u=r.rule;
      if(u.type==="days") return {...r,when:`매주 ${(u.days||[]).filter(dayIn).join("·")}`};
      if(u.type==="dates") return {...r,when:(u.dates||[]).filter(d=>d>=TODAY&&mdOk(d)).sort().map(d=>`${Number(d.slice(5,7))}/${Number(d.slice(8,10))}`).join("·")};
      return r; };
    const sOk=(r)=>r.src==="base"?acOk(r.acId):r.src==="srule"?(r.rule.days||[]).some(dayIn):(!r.date||mdOk(r.date));
    const sWhen=(r)=>r.src==="srule"?{...r,when:`매주 ${(r.rule.days||[]).filter(dayIn).join("·")}`}:r;
    const m=rows.missions, f=(l)=>l.filter(mOk).map(mWhen);
    return {missions:{repeat:f(m.repeat),lifeRepeat:f(m.lifeRepeat),acadRepeat:f(m.acadRepeat),life:f(m.life),acad:f(m.acad)},
      supplies:{repeat:rows.supplies.repeat.filter(sOk).map(sWhen),dated:rows.supplies.dated.filter(sOk)}};
  };
  /* [수정] 을 누르면 — 줄 종류에 맞춰 창을 연다 */
  const openManageEdit=(row)=>{
    const base={mode:"edit",row,minDate:TODAY,coinMax:MISSION_COIN_MAX};
    if(row.src==="mrule"){ const r=row.rule, life=String(r.acId)===String(EXTRA_QUEST_ID);
      setManageItem({...base,kind:"mission",text:r.text,acId:r.acId,sched:r.type,days:r.days||[],coin:String(r.coin!=null?r.coin:questCoin(r.point||DEFAULT_HOMEWORK_SCORE)),
        schedOptions:[...(life?[]:["class"]),"daily","days",...(r.type==="dates"?["dates"]:[])],datesText:r.type==="dates"?row.when:"",title:"반복 미션 수정"}); return; }
    if(row.src==="dq"){ const it=row.item;
      setManageItem({...base,kind:"mission",text:it.text,acId:it.academyId,sched:"date",date:it.date,coin:String(itemCoin(it)),done:!!it.done,schedOptions:["date"]}); return; }
    if(row.src==="base") { setManageItem({...base,kind:"supply",text:row.text,acId:row.acId,sched:"class",days:[],schedOptions:["class","days"],title:"반복 준비물 수정"}); return; }
    if(row.src==="srule"){ setManageItem({...base,kind:"supply",text:row.text,acId:row.acId,sched:"days",days:row.rule.days||[],schedOptions:["class","days"],title:"반복 준비물 수정"}); return; }
    if(row.src==="dsup") { setManageItem({...base,kind:"supply",text:row.text,acId:row.acId,sched:"date",date:row.date,schedOptions:["date"]}); return; }
  };
  const openSupplyAdd=()=>{
    if(!curAc.length){ showToast("등록된 학원이 없어요"); return; }
    /* [사용자 요청 2026-12-27] '언제' 맨 앞에 '오늘'(기본) — 저장은 특정 날짜(오늘)와 같다 */
    setManageItem({mode:"add",kind:"supply",text:"",acId:curAc[0].id,sched:"today",days:[],date:TODAY,minDate:TODAY,schedOptions:["today","class","days","date"],row:{src:"new"}});
  };
  const setBaseSup=(cid,acId,fn)=>setAcademies(prev=>({...prev,[cid]:(prev[cid]||[]).map(a=>String(a.id)===String(acId)?{...a,baseSupplies:fn(a.baseSupplies||[])}:a)}));
  const addDaySupply=(cid,acId,date,text)=>{
    /* 그 학원에 안 가는 날에 넣으면 홈·아이 화면 어디에도 안 보인다 — 막고 알려 준다 */
    if(!acGoesOn(cid,acId,date)){ const a=curAc.find(x=>String(x.id)===String(acId)); showToast(`${fmtMD(date)}에는 ${a?(a.kindLabel||a.name):"그 학원"} 수업이 없어요`,2400); return false; }
    const e=getDailyEntry(cid,acId,date), sup=e.supplies||[];
    if(sup.includes(text)){ showToast("그날 이미 있는 준비물이에요"); return false; }
    setDailyEntry(cid,acId,date,{...e,supplies:[...sup,text]}); return true;
  };
  /* [사용자 확정 2026-12-04] 반복 준비물(학원 가는 날마다 · 요일) 중복 — 같은 학원에 같은 이름이 기본 준비물이나
     다른 요일 규칙으로 이미 있으면 true. exceptRule: 고치는 중인 규칙 id, exceptBase: 고치는 중인 기본 준비물 이름 */
  const repSupDup=(acId,text,exceptRule,exceptBase=null)=>{
    const ac=curAc.find(a=>String(a.id)===String(acId));
    if((ac?.baseSupplies||[]).some(x=>x===text&&x!==exceptBase)) return true;
    return (supplyRules[childId]||[]).some(r=>r.id!==exceptRule&&String(r.acId)===String(acId)&&r.text===text);
  };
  const saveManageItem=(f0)=>{
    const f=f0&&f0.sched==="today"?{...f0,sched:"date",date:TODAY}:f0;   // '오늘' = 오늘 날짜 하나
    const cid=childId, row=f.row||{}, text=f.text.trim();
    const acOf=(id)=>curAc.find(a=>String(a.id)===String(id));
    if(!text){ showToast(f.kind==="supply"?"준비물 이름을 입력해 주세요":"미션 내용을 입력해 주세요"); return; }
    if(row.src==="mrule"){
      const life=String(f.acId)===String(EXTRA_QUEST_ID);
      const type=life&&f.sched==="class"?"daily":f.sched;
      const coin=parseMissionCoin(f.coin,0);
      if(coin==null){ showToast(coinRangeMsg()); return; }
      /* [사용자 확정 2026-12-04] 같은 학원에 같은 내용의 반복 미션이 또 생기지 않게 */
      if((missionRules[cid]||[]).some(r=>r.id!==row.rule.id&&String(r.acId)===String(f.acId)&&r.text===text)){ showToast("이미 같은 반복 미션이 있어요"); return; }
      saveMissionRule(cid,row.rule.id,{text,coin,type,days:type==="days"?f.days:[],dates:row.rule.dates||[]});
      if(String(f.acId)!==String(row.rule.acId)){
        /* 학원을 바꾸면 — 규칙의 학원만 바꾸고, 오늘부터 예전 학원 칸에 만들어 둔 '안 한' 것은 거둔다(보는 날짜에 새 학원 칸으로 다시 생긴다) */
        setMissionRules(prev=>({...prev,[cid]:(prev[cid]||[]).map(r=>r.id===row.rule.id?{...r,acId:f.acId}:r)}));
        setDailyData(prev=>{ let next=prev,changed=false;
          for(const k of Object.keys(prev)){ if(!k.startsWith(`${cid}-`)||k.slice(-10)<TODAY) continue; const e=prev[k];
            const hw=(e.homeworks||[]).filter(x=>!(x.ruleId===row.rule.id&&!x.done)), td=(e.todos||[]).filter(x=>!(x.ruleId===row.rule.id&&!x.done));
            if(hw.length!==(e.homeworks||[]).length||td.length!==(e.todos||[]).length){ if(!changed){ next={...prev}; changed=true; } next[k]={...e,homeworks:hw,todos:td}; } }
          return changed?next:prev; });
      }
    } else if(row.src==="dq"){
      const it=row.item, coin=parseMissionCoin(f.coin,0);
      if(coin==null&&!it.done){ showToast(coinRangeMsg()); return; }
      const moved=String(f.acId)!==String(it.academyId)||f.date!==it.date;
      { /* [사용자 확정 2026-12-04] 옮길 날(또는 그날)에 같은 내용이 있으면 막는다 · 안 가는 날로는 못 옮긴다 */
        const te=getDailyEntry(cid,f.acId,f.date), tl=[...(te.homeworks||[]),...(te.todos||[])];
        if(tl.some(x=>x.text===text&&!(x.id===it.id&&!moved))){ showToast("그날 이미 있는 미션이에요"); return; }
        if(moved&&String(f.acId)!==String(EXTRA_QUEST_ID)&&!acGoesOn(cid,f.acId,f.date)){ const a=acOf(f.acId); showToast(`${fmtMD(f.date)}에는 ${a?(a.kindLabel||a.name):"그 학원"} 수업이 없어요`,2400); return; }
      }
      if(it.done||!moved){ saveQuestItem(cid,it,{text,coin:it.done?itemCoin(it):coin}); }
      else{
        const oe=getDailyEntry(cid,it.academyId,it.date), lk=it.kind==="homework"?"homeworks":"todos";
        const orig=(oe[lk]||[]).find(x=>x.id===it.id)||it;
        setDailyEntry(cid,it.academyId,it.date,{...oe,[lk]:(oe[lk]||[]).filter(x=>x.id!==it.id)});
        const toLife=String(f.acId)===String(EXTRA_QUEST_ID), nk=toLife?"todos":"homeworks";
        const ne=getDailyEntry(cid,f.acId,f.date);
        const {kind,academyId,date,...rest}=orig;
        setDailyEntry(cid,f.acId,f.date,{...ne,[nk]:[...(ne[nk]||[]),{...rest,id:newId(),text,coin,done:false}]});
        showToast(`${fmtMD(f.date)}로 옮겼어요`);
      }
    } else if(row.src==="base"){
      if(repSupDup(f.acId,text,null,String(f.acId)===String(row.acId)?row.text:null)){ showToast("이미 있는 준비물이에요"); return; }
      if(f.sched==="days"){
        setBaseSup(cid,row.acId,L=>L.filter(x=>x!==row.text));
        setSupplyRules(prev=>({...prev,[cid]:[...(prev[cid]||[]),{id:`sr_${newId()}`,acId:f.acId,text,days:[...f.days],start:TODAY}]}));
      } else if(String(f.acId)===String(row.acId)){
        if(text!==row.text&&(acOf(f.acId)?.baseSupplies||[]).includes(text)){ showToast("이미 있는 준비물이에요"); return; }
        setBaseSup(cid,row.acId,L=>L.map(x=>x===row.text?text:x));
      } else {
        if((acOf(f.acId)?.baseSupplies||[]).includes(text)){ showToast("그 학원에 이미 있는 준비물이에요"); return; }
        setBaseSup(cid,row.acId,L=>L.filter(x=>x!==row.text)); setBaseSup(cid,f.acId,L=>[...L,text]);
      }
      showToast("준비물을 고쳤어요");
    } else if(row.src==="srule"){
      if(repSupDup(f.acId,text,row.rule.id)){ showToast("이미 있는 준비물이에요"); return; }
      unmaterializeSupplyRule(cid,row.rule.id);
      if(f.sched==="class"){
        setSupplyRules(prev=>({...prev,[cid]:(prev[cid]||[]).filter(r=>r.id!==row.rule.id)}));
        if(!(acOf(f.acId)?.baseSupplies||[]).includes(text)) setBaseSup(cid,f.acId,L=>[...L,text]);
      } else {
        setSupplyRules(prev=>({...prev,[cid]:(prev[cid]||[]).map(r=>r.id===row.rule.id?{...r,acId:f.acId,text,days:[...f.days]}:r)}));
      }
      showToast("준비물을 고쳤어요");
    } else if(row.src==="dsup"){
      if(f.date!==row.date&&f.date<TODAY){ showToast("오늘부터 고를 수 있어요"); return; }
      const oe=getDailyEntry(cid,row.acId,row.date);
      const rest=(oe.supplies||[]).filter((_,i)=>i!==row.idx);
      if(String(f.acId)===String(row.acId)&&f.date===row.date){
        if(rest.includes(text)){ showToast("그날 이미 있는 준비물이에요"); return; }
        setDailyEntry(cid,row.acId,row.date,{...oe,supplies:(oe.supplies||[]).map((x,i)=>i===row.idx?text:x)});
      } else {
        setDailyEntry(cid,row.acId,row.date,{...oe,supplies:rest});
        if(!addDaySupply(cid,f.acId,f.date,text)) return;
      }
      showToast("준비물을 고쳤어요");
    } else if(row.src==="new"){
      if(f.sched==="date"&&f.date<TODAY){ showToast("오늘부터 고를 수 있어요"); return; }
      if(f.sched!=="date"&&repSupDup(f.acId,text,null)){ showToast("이미 있는 준비물이에요"); return; }
      if(f.sched==="class"){
        if((acOf(f.acId)?.baseSupplies||[]).includes(text)){ showToast("이미 있는 준비물이에요"); return; }
        setBaseSup(cid,f.acId,L=>[...L,text]);
      } else if(f.sched==="days"){
        setSupplyRules(prev=>({...prev,[cid]:[...(prev[cid]||[]),{id:`sr_${newId()}`,acId:f.acId,text,days:[...f.days],start:TODAY}]}));
      } else {
        if(!addDaySupply(cid,f.acId,f.date,text)) return;
      }
      showToast("준비물을 추가했어요 🎒");
    }
    setManageItem(null);
    return true;   // 홈 준비물 시트의 '언제'가 성공 여부를 본다 (2026-12-17)
  };
  const deleteManageItem=()=>{
    const cid=childId, row=(manageItem&&manageItem.row)||{};
    if(row.src==="mrule") stopMissionRule(cid,row.rule.id);
    else if(row.src==="dq"){ if(row.item.done){ showToast("완료한 미션은 체크를 풀고 지워 주세요"); return; } deleteQuestItem(cid,row.item); }
    else if(row.src==="base"){ setBaseSup(cid,row.acId,L=>L.filter(x=>x!==row.text)); showToast("준비물을 지웠어요"); }
    else if(row.src==="srule"){ unmaterializeSupplyRule(cid,row.rule.id); setSupplyRules(prev=>({...prev,[cid]:(prev[cid]||[]).filter(r=>r.id!==row.rule.id)})); showToast("반복 준비물을 지웠어요"); }
    else if(row.src==="dsup"){ const oe=getDailyEntry(cid,row.acId,row.date); setDailyEntry(cid,row.acId,row.date,{...oe,supplies:(oe.supplies||[]).filter((_,i)=>i!==row.idx)}); showToast("준비물을 지웠어요"); }
    setManageItem(null);
  };
  const deleteQuestItem=(cid,it)=>{
    if(it.done){ showToast("완료한 미션은 체크를 풀고 지워 주세요"); return; }
    const e=getDailyEntry(cid,it.academyId,it.date); const k=questListKey(it);
    setDailyEntry(cid,it.academyId,it.date,{...e,[k]:(e[k]||[]).filter(x=>x.id!==it.id),...(it.ruleId?{skipRules:[...(e.skipRules||[]),it.ruleId]}:{})});
    showToast("미션을 지웠어요");
  };
  /* [사용자 확정 2026-12-04] 미션 코인 칸 — 비우면 fallback, 0~MISSION_COIN_MAX 밖이면 null(막고 안내) */
  const parseMissionCoin=(raw,fallback)=>{ const s=String(raw??"").trim(); if(s==="") return fallback; const n=Number(s);
    if(!Number.isFinite(n)||n<0||n>MISSION_COIN_MAX) return null; return Math.round(n); };
  const coinRangeMsg=()=>`${TM.coin}은 0~${MISSION_COIN_MAX} 사이로 넣어 주세요`;
  const saveMissionRule=(cid,ruleId,{text,coin,type,days,dates})=>{
    /* [사용자 확정 2026-11-24] 반복 주기도 바꾼다. 주기가 바뀌면 내일 이후 미리 만들어 둔 '아직 안 한' 것은
       거두고(새 주기에 맞게 다시 만들어진다), 오늘 것은 그대로 둔다. */
    const old=(missionRules[cid]||[]).find(r=>r.id===ruleId);
    const periodChanged=!!old&&type!=null&&(type!==old.type||JSON.stringify(days||[])!==JSON.stringify(old.days||[])||JSON.stringify(dates||[])!==JSON.stringify(old.dates||[]));
    const upd1=(r)=>({...r,text,coin,...(type!=null?{type,days:days||[],dates:type==="dates"?[...(dates||[])]:[]}:{})});
    setMissionRules(prev=>({...prev,[cid]:(prev[cid]||[]).map(r=>r.id===ruleId?upd1(r):r)}));
    // 특정 날짜로 바꾸면 고른 날짜(오늘부터)에 바로 넣는다 — 미리 보기 창 밖 날짜도 빠지지 않게
    if(periodChanged&&type==="dates"&&old) setTimeout(()=>materializeRules(cid,(dates||[]).filter(d=>d>=TODAY),[upd1(old)]),0);
    if(periodChanged) setDailyData(prev=>{
      let next=prev, changed=false;
      for(const k of Object.keys(prev)){
        if(!k.startsWith(`${cid}-`)) continue;
        if(!(k.slice(-10)>TODAY)) continue;
        const e=prev[k];
        const hw=(e.homeworks||[]).filter(x=>!(x.ruleId===ruleId&&!x.done));
        const td=(e.todos||[]).filter(x=>!(x.ruleId===ruleId&&!x.done));
        if(hw.length!==(e.homeworks||[]).length||td.length!==(e.todos||[]).length){
          if(!changed){ next={...prev}; changed=true; }
          next[k]={...e,homeworks:hw,todos:td};
        }
      }
      return changed?next:prev;
    });
    setDailyData(prev=>{
      let next=prev, changed=false;
      for(const k of Object.keys(prev)){
        if(!k.startsWith(`${cid}-`)) continue;
        if(k.slice(-10)<TODAY) continue;
        const e=prev[k];
        const fix=(L)=>(L||[]).map(x=>x.ruleId===ruleId&&!x.done?{...x,text,coin}:x);
        const hw=fix(e.homeworks), td=fix(e.todos);
        if(JSON.stringify(hw)!==JSON.stringify(e.homeworks||[])||JSON.stringify(td)!==JSON.stringify(e.todos||[])){
          if(!changed){ next={...prev}; changed=true; }
          next[k]={...e,homeworks:hw,todos:td};
        }
      }
      return changed?next:prev;
    });
    showToast("반복 미션을 고쳤어요");
  };

  // 아이용 미션 추가 (현재 보는 날짜에 할일로 추가, 점수 기본값)
  const kidAddMission=()=>{
    const v=kidAddText.trim();
    if(!kidAddAcId){ showToast("종류를 골라줘"); return; }
    if(!v){ showToast("내용을 입력해줘"); return; }
    const date=childDate||TODAY;
    const entry=getDailyEntry(childId,kidAddAcId,date);
    const item={id:newId(),text:v,done:false,point:DEFAULT_HOMEWORK_SCORE,byKid:true};
    setDailyEntry(childId,kidAddAcId,date,{...entry,todos:[...(entry.todos||[]),item]});
    setKidAddText(""); setKidAddAcId(""); setShowKidAddModal(false);
    showToast("추가 완료! ✅");
  };

  // ── 반복 숙제: 자동 추가하지 않음. 미션 모달의 '미션에 추가' 버튼으로만 반영 ──

  const getAcademyById=(cid,academyId)=>{
    if(String(academyId)===String(EXTRA_QUEST_ID)){
      const child=children.find(c=>c.id===cid);
      const t=getChildTheme(child);
      return {id:EXTRA_QUEST_ID,name:"할일",color:t.main};
    }
    return (academies[cid]||[]).find(a=>String(a.id)===String(academyId));
  };

  const getQuestItemsForDate=(cid,date)=>{
    const prefix=`${cid}-`;
    const suffix=`-${date}`;
    const items=[];
    Object.entries(dailyData).forEach(([key,entry])=>{
      if(!key.startsWith(prefix)||!key.endsWith(suffix)) return;
      const academyId=key.slice(prefix.length,key.length-suffix.length);
      const ac=getAcademyById(cid,academyId);
      if(!ac) return;
      /* [사용자 확정 2026-12-03 · B7] 휴원(방학·공휴일 쉼)인 날은 그 학원 미션을 뺀다 — 학원 카드가 없어
         체크할 곳 없이 '챙길 일'에만 남았다. 학원은 쉬어도 할 미션은 생활 미션에 따로 넣는다.
         데이터는 지우지 않는다 — 휴원을 풀면 그대로 다시 보인다. */
      /* [사용자 확정 2026-12-27] 휴원날에는 반복 미션(규칙으로 생긴 것)은 빼고, 직접 추가한 미션만 남긴다 —
         홈에서는 생활 미션 끝에 '(과목)'을 붙여 보여 준다 */
      const vac=String(academyId)!==String(EXTRA_QUEST_ID)&&isVacationDay(cid,academyId,date);
      const classRule=(x)=>!!x.ruleId;   // [2026-12-27] 반복 미션(학원 가는 날·매일·요일 모두)은 휴원날 뺀다
      (entry.homeworks||[]).forEach(h=>{ if(vac&&classRule(h)) return; items.push({...h,kind:"homework",academyId,date,academyName:ac.name,academyColor:ac.color,label:h.text}); });
      (entry.todos||[]).forEach(t=>{ if(vac&&classRule(t)) return; items.push({...t,kind:"todo",academyId,date,academyName:ac.name,academyColor:ac.color,label:t.text}); });
    });
    return items;
  };

  // 지난 미션 후보: 해당 날짜(date) 이전의 미완료/미실패 미션 전체 (엄마용 '지난 미션 보기' 목록 소스)
  const getPastQuestCandidates=(cid,date)=>{
    const prefix=`${cid}-`;
    const items=[];
    Object.entries(dailyData).forEach(([key,entry])=>{
      if(!key.startsWith(prefix)) return;
      const datePart=key.slice(-10);
      if(datePart>=date) return;
      if(childResetOn?.[cid]&&datePart<childResetOn[cid]) return;   // 아이 초기화 이전 미션은 제외 (2026-12-04)
      const academyId=key.slice(prefix.length,key.length-11);
      const ac=getAcademyById(cid,academyId);
      if(!ac) return;
      (entry.homeworks||[]).filter(h=>!h.done&&!h.failed).forEach(h=>items.push({...h,kind:"homework",academyId,date:datePart,academyName:ac.name,academyColor:ac.color,label:h.text,carried:true}));
      (entry.todos||[]).filter(t=>!t.done&&!t.failed).forEach(t=>items.push({...t,kind:"todo",academyId,date:datePart,academyName:ac.name,academyColor:ac.color,label:t.text,carried:true}));
    });
    return items;
  };

  // 지난 미션은 다음 날 보드로 넘어오지 않고 '원래 날짜'에만 남는다.
  // 엄마용 '지난 미션 보기'에서 못한 지난 미션을 확인하고, 체크(완료)/실패로 마감만 한다.
  const getChildQuestBoardItems=(cid,date)=>getQuestItemsForDate(cid,date);

  // 지난 미션 목록 행 고유 키 (cid|academyId|원래날짜|kind|id) — 리스트 key 용
  const carriedKeyOf=(cid,it)=>`${cid}|${it.academyId}|${it.date}|${it.kind}|${it.id}`;

  const getTodayQuestProgress=(cid,date)=>{
    const items=getChildQuestBoardItems(cid,date);
    const done=items.filter(i=>i.done).length;
    const failed=items.filter(i=>i.failed).length;
    const total=items.length;
    const percent=total?Math.round((done/total)*100):0;
    return {items,done,failed,total,percent};
  };

  const getQuestStatus=(item)=>{
    if(item.done) return {label:T.clear,emoji:"✅",color:C.green,bg:`${C.green}12`};
    if(item.failed) return {label:T.failed,emoji:"❌",color:C.red,bg:`${C.red}10`};
    return {label:T.ready,emoji:T.readyEmoji||"⚔️",color:C.orange,bg:`${C.orange}12`};
  };

  const getQuestRewardText=(item)=>{
    const point=item.point||DEFAULT_HOMEWORK_SCORE;
    return `${TM.xpEmoji} +${point}${TM.xpUnit}  ·  ${TM.coinEmoji} +${itemCoin(item)} ${TM.coin}`;
  };

  /* 기록 종류 → 선 아이콘 (엄마용 '탐험 기록' 목록 전용).
     아이 화면의 기록 이모지는 스킨 글(T.log)이 그대로 맡는다 — 거기선 분위기의 일부다. */
  const LOG_ICON={ homework:"mission", todo:"mission", quest:"mission",
    treasure:"box", reward:"cart", avatar_refund:"cart",
    level_bonus:"star", badge_reward:"trophy", title_reward:"trophy",
    manual:"pencil", dev_xp:"pencil", dev_coin:"pencil", dev_level:"pencil",
    default:"memo" };
  const getAdventureLogInfo=(item)=>{
    const L = T.log;
    let info;
    if(!L) {
      // 안전망(구버전 스킨): 기존 탐험 라벨
      switch(item.type){
        case "homework": case "todo": case "quest": info={icon:"⚔️",title:"미션 클리어"}; break;
        case "treasure": info={icon:"🎁",title:"보물상자 오픈"}; break;
        case "reward":   info={icon:"🛒",title:"아이템 구매"}; break;
        case "level_bonus": info={icon:"✨",title:"레벨업 보너스"}; break;
        case "badge_reward": info={icon:"🏆",title:"업적 보상"}; break;
        case "manual":   info={icon:"✍️",title:"엄마 조정"}; break;   // 2026-11-24 수동 조정이 코인 전용이 되어 '점수'를 뺐다 (예전 기록은 점수였을 수 있어 중립 이름)
        case "bank_in":  info={icon:"🏦",title:"저축함"}; break;
        case "bank_out": info={icon:"🏦",title:"저축 꺼냄"}; break;
        case "bank_interest": info={icon:"💰",title:"저축 이자"}; break;
        default:         info={icon:"📜",title:"탐험 기록"};
      }
    } else {
      const key = (item.type==="homework"||item.type==="todo") ? "quest" : item.type;
      info = L[key] || L.default;
    }
    // 보호자 호칭 반영 — 데이터(gameData.jsx SKINS)는 '엄마'로 고정돼 있어 여기서 바꾼다
    if(item.type==="manual") info={...info,title:`${PT.role} 조정`};
    return info;
  };
  // 탐험 퀘스트 로그: 기록 종류별 왼쪽 컬러 바 색 (코인/XP/상자/펫진화/미션/업적 구분)
  const getDungeonLogBar=(item)=>{
    switch(item.type){
      case "treasure":     return "#6D88D6"; // 상자 = 파랑
      case "pet_evolve": case "evolve": return "#5FE2C5"; // 펫진화 = 민트
      case "badge_reward": return "#8A7BFF"; // 업적 = 보라
      case "reward":       return "#E0A95C"; // 아이템 구매(코인 소모) = 골드
      case "level_bonus":  return "#FFD86B"; // 레벨업 = 금색
      case "homework": case "todo": case "quest": return "#FF9F5A"; // 미션 = 주황
      case "manual":       return "#9DB0D8"; // 수동 조정 = 회청
      case "bank_in": case "bank_out": return "#8FA37A"; // 은행 맡김·찾음 = 올리브
      case "bank_interest": return "#E0A030"; // 은행 이자 = 주황금
      default:             return "#6B7BA8";
    }
  };

  const getProgressMessage=(percent,total)=>{
    const p = T.progress;
    if(total===0) return p.rest;
    if(percent===0) return p.start;
    if(percent<50) return p.low;
    if(percent<100) return p.high;
    return p.done;
  };

  /* [사용자 확정 2026-12-07] 탐험 메인 헤더 인사말 — 오늘 미션 개수·남은 개수를 직접 알려준다.
     무대 말풍선(HeroStage)은 getProgressMessage 그대로 둔다. 문구는 SKINS[].greet (없으면 progress로 폴백). */
  /* [브랜딩 2단계 2026-12-13] 큰 문구 — 조건 맞는 후보를 모아 섞어 고른다 (data/greetPick.js).
     같은 아이·날짜·단계·완료 수·아이 화면 진입 동안엔 같은 문구 (greetSeed는 아이 모드로 들어올 때마다 새로). */
  const getDayDoneCounts=(cid)=>_rm["dc:"+cid]||(_rm["dc:"+cid]=(()=>{
    const prefix=`${cid}-`, m={};
    for(const [key,entry] of Object.entries(dailyData)){
      if(!key.startsWith(prefix)) continue;
      const date=key.slice(-10), academyId=key.slice(prefix.length,key.length-11);
      if(!getAcademyById(cid,academyId)) continue;
      if(String(academyId)!==String(EXTRA_QUEST_ID)&&isVacationDay(cid,academyId,date)) continue;
      const list=[...(entry?.homeworks||[]),...(entry?.todos||[])];
      if(!list.length) continue;
      const c=m[date]||(m[date]={total:0,done:0,texts:[]});
      for(const it of list){ c.total++; if(it.done&&!it.failed){ c.done++; c.texts.push(it.text||""); } }
    }
    return m;
  })());
  const fitGreetLines=(el)=>{
    if(!el) return;
    let size=GREET_FONT_MAX; el.style.fontSize=size+"px";
    const lines=el.querySelectorAll("br").length+1;   // 문구 줄 수 (보통 2)
    const over=()=>el.getBoundingClientRect().height>size*1.3*lines+2;
    while(size>GREET_FONT_MIN && over()){ size--; el.style.fontSize=size+"px"; }
    if(over()) el.style.fontSize=GREET_FONT_3LINE+"px";   // [사용자 확정 2026-12-13] 줄여도 안 맞으면 3줄 허용 — 글자가 많으니 살짝 작게
  };
  const getHeaderGreeting=(q,boxCount,date=TODAY)=>{
    const g=T.greet; if(!g) return getProgressMessage(q.percent,q.total);
    const remain=Math.max(0,q.total-q.done);
    let stage;
    if(q.total===0) stage="rest";
    else if(q.done===0) stage="start";
    else if(remain===1) stage="last";
    else if(remain>=2) stage=q.percent<50?"low":"high";
    else stage=boxCount>0?"doneBox":"done";
    const metrics=computeGreetMetrics({ date, dayCounts:getDayDoneCounts(childId), states:buildDayStates(childId).states,
      history:scoreData[childId]?.history||[], moods:(dayMood||{})[childId]||{}, streak:getQuestStreak(childId) });
    if(stage==="start"&&metrics.yesterdayZero&&g.comeback) stage="comeback";
    return pickGreet(g[stage], metrics, {total:q.total,done:q.done,remain}, `${childId}|${date}|${stage}|${q.done}|${greetSeed}`);
  };

  /* 인사말을 누르면 미션 탭('today')으로 — 하단 시트도 화면 위로 올려 미션 목록이 바로 보이게 (2026-12-07) */
  const goKidMissionTab=()=>{
    setChildTab("today");
    requestAnimationFrame(()=>{
      const g=document.querySelector("[data-home-sheet-grip]"); if(!g) return;
      const top=g.getBoundingClientRect().top;
      if(top>0.5) window.scrollTo({top:window.scrollY+top,behavior:"smooth"});
    });
  };

  const getTotalTreasureCount=(cid)=>{
    const t=getChildTreasure(cid);
    return Number(t.normalBox||0)+Number(t.rareBox||0)+Number(t.legendBox||0);
  };

  const getLevelProgressInfo=(cid)=>{
    const xp=getChildXP(cid);
    const current=getChildLevel(cid);
    const next=getNextLevel(cid);
    if(!next) return {currentXp:xp,needXp:xp,remainXp:0,percent:100};
    const currentXp=xp-current.minScore;
    const needXp=next.minScore-current.minScore;
    const remainXp=next.minScore-xp;
    return {currentXp,needXp,remainXp,percent:Math.min(100,Math.round((currentXp/needXp)*100))};
  };

  /* [성능 2026-12-10 QA⑦] 한 번 그릴 때(render) 같은 계산을 다시 하지 않도록 담아 두는 그릇.
     매 render 마다 새로 만들어지므로 그 render 의 상태로만 계산된다 — 값이 낡을 일이 없다.
     1년치 기록이 쌓이면 상장 20여 개마다 기록 전체를 다시 세느라 아이 화면 진입이 느린 폰에서 3초 걸렸다. */
  const _rm={};
  /* 상장 조건에 쓰는 숫자 — 아이마다 render 당 한 번만 센다 (조건·결과는 예전과 같다) */
  const titleStats=(cid)=>_rm["ts:"+cid]||(_rm["ts:"+cid]={
    level:getChildLevel(cid).level,
    questCount:getTotalActivityCount(cid),
    homeworkCount:getCompletedHomeworkCount(cid),
    streak:getBestStreak(cid),           // 상장은 '한 번이라도 달성'하면 유지 → 최고기록 기준
    rewardCount:getApprovedRewardCount(cid),
    treasureOpenCount:getScoreHistory(cid).filter(h=>h.type==="treasure").length,
  });
  const isTitleUnlocked=(cid,titleId)=>{
    const owned=specialTitles[cid]||[];
    if(owned.includes(titleId)) return true;
    // 한 번 획득한 상장는 조건이 더 이상 충족되지 않아도 영구 유지
    if((earnedTitleIds[cid]||[]).includes(titleId)) return true;
    if(titleId==="rookie") return true;
    const {level,questCount,homeworkCount,streak,rewardCount,treasureOpenCount}=titleStats(cid);
    if(titleId==="first_quest") return questCount>=1;
    if(titleId==="quest_hunter") return questCount>=50;
    if(titleId==="homework_master") return homeworkCount>=30;
    if(titleId==="streak_master") return streak>=10;
    if(titleId==="champion") return level>=10;
    if(titleId==="legend") return level>=20;
    if(titleId==="quest_10_title") return questCount>=10;
    if(titleId==="xp_100_title") return getChildXP(cid)>=100;
    if(titleId==="streak_3_title") return streak>=5;
    if(titleId==="xp_500_title") return getChildXP(cid)>=500;
    if(titleId==="reward_1_title") return rewardCount>=1;
    if(titleId==="quest_100_title") return questCount>=100;
    if(titleId==="quest_700_title") return questCount>=700;
    if(titleId==="xp_3000_title") return getChildXP(cid)>=3000;
    if(titleId==="reward_3_title") return rewardCount>=5;
    if(titleId==="reward_30_title") return rewardCount>=30;
    if(titleId==="streak_30_title") return streak>=30;
    if(titleId==="treasure_master") return treasureOpenCount>=50;
    if(titleId==="world_class") return getChildXP(cid)>=12000;
    return false;
  };
  const getAllTitles=(cid)=>{
    const owned=specialTitles[cid]||[];
    const legendUnlocked=LEGENDARY_TITLES.filter(t=>owned.includes(t.id));
    return [...DEFAULT_TITLES,...legendUnlocked].map(t=>titleView(t,kidSkin));
  };
  const getUnlockedTitles=(cid)=>getAllTitles(cid).filter(t=>isTitleUnlocked(cid,t.id));
  // 상장 NEW — 받은 상장 중 아직 '상장 보관함'에서 못 본 게 있는가
  useEffect(()=>{
    if(!loaded||!titleNewSeen) return;
    const miss=(children||[]).filter(c=>!Array.isArray(titleNewSeen[c.id]));
    if(!miss.length) return;
    const n={...titleNewSeen}; miss.forEach(c=>{ n[c.id]=getUnlockedTitles(c.id).map(t=>t.id); });
    setTitleNewSeen(n); save("v6_title_new_seen",n);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[loaded,titleNewSeen,children]);
  const hasNewTitle=(cid)=>{ const seen=titleNewSeen&&titleNewSeen[cid]; if(!Array.isArray(seen)) return false;
    return getUnlockedTitles(cid).some(t=>!seen.includes(t.id)); };
  const markTitlesSeen=(cid)=>{ if(!titleNewSeen||!hasNewTitle(cid)) return;
    const ids=new Set([...(titleNewSeen[cid]||[]),...getUnlockedTitles(cid).map(t=>t.id)]);
    const n={...titleNewSeen,[cid]:[...ids]}; setTitleNewSeen(n); save("v6_title_new_seen",n); };
  // 꾸미기 상점 NEW — 기록 없는 아이는 지금 아이템을 '본 것'으로 (막 추가된 아이템 제외)
  useEffect(()=>{
    if(!loaded||!shopNewSeen) return;
    const miss=(children||[]).filter(c=>!shopNewSeen[c.id]||!Array.isArray(shopNewSeen[c.id].items));
    if(!miss.length) return;
    const base=shopNewBaseline(); const n={...shopNewSeen};
    miss.forEach(c=>{ n[c.id]={items:[...base],menu:[...base]}; });
    setShopNewSeen(n); save("v6_shop_new_seen",n);
  },[loaded,shopNewSeen,children]);
  const genderOf=(cid)=>(children.find(c=>c.id===cid)?.gender)==="girl"?"girl":"boy";
  const shopNewIds=(cid)=>getNewShopItemIds(genderOf(cid),shopNewSeen?.[cid]?.items);
  const hasShopMenuNew=(cid)=>{ const m=shopNewSeen?.[cid]?.menu; return Array.isArray(m)&&shopNewIds(cid).some(id=>!m.includes(id)); };
  const markShopSeen=(cid,kind,ids)=>{ if(!shopNewSeen?.[cid]) return;
    const cur=shopNewSeen[cid][kind]||[]; const add=ids.filter(id=>!cur.includes(id)); if(!add.length) return;
    const n={...shopNewSeen,[cid]:{...shopNewSeen[cid],[kind]:[...cur,...add]}}; setShopNewSeen(n); save("v6_shop_new_seen",n); };
  // 꾸미기 상점을 열면 보상 탭 칸의 NEW 만 사라진다 (칸마다 NEW 는 그 아이템을 눌러야 사라진다)
  useEffect(()=>{ if(showDecorShop&&childId) markShopSeen(childId,"menu",shopNewIds(childId));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[showDecorShop,childId,shopNewSeen]);
  // 상장 보관함이 열리면(보상 탭 칸·다른 곳 어디서 열든) 지금 아이의 상장을 '확인함'으로
  useEffect(()=>{ if(openTitle&&childId) markTitlesSeen(childId);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[openTitle,childId,titleNewSeen]);
  const getSelectedTitle=(cid)=>{
    const selectedId=selectedTitles[cid]||"rookie";
    return getAllTitles(cid).find(t=>t.id===selectedId)||titleView(DEFAULT_TITLES[0],kidSkin);
  };
  const selectTitle=(titleId)=>{
    if(!isTitleUnlocked(childId,titleId)){ showToast("아직 받지 못한 상장이에요 🔒"); return; }
    setSelectedTitles(prev=>({...prev,[childId]:titleId}));
    showToast("상장을 전시했어요 👑");
  };

  // ── 상장 보상: 등급별 XP·코인. 상장당 1회만 지급 ──
  const getTitleReward=(title)=>{
    const r=TITLE_RARITY[title?.rarity]||TITLE_RARITY.common;
    if(r===TITLE_RARITY.legendary) return {xp:200,coin:100};
    if(r===TITLE_RARITY.epic)      return {xp:100,coin:50};
    if(r===TITLE_RARITY.rare)      return {xp:50,coin:30};
    return {xp:20,coin:10};
  };
  const giveTitleReward=(cid,title)=>{
    if(!title?.id) return {xp:0,coin:0};
    const reward=getTitleReward(title);
    let before=null, after=null;
    setScoreData(prev=>{
      const cur=prev[cid]||{xp:0,coin:0,history:[]};
      // 같은 상장 보상 중복 지급 방지
      if((cur.history||[]).some(h=>h.type==="title_reward"&&h.titleId===title.id)) return prev;
      before=Number(cur.xp??cur.total??0); after=Math.max(0,before+reward.xp);
      return {
        ...prev,
        [cid]:{
          ...cur,
          xp:Math.max(0,Number(cur.xp??cur.total??0)+reward.xp),
          coin:addCoinKeepDebt(cur.coin??cur.balance??cur.total??0,reward.coin),
          history:[
            ...(cur.history||[]),
            { id:newId(), titleId:title.id, point:reward.xp, xp:reward.xp, coin:reward.coin, date:TODAY, type:"title_reward", memo:`${title.name} 상장 보상` }
          ]
        }
      };
    });
    /* [QA② 버그 수정 2026-12-10] 상장 보상 점수로 레벨 경계를 넘으면 레벨업 판정을 안 해서
       그 레벨의 팝업·보너스 코인을 영영 못 받았다(다음 미션 때는 이미 넘은 레벨이라 건너뜀).
       미션 점수와 똑같이 레벨업을 확인한다. */
    if(before!==null&&after>before) setTimeout(()=>checkLevelUp(cid,before,after),50);
    return reward;
  };

  /* 판단용 읽기는 거울에서 — 연타해도 두 번째 클릭이 첫 번째 결과를 본다.
     (렌더 중에 읽어도 state 와 같거나 한 발 앞선 값이라 화면에는 문제가 없다) */
  const getChildTreasure=(cid)=>treasureRef.current[cid]||{completedQuestCount:0,normalBox:0,rareBox:0,legendBox:0};
  /* 판단용 읽기는 거울에서 — 연타해도 두 번째가 첫 번째 결과를 본다.
     [버그 수정 2026-08-28] 값이 숫자가 아니면(백업 복원 파일이 손상됐거나 손으로 고친 경우,
     옛 저장형식 등) Number() 가 NaN 이 되고, Math.min/max 는 NaN 을 그대로 통과시킨다.
     그러면 PET_STAGES[NaN] 이 undefined 가 되어 캐릭터 탭이 통째로 흰 화면이 됐다
     (실측: v6_pet 이 객체나 엉뚱한 문자열일 때 "Cannot read properties of undefined").
     숫자가 아니면 알(0)로 보고, 소수점도 내림해 항상 있는 단계만 가리키게 한다. */
  const getPetStage=(cid)=>{
    const raw=Number(petRef.current[cid]??0);
    if(!Number.isFinite(raw)) return 0;
    return Math.max(0,Math.min(PET_STAGES.length-1,Math.floor(raw)));
  };
  const getPet=(cid)=>{
    const st=getPetStage(cid);
    const base=petView(PET_STAGES[st],st,kidSkin);
    // 펫 스킨 장착 + 펫 최종 진화 시 동물 스킨으로 표시(완성형)
    const eqPetSkin=getEquipped(cid,"petskin");
    if(eqPetSkin&&isMaxPet(cid)){
      const pv=decorView(eqPetSkin,kidSkin);
      // 스킨 그림(pv.img, 탐험 전용 — 받은 4종만)이 있으면 그걸, 없으면 기존처럼
      // 이모지로. 여기서 img를 안 비우면 그림 없는 스킨을 사도 예전 펫 그림
      // (PET_STAGE_IMG)이 그대로 남아 스킨을 사도 화면이 안 바뀌었다.
      /* 이름·그림만 바꾸면 유니콘을 끼고도 설명은 드래곤 5단계 것("전설로 남을
         위대한 존재")이 그대로 뜬다 — 소개 문구(desc)와 '나의 펫' 맨 아래
         한 줄(maxMsg)도 그 동물 것으로 바꾼다 (사용자 확정 2026-09-26). */
      return { ...base, emoji:pv.emoji, name:pv.name, desc:pv.desc||base.desc, maxMsg:pv.maxMsg||null,
               img:kidSkin!=="cute"?(pv.img||null):null };
    }
    return { ...base, img:kidSkin!=="cute"?(PET_STAGE_IMG[st]||null):null };
  };

  // ── 꾸미기(데코) 헬퍼 ──
  // 가격: 부모 오버라이드(decorPrices) 우선, 없으면 카탈로그 기본값
  const getDecorPrice=(decor)=>{
    const o=decorPrices[decor.id];
    if(o===0||o>0) return Number(o);
    return decor.price;
  };
  /* 연타 안전 — ownedDecor(state)가 아니라 동기 거울에서 읽는다.
     예전엔 같은 카드를 두 번 빠르게 누르면 둘 다 '아직 없음'으로 통과해 코인이 두 번 빠졌다. */
  const isDecorOwned=(cid,decorId)=>(ownedDecorRef.current[cid]||[]).includes(decorId);
  // 보유 데코 구매 (아이가 코인으로 즉시 구매, 승인 불필요)
  // 구매 "규칙"(보유 추가·자동 장착)은 순수 함수 computeDecorPurchase가 담당하고,
  // 여기서는 검증·코인 차감·토스트 같은 부수효과만 처리한다.
  const buyDecor=(decor)=>{
    const cid=childId;
    if(isDecorOwned(cid,decor.id)){ showToast("이미 가지고 있어요 ✨"); return; }
    /* [2026-09-26] 펫 스킨 잠금은 화면(DecorShopSheet)에만 있었다 — 잠긴 그룹은 카드를
       아예 안 그려서 지금은 누를 버튼이 없지만, 화면을 고치다 노출되면 그냥 사진다.
       코인을 빼기 전에 여기서도 막는다. */
    if(decorNeedsMaxPet(decor.id) && !isMaxPet(cid)){
      showToast(kidSkin==="cute"?"펫이 마지막까지 자라면 열려요 🐾":"펫이 마지막까지 진화하면 열려요 🐾");
      return;
    }
    const price=getDecorPrice(decor);
    if(getChildCoin(cid)<price){ showToast(`${TM.coin}이 부족해요 ${TM.coinEmoji}`); return; }
    spendCoin(cid,price,`${decorView(decor,kidSkin).name} 꾸미기 구매`);
    /* [버그 수정 2026-09-26] 계산도 동기 거울에서 읽는다.
       가드(isDecorOwned)는 거울을 봤는데 계산은 state 를 봐서, 한 틱에 서로 '다른' 두 개를
       사면 두 번째가 첫 번째를 못 본 채 목록을 새로 만들어 첫 번째를 지웠다.
       실측(실제 모듈·React 배칭): 200+300 코인을 쓰고 300짜리 하나만 남았다. */
    const { nextOwned, nextEquipped, groupKey } =
      computeDecorPurchase(ownedDecorRef.current[cid]||[], equippedDecorRef.current[cid]||{}, decor.id);
    setOwnedDecor(prev=>({...prev,[cid]:nextOwned}));
    if(groupKey) setEquippedDecor(prev=>({...prev,[cid]:nextEquipped}));
    showToast(`${decorView(decor,kidSkin).name} 획득! 🎉`);
  };
  // 장착/해제 토글 (이미 장착된 걸 다시 누르면 해제)
  const toggleEquipDecor=(groupKey,decorId)=>{
    const cid=childId;
    if(!isDecorOwned(cid,decorId)) return;
    setEquippedDecor(prev=>{
      const cur=prev[cid]||{};
      const next=cur[groupKey]===decorId?null:decorId;
      return {...prev,[cid]:{...cur,[groupKey]:next}};
    });
  };
  /* ── 꾸미기 아바타: 아이별 조회 헬퍼 ──
     저장 안 된 아이는 기본값(스타터 장착)으로 폴백해 항상 유효한 값을 돌려준다.
     연타 안전 — 동기 거울에서 읽는다(구매·장착 판단이 옛 값을 보면 안 된다). */
  const getAvatarOwned    = (cid)=> avatarOwnedRef.current[cid]    || normalizeOwned([]);
  const getAvatarEquipped = (cid)=> avatarEquippedRef.current[cid] || getDefaultEquipped();
  /* [사용자 확정 2026-11-27] 성장 캐릭터·내 아바타 통합 — 늘 아바타 하나만 보인다.
     저장된 표시 모드(v6_char_display_mode)는 지우지 않고 읽지만 화면엔 쓰지 않는다. */
  const getCharMode       = (_cid)=> CHAR_DISPLAY_AVATAR;

  /* 아바타 베이스 몸체로 쓸 3단계 성장 캐릭터 이미지 경로.
     현재 모드(탐험/베이커리)·성별을 자동 반영한다. (아바타는 항상 stage 3 사용) */
  const getAvatarBaseCharImg = (cid)=>{
    const g=(children.find(c=>c.id===cid)?.gender)==="girl"?"girl":"boy";
    const set=(kidSkin==="cute"?BAKERY_CHAR_IMG:ADV_CHAR_IMG)[g];
    return set?.[3] || null; // stage-3 고정
  };

  /* 처음 산 꾸미기인지 — 기본 지급(starter) 말고 가진 게 하나도 없을 때 산 것. 그때만 '내아바타' 안내를 건다 */
  const setHintFor=(cid,v)=>setAvatarHintMap(prev=>{ const n={...prev,[cid]:v}; save("v6_avatar_hint_by_child",n); return n; });
  const armAvatarHint=(cid,ownedBefore)=>{
    if(avatarHintMap[cid]) return;
    const hasBought=(ownedBefore||[]).some(id=>{ const it=getAvatarItem(id); return it&&!it.starter; });
    if(hasBought) return;
    setHintFor(cid,"pending");
  };
  const doneAvatarHint=()=>{ if(avatarHint==="pending") setHintFor(childId,"done"); };

  /* 아바타 파츠 구매 (코인 차감은 기존 spendCoin 패턴 그대로) */
  const buyAvatarItem=(itemId)=>{
    const cid=childId;
    const item=getAvatarItem(itemId);
    if(!item) return;
    const owned=getAvatarOwned(cid), equipped=getAvatarEquipped(cid);
    const res=computeAvatarPurchase(owned, equipped, getChildCoin(cid), itemId, (children.find(c=>c.id===cid)?.gender)==="girl"?"girl":"boy");
    if(!res.ok){
      if(res.reason==="already_owned") showToast("이미 가지고 있어요 ✨");
      else if(res.reason==="level_reward") showToast("레벨이 오르면 선물로 받아요 🎁",2000);
      /* [사용자 확정 2026-09-26] "부족해요"만으로는 얼마나 모자란지를 모른다 —
         아이템 상점(ItemShopSheet)이 이미 "N 코인 더 모으면 살 수 있어요"라고
         말하고 있어서 꾸미기 상점도 같은 말로 맞춘다. */
      else if(res.reason==="insufficient"){
        const need=Math.max(0,(item.price||0)-getChildCoin(cid));
        showToast(`${TM.coinEmoji} ${TM.coin} ${need}개 더 모으면 살 수 있어요`,2200);
      }
      return;
    }
    const itemName=itemLabel(item,(children.find(c=>c.id===cid)?.gender)==="girl"?"girl":"boy");
    armAvatarHint(cid,owned);
    spendCoin(cid,res.cost,`${itemName} 꾸미기 파츠 구매`);
    setAvatarOwned(prev=>({...prev,[cid]:res.nextOwned}));
    setAvatarEquipped(prev=>({...prev,[cid]:res.nextEquipped}));
    showToast(item.note?`${itemName} 획득! 🎉 ${item.note}`:`${itemName} 획득! 🎉`, item.note?3200:1600);
  };

  /* [사용자 확정 2026-11-21] 입어본 것 한번에 구매 — ids 중 안 가진 것만 사고, 이미 가진 건 입기만 한다.
     코인이 전부 살 만큼 있을 때만 산다(일부만 사지 않는다). 판단은 동기 거울(ref)에서 — 연타해도 한 번. */
  const buyAvatarItems=(ids)=>{
    const cid=childId;
    let owned=getAvatarOwned(cid), equipped=getAvatarEquipped(cid);
    const gg=(children.find(c=>c.id===cid)?.gender)==="girl"?"girl":"boy";
    const list=[...new Set(ids||[])].map(getAvatarItem).filter(Boolean);
    const toBuy=list.filter(it=>!owned.includes(it.id)&&!isGrowthGear(it.id,gg));   // 레벨 보상은 사지 않는다
    if(toBuy.length===0) return false;
    const total=toBuy.reduce((s,it)=>s+(it.price||0),0);
    const coin=getChildCoin(cid);
    if(coin<total){ showToast(`${TM.coinEmoji} ${TM.coin} ${total-coin}개 더 모으면 한번에 살 수 있어요`,2200); return false; }
    let budget=coin;
    for(const it of list){
      if(!owned.includes(it.id)&&isGrowthGear(it.id,gg)) continue;   // 아직 못 받은 레벨 보상은 건너뛴다
      if(owned.includes(it.id)){
        if(equipped[it.slot]!==it.id){ const r=computeAvatarEquipToggle(owned,equipped,it.id); if(r.ok) equipped=r.nextEquipped; }
        continue;
      }
      const r=computeAvatarPurchase(owned,equipped,budget,it.id,gg);
      if(!r.ok) return false;   // 계산상 일어나지 않지만, 어긋나면 아무것도 사지 않는다
      owned=r.nextOwned; equipped=r.nextEquipped; budget-=r.cost;
    }
    armAvatarHint(cid,getAvatarOwned(cid));
    const g=(children.find(c=>c.id===cid)?.gender)==="girl"?"girl":"boy";
    spendCoin(cid,total,`꾸미기 한번에 구매 ${toBuy.length}개 (${toBuy.map(it=>itemLabel(it,g)).join(", ")})`);
    setAvatarOwned(prev=>({...prev,[cid]:owned}));
    setAvatarEquipped(prev=>({...prev,[cid]:equipped}));
    const noted=toBuy.find(it=>it.note);
    showToast(noted?`${toBuy.length}개 한번에 획득! 🎉 ${itemLabel(noted,g)}은(는) ${noted.note}`:`${toBuy.length}개 한번에 획득! 🎉`, noted?3200:1600);
    return true;
  };

  /* 성장 장비 축하 팝업의 '바로 갈아입기' — 옷장에만 넣어 둔 것(산 꾸미기 때문에)을 입힌다 */
  const wearGrowthGear=(ev)=>{
    if(!ev||!ev.cid||!(ev.held||[]).length) return;
    const next=computeWearItems(getAvatarOwned(ev.cid),getAvatarEquipped(ev.cid),ev.held);
    setAvatarEquipped(prev=>({...prev,[ev.cid]:next}));
  };

  /* 아바타 파츠 장착/벗기 토글 */
  const toggleAvatarItem=(itemId)=>{
    const cid=childId;
    const owned=getAvatarOwned(cid), equipped=getAvatarEquipped(cid);
    const res=computeAvatarEquipToggle(owned, equipped, itemId);
    if(!res.ok) return;
    setAvatarEquipped(prev=>({...prev,[cid]:res.nextEquipped}));
    /* 기간 한정 아이템을 입을 때 안내 (예: 12월이 지나면 없어져요) */
    const it=getAvatarItem(itemId);
    if(it?.note&&res.nextEquipped[it.slot]===itemId) showToast(`${itemLabel(it,(children.find(c=>c.id===cid)?.gender)==="girl"?"girl":"boy")} — ${it.note}`,2800);
  };

  /* 홈 캐릭터 표시 모드 토글 (성장 ↔ 아바타) */
  const toggleCharDisplayMode=()=>{
    const cid=childId;
    /* prev 기준으로 뒤집는다 — 렌더 시점 값을 쓰면 연타할 때 두 번 다 같은 값에서 뒤집혀
       한 번만 바뀐 것처럼 보인다. */
    setCharDisplayMode(prev=>({...prev,[cid]:computeCharDisplayToggle(prev[cid]||DEFAULT_CHAR_DISPLAY_MODE)}));
  };

  // 현재 장착 데코 객체 조회 (스킨 반영). 없으면 null
  const getEquipped=(cid,groupKey)=>{
    const id=(equippedDecor[cid]||{})[groupKey];
    const d=id?decorView(getDecorById(id),kidSkin):null;
    // 모자/장비(hat)·테두리(border) 카테고리는 상점에서 제거됨 → 이미 장착된 데이터가
    // 남아 있어도 표시하지 않는다. (장착 데이터 자체는 지우지 않아 되돌리기 쉬움)
    if(d&&(groupKey==="hat"||groupKey==="border")) return null;
    return d;
  };
  const getOwnedCount=(cid)=>(ownedDecor[cid]||[]).length;

  const getQuestTreasureKey=(kind,academyId,date,questId)=>{
    return `${kind}-${academyId}-${date}-${questId}`;
  };

  const giveTreasureForQuestOnce=(cid,questKey)=>{
    if(!questKey) return;
    // 적립 "규칙"은 순수 함수가 계산. 여기선 상태 반영과 팝업 알림만.
    // 거울에서 읽는다 — 미션 두 개를 빠르게 체크하면 둘 다 옛 개수를 보고
    // "미션 8개 달성!" 팝업이 두 번 뜰 수 있었다 (개수 자체는 prev 기준이라 정확했다).
    const cur=treasureRef.current[cid];
    const { changed, earned, nextCount } = computeQuestTreasure(cur, questKey, TODAY);
    if(!changed) return; // 이미 이 미션으로 보상 처리됨

    setTreasureData(prev=>{
      // 최신 prev 기준으로 다시 계산(동시 갱신 안전)
      const r=computeQuestTreasure(prev[cid], questKey, TODAY);
      if(!r.changed) return prev;
      return {...prev,[cid]:r.next};
    });

    // 상자를 받았으면 가운데 팝업으로 크게 알림 (레벨업·업적과 같은 큐)
    if(earned){
      const bi=getBoxInfo(earned,kidSkin);
      const info={emoji:bi.emoji,name:bi.name,desc:`미션 ${nextCount}개 달성 보상이에요!`};
      showGameEvent({
        type:"box",
        emoji:info.emoji,
        title:kidSkin==="cute"?`새 ${TM.box} 획득!`:"보물상자 획득!",
        name:info.name,
        desc:info.desc,
        reward:`${TM.bookEmoji} ${TM.book}에서 열어보세요`
      });
    }
  };

  const openTreasureBox=(boxType)=>{
    const cur=getChildTreasure(childId);
    const boxKey=boxType==="legend"?"legendBox":boxType==="rare"?"rareBox":"normalBox";
    if(Number(cur[boxKey]||0)<=0){ showToast("열 수 있는 상자가 없어요"); return; }
    const rewardInfo=getBoxInfo(boxType,kidSkin);
    const rewardCoin=getRandomTreasureCoin(boxType);
    const boxName=rewardInfo.name;
    const emoji=rewardInfo.emoji;
    const headerGrad=rewardInfo.headerGrad;
    // 전설상자 상장 드롭: 40% 확률 + 3회 천장(연속 3번 미획득 시 보장), 미획득 상장 중 지급
    // 연타로 여러 개를 빠르게 열어도 중복되지 않도록, 실제 후보 선택은
    // setSpecialTitles 콜백 안에서 "최신 보유 목록(prev)" 기준으로 다시 계산한다.
    const dropResult={ title:null }; // setTimeout 모달이 참조하는 가변 컨테이너
    let nextLegendPity=Number(cur.legendPity||0); // 전설상장 천장 카운트(최종 통합 set에서 반영)
    if(boxType==="legend"){
      const ownedNow=specialTitles[childId]||[];
      const availableNow=LEGENDARY_TITLES.filter(t=>!ownedNow.includes(t.id));
      const pity=Number(cur.legendPity||0)+1; // 이번 오픈 포함 미획득 연속 횟수
      const hit=availableNow.length>0 && (Math.random()<0.40 || pity>=3);
      if(hit){
        // 후보를 동기적으로 먼저 선택 (dropResult를 같은 턴에 안전하게 읽기 위함)
        const pickedNow=availableNow[Math.floor(Math.random()*availableNow.length)];
        setSpecialTitles(prev=>{
          const owned=prev[childId]||[];
          // 연타로 빠르게 열어 이미 보유했으면 중복 추가하지 않음
          if(owned.includes(pickedNow.id)) return prev;
          return {...prev,[childId]:[...owned,pickedNow.id]};
        });
        dropResult.title=pickedNow;
      }
      /* [사용자 요청 2026-12-11] 예전엔 여기서 '본 상장'으로 미리 등록해 상장 팝업을 막았다 → 그 탓에 전설 상장 보너스(200점·100코인)가
         지급되지 않았다. 이제 등록하지 않고, 상장 감지 effect 가 보너스 지급 + 전설 상장 팝업을 띄운다(상자 결과 창을 닫은 뒤 이어서). */
      // 천장 카운트: 실제 드롭 성공 여부에 맞춰 보정 (성공=0, 미획득=누적)
      nextLegendPity = dropResult.title ? 0 : pity;
    }
    /* [사용자 확정 2026-11-27] 보물상자는 코인·상장 보상 전용 — 펫 성장·랜덤 진화는 뺐다.
       펫은 최고 연속 달성 일수로 진화한다(아래 '펫 진화 = 연속 달성' effect).
       treasureData 의 옛 필드(legendPetPity·petHatched)는 지우지 않고 그대로 둔다(CLAUDE.md 8). */
    // ── treasureData 단일 갱신 ──
    // 개수 감소 + 전설 상장 천장(legendPity)을 한 번의 set으로 처리.
    // (함수형 업데이트 prev로 처리해 여러 필드를 원자적으로 패치 — 감소가 덮어써지지 않음)
    setTreasureData(prev=>{
      const t=prev[childId]||cur;
      const patch={...t,[boxKey]:Math.max(0,Number(t[boxKey]||0)-1)};
      if(boxType==="legend") patch.legendPity=nextLegendPity;
      return {...prev,[childId]:patch};
    });
    setScoreData(prev=>{
      const score=prev[childId]||{xp:0,coin:0,history:[]};
      return {...prev,[childId]:{
        ...score,
        coin:Number(score.coin??score.balance??score.total??0)+rewardCoin,
        history:[...(score.history||[]),{id:newId(),point:rewardCoin,xp:0,coin:rewardCoin,date:TODAY,type:"treasure",memo:`${boxName} 보상`}]
      }};
    });
    // 오픈 애니메이션 → 딜레이 후 결과 모달
    playSfx("drumRoll");                       // 여는 중 '두구두구…' → 결과 창에서 '짠!'(chestOpen)
    setOpeningTreasure(true);
    setTimeout(()=>{
      setOpeningTreasure(false);
      playSfx("chestOpen");
      setTreasureModal({emoji,boxName,rewardCoin,titleReward:dropResult.title,headerGrad});
      // 상장 획득 팝업은 상장 감지 useEffect가 일원화해 처리 (중복 방지)
    },1200);
  };

  const checkLevelUp=(cid,beforeXp,afterXp)=>{
    const sortedDesc=[...DEFAULT_LEVELS].sort((a,b)=>b.minScore-a.minScore);
    const levelAt=(xp)=>sortedDesc.find(lv=>xp>=lv.minScore)||DEFAULT_LEVELS[0];

    // ── 중복 팝업 방지: 판정 기준선을 "지금까지 팝업을 띄운 최고 레벨(lastLevelByChild)"로 삼는다 ──
    // beforeXp 기준 레벨과 저장된 최고 레벨 중 더 높은 쪽을 기준선으로 사용 → 같은 레벨업이
    // (setTimeout 중복·보너스 재트리거 등으로) 두 번 들어와도 두 번째부터는 새 레벨이 없어 걸러진다.
    const beforeLevelNum=levelAt(beforeXp).level;
    const recordedNum=Number(lastLevelRef.current?.[cid]??0);
    const baselineNum=Math.max(beforeLevelNum,recordedNum);

    // afterXp 기준 레벨 → 그 레벨의 보너스가 또 레벨을 올릴 수 있으므로 누적 처리
    // (무한루프 방지: setScoreData는 1회만, 보너스는 여기서 모두 합산)
    let curXp=afterXp;
    let totalBonus=0;
    const passedLevels=[]; // baseline 이후 통과한 모든 레벨
    const seenLevels=new Set([baselineNum]);

    // baselineNum보다 높고 현재 xp로 도달한 모든 레벨을 오름차순 수집하는 헬퍼
    const collectUpTo=(fromLevelNum,xp)=>{
      const reached=levelAt(xp).level;
      const arr=[];
      DEFAULT_LEVELS.forEach(L=>{
        if(L.level>fromLevelNum&&L.level<=reached) arr.push(L);
      });
      return arr;
    };

    let fromNum=baselineNum;
    let guard=0;
    while(guard++<DEFAULT_LEVELS.length+2){
      const newly=collectUpTo(fromNum,curXp).filter(L=>!seenLevels.has(L.level));
      if(newly.length===0) break;
      newly.forEach(L=>{
        seenLevels.add(L.level);
        passedLevels.push(L);
        const bonus=LEVEL_UP_REWARDS?.[L.level]||0;
        if(bonus>0){
          totalBonus+=bonus;
          curXp+=bonus; // 보너스가 다음 레벨 경계를 넘길 수 있으므로 누적
        }
      });
      fromNum=passedLevels[passedLevels.length-1].level;
    }

    if(passedLevels.length===0) return;

    // 도달한 최고 레벨을 즉시 기록 → 이후 중복 호출은 이 기준선에 막힌다 (팝업보다 먼저 갱신)
    const topLevelNum=passedLevels[passedLevels.length-1].level;
    setLastLevelByChild(prev=>({...prev,[cid]:Math.max(Number(prev?.[cid]??0),topLevelNum)}));

    if(totalBonus>0){
      setScoreData(prev=>{
        const cur=prev[cid]||{xp:0,coin:0,history:[]};
        return {...prev,[cid]:{
          ...cur,
          xp:Math.max(0,Number(cur.xp??cur.total??0)+totalBonus),
          coin:addCoinKeepDebt(cur.coin??cur.balance??cur.total??0,totalBonus),
          history:[...(cur.history||[]),{id:newId(),point:totalBonus,xp:totalBonus,coin:totalBonus,date:TODAY,type:"level_bonus",memo:`레벨업 보너스 합계 (Lv.${topLevelNum} 도달)`}]
        }};
      });
    }

    // 통과한 각 레벨마다 팝업 (낮은 레벨 → 높은 레벨 순)
    const _g=children.find(c=>c.id===cid)?.gender;
    const baselineLevelObj=DEFAULT_LEVELS.find(L=>L.level===baselineNum)||DEFAULT_LEVELS[0];
    let prevName=levelView(baselineLevelObj,kidSkin,_g).name;
    passedLevels.forEach(L=>{
      const LV=levelView(L,kidSkin,_g);
      const bonus=LEVEL_UP_REWARDS?.[L.level]||0;
      // 진화 단계 상승 감지(탐험·베이커리 공통) → 팝업에 '이전 → 진화' 비교 일러스트 + '진화' 타이틀
      const _evoUp=L.level>1&&ADV_CHAR_STAGE_OF(L.level)>ADV_CHAR_STAGE_OF(L.level-1);
      const _IMGSET=(kidSkin==="cute"?BAKERY_CHAR_IMG:ADV_CHAR_IMG)[_g==="girl"?"girl":"boy"];
      const _charImg=_evoUp?_IMGSET[ADV_CHAR_STAGE_OF(L.level)]:null;
      const _charImgPrev=_evoUp?_IMGSET[ADV_CHAR_STAGE_OF(L.level-1)]:null;
      const desc=LEVEL_DESCRIPTION[L.level]
        ? LEVEL_DESCRIPTION[L.level]
        : `${prevName}에서 ${LV.name}으로 성장했어요!`;
      const baseReward0=bonus>0?`${_evoUp?"":"🎁 레벨업 보너스\n"}${TM.xpEmoji} +${bonus}${TM.xpUnit} · ${TM.coinEmoji} +${bonus} ${TM.coin}`:"새로운 레벨 달성!";
      /* [사용자 요청 2026-12-11] 진화 팝업 → 진화 장비 선물 팝업이 이어지게: 'N단계 진화!' + 선물 안내 + [선물 받기 🎁] */
      const _evoStage=_evoUp?ADV_CHAR_STAGE_OF(L.level):null;
      const _hasGift=_evoUp&&!!growthStageOfLevel(L.level);
      const baseReward=_hasGift?`${baseReward0}\n🎁 ${_evoStage}단계 진화 선물이 도착했어요!`:baseReward0;
      showGameEvent({
        type:"level",
        emoji:LV.emoji||"🎉",
        title:_evoUp?`${_evoStage}단계 진화!`:"레벨업!",
        ...(_hasGift?{buttonLabel:"선물 받기 🎁"}:{}),
        charImg:_charImg,
        charImgPrev:_charImgPrev,
        name:`Lv.${LV.level} ${LV.name}`,
        desc,
        reward:baseReward
      });
      prevName=LV.name;
    });
  };

  /* [버그 수정 2026-08-15] scoreData(state) 대신 scoreRef(동기 거울)에서 읽는다.
     구매 버튼을 연타하면 두 번 다 차감 전 코인을 읽어 '살 수 있다'로 판단했고,
     결과로 200코인 파츠를 2연타하면 코인만 400 빠지고 아이템은 1개였다.
     ref 는 setScoreData 하는 순간 바뀌므로 두 번째 클릭이 차감된 코인을 본다.
     (렌더 중 읽어도 state 와 같거나 한 발 앞선 값이라 화면에는 문제가 없다) */
  const getChildXP=(cid)=>{
    const data=scoreRef.current[cid];
    if(!data) return 0;
    return Number(data.xp??data.total??0);
  };
  const getChildCoin=(cid)=>{
    const data=scoreRef.current[cid];
    if(!data) return 0;
    return Number(data.coin??data.balance??data.total??0);
  };

  const getScoreHistory=(cid)=>scoreData[cid]?.history||[];



  const getCompletedHomeworkCount=(cid)=>{
    let count=0;
    Object.entries(dailyData).forEach(([key,entry])=>{
      if(!key.startsWith(`${cid}-`)) return;
      count+=(entry.homeworks||[]).filter(h=>h.done).length;
    });
    return count;
  };

  const getCompletedQuestCount=(cid)=>{
    let count=0;
    Object.entries(dailyData).forEach(([key,entry])=>{
      if(!key.startsWith(`${cid}-`)) return;
      // 순수 미션(todo)만 카운트 — 숙제는 getCompletedHomeworkCount에서 별도 집계
      count+=(entry.todos||[]).filter(t=>t.done).length;
    });
    return count;
  };

  /* 전체 활동(숙제+미션) 누적 — 미션 계열 업적/상장 진척용.

     [버그 수정 2026-08-15] 일별 데이터를 최근 1년만 보관하게 되면서, 이 값이
     '지금 남아 있는 1년치'만 세게 됐다. 그러면 오래 쓴 아이일수록 숫자가 오히려
     줄어들고, 특히 '미션 700개' 상장은 주5일 하루 2개 쓰는 집에서 1년에 522개까지만
     쌓여 영원히 못 받는 상태가 된다(예전엔 1.4년쯤에 받았다).

     v6_treasure.completedQuestCount 는 미션을 하나 끝낼 때마다 1씩 늘고 절대
     줄지 않는 누적 카운터라 보관 기간의 영향을 받지 않는다. 둘 중 큰 값을 쓴다.
     상장 조건은 원래 '한 번이라도 N개 달성'이라(받은 상장은 earnedTitleIds 로
     영구 유지) 누적값을 쓰는 쪽이 의도에도 맞다. */
  const getTotalActivityCount=(cid)=>Math.max(
    getCompletedHomeworkCount(cid)+getCompletedQuestCount(cid),
    Number(treasureData[cid]?.completedQuestCount||0),
  );

  const getApprovedRewardCount=(cid)=>getChildRewardRequests(cid).filter(r=>r.status==="approved").length;


  const getQuestItemsOnDateForStreak=(cid,date)=>getQuestItemsForDate(cid,date);

  const isQuestSuccessDay=(cid,date)=>{
    const items=getQuestItemsOnDateForStreak(cid,date);
    if(items.length===0) return false;
    if(items.some(item=>item.failed)) return false;
    if(items.some(item=>!item.done)) return false;
    return true;
  };

  /* 날짜별 미션 상태 — { states: {날짜: "ok"|"miss"|"open"}, earliest }
     미션이 있는 날만 담는다(0개인 날은 없음). getQuestItemsForDate 와 같은 기준(지운 학원 제외).
     한 번에 모아 두고 연속 계산·보호권 판단이 같이 쓴다. */
  const buildDayStates=(cid)=>_rm["ds:"+cid]||(_rm["ds:"+cid]=buildDayStatesRaw(cid));   // render 당 한 번 (위 _rm 참고)
  const buildDayStatesRaw=(cid)=>{
    const prefix=`${cid}-`;
    const agg={};   // date → {all:boolean, fail:boolean}
    let earliest=null;
    for(const [key,entry] of Object.entries(dailyData)){
      if(!key.startsWith(prefix)) continue;
      const date=key.slice(-10);
      const academyId=key.slice(prefix.length,key.length-11);
      if(!getAcademyById(cid,academyId)) continue;
      if(String(academyId)!==String(EXTRA_QUEST_ID)&&isVacationDay(cid,academyId,date)) continue;   // 휴원일 학원 미션은 빼고 센다 (B7, getQuestItemsForDate 와 같은 기준)
      const list=[...(entry?.homeworks||[]),...(entry?.todos||[])];
      if(list.length===0) continue;
      if(!earliest||date<earliest) earliest=date;
      const a=agg[date]||(agg[date]={all:true,fail:false});
      for(const it of list){ if(it.failed) a.fail=true; if(!it.done||it.failed) a.all=false; }
    }
    const states={};
    for(const [d,a] of Object.entries(agg)) states[d]=a.all?"ok":(a.fail?"miss":"open");
    return {states,earliest};
  };

  /* 연속 달성 일수 — 오늘부터 하루씩 거슬러 올라가며 센다 (규칙은 data/streakShield.js countStreak).
     [사용자 확정 2026-11-27]
     · 미션이 0개인 날은 건너뛴다(끊지도, +1 하지도 않는다). +1 은 미션이 있는 날 전부 완료했을 때만.
     · 🛡️ 연속 보호권으로 지킨 날도 건너뛴다.
     · 오늘이 아직 진행 중(실패 없이 덜 끝냄)이면 오늘은 건너뛰고 어제까지를 보여 준다.
       (예전엔 오늘을 다 끝내기 전까지 0일로 보였다 — 보호권으로 지킨 기록이 0으로 보이면 안 된다)
     · 그 밖에 못 끝낸 날을 만나면 거기서 멈춘다. */
  /* [사용자 확정 2026-12-04] 아직 기록이 없는 아이는 보호권 2개로 시작 (initialShield) */
  const rawShield=(cid)=>{ const v=(shieldRef.current||{})[cid]; return v===undefined?initialShield():v; };
  const getShield=(cid)=>normShield(rawShield(cid));
  const getQuestStreak=(cid)=>{
    const {states,earliest}=buildDayStates(cid);
    return countStreak(states,earliest,TODAY,getShield(cid).protected,TODAY);
  };

  /* 🛡️ 미리 사 둔 보호권 — [사용자 확정 2026-11-27] 쓰기 전에 팝업으로 물어본다.
     앱을 켤 때·날짜가 바뀔 때·미션이 바뀔 때 아이마다 어제까지 놓친 날을 따져(applyAutoShield)
     지킬 수 있는 날을 pending 에 올리고, pending 마다 '쓸까요?' 팝업을 게임 이벤트 큐에 한 번씩 넣는다.
     답하기 전에 앱을 끄면 다음에 켤 때 다시 묻는다(pending 은 저장된다). */
  const shieldAskedRef=useRef(new Set());   // 이번 실행에서 이미 큐에 넣은 질문 (cid|날짜)
  useEffect(()=>{
    if(!loaded||!shieldData) return;
    const cur=shieldRef.current||{};
    let next=null;
    for(const c of children){
      const {states,earliest}=buildDayStates(c.id);
      const raw=cur[c.id]===undefined?initialShield():cur[c.id];   // 처음 따지는 아이는 기본 2개로 저장
      const r=applyAutoShield(states,earliest,raw,TODAY);
      const before=normShield(raw);
      if(cur[c.id]===undefined||r.next.checkedThrough!==before.checkedThrough||r.asked.length) next={...(next||cur),[c.id]:r.next};
    }
    if(next){ setShieldData(next); return; }   // 저장 뒤 다시 돌면서 아래에서 묻는다
    /* [사용자 확정 2026-12-10] 예전에 올려 둔 질문도 새 조건(연속 4일 이상·하루만 놓침·보유 1개 이상)에
       안 맞으면 묻지 않고 지운다 — 잘 안 쓰던 계정에서 연속 1일짜리 기록에 보호권을 묻던 문제 */
    let drop=null;
    for(const c of children){
      const rec=getShield(c.id); if(!rec.pending.length) continue;
      const {states,earliest}=buildDayStates(c.id);
      const keep=rec.pending.filter(d=>shieldAskOk(states,earliest,rec,d,TODAY));
      if(keep.length!==rec.pending.length) drop={...(drop||cur),[c.id]:{...rawShield(c.id),pending:keep}};
    }
    if(drop){ setShieldData(drop); return; }
    for(const c of children){
      /* [버그 수정 2026-11-28] 샘플 아이는 아무도 미션을 안 하니 이튿날부터 '놓쳤어요' 질문이 생긴다 —
         실제 아이를 보고 있는데 샘플 질문이 뜨지 않게, 샘플을 고른 동안에만 묻는다(질문은 남겨 둔다) */
      if(isSampleChild(c)&&c.id!==childId) continue;
      const rec=getShield(c.id);
      for(const date of rec.pending){
        const key=`${c.id}|${date}`;
        if(shieldAskedRef.current.has(key)) continue;
        shieldAskedRef.current.add(key);
        const {states,earliest}=buildDayStates(c.id);
        const days=countStreak(states,earliest,addDays(date,-1),rec.protected,TODAY);
        const [,mm,dd]=date.split("-").map(Number);
        showGameEvent({type:"shield",emoji:"🛡️",cid:c.id,date,
          title:"연속 보호권을 쓸까요?",
          name:`${children.length>1?c.name+" · ":""}${mm}월 ${dd}일 미션을 놓쳤어요`,
          desc:`보호권을 쓰면 연속 ${days}일 기록이 끊기지 않고 이어져요.\n안 쓰면 연속 기록이 처음부터 다시 시작해요.`,
          reward:`🛡️ 가진 보호권 ${rec.count}개`});
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[loaded,shieldData,children,dailyData,dayStamp,childId]);
  /* 팝업 답 — yes 면 보호권 1개를 써서 그날을 지킨다 */
  const answerShield=(ev,yes)=>{
    if(!ev||!ev.cid||!ev.date||!shieldRef.current) return;
    const {states,earliest}=buildDayStates(ev.cid);
    const r=answerShieldAsk(states,earliest,rawShield(ev.cid),ev.date,yes,TODAY);
    setShieldData(prev=>({...(prev||{}),[ev.cid]:r.next}));
    if(r.used) showToast(`🛡️ 연속 보호권으로 ${r.days}일 기록을 지켰어요!`,2600);
    else if(yes) showToast("가진 보호권이 없어요",2000);
  };

  /* 어제 하루만 놓쳐 끊긴 기록 — 지금 보호권을 사면 살릴 수 있는가 (상점 카드 안내용) */
  const getShieldRescue=(cid)=>{
    const {states,earliest}=buildDayStates(cid);
    return findRecoverableMiss(states,earliest,getShield(cid),TODAY);
  };
  /* 🛡️ 보호권 구매 — 코인 차감 후, 살릴 수 있는 어제가 있으면 바로 그날에 쓴다(applyShieldPurchase) */
  const buyStreakShield=()=>{
    const cid=childId;
    if(!shieldRef.current) return;
    const coin=getChildCoin(cid);
    if(coin<STREAK_SHIELD_PRICE){ showToast(`${TM.coinEmoji} ${TM.coin} ${STREAK_SHIELD_PRICE-coin}개 더 모으면 살 수 있어요`,2200); return; }
    const {states,earliest}=buildDayStates(cid);
    const r=applyShieldPurchase(states,earliest,getShield(cid),TODAY);
    spendCoin(cid,STREAK_SHIELD_PRICE,"🛡️ 연속 보호권 구매");
    setShieldData(prev=>({...(prev||{}),[cid]:r.next}));
    if(r.recovered) showToast(`🛡️ 놓친 하루를 지켰어요! 연속 ${r.recovered.days}일 기록이 이어져요`,3000);
    else showToast("🛡️ 연속 보호권 1개를 챙겼어요!",2200);
  };

  /* 🛡️ 가진 보호권 쓰기 — [사용자 확정 2026-12-04] 어제 하루만 놓쳤을 때 코인 없이 바로 지킨다 */
  const shieldUseBusyRef=useRef(false);   // 연타 방지 — 두 번째 탭이 성공 안내를 '쓸 날이 없어요'로 덮었다 (2026-12-04)
  const useStreakShield=()=>{
    const cid=childId;
    if(!shieldRef.current||shieldUseBusyRef.current) return;
    const {states,earliest}=buildDayStates(cid);
    const r=useOwnedShield(states,earliest,rawShield(cid),TODAY);
    if(!r){ showToast("지금은 보호권을 쓸 날이 없어요",2000); return; }
    shieldUseBusyRef.current=true; setTimeout(()=>{ shieldUseBusyRef.current=false; },800);
    setShieldData(prev=>({...(prev||{}),[cid]:r.next}));
    showToast(`🛡️ 연속 보호권으로 ${r.recovered.days}일 기록을 지켰어요!`,2600);
  };

  const getBestStreak=(cid)=>{
    return Math.max(Number(bestStreakData[cid]||0),Number(getQuestStreak(cid)||0));
  };

  useEffect(()=>{
    if(!loaded||!childId) return;
    const currentStreak=getQuestStreak(childId);
    setBestStreakData(prev=>{
      const best=Number(prev[childId]||0);
      if(currentStreak<=best) return prev;
      return {...prev,[childId]:currentStreak};
    });
  },[loaded,childId,dailyData,shieldData,dayStamp]);

  /* 펫 진화 축하 팝업 — cur 단계에서 target 단계까지, 단계마다 하나씩 큐에 넣는다.
     [사용자 확정 2026-11-27] 여러 단계를 한꺼번에 넘었어도 팝업은 단계마다 하나씩 차례로
     (알→아기 부화 → 아기→다음 → …). 연속 달성 effect 와 개발자 도구가 같이 쓴다. */
  const showPetEvolveEvents=(c,cur,target)=>{
    const who=children.length>1&&c?`${c.name} · `:"";
    for(let st=cur+1; st<=target; st++){
      const from=petView(PET_STAGES[st-1],st-1,kidSkin), to=petView(PET_STAGES[st],st,kidSkin);
      const need=PET_STREAK_STAGES[st-1];
      const nextGoal=nextPetStreakGoal(st);
      const hatch=st===1&&kidSkin!=="cute";   // 알 → 1단계만 '부화'
      showGameEvent({
        type:"title",
        emoji:to.emoji,
        charImg:kidSkin!=="cute"?PET_STAGE_IMG[st]:undefined,
        charImgPrev:kidSkin!=="cute"?PET_STAGE_IMG[st-1]:undefined,
        title:hatch?"부화 성공! 🎉":(kidSkin==="cute"?"펫이 자랐어요!":"펫 진화!"),
        name:to.name,
        desc:`${who}🔥 연속 ${need}일 달성!\n${hatch?"알을 깨고 새로운 동료가 깨어났다! 🐣":to.desc}`,
        reward:`${from.emoji} → ${to.emoji} ${hatch?"펫이 깨어났어요!":(kidSkin==="cute"?"펫이 한 단계 자랐어요!":"펫이 진화했어요!")}`
          +(nextGoal?`\n다음 진화: 연속 ${nextGoal}일`:"\n🏆 최종 진화 완료!"),
      });
    }
  };

  /* ── 개발자: 펫 진화 (DEV_MODE 전용, 2026-11-29) ──
     · 한 단계 / 최종까지 — 저장된 펫 단계를 올리고 그 단계들의 축하 팝업을 띄운다(팝업은 아이 화면에서)
     · 알로 — 펫 단계를 0으로. 연속 기록이 3일 이상이면 연속 달성 규칙에 따라 곧바로 다시 진화한다
       (최고 기록까지 0으로 돌려야 알로 남는다 → 함께 0으로) */
  const devPetTo=(target)=>{
    if(!DEV_MODE) return;
    const cid=childId, c=children.find(x=>x.id===cid);
    const cur=getPetStage(cid);
    const t=Math.max(0,Math.min(PET_STAGES.length-1,target));
    if(t===cur){ showToast(t===PET_STAGES.length-1?"이미 최종 진화예요":"이미 그 단계예요"); return; }
    setPetData(prev=>({...prev,[cid]:t}));
    if(t>cur){ showPetEvolveEvents(c,cur,t); showToast(`🐾 펫 ${t}단계 · 진화 팝업은 아이 화면에서 떠요`,2400); }
    else{ setBestStreakData(prev=>({...prev,[cid]:0})); showToast(`🥚 펫을 알로 · 최고 연속 기록도 0 (지금 연속 ${getQuestStreak(cid)}일)`,2600); }
  };

  /* ── 펫 진화 = 최고 연속 달성 (사용자 확정 2026-11-27) ─────────────────────
     최고 연속 기록(저장된 최고 vs 지금 연속 중 큰 값)으로 펫 단계를 정한다: 3·7·14·30일.
     · 단계는 올라가기만 한다 — 저장된 petData 보다 낮으면 그대로 둔다(상자로 이미 키운 펫도 보호).
     · 새 단계에 오르면 축하 팝업을 게임 이벤트 큐에 넣는다(다른 팝업과 차례로 1개씩).
       여러 단계를 한꺼번에 건너뛰면(예: 업데이트 직후 이미 14일 기록) 단계마다 하나씩 차례로 (showPetEvolveEvents).
     · 판단은 동기 거울(petRef)로 — setPetData 직후 다시 돌아도 같은 진화를 두 번 띄우지 않는다. */
  useEffect(()=>{
    if(!loaded) return;
    for(const c of children){
      const cid=c.id;
      const best=Math.max(Number(bestStreakData[cid]||0),Number(getQuestStreak(cid)||0));
      const target=petStageForStreak(best);
      const cur=getPetStage(cid);
      if(target<=cur) continue;
      setPetData(prev=>{
        const r=Number(prev[cid]??0);
        const base=Number.isFinite(r)?Math.max(0,Math.floor(r)):0;
        return base>=target?prev:{...prev,[cid]:target};
      });
      showPetEvolveEvents(c,cur,target);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[loaded,children,bestStreakData,dailyData,petData,kidSkin,shieldData]);

  /* ── 가방 카드 '소식' — 캐릭터 탭 가방에 1분간만 띄웠다가 원래 레벨 화면으로 (사용자 확정 2026-08-09)
       띄우는 다섯 가지: 레벨업 · 펫 진화 · 보물상자 생김 · 상장 교체 · 연속 달성 최고기록.
       저장하지 않는다(새 키 없음) — 지금 앱을 보고 있는 동안의 알림이라 껐다 켜면 사라지는 게 맞고,
       저장 규칙(CLAUDE.md 8·9)을 건드릴 이유도 없다.
       첫 렌더와 아이 전환 때는 '기준값만' 잡고 넘어간다 — 안 그러면 앱을 켤 때마다 뜬다. */
  const bagSeenRef  = useRef(null);
  const bagTimerRef = useRef(null);
  useEffect(()=>{
    if(!loaded||!childId) return;
    const stage=getPetStage(childId);
    const lv=getChildLevel(childId);
    const snap={cid:childId,pet:stage,box:getTotalTreasureCount(childId),
      title:selectedTitles[childId]||"rookie",streak:getBestStreak(childId),level:lv.level};
    const was=bagSeenRef.current;
    bagSeenRef.current=snap;
    if(!was||was.cid!==childId) return;             // 기준만 잡는다
    let ev=null;
    /* 레벨업이 가장 큰 소식이라 맨 앞에서 잡는다 — 한 번에 여러 개가 겹쳐도(예: 미션을 끝내
       상자도 생기고 레벨도 오른 순간) 레벨업을 보여 준다. 레벨업 팝업과 별개로,
       팝업을 닫은 뒤에도 가방에 1분간 남아 '방금 오른 레벨'을 다시 볼 수 있게 하는 것이다. */
    if(snap.level>was.level){
      const bonus=LEVEL_UP_REWARDS?.[snap.level]||0;
      ev={emoji:lv.emoji||"🎉",title:`레벨 업! Lv.${lv.level}`,
        sub:bonus>0?`${lv.name} · ${TM.coinEmoji} +${bonus}`:lv.name};
    } else if(snap.pet>was.pet){
      const pet=petView(PET_STAGES[stage],stage,kidSkin);
      ev={emoji:pet.emoji||"🐣",img:kidSkin!=="cute"?PET_STAGE_IMG[stage]:null,title:"펫이 진화했어요!",sub:pet.name};
    } else if(snap.box>was.box){
      ev={emoji:TM.boxEmoji,title:`${TM.box}가 생겼어요!`,sub:`${TM.book}에 ${snap.box}개`,box:true};
    } else if(snap.streak>was.streak){
      ev={emoji:"🔥",title:"연속 성공 최고기록!",sub:`${snap.streak}일 연속 성공 중`};
    } else if(snap.title!==was.title){
      const t=getSelectedTitle(childId);
      ev={emoji:t.emoji||"👑",title:"상장을 바꿨어요",sub:t.name};
    }
    /* [점검 2026-08-27 · '안 연 상자' 알림 버그와 같은 갈래]
       상자 소식은 개수를 문구에 담는다("보물창고에 3개"). 그런데 이 소식은 60초 동안
       떠 있고, 상자를 받자마자 열어 보는 게 가장 흔한 행동이라 그 사이에 문구가
       거짓말이 된다. 여기 나오는 값 중 '줄어들 수 있는 것'은 상자 개수뿐이라
       (레벨·펫 단계·최고 연속기록은 내려가지 않고, 상장은 바뀌면 새 소식이 뜬다)
       상자가 줄면 떠 있던 상자 소식을 내린다. */
    if(snap.box<was.box) setBagEvent(p=>(p&&p.box)?null:p);
    if(!ev) return;
    setBagEvent(ev);
    clearTimeout(bagTimerRef.current);
    bagTimerRef.current=setTimeout(()=>setBagEvent(null),60000);
  },[loaded,childId,petData,treasureData,selectedTitles,bestStreakData,dailyData,scoreData,kidSkin]);
  useEffect(()=>()=>clearTimeout(bagTimerRef.current),[]);

  /* ── 안 연 보물상자 다시 알리기 (사용자 요청 2026-08-12) ─────────────────────
     위 '소식'은 상자가 **생긴 순간** 한 번만 뜬다. 그래서 그때 못 보고 지나가면
     상자가 몇 날이고 안 열린 채 남았다. 남아 있는 동안 가방 카드에 한 번씩 다시 띄운다.
     3분마다 25초씩 — 계속 떠 있으면 레벨 화면을 가리므로 '한 번씩'이 맞다.
     진짜 소식(레벨업·펫 진화 등)이 떠 있을 땐 비켜 준다.
     저장하지 않는다 — 위 소식과 같이 지금 보고 있는 동안의 알림이다(새 저장 키 없음). */
  const bagEventRef=useRef(null);
  useEffect(()=>{ bagEventRef.current=bagEvent; },[bagEvent]);
  const boxNudgeRef=useRef(null);
  useEffect(()=>{
    if(!loaded||!childId||appMode!=="child") return;
    const show=(n)=>{
      setBagEvent({emoji:TM.boxEmoji,title:`열지 않은 ${TM.box} ${n}개`,sub:`${TM.book}에서 열어 보세요`,nudge:true});
      clearTimeout(boxNudgeRef.current);
      boxNudgeRef.current=setTimeout(()=>setBagEvent(p=>(p&&p.nudge)?null:p),25000);
    };
    const n0=getTotalTreasureCount(childId);
    /* [버그 수정 2026-08-27 · 사용자 지적 "보물상자가 없는데 열으래"]
       상자를 열면 treasureData 가 바뀌어 이 effect 가 다시 도는데, 그때 cleanup 이
       25초 자동 내림 타이머까지 지워 버렸다. 알림을 내리는 건 그 타이머뿐이라
       '안 연 보물상자 1개'가 화면에 그대로 남았다 — 정작 보물창고는 0개인데.
       그래서 개수가 바뀌면 떠 있는 알림부터 맞춘다: 다 열었으면 내리고,
       남아 있으면 새 개수로 고쳐 다시 건다. */
    if(bagEventRef.current&&bagEventRef.current.nudge){
      if(n0<=0) setBagEvent(null);
      else show(n0);
    }
    if(n0<=0) return;                                       // 상자가 없으면 타이머도 안 건다
    const tick=()=>{
      const n=getTotalTreasureCount(childId);
      if(n<=0) return;
      if(bagEventRef.current) return;                       // 진짜 소식이 떠 있으면 건너뛴다
      show(n);
    };
    const first=setTimeout(tick,15000);                     // 아이 화면에 들어오고 15초쯤 뒤 첫 알림
    const id=setInterval(tick,180000);                      // 그 뒤 3분마다
    return ()=>{ clearTimeout(first); clearInterval(id); clearTimeout(boxNudgeRef.current); };
  },[loaded,childId,appMode,treasureData,kidSkin]);

  /* '오늘 챙길 일'의 결석 칩처럼 다른 곳에서 곧장 학원비·결석·기타로 보내는 길이 있다.
     그때도 하단 '더보기'를 다시 누르면 방금 보던 칸으로 돌아오게 기억해 둔다. */
  useEffect(()=>{ if(isMoreTab(tab)) setMoreTab(tab); },[tab]);
  /* 결석·보충은 달력 탭 아래에 있다 — 'absence' 로 들어오면 그 칸까지 내려 준다 (사용자 확정 2026-11-24) */
  const absSecRef=useRef(null);
  /* 'absence' 로 들어오면(홈 결석·보충 줄 등) 시트를 바로 연다. 캘린더 밖으로 나가면 닫아 둔다 */
  useEffect(()=>{ if(tab==="absence") setAbsMgrOpen(true); else if(tab!=="calendar") setAbsMgrOpen(false); },[tab]);
  /* 닫기 — 'absence' 로 들어왔었다면 캘린더로 돌려보낸다 */
  const closeAbsMgr=()=>{ setAbsMgrOpen(false); if(tab==="absence") setTab("calendar"); };
  /* [버그 점검 2026-11-23] 학원비가 홈 '전체 학원' 아래로 들어왔으니, 홈 날짜를 다른 달로 넘기면
     학원비 칸도 그 달을 보여 준다 (그 안에서 ‹ › 로 따로 넘기는 건 그대로 된다) */
  useEffect(()=>{ const y=Number(String(homeDate).slice(0,4)), m=Number(String(homeDate).slice(5,7)); if(m>=1&&m<=12){ setFeeMonth(m); if(y>2000) setFeeYear(y); } },[homeDate]);

  useEffect(()=>{
    if(!loaded||!childId||appMode!=="child") return;
    const unlocked=getUnlockedTitles(childId);
    const seen=seenTitles[childId]||[];
    const newlyUnlocked=unlocked.find(t=>!seen.includes(t.id)&&t.id!=="rookie");
    if(newlyUnlocked){
      setSeenTitles(prev=>({...prev,[childId]:[...(prev[childId]||[]),newlyUnlocked.id]}));
      setEarnedTitleIds(prev=>{
        const cur=prev[childId]||[];
        if(cur.includes(newlyUnlocked.id)) return prev;
        return {...prev,[childId]:[...cur,newlyUnlocked.id]};
      });
      const tReward=giveTitleReward(childId,newlyUnlocked);
      showGameEvent({type:"title",cert:true,emoji:newlyUnlocked.emoji||"🏆",title:"상장을 받았어요!",name:newlyUnlocked.name,desc:newlyUnlocked.award||newlyUnlocked.condition||"새로운 상장을 받았어요!",rarity:newlyUnlocked.rarity||"common",reward:`${TM.xpEmoji} +${tReward.xp}${TM.xpUnit} · ${TM.coinEmoji} +${tReward.coin} ${TM.coin}`});
    }
  },[scoreData,dailyData,rewardRequests,selectedTitles,specialTitles,childId,loaded,appMode]);

  // 이벤트 큐 처리 - 하나씩 순서대로 표시
  /* [버그 수정 2026-08-16] 보물상자를 열면 코인 팝업(결과 모달)이 뜨는데, 그때 진화 팝업이
     같이 만들어져 코인 팝업 뒤에 숨어 있었다(코인 팝업 z9999 / 진화 팝업 z3000).
     사용자에겐 진화 팝업이 아예 안 나온 것처럼 보인다.
     → 상자 연출·결과가 떠 있는 동안은 큐를 잡아 둔다. 코인 팝업에서 '확인'을 눌러
       결과 모달이 닫히면 이 effect 가 다시 돌아 진화 팝업이 이어서 뜬다. */
  useEffect(()=>{
    if(eventModal) return;
    if(moodOpen||mindOpen||reportOpen) return;   // 감정 스티커가 떠 있는 동안은 다음 팝업을 잡아 둔다 (같은 높이라 겹친다)
    if(openingTreasure||treasureModal) return;
    /* [버그 수정 2026-11-28] 아이 첫 안내(코치마크, z9998) 위로 상장·레벨업 팝업(z10000)이 덮여
       안내의 '다음' 버튼을 누를 수 없었다 → 안내가 끝날 때까지 큐를 잡아 둔다 */
    /* 팝업은 아이 화면에서만 그린다 — 엄마용 화면에 있는 동안 꺼내 두면 아이 화면을 여는 순간 안내 위로 바로 뜬다 */
    if(appMode!=="child"||showKidCoachmark||guideHold) return;
    if(eventQueue.length===0) return;
    /* [사용자 요청 2026-12-11] 진화 팝업이 먼저, 진화 장비 선물 팝업이 그 뒤 — 큐 맨 앞이 장비 선물이고
       뒤에 레벨업(진화) 팝업이 있으면 그것부터 꺼낸다 */
    let pick=0;
    if(eventQueue[0].type==="gear"){ const li=eventQueue.findIndex(e=>e.type==="level"); if(li>0) pick=li; }
    const nextEvent=eventQueue[pick];
    setEventModal(nextEvent);
    if(appMode==="child"&&(nextEvent.type==="level"||nextEvent.type==="title")) playSfx("levelUp");   // 레벨업·상장 팡파르
    setEventQueue(prev=>prev.filter(e=>e.id!==nextEvent.id));
  },[eventQueue,eventModal,openingTreasure,treasureModal,showKidCoachmark,appMode,guideHold,moodOpen,mindOpen,reportOpen]);

  /* ── 오늘 하루 감정·난이도 스티커 (사용자 확정 2026-12-12, data/dayMood.js) ──────────
     아이 화면에서 오늘 미션이 '덜 끝남 → 모두 끝남'으로 바뀐 순간, 오늘 기록이 없으면 하루 한 번 묻는다.
     · 앱을 켤 때·아이를 바꿀 때 처음 본 상태는 '바뀐 순간'이 아니라 묻지 않는다(이미 다 끝낸 날 앱을 다시 열어도 안 뜸).
     · 체크를 풀었다 다시 끝내도 오늘 기록(고름·건너뛰기)이 있으면 다시 묻지 않는다.
     · 레벨업·상자·상장 같은 축하 팝업과 '띠링'이 모두 닫힌 뒤 잠깐(DAY_MOOD_DELAY_MS) 기다렸다 띄운다.
     · 아이 첫 안내(샘플 아이 체험) 중에는 묻지 않는다. */
  const moodPrevRef=useRef({});
  /* [버그 수정 2026-12-13] 판정은 effect 안에서 한다 — 렌더 본문에서 부르면 아래쪽에 선언된
     isVacationDay 보다 먼저 실행돼 학원 미션이 있는 아이에서 화면이 멈췄다(TDZ). */
  useEffect(()=>{
    if(!loaded||!childId||!dayMood) return;
    const todayAllDone=buildDayStatesRaw(childId).states[TODAY]==="ok";
    const k=`${childId}|${TODAY}`;
    const prev=moodPrevRef.current[k];
    moodPrevRef.current[k]=todayAllDone;
    if(!todayAllDone){ if(moodAsk&&moodAsk.cid===childId) setMoodAsk(null); return; }
    if(prev!==false) return;
    if(appMode!=="child"||kidTour||showKidCoachmark) return;
    if((dayMood[childId]||{})[TODAY]) return;
    setMoodAsk({cid:childId,date:TODAY});
  },[dailyData,vacations,academies,childId,loaded,dayMood,appMode]);
  useEffect(()=>{
    if(!moodAsk||moodOpen||mindOpen||reportOpen) return;
    if(moodAsk.cid!==childId||moodAsk.date!==TODAY){ setMoodAsk(null); return; }
    if(appMode!=="child"||eventModal||eventQueue.length>0||openingTreasure||treasureModal
      ||showKidCoachmark||guideHold||kidTour||charCheer||questResultModal) return;
    const t=setTimeout(()=>{ setMoodOpen(moodAsk); setMoodAsk(null); },DAY_MOOD_DELAY_MS);
    return ()=>clearTimeout(t);
  },[moodAsk,moodOpen,mindOpen,reportOpen,childId,appMode,eventModal,eventQueue,openingTreasure,treasureModal,showKidCoachmark,guideHold,kidTour,charCheer,questResultModal]);
  /* ── 🌱 마음 충전소 · 📊 일요일 저녁 주간 리포트 (브랜딩 3단계 2026-12-13, data/weeklyReport.js) ──
     아이 화면에서 다른 팝업(투어·축하·상자·감정 스티커)이 모두 닫혀 있을 때만, 하루(리포트는 한 주) 한 번.
     마음 충전소가 먼저, 리포트는 그다음. */
  const kidPopupBusy=appMode!=="child"||!!(kidTour||showKidCoachmark||guideHold||eventModal||eventQueue.length>0
    ||openingTreasure||treasureModal||moodOpen||moodAsk||mindOpen||reportOpen||charCheer||questResultModal);
  useEffect(()=>{
    if(!loaded||!childId||!mindSeen||!reportSeen||kidPopupBusy) return;
    const cid=childId;
    let next=null;
    if(mindSeen[cid]!==TODAY&&needMindCharge(getDayDoneCounts(cid),TODAY)) next="mind";
    else{
      const now=new Date();
      if(now.getDay()===REPORT_AUTO_DAY&&now.getHours()>=REPORT_AUTO_HOUR&&!(reportSeen[cid]&&reportSeen[cid]>=weekMonday(TODAY))) next="report";
    }
    if(!next) return;
    const t=setTimeout(()=>{
      if(next==="mind") setMindOpen({cid,date:TODAY,line:pickMindLine(cid,TODAY)});
      else{ setReportOpen({cid,auto:true}); setReportSeen(p=>({...(p||{}),[cid]:TODAY})); }
    },POPUP_DELAY_MS);
    return ()=>clearTimeout(t);
  },[loaded,childId,mindSeen,reportSeen,kidPopupBusy,dailyData]);
  const getWeeklyReport=(cid)=>computeWeeklyReport({ today:TODAY, dayCounts:getDayDoneCounts(cid),
    history:scoreData[cid]?.history||[], moods:(dayMood||{})[cid]||{} });
  const saveDayMood=(cid,date,val)=>setDayMood(prev=>{ const p=prev||{}; return {...p,[cid]:{...(p[cid]||{}),[date]:val}}; });

  // 첫 미션 안내창은 제거됨 (사탕 구매 유도 팝업 미사용)
  useEffect(()=>{
    if(!firstTipPending) return;
    // 더 이상 팝업을 띄우지 않고, 1회성 플래그만 정리한다.
    setFirstTipPending(false);
    setFirstTipSeen(true);
    save("v6_first_mission_tip_seen","1");
  },[firstTipPending]);

  const getChildLevel=(cid)=>{
    const score=getChildXP(cid);
    const lv=[...DEFAULT_LEVELS].sort((a,b)=>b.minScore-a.minScore).find(lv=>score>=lv.minScore)||DEFAULT_LEVELS[0];
    return levelView(lv,kidSkin,children.find(c=>c.id===cid)?.gender);
  };
  const getNextLevel=(cid)=>{
    const score=getChildXP(cid);
    const lv=[...DEFAULT_LEVELS].sort((a,b)=>a.minScore-b.minScore).find(lv=>score<lv.minScore)||null;
    return levelView(lv,kidSkin,children.find(c=>c.id===cid)?.gender);
  };

  /* 판단용 조회는 동기 거울에서 (연타·연속 갱신 안전) */

  const getCharacterEvolution=(cid)=>{
    const level=getChildLevel(cid).level;
    if(kidSkin==="cute"){
      // 베이커리 전용 구간: 1-6 / 7-11 / 12-16 / 17~
      const bIdx=[...BAKERY_EVOLUTIONS].map((e,i)=>({...e,i})).reverse().find(e=>level>=e.minLevel)?.i ?? 0;
      // 탐험 성장체 객체(badge 등) 위에 베이커리 외형을 덮어씌움
      const baseEvo=CHARACTER_EVOLUTIONS[Math.min(bIdx,CHARACTER_EVOLUTIONS.length-1)];
      return evoView(baseEvo,bIdx,kidSkin);
    }
    const evo=[...CHARACTER_EVOLUTIONS].sort((a,b)=>b.minLevel-a.minLevel).find(e=>level>=e.minLevel)||CHARACTER_EVOLUTIONS[0];
    const idx=CHARACTER_EVOLUTIONS.findIndex(e=>e.minLevel===evo.minLevel);
    return evoView(evo,idx<0?0:idx,kidSkin);
  };
  // 최종 성장체(마지막 단계) 도달 여부 — 캐릭터 스킨 잠금 해제 기준
  // 펫 최종 진화(마지막 단계) 도달 여부 — 펫 스킨 잠금 해제 기준
  /* ── 반복 미션 ────────────────────────────────────────────────────────
     자주 쓰는 미션을 저장해 두고, 미션 추가 팝업에서 눌러 바로 넣는다.
     규칙(빈 글자·중복·최대 개수·점수 다듬기)은 data/repeatMissions.js 가 갖는다. */
  const getRepeatMissions=(cid)=>getRepeatList(repeatMissions,cid);
  const addRepeat=({text,point,kind,academyId})=>{
    const r=addRepeatMission(repeatMissions,childId,{id:newId(),text,point,kind,academyId},DEFAULT_HOMEWORK_SCORE);
    if(!r.ok){
      showToast(r.reason==="duplicate"?"같은 반복 미션이 이미 있어요"
               :r.reason==="full"?`반복 미션은 ${REPEAT_MISSION_MAX}개까지예요`:"내용을 입력해 주세요");
      return;
    }
    setRepeatMissions(r.next); showToast("반복 미션에 저장했어요 ✨");
  };
  const editRepeat=(id,patch)=>{
    const r=editRepeatMission(repeatMissions,childId,id,patch,DEFAULT_HOMEWORK_SCORE);
    if(!r.ok){ showToast(r.reason==="duplicate"?"같은 반복 미션이 이미 있어요":"내용을 입력해 주세요"); return; }
    setRepeatMissions(r.next);
  };
  const removeRepeat=(id)=>setRepeatMissions(removeRepeatMission(repeatMissions,childId,id));
  /* 반복 미션 시트의 '추가' — 지금 보는 날짜(rewardDate) 기준으로 바로 넣는다.
     학원이 달린 숙제면 그 학원 칸에, 그 외(학원 없는 숙제·할 일)는 일반 미션 칸에 넣는다. */
  const quickAddRepeat=(item)=>{
    const targetAcId=(item.kind==="hw"&&item.academyId)?item.academyId:EXTRA_QUEST_ID;
    const isExtraTarget=String(targetAcId)===String(EXTRA_QUEST_ID);
    const entry=getDailyEntry(childId,targetAcId,rewardDate);
    const r=applyRepeatToEntry(entry,{...item,point:DEFAULT_HOMEWORK_SCORE},{id:newId(),isExtra:isExtraTarget});
    if(!r.ok){ showToast("이미 오늘 미션에 있어요"); return; }
    /* [사용자 확정 2026-11-23] 점수 10점 고정 — 예전 반복 미션의 다른 점수는 코인으로만 이어 준다 */
    const oldPt=Number(item.point)||DEFAULT_HOMEWORK_SCORE;
    if(oldPt!==DEFAULT_HOMEWORK_SCORE){ const k=r.kind==="hw"?"homeworks":"todos"; const L=r.next[k]||[]; const last=L[L.length-1]; if(last) r.next={...r.next,[k]:[...L.slice(0,-1),{...last,coin:questCoin(oldPt)}]}; }
    setDailyEntry(childId,targetAcId,rewardDate,r.next);
    showToast(`${item.text} 추가! ${r.kind==="hw"?"📘":"✅"}`);
  };

  const isMaxPet=(cid)=>getPetStage(cid)>=PET_STAGES.length-1;

  // 예전 이름('가고싶은 여행지')으로 들어온 요청도 보여 줄 때만 고친 이름으로 (저장 값은 그대로, 2026-11-26)
  const getChildRewardRequests=(cid)=>fixRewardTitles(rewardReqRef.current[cid]||[]);
  const hasPendingRewardRequest=(cid,rewardId)=>getChildRewardRequests(cid).some(r=>r.rewardId===rewardId&&r.status==="pending");

  const requestReward=(reward)=>{
    const coin=getChildCoin(childId);
    if(coin<reward.point){ showToast(`보유 ${TM.coin}이 부족해요 ${TM.coinEmoji}`); return; }
    if(hasPendingRewardRequest(childId,reward.id)){ showToast("이미 요청한 보상이에요"); return; }
    // 요청과 동시에 코인 차감 (엄마 승인 전이라도 미리 빠짐 → 거절 시 환불)
    spendCoin(childId,reward.point,`${reward.title} 구매 요청`);
    const newRequest={id:newId(),rewardId:reward.id,title:reward.title,point:reward.point,emoji:reward.emoji,status:"pending",requestedAt:new Date().toISOString()};
    setRewardRequests(prev=>({...prev,[childId]:[...(prev[childId]||[]),newRequest]}));
    showToast("구매 요청을 보냈어요 🛒");
  };
  const approveRewardRequest=(requestId)=>{
    const request=getChildRewardRequests(childId).find(r=>r.id===requestId);
    if(!request||request.status!=="pending") return;   // [버그 수정 2026-11-24] 연타로 같은 요청을 두 번 승인하지 않게
    // 코인은 요청 시 이미 차감됨 → 승인은 상태만 변경
    setRewardRequests(prev=>({...prev,[childId]:(prev[childId]||[]).map(r=>r.id===requestId?{...r,status:"approved",approvedAt:new Date().toISOString()}:r)}));
    /* [사용자 확정 2026-08-11] '구매 승인 완료!'만으로는 무엇을 승인했는지 안 남는다 →
       무엇을·얼마에 승인했는지 함께 알린다. (코인은 요청 시 이미 빠져 있으므로
       '차감했어요'가 아니라 '사용'이라고 쓴다 — 지금 빠지는 것처럼 읽히면 안 된다) */
    showToast(`'${request.title}' 승인 · ${Number(request.point||0).toLocaleString()}${TM.coin} 사용`, 2200);   // '30코인 사용' 표기 통일 (2026-11-26)
  };
  const rejectRewardRequest=(requestId)=>{
    const request=getChildRewardRequests(childId).find(r=>r.id===requestId);
    if(!request) return;
    // 거절 시 요청할 때 미리 빠진 코인을 환불 (대기 상태였던 건만)
    if(request.status==="pending") refundCoin(childId,request.point,`${request.title} 구매 거절 환불`);
    setRewardRequests(prev=>({...prev,[childId]:(prev[childId]||[]).map(r=>r.id===requestId?{...r,status:"rejected",rejectedAt:new Date().toISOString()}:r)}));
    showToast(`요청을 거절했어요 (${Number(request.point||0).toLocaleString()}${TM.coin} 돌려줬어요)`);
  };
  const openEditReward=(reward)=>{
    setEditingRewardId(reward.id);
    setRewardForm({title:reward.title,point:reward.point,emoji:reward.emoji||"🎁",grade:reward.grade||"common"});
    setShowRewardModal(true);
  };
  const addRewardItem=()=>{
    if(rewardSavingRef.current) return;   // [2026-12-04] 연타로 같은 보상이 여러 개 생기지 않게
    if(!rewardForm.title.trim()){ showToast("보상 이름을 입력해 주세요"); return; }
    // 필요 코인은 REWARD_POINT_MIN 이상 — 음수는 '사면 코인이 늘어나는', 0은 '공짜' 보상이 된다 (사용자 확정 2026-12-04)
    if(!(Number(rewardForm.point||0)>=REWARD_POINT_MIN)){ showToast(`필요 ${TM.coin}은 ${REWARD_POINT_MIN} 이상으로 넣어 주세요`); return; }
    const nm=rewardForm.title.trim();
    if(getChildRewards().some(r=>r.id!==editingRewardId&&String(r.title).trim()===nm)){ showToast("이미 있는 보상이에요"); return; }
    rewardSavingRef.current=true; setTimeout(()=>{ rewardSavingRef.current=false; },600);
    const rewardPayload={title:nm,point:Number(rewardForm.point||0),emoji:rewardForm.emoji||"🎁",grade:rewardForm.grade||"common"};
    if(editingRewardId){
      setRewardData(prev=>({...prev,[childId]:getChildRewards().map(r=>r.id===editingRewardId?{...r,...rewardPayload}:r)}));
      showToast("보상이 수정됐어요 ✏️");
    } else {
      setRewardData(prev=>({...prev,[childId]:[...getChildRewards(),{id:newId(),...rewardPayload}]}));
      showToast("보상이 추가됐어요 🎁");
    }
    setRewardForm({title:"",point:300,emoji:"🎁",grade:"common"});
    setEditingRewardId(null);
    setShowRewardModal(false);
  };
  const rewardSavingRef=useRef(false);
  const askDeleteReward=(rewardId)=>{ const r=getChildRewards().find(x=>x.id===rewardId); if(r) setPendingRewardDel(r); };
  const deleteReward=(rewardId)=>{
    setRewardData(prev=>({...prev,[childId]:getChildRewards().filter(r=>r.id!==rewardId)}));
    showToast("보상이 삭제됐어요");
  };

  /* coinPoint 를 따로 주면 코인만 다른 값으로 넣는다 (안 주면 예전처럼 XP와 같은 값).
     [사용자 확정 2026-08-27] 미션 코인을 올리면서 레벨 속도는 그대로 두려고 나눴다 —
     예전엔 xp 와 coin 에 같은 p 를 넣어 둘을 따로 조절할 수 없었다. */
  const addChildScore=(cid,point,memo="",type="quest",coinPoint=null)=>{
    const p=Number(point||0);
    const c=coinPoint==null?p:Number(coinPoint||0);
    let capturedBefore=null;
    let capturedAfter=null;
    setScoreData(prev=>{
      const cur=prev[cid]||{xp:0,coin:0,history:[]};
      const curXp=Number(cur.xp??cur.total??0);
      capturedBefore=curXp;
      capturedAfter=Math.max(0,curXp+p);
      return {...prev,[cid]:{
        ...cur,
        xp:Math.max(0,curXp+p),
        coin:addCoinKeepDebt(cur.coin??cur.balance??cur.total??0,c),
        history:[...(cur.history||[]),{id:newId(),point:p,xp:p,coin:c,date:TODAY,type,memo,doneAt:Date.now()}]   // [2026-12-12] doneAt = 완료 시각 (주간 리포트용)
      }};
    });
    // 상태 반영 후, 캡처한 정확한 before/after로 레벨업 판정
    if(p>0){
      setTimeout(()=>{
        if(capturedBefore!==null&&capturedAfter!==null){
          checkLevelUp(cid,capturedBefore,capturedAfter);
        }
      },50);
    }
  };

  /* [사용자 확정 2026-12-03 · B17] 미션 체크를 풀 때 — 방금(5분 안) 같은 미션으로 받은 기록이 있으면
     '−' 줄을 새로 쌓지 않고 그 '+' 줄을 지운다. 연타하면 점수 기록에 +10/−10 이 줄줄이 남았다.
     점수·코인 계산은 예전 '−' 기록과 똑같다(0 아래로는 안 내려간다). 오래된 것은 예전처럼 '−' 줄로 남긴다. */
  const UNDO_MERGE_MS=5*60*1000;
  const undoQuestReward=(cid,point,type,memo,coinV)=>{
    const p=Number(point||0), c=Number(coinV||0);
    setScoreData(prev=>{
      const cur=prev[cid]||{xp:0,coin:0,history:[]};
      const hist=cur.history||[];
      const now=Date.now();
      let idx=-1;
      for(let i=hist.length-1;i>=0;i--){
        const e=hist[i];
        if(now-Number(e.id||0)>UNDO_MERGE_MS) break;
        if(e.type===type&&e.memo===memo&&e.date===TODAY&&Number(e.xp??e.point)===p&&Number(e.coin)===c){ idx=i; break; }
      }
      const curXp=Number(cur.xp??cur.total??0);
      const curCoin=Number(cur.coin??cur.balance??cur.total??0);
      const history=idx>=0?hist.filter((_,i)=>i!==idx):[...hist,{id:newId(),point:-p,xp:-p,coin:-c,date:TODAY,type,memo}];
      return {...prev,[cid]:{...cur,xp:Math.max(0,curXp-p),coin:curCoin-c,history}};   // 코인은 마이너스까지 (위 addCoinKeepDebt 주석)
    });
  };

  const spendChildScore=(cid,amount,memo="보상샵 구매 승인")=>{
    setScoreData(prev=>{
      const cur=prev[cid]||{xp:0,coin:0,history:[]};
      /* [버그 수정 2026-08-27] 쓰는 값은 절대 음수가 될 수 없다.
         엄마용 '보상 추가'의 필요 코인 칸에 하한이 없어서 -100 짜리 보상을 만들 수 있었고
         (숫자 칸이라 마이너스가 그대로 들어간다), 아이가 그걸 '받을래요' 하면
         coin - (-100) 이 되어 코인이 오히려 100 늘었다. 승인만 받으면 몇 번이든
         반복돼 무한 코인이 된다. 입력 쪽도 막았지만(addRewardItem·min=0),
         이미 저장돼 있는 이상한 값까지 여기서 한 번 더 걸러 준다. */
      const cost=Math.max(0,Number(amount||0));
      return {...prev,[cid]:{
        ...cur,
        xp:Number(cur.xp??cur.total??0),
        coin:addCoinKeepDebt(cur.coin??cur.balance??cur.total??0,-cost),
        history:[...(cur.history||[]),{id:newId(),point:-cost,xp:0,coin:-cost,date:TODAY,type:"reward",memo}]
      }};
    });
  };

  // addReward = XP/코인 지급 (미션/보물상자용)
  /* [사용자 확정 2026-08-11] 기록 목록에 '미션 클리어'만 줄줄이 찍혀 무엇을 했는지 안 남았다 →
     미션 이름을 memo 로 함께 넘긴다. (기존 기록은 memo 가 없으므로 예전처럼 '미션 클리어'로 보인다) */
  const addReward=(cid,point,reason="quest",memo="",coin=null)=>addChildScore(cid,point,memo,reason,coin==null?questCoin(point):coin);
  /* [사용자 확정 2026-11-22] 미션마다 코인을 따로 정할 수 있다(item.coin). 없으면 예전처럼 점수×배율 */
  const itemCoin=(it)=>{ const c=Number(it&&it.coin); return it&&it.coin!=null&&it.coin!==""&&Number.isFinite(c)?Math.max(0,Math.round(c)):questCoin((it&&it.point)||DEFAULT_HOMEWORK_SCORE); };
  // spendCoin = 코인만 차감 (구매용)
  const spendCoin=(cid,amount,memo="")=>spendChildScore(cid,amount,memo);
  // refundCoin = 코인만 환불 (구매 거절 시 되돌려줌, XP·레벨 영향 없음)
  const refundCoin=(cid,amount,memo="구매 거절 환불")=>{
    // 돌려주는 값도 음수 불가 — 음수면 환불이 오히려 코인을 빼앗는다 (위 spendChildScore 주석 참고)
    const back=Math.max(0,Number(amount||0));
    setScoreData(prev=>{
      const cur=prev[cid]||{xp:0,coin:0,history:[]};
      return {...prev,[cid]:{
        ...cur,
        xp:Number(cur.xp??cur.total??0),
        coin:addCoinKeepDebt(cur.coin??cur.balance??cur.total??0,back),
        history:[...(cur.history||[]),{id:newId(),point:back,xp:0,coin:back,date:TODAY,type:"reward",memo}]
      }};
    });
  };
  /* ── 은행 (정기예금) ──────────────────────────────────────────────
     [사용자 확정 2026-11-20] 지갑 코인을 맡기고, 만기에 원금+이자를 찾는다. 중간에 찾으면 원금만.
     지갑 코인은 기존 scoreData 그대로 쓰고(XP·레벨은 안 건드린다), 맡긴 내역만 새 키 v6_bank 에 둔다.
     코인이 오간 기록은 코인 기록에 bank_in / bank_out / bank_interest 로 남긴다. */
  const moveBankCoin=(cid,delta,type,memo)=>{
    setScoreData(prev=>{
      const cur=prev[cid]||{xp:0,coin:0,history:[]};
      return {...prev,[cid]:{
        ...cur,
        xp:Number(cur.xp??cur.total??0),
        coin:addCoinKeepDebt(cur.coin??cur.balance??cur.total??0,delta),
        history:[...(cur.history||[]),{id:newId(),point:delta,xp:0,coin:delta,date:TODAY,type,memo}]
      }};
    });
  };
  /* 은행이 본 가장 늦은 날짜 — 휴대폰 날짜를 되돌린 걸 알아채는 기준 (data/bank.js bankClockBack) */
  const touchBankDate=(b)=>(!b.lastSeen||TODAY>b.lastSeen)?TODAY:b.lastSeen;
  const bankDeposit=(cid,productId,amount)=>{
    const bank=getChildBank(bankRef.current,cid);
    const a=Math.floor(Number(amount)||0);
    const p=getBankProduct(productId);
    if(bankClockBack(bank,TODAY)){ showToast("휴대폰 날짜를 확인해 주세요"); return; }
    if(bank.deposits.length>=BANK_MAX_SLOTS){ showToast(`저축은 ${BANK_MAX_SLOTS}개까지 할 수 있어요`); return; }
    if(a<BANK_MIN_AMOUNT||a>BANK_MAX_AMOUNT){ showToast(`${BANK_MIN_AMOUNT}~${BANK_MAX_AMOUNT} ${TM.coin}까지 저축할 수 있어요`); return; }
    if(a>getChildCoin(cid)){ showToast(`${josa(TM.coin,"이가")} 모자라요`); return; }
    const dep={id:newId(),product:p.id,amount:a,start:TODAY,due:bankAddDays(TODAY,p.days),days:p.days,rate:p.rate};
    moveBankCoin(cid,-a,"bank_in",`${p.emoji} ${p.name}에 맡김 (${p.days}일)`);
    setBankData(prev=>{
      const b=getChildBank(prev,cid);
      return {...prev,[cid]:{deposits:[...b.deposits,dep],lastSeen:touchBankDate(b)}};
    });
    playSfx("coinIn");
    showToast(`🏦 ${a.toLocaleString()} ${josa(TM.coin,"을를")} 저축했어요! ${p.days}일 뒤 이자 +${bankInterest(a,p.id)}`,2200);
  };
  /* early=true 면 원금만. 만기 전이거나 날짜가 이상하면(되돌림) early 가 아니어도 원금만 준다 */
  const bankWithdraw=(cid,depId,early)=>{
    const bank=getChildBank(bankRef.current,cid);
    const dep=bank.deposits.find(d=>d.id===depId);
    if(!dep) return;
    const p=getBankProduct(dep.product);
    const ok=!early && TODAY>=dep.due && TODAY>=dep.start && !bankClockBack(bank,TODAY);
    const interest=ok?depositInterest(dep):0;
    setBankData(prev=>{
      const b=getChildBank(prev,cid);
      if(!b.deposits.some(d=>d.id===depId)) return prev;   // 두 번 눌러도 한 번만
      return {...prev,[cid]:{deposits:b.deposits.filter(d=>d.id!==depId),lastSeen:touchBankDate(b)}};
    });
    moveBankCoin(cid,Number(dep.amount),"bank_out",`${p.emoji} ${p.name} 찾기${ok?"":" (이자 없음)"}`);
    if(interest>0){
      moveBankCoin(cid,interest,"bank_interest",`${p.emoji} ${p.name} 이자 (${Math.round(p.rate*100)}%)`);
      playSfx("bankPayout");
      showToast(`🎉 이자 +${interest}! ${(Number(dep.amount)+interest).toLocaleString()} ${josa(TM.coin,"을를")} 꺼냈어요`,2400);
    } else {
      playSfx("coinIn");
      showToast(`${Number(dep.amount).toLocaleString()} ${josa(TM.coin,"을를")} 꺼냈어요`);
    }
  };
  // 은행을 열면 오늘 날짜를 기억해 둔다 (날짜 되돌림 감지 기준)
  useEffect(()=>{
    if(!openBank||!childId) return;
    setBankData(prev=>{
      const b=getChildBank(prev,childId);
      const t=touchBankDate(b);
      return t===b.lastSeen?prev:{...prev,[childId]:{...b,lastSeen:t}};
    });
  },[openBank,childId]);

  // 준비물 챙김 체크 토글 (탐험 카드 ✅/⬜ 칩) — 보상 없이 챙김 표시만
  const toggleSupplyChecked=(cid,academyId,date,name)=>{
    const entry=getDailyEntry(cid,academyId,date);
    const cur=entry.checkedSupplies||[];
    const next=cur.includes(name)?cur.filter(s=>s!==name):[...cur,name];
    setDailyEntry(cid,academyId,date,{...entry,checkedSupplies:next});
  };

  const toggleHomeworkDone=(cid,academyId,date,homeworkId)=>{
    const entry=getDailyEntry(cid,academyId,date);
    const homeworks=entry.homeworks||[];
    const target=homeworks.find(h=>h.id===homeworkId);
    if(!target) return;
    const nextDone=!target.done;
    /* [사용자 확정 2026-12-03 · B5] 미래 날짜 미션은 그날이 되어야 체크된다 — 코인을 미리 받아 쓰고
       나중에 체크를 풀면 코인이 0 아래로 안 내려가 그만큼 공짜가 됐다. 이미 체크된 것을 푸는 건 막지 않는다. */
    if(nextDone&&date>TODAY){ showToast("이 미션은 그날 체크할 수 있어요"); return; }
    const point=target.point||DEFAULT_HOMEWORK_SCORE;
    if(nextDone&&appMode==="child") playCompleteSound(); // 누르는 즉시 소리 (상태 갱신 전)
    const isFirstEver=appMode==="child"&&nextDone&&!firstTipSeen;
    setDailyEntry(cid,academyId,date,{...entry,homeworks:homeworks.map(h=>h.id===homeworkId?{...h,done:nextDone,failed:false}:h)});
    const coinV=itemCoin(target);
    if(nextDone) addReward(cid,point,"homework",target.text,coinV); else undoQuestReward(cid,point,"homework",target.text,coinV);
    if(nextDone){
      if(isFirstEver) setFirstTipPending(true);
      giveTreasureForQuestOnce(
        cid,
        getQuestTreasureKey("homework",academyId,date,homeworkId)
      );
      showQuestResult({type:"clear",xp:point,title:target.text});
      /* [사용자 확정 2026-08-12] 아이 화면은 큰 연출(cheerCharacter)로 +XP·+코인을 보여 주는데
         엄마 화면에는 아무 표시가 없었다 — 체크를 풀 때만 토스트가 떠서 '주는 건 안 보이고
         뺏는 것만 보이는' 상태였다. 엄마 화면에도 같은 모양의 토스트를 띄운다. */
      if(appMode==="child") cheerCharacter(point,coinV);
      else showToast(`체크 완료 +${point}${TM.xpUnit} / +${coinV} ${TM.coin}`);
    } else {
      showToast(`체크 취소 -${point}${TM.xpUnit} / -${coinV} ${TM.coin}`);
    }
  };

  const toggleTodoDone=(cid,academyId,date,todoId)=>{
    const entry=getDailyEntry(cid,academyId,date);
    const todos=entry.todos||[];
    const target=todos.find(t=>t.id===todoId);
    if(!target) return;
    const nextDone=!target.done;
    /* [사용자 확정 2026-12-03 · B5] 미래 날짜 미션은 그날이 되어야 체크된다 — 코인을 미리 받아 쓰고
       나중에 체크를 풀면 코인이 0 아래로 안 내려가 그만큼 공짜가 됐다. 이미 체크된 것을 푸는 건 막지 않는다. */
    if(nextDone&&date>TODAY){ showToast("이 미션은 그날 체크할 수 있어요"); return; }
    const point=target.point||DEFAULT_HOMEWORK_SCORE;
    if(nextDone&&appMode==="child") playCompleteSound(); // 누르는 즉시 소리 (상태 갱신 전)
    const isFirstEver=appMode==="child"&&nextDone&&!firstTipSeen;
    setDailyEntry(cid,academyId,date,{...entry,todos:todos.map(t=>t.id===todoId?{...t,done:nextDone,failed:false}:t)});
    const coinV=itemCoin(target);
    if(nextDone) addReward(cid,point,"todo",target.text,coinV); else undoQuestReward(cid,point,"todo",target.text,coinV);
    if(nextDone){
      if(isFirstEver) setFirstTipPending(true);
      giveTreasureForQuestOnce(
        cid,
        getQuestTreasureKey("todo",academyId,date,todoId)
      );
      showQuestResult({type:"clear",xp:point,title:target.text});
      /* [사용자 확정 2026-08-12] 아이 화면은 큰 연출(cheerCharacter)로 +XP·+코인을 보여 주는데
         엄마 화면에는 아무 표시가 없었다 — 체크를 풀 때만 토스트가 떠서 '주는 건 안 보이고
         뺏는 것만 보이는' 상태였다. 엄마 화면에도 같은 모양의 토스트를 띄운다. */
      if(appMode==="child") cheerCharacter(point,coinV);
      else showToast(`체크 완료 +${point}${TM.xpUnit} / +${coinV} ${TM.coin}`);
    } else {
      showToast(`체크 취소 -${point}${TM.xpUnit} / -${coinV} ${TM.coin}`);
    }
  };

  /* [사용자 확정 2026-12-04] 지난 미션 '미완료' — 켜고 끄는 토글이 아니라 한 번 마감만 한다.
     두 번 눌러도 다시 풀리지 않고(예전엔 '실패 취소'가 됐다), 무엇을 정리했는지 알린다. */
  const markPastFailed=(item)=>{
    const k=item.kind==="homework"?"homeworks":"todos";
    const e=getDailyEntry(childId,item.academyId,item.date), L=e[k]||[];
    const t=L.find(x=>x.id===item.id); if(!t||t.failed||t.done) return;
    setDailyEntry(childId,item.academyId,item.date,{...e,[k]:L.map(x=>x.id===item.id?{...x,done:false,failed:true}:x)});
    showToast(`'${t.text}' 미완료로 정리했어요`);
  };

  

  // 학원 CRUD
  const getNextAcademyColor=()=>{
    const used=(curAc||[]).map(a=>(a.color||"").toUpperCase());
    const unused=PALETTE.find(c=>!used.includes(c.toUpperCase()));
    return unused||PALETTE[(curAc||[]).length%PALETTE.length];
  };
  const openAdd=()=>{ acSavingRef.current=false; setEditTarget(null); setConfirmDelAc(false); setNewAc({...EMPTY_AC,color:getNextAcademyColor(),baseSupplies:[],baseHomeworks:[],kind:"",kindLabel:"",enrolledMonth:TODAY.slice(0,7)}); setSupplyInput(""); setAcSupAlways(true); setAcDaySup([]); setShowAcMore(false); setAcSecFee(false); setAcSecInfo(false); setAcSecMemo(false); setAcSecSup(false); setAcSecShuttle(false); setAcSecEnrolled(false); setAcGuideDaysOk(false); setAcGuideTimeOk(false); setAcMoreOpen(false); setShowAddAcModal(true); };
  /* [사용자 요청 2026-12-31] 날짜 정해 바꾸는 일정 — 수정 창에서 비교할 원래 요일·시간 */
  const schedSig=(a)=>JSON.stringify([[...(a.days||[])].sort(),String(a.time||""),Number(a.duration||0),!!a.useCustomSchedule,
    (a.schedules||[]).map(s=>[s.day,String(s.time||""),Number(s.duration||0)]).sort((x,y)=>String(x[0]).localeCompare(String(y[0])))]);
  const openEdit=(acIn,schedFrom="")=>{
    /* [버그 점검 2027-01-01] 홈·캘린더에서 넘어온 학원은 그날 기준으로 바꿔 읽은 값일 수 있다 — 저장된 원본으로 연다 */
    const ac0=(curAc||[]).find(a=>String(a.id)===String(acIn&&acIn.id))||acIn;
    /* 바뀔 날짜가 이미 지났으면 새 일정을 지금 일정으로 올려서 연다 (저장할 때 반영) */
    const ac=(ac0.nextSchedule&&ac0.nextSchedule.from&&TODAY>=ac0.nextSchedule.from)?(()=>{ const {nextSchedule:_n,...r}=acOnDate(ac0,TODAY); return r; })():ac0;
    /* 종류 없이 등록했던 예전 학원 — 이름 속 낱말로 종류를 되짚어 기본값으로 채운다
       ("청담어학원" → 영어). 못 알아보면 비워 두고 직접 고르게 한다 —
       학원 이름을 종류 자리에 넣어 두면 종류가 아닌 값이 그대로 굳어 버린다. */
    const g=ac.kind?null:guessAcademyKind(ac.name||"");
    const kind=ac.kind || (g?g.key:"");
    const kindLabel=ac.kindLabel || (g?g.label:"");
    acSavingRef.current=false; setEditTarget(ac.id); setConfirmDelAc(false); setNewAc({...ac,kind,kindLabel,enrolledMonth:ac.enrolledMonth||"",baseSupplies:[...(ac.baseSupplies||[])],baseHomeworks:[...(ac.baseHomeworks||[])],schedules:[...(ac.schedules||[])],days:[...(ac.days||[])],_schedFrom:schedFrom,_schedOrig:schedSig(ac)}); setSupplyInput(""); setAcSupAlways(true); setAcDaySup([...(getDailyEntry(childId,ac.id,acSupDateFor(ac)).supplies||[])]); setShowAcMore(!!(ac.fee||ac.teacher||ac.phone||ac.address||ac.shuttleInfo||ac.memo)); /* [사용자 확정 2026-12-07] 추가 정보 다섯 줄은 처음엔 모두 접고, 적힌 내용은 요약으로 보여 준다 */ setAcSecFee(false); setAcSecInfo(false); setAcSecMemo(false); setAcSecSup(false); setAcSecShuttle(false); setAcSecEnrolled(false); setAcGuideDaysOk(false); setAcGuideTimeOk(false); setAcMoreOpen(false); setShowDetailModal(null); setShowAddAcModal(true); };
  /* [2026-12-03 A1] 저장 버튼을 빠르게 여러 번 누르면 창이 닫히기 전에 저장이 반복돼 같은 학원이 여러 개 생겼다
     → 한 번 저장하면 창을 다시 열 때까지 막는다 (openAdd·openEdit 에서 푼다) */
  const acSavingRef=useRef(false);
  /* ── 수업 시간 겹침 안내 (사용자 확정 2026-12-10) — 저장은 막지 않고 알려만 준다.
     [s1,e1) 와 [s2,e2) 가 s1<e2 && s2<e1 이면 겹침 (16:00~16:40 과 16:40~17:20 처럼 이어지면 안 겹침) */
  const ovMin=(t)=>{ const m=/^(\d{1,2}):(\d{2})/.exec(String(t||"")); return m?Number(m[1])*60+Number(m[2]):null; };
  const ovHHMM=(v)=>`${String(Math.floor(v/60)%24).padStart(2,"0")}:${String(v%60).padStart(2,"0")}`;
  const ovHit=(s1,e1,s2,e2)=>s1<e2&&s2<e1;
  /* [사용자 요청 2026-12-31] 긴 방학 중이고 개학이 일주일보다 더 남았으면 그 기관과의 겹침은 조용히 (개학 일주일 안으로 들어오면 다시 알린다 — 일정 고칠 때 보이게) */
  const longVacQuiet=(ac)=>{ if(!isLongVacKind(ac)) return false;
    const g=gaehakOf(TODAY,(ds)=>isVacationDay(childId,ac.id,ds),(dn)=>hasClassOnDay(ac,dn));
    return !!g&&daysBetween(TODAY,g.gaehak)>GAEHAK_NOTICE_DAYS; };
  /* 학원 추가·수정 창: 고른 요일·시간이 이 아이의 다른 학원 수업과 겹치는 목록 */
  const acOverlapMsgs=()=>{
    const slots=newAc.useCustomSchedule
      ? (newAc.schedules||[]).map(sc=>({day:sc.day,time:sc.time,dur:sc.duration}))
      : (newAc.days||[]).map(day=>({day,time:newAc.time,dur:newAc.duration}));
    const out=[];
    [...slots].sort((a,b)=>DAYS.indexOf(a.day)-DAYS.indexOf(b.day)).forEach(sl=>{
      const s1=ovMin(sl.time); if(s1==null) return;
      const e1=s1+(Number(sl.dur)>0?Number(sl.dur):40);
      /* [2026-12-31] '언제부터' 날짜를 정했으면 그날 기준으로 다른 학원과 비교 */
      const refD=newAc._schedFrom&&newAc._schedFrom>TODAY?newAc._schedFrom:TODAY;
      acsOnDate(curAc||[],refD).forEach(ac=>{
        if(editTarget!==null&&String(ac.id)===String(editTarget)) return;
        if(ac.endDate&&ac.endDate<refD) return;   // 이미 끝난 학원
        /* [사용자 요청 2026-12-31] 학교·어린이집·유치원이 지금 긴 방학 중이면 그 시간에 다른 학원을 넣어도 경고하지 않는다 (개학 일주일 전에 따로 알린다) */
        if(refD===TODAY&&longVacQuiet(ac)) return;
        const sc=getScheduleForDay(ac,sl.day); const s2=ovMin(sc?.time); if(s2==null) return;
        const e2=s2+(Number(sc.duration)>0?Number(sc.duration):40);
        if(ovHit(s1,e1,s2,e2)) out.push(`${sl.day} ${ovHHMM(s2)}~${ovHHMM(e2)}에 '${acKindLabel(ac)}' 수업과 시간이 겹쳐요.`);
      });
    });
    return out;
  };
  /* 결석·보충 창: 보충 날짜·시작 시간이 그날 다른 수업(결석·방학 제외)과 겹치는 목록 */
  const mkOverlapMsgs=()=>{
    const ds=newAbs.makeupDate, s1=ovMin(newAbs.makeupStart);
    if(!ds||s1==null) return [];
    const eIn=ovMin(newAbs.makeupEnd); const e1=eIn!=null&&eIn>s1?eIn:s1+40;
    const dn=DN7[new Date(ds.replace(/-/g,"/")).getDay()];
    return getDayPlan(curAc,curAbs,ds,dn,(acId)=>isVacationDay(childId,acId,ds))
      .filter(a=>!a._absent&&!(a._makeup&&a._label==="보충")&&!(a._makeup&&a._abId!=null&&(String(a._abId)===String(newAbs.id)||String(a._abId)===String(makeupLinkId))))
      .flatMap(a=>{ const s2=ovMin(a._time); if(s2==null) return []; const e2=s2+(Number(a._duration)||40);
        return ovHit(s1,e1,s2,e2)?[`같은 시간(${ovHHMM(s2)}~${ovHHMM(e2)})에 '${acKindLabel(a)}'${a._makeup?" 보충":""} 수업이 있어요.`]:[]; });
  };
  const OverlapNote=({msgs,mb=12})=>{
    if(!msgs||!msgs.length) return null;
    const shown=msgs.slice(0,2), more=msgs.length-shown.length;
    return (
      <div role="note" style={{background:"#FFF7ED",border:"1px solid #FED7AA",borderRadius:RAD.sm,padding:"8px 11px",margin:`-4px 0 ${mb}px`,
        fontSize:FS.sub,color:"#C2410C",fontWeight:600,lineHeight:1.5,wordBreak:"keep-all"}}>
        {shown.map((m,i)=><div key={i}>⚠️ {m}</div>)}
        {more>0&&<div style={{paddingLeft:22}}>외 {more}건</div>}
        <div style={{fontSize:FS.tag,fontWeight:500,opacity:0.85,marginTop:2}}>(그대로 저장할 순 있어요)</div>
      </div>
    );
  };
  const [cropFile,setCropFile]=useState(null);   // 프로필 사진 자르기 화면에 띄울 파일
  const [dupAcAsk,setDupAcAsk]=useState(null);   // 같은 이름 학원 저장 확인 (이름)
  const saveAcademy=(force)=>{
    if(acSavingRef.current) return;
    /* [사용자 확정 2026-08-09] 필수는 '종류'와 '수업 요일'. 이름은 선택이다 —
       비워 두면 종류 이름을 그대로 학원 이름으로 쓴다 (예: 피아노). */
    const kindLabel=(newAc.kindLabel||getAcademyKind(newAc.kind)?.label||"").trim();
    if(!newAc.kind||!kindLabel){ showToast("학원 종류를 골라 주세요"); return; }
    if(newAc.useCustomSchedule?(newAc.schedules||[]).length===0:(newAc.days||[]).length===0){
      showToast("수업 요일을 골라 주세요"); return;
    }
    /* [버그 수정 2026-11-26] 수업 시간이 0·음수면 끝나는 시각이 시작보다 앞서는 일정이 생겼다(15:00–14:50) —
       일반·요일별 모두 저장 전에 1분 이상인지 본다. 비운 칸은 예전처럼 기본값(40분)으로 저장된다. */
    const badDur=(v)=>v!==""&&v!=null&&!(Number(v)>=1);
    if(!newAc.useCustomSchedule&&badDur(newAc.duration)){ showToast("수업 시간은 1분 이상으로 적어 주세요"); return; }
    if(newAc.useCustomSchedule&&(newAc.schedules||[]).some(s=>badDur(s.duration))){ showToast("요일별 수업 시간은 1분 이상으로 적어 주세요"); return; }
    /* [2026-12-03 A8] 1500분도 저장되고 목록엔 17:00–18:00 처럼 24시간을 돌아 잘못 보였다 → 600분(10시간)까지 */
    const longDur=(v)=>Number(v)>MAX_CLASS_MIN;
    if(!newAc.useCustomSchedule&&longDur(newAc.duration)){ showToast(`수업 시간은 ${MAX_CLASS_MIN}분(${MAX_CLASS_MIN/60}시간)까지 적을 수 있어요`); return; }
    if(newAc.useCustomSchedule&&(newAc.schedules||[]).some(s=>longDur(s.duration))){ showToast(`요일별 수업 시간은 ${MAX_CLASS_MIN}분(${MAX_CLASS_MIN/60}시간)까지 적을 수 있어요`); return; }
    /* [사용자 요청 2026-12-15] 종료 시간을 시작보다 이르게 적은 칸이 남아 있으면 저장하지 않는다 */
    { const dr=newAc._endDraft||{}; const bad=newAc.useCustomSchedule?(newAc.schedules||[]).some(sc=>dr[sc.day]):!!dr.all;
      if(bad){ showToast("종료 시간이 시작 시간보다 빨라요"); return; } }
    const finalName=(newAc.name||"").trim() || kindLabel;
    /* [사용자 확정 2026-12-10 QA⑤] 같은 이름 학원 — 같은 학원의 다른 반일 수 있어 막지는 않되, 저장 전에 한 번 묻는다 */
    if(force!==true&&(curAc||[]).some(a=>a.id!==editTarget&&String(a.name||"").trim()===finalName)){ setDupAcAsk(finalName); return; }
    const { _endDraft:_dropEndDraft, _schedFrom:schedFrom0, _schedOrig:schedOrig, ...newAcPlain }=newAc;   // 화면 전용 임시값은 저장하지 않는다
    const cleaned={...newAcPlain,name:finalName,kind:newAc.kind,kindLabel,fee:feeTypeOf(newAc)==="month"?Number(newAc.fee||0):0,feeType:feeTypeOf(newAc),feePerClass:Number(newAc.feePerClass||0),duration:Number(newAc.duration||0),payDay:Number(newAc.payDay||1),account:(newAc.account||"").trim(),enrolledMonth:(newAc.enrolledMonth||"").trim()||TODAY.slice(0,7),endDate:/^\d{4}-\d{2}-\d{2}$/.test(newAc.endDate||"")?newAc.endDate:"",baseSupplies:newAc.baseSupplies||[],baseHomeworks:newAc.baseHomeworks||[],schedules:(newAc.schedules||[]).map(s=>({...s,duration:Number(s.duration)||40}))};
    /* [사용자 요청 2026-12-31] '언제부터' 날짜를 정했고 요일·시간이 바뀌었으면 — 지금 일정은 두고 nextSchedule 로 */
    if(editTarget!==null&&schedFrom0&&schedFrom0>TODAY&&schedOrig&&schedSig(cleaned)!==schedOrig){
      const orig=(curAc||[]).find(a=>a.id===editTarget)||{};
      const base=(orig.nextSchedule&&TODAY>=orig.nextSchedule.from)?acOnDate(orig,TODAY):orig;
      const ns={from:schedFrom0}; SCHED_FIELDS.forEach(k=>{ ns[k]=cleaned[k]; }); SCHED_FIELDS.forEach(k=>{ cleaned[k]=base[k]; });
      cleaned.nextSchedule=ns;
    } else if(editTarget!==null&&schedOrig&&schedSig(cleaned)!==schedOrig){
      /* 오늘부터 바꾸면 예정돼 있던 변경은 그대로 둔다 (따로 취소) */
    }
    const savedId=editTarget!==null?editTarget:newId();
    /* 그날 준비물(항상 아님) — 학원 저장과 함께 그 날짜 칸에 넣는다. 미션·체크 상태는 그대로 둔다 */
    { const supD=acSupDateFor({...newAc,id:savedId});
      const cur=getDailyEntry(childId,savedId,supD);
      const before=JSON.stringify(cur.supplies||[]), after=JSON.stringify(acDaySup||[]);
      if(before!==after) setDailyEntry(childId,savedId,supD,{...cur,supplies:[...(acDaySup||[])]}); }
    setAcademies(prev=>{
      const list=prev[childId]||[];
      return editTarget!==null
        // 수정은 등록일(createdAt)을 건드리지 않는다 — 원래 값을 그대로 이어받는다
        ? {...prev,[childId]:list.map(a=>a.id===editTarget?{...cleaned,id:editTarget,createdAt:a.createdAt}:a)}
        // 새 학원은 등록일을 남긴다 — 수집품이 언제부터 열리는지의 기준이 된다
        : {...prev,[childId]:[...list,{...cleaned,id:savedId,createdAt:new Date().toISOString()}]};
    });
    acSavingRef.current=true;
    setShowAddAcModal(false); setEditTarget(null); setNewAc({...EMPTY_AC,baseSupplies:[],baseHomeworks:[]});
    showToast(editTarget?(cleaned.nextSchedule&&cleaned.nextSchedule.from===schedFrom0&&schedFrom0>TODAY?`수정됨 ✓ · ${Number(schedFrom0.slice(5,7))}월 ${Number(schedFrom0.slice(8,10))}일부터 새 일정`:"수정됨 ✓"):"추가됨 ✓");
  };
  const deleteAcademy=(id)=>{
    // 그 학원의 반복 미션 규칙도 함께 지운다 (2026-11-23)
    setMissionRules(prev=>{ const list=prev[childId]||[]; const n=list.filter(r=>String(r.acId)!==String(id)); return n.length===list.length?prev:{...prev,[childId]:n}; });
    // 학원 삭제
    setAcademies(p=>({...p,[childId]:(p[childId]||[]).filter(a=>a.id!==id)}));
    // 해당 학원 결석 기록 삭제
    /* [버그 수정 2026-08-12] Number() 비교였다. 예시 학원 id 는 "sample_ac_..." 같은
       글자라 Number()가 NaN 이 되어 조건이 늘 참 → 결석이 안 지워지고 주인 없는 기록으로
       남았다. 다른 곳(결석 탭·홈·달력)과 같이 String 으로 맞춘다. */
    setAbsences(p=>({...p,[childId]:(p[childId]||[]).filter(a=>String(a.academyId)!==String(id))}));
    // 해당 학원 날짜별 숙제/준비물 삭제
    setDailyData(p=>{
      const next={...p};
      Object.keys(next).forEach(k=>{ if(k.startsWith(`${childId}-${id}-`)) delete next[k]; });
      return next;
    });
    // 해당 학원 방학 데이터 삭제
    setVacations(p=>{ const next={...p}; delete next[vacKey(childId,id)]; return next; });
    /* [2026-12-03 A16] 학원비 납부 여부·기록도 함께 정리 — 주인 없는 기록이 남았다.
       키 모양: 새 `${cid}-${y}-${m}-${acId}` / 옛 `${cid}-${m}-${acId}` → 둘 다 '-학원id' 로 끝난다 */
    { const mine=(k)=>k.startsWith(`${childId}-`)&&k.endsWith(`-${id}`);
      setPaidStatus(p=>{ const ks=Object.keys(p).filter(mine); if(!ks.length) return p; const n={...p}; ks.forEach(k=>delete n[k]); return n; });
      setPayInfo(p=>{ const ks=Object.keys(p).filter(mine); if(!ks.length) return p; const n={...p}; ks.forEach(k=>delete n[k]); return n; }); }
    setShowDetailModal(null);
    // 수정 모달에서 삭제한 경우도 함께 닫고 편집 상태 초기화
    setShowAddAcModal(false); setEditTarget(null); setNewAc({...EMPTY_AC,baseSupplies:[],baseHomeworks:[]}); setConfirmDelAc(false);
    showToast("삭제됨");
  };
  const addBaseSupply=()=>{ const v=supplyInput.trim(); if(!v) return; setNewAc(p=>({...p,baseSupplies:[...(p.baseSupplies||[]),v]})); setSupplyInput(""); };
  /* 학원 수정 창의 준비물 '추가' — 항상 버튼이 켜져 있으면 항상 챙길 준비물, 아니면 그날 준비물.
     추가하고 나면 항상 버튼은 다시 꺼진다(다음 것을 실수로 '항상'에 넣지 않게) */
  /* [버그 수정 2026-11-22] 학원 수정 창의 '그날 준비물'은 홈에서 보던 날짜(homeDate)로 들어갔다 —
     그날 그 학원에 안 가면(전체 학원에서 목요일 학원을 일요일에 고칠 때) 넣은 준비물이 어디에도 안 보였다.
     → 그 날짜에 수업이 없으면 그 뒤 첫 수업일(60일 안)로 넣는다. 화면의 날짜 표시도 같은 값을 쓴다. */
  const acSupDateFor=(ac)=>{
    if(!ac) return homeDate;
    const dnOf=(x)=>["일","월","화","수","목","금","토"][new Date(x.replace(/-/g,"/")).getDay()];
    let x=homeDate;
    for(let i=0;i<60;i++){ if(hasClassOnDay(acOnDate(ac,x),dnOf(x))&&!(ac.id!=null&&isVacationDay(childId,ac.id,x))) return x; x=addDays(x,1); }
    return homeDate;
  };
  const addAcSupply=()=>{
    const v=supplyInput.trim(); if(!v) return;
    if(acSupAlways){
      if((newAc.baseSupplies||[]).includes(v)){ showToast("이미 반복 준비물에 있어요"); return; }
      setNewAc(p=>({...p,baseSupplies:[...(p.baseSupplies||[]),v]}));
    } else {
      if(acDaySup.includes(v)||(newAc.baseSupplies||[]).includes(v)){ showToast("이미 있는 준비물이에요"); return; }
      setAcDaySup(p=>[...p,v]);
    }
    /* [사용자 확정 2026-12-03] 학원 창의 준비물은 '항상'이 기본 — 추가한 뒤에도 다시 '항상'으로 */
    setSupplyInput(""); setAcSupAlways(true);
  };

  // 학원비
  /* [버그 수정 2026-11-27] 납부 열쇠에 '해'가 없어(아이-월-학원) 학원비 화면이 올해 1~12월에 갇혔고,
     해가 바뀌면 작년 같은 달 납부가 그대로 '납부 완료'로 보일 뻔했다.
     새 열쇠는 '아이-해-월-학원' (같은 v6_paid·v6_pay 저장소 안에 새 모양으로 추가).
     옛 열쇠는 모두 2026년에 만들어진 것이라, 새 열쇠가 없을 때 2026년에 한해 읽기 폴백으로 쓴다. */
  const LEGACY_FEE_YEAR=2026;
  const feeKeyNew=(cid,y,m,aId)=>`${cid}-${y}-${m}-${aId}`;
  const feeKeyOld=(cid,m,aId)=>`${cid}-${m}-${aId}`;
  const readPaid=(cid,y,m,aId)=>{ const k=feeKeyNew(cid,y,m,aId); if(k in paidStatus) return !!paidStatus[k]; return y===LEGACY_FEE_YEAR&&!!paidStatus[feeKeyOld(cid,m,aId)]; };
  const readPayRec=(cid,y,m,aId)=>{ const k=feeKeyNew(cid,y,m,aId); if(k in payInfo) return payInfo[k]||null; if(k in paidStatus) return null; return y===LEGACY_FEE_YEAR?(payInfo[feeKeyOld(cid,m,aId)]||null):null; };
  const pKey=(cid,aId)=>feeKeyNew(cid,feeYear,feeMonth,aId);
  const isPaid=(aId)=>readPaid(childId,feeYear,feeMonth,aId);
  const togglePaid=(aId)=>{ const k=pKey(childId,aId); const cur=isPaid(aId); setPaidStatus(p=>({...p,[k]:!cur})); };
  /* 납부 기록(언제·얼마·어떻게). 없을 수도 있다 — 예전 방식으로 납부만 체크한 건은 기록이 없다. */
  const payRec=(aId)=>readPayRec(childId,feeYear,feeMonth,aId);
  const savePayRec=(aId,rec)=>{
    const k=pKey(childId,aId);
    /* [2026-12-03 A7] 그 달 학원비를 함께 남긴다 — 나중에 학원비를 고쳐도 낸 달 금액은 그대로 보이게 */
    const ac=(curAc||[]).find(a=>a.id===aId);
    const snap=Number(rec&&rec.fee)>0?rec:{...rec,fee:Number(ac&&ac.fee)||0};
    setPayInfo(p=>({...p,[k]:snap}));
    setPaidStatus(p=>({...p,[k]:true}));
  };
  const clearPayRec=(aId)=>{
    const k=pKey(childId,aId);
    setPayInfo(p=>{ const n={...p}; delete n[k]; return n; });
    setPaidStatus(p=>({...p,[k]:false}));
  };
  /* [사용자 확정 2026-08-09] 상태 이름을 한 벌로 통일한다.
     납부 예정(회색) → D-2(주황) → 오늘 납부일(주황) → 납부일 N일 지남(코랄) → 납부 완료(민트).
     '연체'라고 쓰지 않는 이유: 앱은 달력의 납부일만 보고 판단할 뿐,
     실제로 학원이 정한 기한을 넘겼는지는 알 수 없다. */
  const acStartYm=(a)=>{
    if(a.createdAt){ const d=new Date(a.createdAt); if(!isNaN(d)) return d.getFullYear()*12+d.getMonth(); }
    let best=null; const pre=`${childId}-`, suf=`-${a.id}`;
    Object.keys(paidStatus).forEach(k=>{
      if(!paidStatus[k]||!k.startsWith(pre)||!k.endsWith(suf)) return;
      const mid=k.slice(pre.length,k.length-suf.length).split("-");   // 새 키: [y,m] / 옛 키: [m] (2026년)
      const y=mid.length===2?Number(mid[0]):LEGACY_FEE_YEAR, m=Number(mid[mid.length-1]);
      if(!(y>0&&m>=1&&m<=12)) return;
      const v=y*12+(m-1); if(best==null||v<best) best=v;
    });
    return best;
  };
  const payStatus=(a)=>{
    if(Number(a.fee||0)===0&&!hasFeeSetup(a)) return {key:"none",label:"-",color:C.sub,free:true};   // [2026-12-30] 매달 달라요(금액 미정)도 납부일은 센다
    /* [사용자 확정 2026-08-18] 이 화면의 색은 딱 세 갈래만 말한다.
         · 아직 안 왔다 (납부 예정 · D-3)  → 검정, 그냥 읽을 값
         · 오늘이거나 지났다 (오늘 납부일 · N일 지남) → 빨강, 지금 내야 한다
         · 다 냈다 (납부 완료)            → 진회색, 더 할 일이 없다
       그전에는 다 낸 것이 초록으로 제일 눈에 띄고 아직 안 낸 것이 회색이라,
       화면에서 제일 도드라지는 게 '더 할 일이 없는 건'이었다. */
    /* [사용자 확정 2026-12-07] 상태마다 색을 나눈다 — 예정(회색) · D-3 이내(주황) · 오늘(테마 분홍) · 지남(빨강) · 완료(민트) */
    if(isPaid(a.id)) return {key:"paid",label:"✓ 납부 완료",color:C.green};
    /* [사용자 확정 2026-12-03 A6] 학원을 등록하기 전 달까지 '납부일 1094일 지남'으로 끝없이 미납이었다.
       시작 달 = 등록일(createdAt) 달. 등록일이 없는 예전 학원은 가장 이른 납부 기록 달.
       둘 다 없으면 예전처럼 제한 없이 본다 (기존 사용자 화면이 갑자기 비지 않게). */
    { const ym=feeYear*12+(feeMonth-1); const st=acStartYm(a);
      if(st!=null&&ym<st) return {key:"before",label:"기록 없음",color:C.sub}; }
    const now=new Date(); now.setHours(0,0,0,0);
    const d=new Date(feeYear,feeMonth-1,feeDueDay(a,feeYear,feeMonth-1));   // 31일 납부일도 그 달 안으로 (보는 해 기준)
    const diff=Math.round((d-now)/86400000);
    if(diff<0)   return {key:"late", label:`납부일 ${Math.abs(diff)}일 지남`,color:C.red};
    if(diff===0) return {key:"today",label:"오늘 납부일",color:th.main};
    if(diff<=3)  return {key:"soon", label:`D-${diff}`,color:C.orange};
    return {key:"wait",label:"납부 예정",color:C.sub};
  };

  // 결석
  const newAbsState=newAbs;
  const addAbs=(ov)=>{
    const newAbs=(ov&&typeof ov==="object"&&!ov.nativeEvent)?{...newAbsState,...ov}:newAbsState;   // 결석 탭 '미정' — 보충 칸 비우고 저장 (2026-12-09)
    if(!newAbs.academyId||!newAbs.date){ showToast("학원과 결석일을 선택해 주세요"); return; }
    /* [2026-12-03 캘린더 C4·C5] 보충일이 결석일보다 앞이거나, 보충 끝 시각이 시작보다 이르면 저장하지 않는다 */
    if(newAbs.makeupDate&&newAbs.makeupDate<newAbs.date){ showToast("보충일은 결석일과 같거나 그 뒤로 골라 주세요"); return; }
    if(newAbs.makeupStart&&newAbs.makeupEnd&&newAbs.makeupEnd<=newAbs.makeupStart){ showToast("보충 끝나는 시간이 시작보다 늦어야 해요"); return; }
    /* [C3] 같은 학원·같은 날 결석은 한 건 — 연속 클릭도 아래 갱신 함수 안에서 한 번 더 막는다 */
    const same=(a)=>String(a.academyId)===String(newAbs.academyId)&&a.date===newAbs.date;
    if((curAbs||[]).some(same)){ showToast("이미 기록된 결석이에요"); return; }
    setAbsences(p=>{ const list=p[childId]||[]; return list.some(same)?p:{...p,[childId]:[...list,{...newAbs,id:newId()}]}; });
    /* [C9] 수업이 없는 요일이면 저장은 하되 알려 준다 (사용자 확정: 막지 않음) */
    const ac=(curAc||[]).find(a=>String(a.id)===String(newAbs.academyId));
    const dn=["일","월","화","수","목","금","토"][parseLocal(newAbs.date).getDay()];
    setNewAbs({...EMPTY_ABS}); setShowAbsModal(false);
    showToast(ac&&!hasClassOnDay(acOnDate(ac,newAbs.date),dn)?`저장됨 ✓ · 이 날은 ${ac.name} 수업이 없는 날이에요`:undefined);
  };
  /* [사용자 확정 2026-12-05] 보충 일정 등록 — 고른 결석 기록에 보충 날짜·시간을 넣는다. '새 결석'이면 결석 기록을 같이 만든다 */
  /* 보충을 붙일 수 있는 결석 — 그 학원·보충 미정·결석일이 보충 날짜와 같거나 앞 (창 목록·미리 선택·저장이 같은 기준) */
  const makeupCand=(acId,mkDate)=>(curAbs||[]).filter(x=>String(x.academyId)===String(acId)&&x.date&&!x.makeupDate&&!x.makeupDone&&!x.makeupStatus&&(!mkDate||x.date<=mkDate))
    .sort((p,q)=>String(q.date).localeCompare(String(p.date)));
  const makeupLinkValid=()=>!!makeupLinkId&&makeupCand(newAbs.academyId,newAbs.makeupDate).some(x=>String(x.id)===String(makeupLinkId));
  const saveMakeup=()=>{
    if(!newAbs.academyId){ showToast("학원을 선택해 주세요"); return; }
    if(!newAbs.makeupDate){ showToast("보충 날짜를 골라 주세요"); return; }
    if(newAbs.makeupStart&&newAbs.makeupEnd&&newAbs.makeupEnd<=newAbs.makeupStart){ showToast("보충 끝나는 시간이 시작보다 늦어야 해요"); return; }
    /* [버그 점검 2026-12-09] 칩은 최근 결석 2개뿐 — 더 오래된 결석을 '직접 날짜 입력'으로 적으면 새 결석으로 만들려다
       '이미 기록된 결석'에 막혔다. 같은 학원·같은 날 보충 미정 결석이 있으면 그 기록에 보충을 붙인다 */
    const link=(makeupLinkValid()&&(curAbs||[]).find(a=>String(a.id)===String(makeupLinkId)))
      ||(newAbs.date&&(curAbs||[]).find(a=>String(a.academyId)===String(newAbs.academyId)&&a.date===newAbs.date&&!a.makeupDate&&!a.makeupDone&&!a.makeupStatus));
    if(!link){
      if(newAbs.date){ addAbs(); return; }   // 빠진 날을 적었으면 결석 기록 + 보충 (결석일 확인·중복 막기는 addAbs 그대로)
      /* [사용자 확정 2026-12-05] 빠진 날 없이 보충 날짜만 — 결석일 빈 기록으로 보충 일정만 넣는다 ('결석일 없음'으로 보임) */
      const sameMk=(a)=>String(a.academyId)===String(newAbs.academyId)&&!a.date&&a.makeupDate===newAbs.makeupDate;
      if((curAbs||[]).some(sameMk)){ showToast("이미 같은 날 보충 일정이 있어요"); return; }
      setAbsences(p=>{ const list=p[childId]||[]; return list.some(sameMk)?p:{...p,[childId]:[...list,{...newAbs,date:"",id:newId()}]}; });
      setNewAbs({...EMPTY_ABS}); setShowAbsModal(false); setAbsMakeupMode(false);
      showToast("보충 일정을 넣었어요"); return;
    }
    if(newAbs.makeupDate<link.date){ showToast("보충일은 결석일과 같거나 그 뒤로 골라 주세요"); return; }
    setAbsences(p=>({...p,[childId]:(p[childId]||[]).map(a=>a.id===link.id?{...a,makeupDate:newAbs.makeupDate,makeupStart:newAbs.makeupStart||"",makeupEnd:newAbs.makeupEnd||""}:a)}));
    setNewAbs({...EMPTY_ABS}); setShowAbsModal(false); setAbsMakeupMode(false);
    showToast("보충 일정을 넣었어요");
  };
  /* [사용자 요청 2026-12-09] 결석·보충 창 [결석 | 보충] 탭.
     탭을 바꾸면 그 탭 기본값으로: 결석 탭 = 결석일(누른 날) + 보충 미정 / 보충 탭 = 보충 날짜(누른 날) + 연결 결석 없음 */
  const absSwitchTab=(mk)=>{
    const base=absBase||TODAY;
    setAbsMakeupMode(mk); setMakeupLinkId(""); setAbsMkPick("none");
    setNewAbs(p=>mk?{...p,date:"",makeupDate:p.makeupDate||base}:{...p,date:p.date||base,makeupDate:"",makeupStart:"",makeupEnd:""});
  };
  /* [사용자 요청 2026-12-09] 결석 탭 — 고른 학원·결석일에 이미 결석 기록이 있으면 바로 취소 버튼 */
  const absCancelBtn=()=>{
    if(absMakeupMode||!newAbs.academyId||!newAbs.date) return null;
    const existingAbs=(curAbs||[]).find(x=>String(x.academyId)===String(newAbs.academyId)&&x.date===newAbs.date);
    if(!existingAbs) return null;
    return (
      <button onClick={()=>{ deleteAbs(existingAbs.id); setShowAbsModal(false); setNewAbs({...EMPTY_ABS}); showToast("결석이 취소됐어요"); }} className="jelly-tap"
        style={{flexShrink:0,border:"none",background:`${C.red}14`,color:C.red,fontSize:FS.tag,fontWeight:FW.bold,borderRadius:RAD.sm,padding:"4px 9px",cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap"}}>
        {newAbs.date===TODAY?"오늘 결석 취소":"이 날 결석 취소"}
      </button>
    );
  };
  const saveAbsTab=()=>{
    if(!newAbs.academyId){ showToast("학원을 선택해 주세요"); return; }
    if(absMakeupMode) return saveMakeup();   // 연결 결석 고름 → 그 기록에 보충 / 직접 날짜 → 결석+보충 / 없음 → 단독 보충
    if(absMkPick==="date"&&!newAbs.makeupDate){ showToast("보충 날짜를 골라 주세요"); return; }
    if(absMkPick==="none"&&(newAbs.makeupDate||newAbs.makeupStart||newAbs.makeupEnd)){
      /* 미정 — 보충 칸 값은 버리고 저장 (상태 갱신을 기다리지 않도록 바로 넘긴다) */
      return addAbs({makeupDate:"",makeupStart:"",makeupEnd:""});
    }
    return addAbs();
  };
  const deleteAbs=(id)=>{ setAbsences(p=>({...p,[childId]:(p[childId]||[]).filter(a=>a.id!==id)})); showToast("삭제됨"); };
  const toggleMakeup=(id)=>setAbsences(p=>({...p,[childId]:(p[childId]||[]).map(a=>a.id===id?{...a,makeupDone:!a.makeupDone}:a)}));
  // 보충 결과를 출석/불참으로 설정 (같은 값을 다시 누르면 미처리로 토글)
  const setMakeupResult=(id,result)=>setAbsences(p=>({...p,[childId]:(p[childId]||[]).map(a=>{
    if(a.id!==id) return a;
    const next = a.makeupStatus===result ? "" : result;       // 같은 버튼 재클릭 → 해제
    return {...a, makeupStatus:next, makeupDone: next!=="" };  // 둘 중 하나 선택되면 처리완료(makeupDone=true)
  })}));

  // 문자
  /* [2026-12-03 A12] {날짜}·{시간}은 오늘이 아니라 '오늘 또는 다음 수업일' — 월·수·금 학원인데 목요일 날짜가 들어갔다 */
  const applyTmpl=(tmpl,ac)=>{
    const dnOf=(x)=>["일","월","화","수","목","금","토"][parseLocal(x).getDay()];
    let d=TODAY; for(let i=0;i<14;i++){ if(hasClassOnDay(acOnDate(ac,d),dnOf(d))) break; d=addDays(d,1); }
    if(!hasClassOnDay(acOnDate(ac,d),dnOf(d))) d=TODAY;
    setSmsDraft(tmpl.body.replace(/{아이이름}/g,curChild?.name||"").replace(/{학원명}/g,ac.name).replace(/{날짜}/g,fmt(d)).replace(/{시간}/g,getClassTime(ac,dnOf(d))||getSchedules(ac)[0]?.time||""));
  };
  const saveTmpl=()=>{
    if(!editTmpl.title.trim()||!editTmpl.body.trim()){ showToast("제목과 내용을 입력해 주세요"); return; }
    setTemplates(p=>showTmplEdit==="new"?[...p,{...editTmpl,id:newId()}]:p.map(t=>t.id===showTmplEdit?{...editTmpl,id:t.id}:t));
    setShowTmplEdit(null); showToast();
  };

  // 방학 관련
  const vacKey=(cid,aId)=>`${cid}-${String(aId)}`;
  const getVacations=(cid,aId)=>vacations[vacKey(cid,aId)]||[];
  const isVacationDay=(cid,aId,dateStr)=>getVacations(cid,aId).some(v=>v.start<=dateStr&&dateStr<=v.end);
  /* 반복 미션 — 오늘·보고 있는 날짜(홈·미션·아이 화면)에 만들어 넣는다. 지난 날짜에는 새로 만들지 않는다 */
  useEffect(()=>{
    if(!loaded||!childId) return;
    /* [버그 수정 2026-11-30] 캘린더에서 고른 날짜(calSelDate)도 — 요약 카드에 앞날 반복 미션이 안 보였다 (준비물 규칙과 같게) */
    const ds=[...new Set([TODAY,homeDate,rewardDate,childDate,calSelDate,addDays(TODAY,1)])].filter(d=>d&&d>=TODAY);
    materializeRules(childId,ds);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[loaded,childId,missionRules,academies,absences,vacations,homeDate,rewardDate,childDate,calSelDate,TODAY]);
  /* [사용자 확정 2026-08-10] 공휴일에 홈에서 고른 '오늘 쉬는 학원'을 저장한다.
     새 저장 키를 만들지 않고 기존 방학·휴원(v6_vac)에 '하루짜리 기간'으로 넣는다 —
     그래야 홈·달력·학원 화면이 이미 아는 방식대로 휴원으로 보인다.
     뺄 때는 start===end 인 하루짜리만 지운다. 여러 날짜리 진짜 방학은 건드리지 않는다. */
  const isLongVacDay=(cid,aId,dateStr)=>getVacations(cid,aId)
    .some(v=>v.start!==v.end&&v.start<=dateStr&&dateStr<=v.end);
  /* [사용자 확정 2026-12-08] 공휴일에 '쉬는 학원'으로 고른 날(하루짜리)은 방학이 아니다 → 화면엔 '쉬는 날'.
     저장은 그대로 v6_vac 하루짜리 — 보이는 이름과 방학 목록에서만 가른다 */
  const isHolidayRestDay=(cid,aId,dateStr)=>!!getHolidayName(dateStr)&&!isLongVacDay(cid,aId,dateStr)
    &&getVacations(cid,aId).some(v=>v.start===dateStr&&v.end===dateStr);
  /* [사용자 요청 2026-12-30] 학원비 계산 방식 — 보는 달 학원비를 계산해 a.fee 자리에 넣어 준다 (저장값은 그대로) */
  const withMonthFee=(a,y,m)=>{ if(feeTypeOf(a)==="month") return a;
    const v=monthFeeOf(a,y,m,(ds)=>isVacationDay(childId,a.id,ds)); return {...a,fee:v.amount,_fee:v}; };
  const applyHolidayRest=(dateStr,restIds)=>{
    const want=new Set((restIds||[]).map(String));
    setVacations(p=>{
      const next={...p};
      let seq=0;
      curAc.forEach(a=>{
        if(isVacationDay(childId,a.id,dateStr)) return;          // 진짜 방학 중이면 그대로 둔다
        const k=vacKey(childId,a.id);
        const list=next[k]||[];
        const has=list.some(v=>v.start===dateStr&&v.end===dateStr);
        if(want.has(String(a.id))&&!has) next[k]=[...list,{id:newId(),start:dateStr,end:dateStr}];
        else if(!want.has(String(a.id))&&has) next[k]=list.filter(v=>!(v.start===dateStr&&v.end===dateStr));
      });
      return next;
    });
  };
  const addVacation=()=>{
    if(!vacForm.academyId||!vacForm.start||!vacForm.end){ showToast("학원과 기간을 입력해 주세요"); return; }
    if(vacForm.start>vacForm.end){ showToast("시작일이 종료일보다 늦어요"); return; }
    const k=vacKey(childId,vacForm.academyId);
    /* [2026-12-03 캘린더 C2] 같은 학원에 기간이 겹치는 방학이 있으면 막고 알려 준다 (사용자 확정).
       연속 클릭도 갱신 함수 안에서 한 번 더 막는다 */
    const hit=(list)=>(list||[]).find(v=>!(v.end<vacForm.start||v.start>vacForm.end));
    const ov=hit(vacations[k]);
    if(ov){ const md=(s)=>{ const [,m,d]=s.split("-").map(Number); return `${m}/${d}`; }; showToast(`겹치는 방학이 있어요 (${md(ov.start)}~${md(ov.end)})`); return; }
    setVacations(p=>hit(p[k])?p:({...p,[k]:[...(p[k]||[]),{id:newId(),start:vacForm.start,end:vacForm.end}]}));
    setVacForm({academyId:"",start:"",end:""});
    setShowVacModal(null); showToast("방학 등록됨 🏖️");
  };
  const deleteVacation=(aId,vacId)=>{
    const k=vacKey(childId,aId);
    setVacations(p=>({...p,[k]:(p[k]||[]).filter(v=>v.id!==vacId)}));
    showToast("삭제됨");
  };

  const mKey=(cid,y,m,d)=>`${cid}-${y}-${m}-${d}`;
  /* ── 날짜 메모 (여러 개·반복, 2026-11-27) ── */
  const mKeyOf=(cid,dateStr)=>{ const [y,m,d]=dateStr.split("-").map(Number); return mKey(cid,y,m-1,d); };
  /* 반복 규칙 (2026-11-27 확장) — 반복 메모는 date(만든 날·시작일)부터 나온다
       weekly  : days [0~6, 일=0] 중 하나인 요일 (예전 메모처럼 days 가 없으면 시작일의 요일)
       monthly : 매월 mday 일 (없으면 시작일의 일) — 그달에 없는 날(31일 등)은 그달 마지막 날
       yearly  : 매년 md "MM-DD" (없으면 시작일의 월·일) — 윤년 아닌 해의 2/29 는 2/28 */
  const memoOnDate=(mm,dateStr)=>{
    if(!mm||!mm.date||(mm.skip||[]).includes(dateStr)) return false;
    const rep=mm.repeat||"none";
    if(rep==="none") return dateStr===mm.date;
    if(rep==="dates") return (mm.dates||[]).includes(dateStr);   // 여러 날 — 고른 날짜들에만 (2026-11-27)
    if(dateStr<mm.date) return false;
    const [y,m,d]=dateStr.split("-").map(Number);
    const lastDay=new Date(y,m,0).getDate();
    /* [사용자 요청 2026-12-27] 'N일·N주·N개월·N년마다' — interval(없으면 1 = 예전 메모 그대로) */
    const N=Math.max(1,Number(mm.interval)||1);
    const [sy,sm,sd]=mm.date.split("-").map(Number);
    const dayDiff=Math.round((Date.UTC(y,m-1,d)-Date.UTC(sy,sm-1,sd))/86400000);
    if(rep==="daily") return dayDiff%N===0;
    if(rep==="weekly"){
      const days=(mm.days&&mm.days.length)?mm.days:[new Date(mm.date.replace(/-/g,"/")).getDay()];
      if(N>1){ const sw=Date.UTC(sy,sm-1,sd)/86400000-new Date(sy,sm-1,sd).getDay(); const cw=Date.UTC(y,m-1,d)/86400000-new Date(y,m-1,d).getDay(); if(Math.round((cw-sw)/7)%N!==0) return false; }
      return days.includes(new Date(y,m-1,d).getDay());
    }
    if(rep==="monthly"){ if(((y-sy)*12+(m-sm))%N!==0) return false; const t=Number(mm.mday)||Number(mm.date.slice(8)); return d===Math.min(t,lastDay); }
    if(rep==="yearly"){
      if((y-sy)%N!==0) return false;
      const [tm,td]=(mm.md||mm.date.slice(5)).split("-").map(Number);
      return m===tm&&d===Math.min(td,lastDay);
    }
    return false;
  };
  // 그날 보여 줄 메모 — 옛 메모(한 줄)가 있으면 맨 앞, 그다음 새 목록(만든 순서)
  const getMemosForDate=(cid,dateStr)=>{
    const out=[];
    const old=(dayMemos[mKeyOf(cid,dateStr)]||"").trim();
    if(old) out.push({id:`legacy:${dateStr}`,text:old,date:dateStr,repeat:"none",legacy:true});
    (memoList[cid]||[]).forEach(mm=>{ if(memoOnDate(mm,dateStr)) out.push(mm); });
    return out;
  };
  /* [사용자 확정 2026-12-27] 캘린더 일정 — 그날 일정 (시간 있는 것은 시각 순, 하루 종일이 먼저) */
  const getEventsForDate=(cid,dateStr)=>(eventList[cid]||[]).filter(e=>memoOnDate(e,dateStr))
    .sort((a,b)=>(a.allDay===false?1:0)-(b.allDay===false?1:0)||String(a.time||"").localeCompare(String(b.time||"")));
  const saveEvent=(cid,dateStr,ev,{text,repeat,date,days,mday,md,dates,interval,color,allDay,time,endTime,place,detail})=>{
    const t=(text||"").trim(); if(!t) return;
    const rep=repeat||"none";
    const rule={repeat:rep,days:rep==="weekly"?[...(days||[])]:undefined,mday:rep==="monthly"?Number(mday)||undefined:undefined,md:rep==="yearly"?md:undefined,
      dates:rep==="dates"?[...new Set(dates||[])].sort():undefined,interval:["daily","weekly","monthly","yearly"].includes(rep)&&Number(interval)>1?Number(interval):undefined,
      color:color||undefined,allDay:allDay===false?false:undefined,time:allDay===false?time:undefined,endTime:allDay===false?endTime:undefined,place:place||undefined,detail:detail||undefined};
    if(!ev){
      const item={id:`ev_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,text:t,date:(rep!=="dates"&&date)?date:dateStr,...rule,skip:[]};
      setEventList(p=>({...p,[cid]:[...(p[cid]||[]),item]}));
      showToast("일정을 저장했어요"); return;
    }
    setEventList(p=>({...p,[cid]:(p[cid]||[]).map(x=>x.id===ev.id?{...x,text:t,...rule,date:(rep!=="dates"&&date)?date:x.date}:x)}));
    showToast("일정을 저장했어요");
  };
  const deleteEvent=(cid,dateStr,ev,scope="all")=>{
    if(!ev) return;
    if(scope==="one"&&ev.repeat&&ev.repeat!=="none"){ setEventList(p=>({...p,[cid]:(p[cid]||[]).map(x=>x.id===ev.id?{...x,skip:[...(x.skip||[]),dateStr]}:x)})); return; }
    setEventList(p=>({...p,[cid]:(p[cid]||[]).filter(x=>x.id!==ev.id)}));
    showToast("일정을 지웠어요");
  };
  /* [사용자 확정 2026-11-30] 메모 관리 — 그 아이의 메모 전부 (옛 한 줄 메모 포함). 나누기·정렬은 MemoManageSheet */
  const getAllMemos=(cid)=>{
    const out=[], pre=`${cid}-`;
    Object.entries(dayMemos||{}).forEach(([k,v])=>{
      if(!k.startsWith(pre)||!String(v||"").trim()) return;
      const [y,m0,d]=k.slice(pre.length).split("-").map(Number); if(!y) return;
      const ds=`${y}-${String(m0+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
      out.push({id:`legacy:${ds}`,text:String(v).trim(),date:ds,repeat:"none",legacy:true});
    });
    return [...out,...(memoList[cid]||[])];
  };
  // 저장: memo 가 없으면 새로 추가, 있으면 고친다 (반복 메모는 묶음 전체가 바뀐다)
  const saveMemo=(cid,dateStr,memo,arg)=>{
    const {text,repeat,date,days,mday,md,dates,interval,academyId,color,allDay,time,endTime,place,detail}=arg||{};
    const t=(text||"").trim(); if(!t) return;
    const rep=repeat||"none";
    // 주기별 설정 — '이 날만'은 고른 날짜(date)가 그 메모의 날이 된다
    const rule={repeat:rep,days:rep==="weekly"?[...(days||[])]:undefined,mday:rep==="monthly"?Number(mday)||undefined:undefined,md:rep==="yearly"?md:undefined,dates:rep==="dates"?[...new Set(dates||[])].sort():undefined,
      /* [사용자 확정 2026-12-09] 학원 메모 — 학원을 고르면 그 학원 id, 안 고르면 공통 메모(필드 없음) */
      academyId:academyId?String(academyId):undefined,
      interval:["daily","weekly","monthly","yearly"].includes(rep)&&Number(interval)>1?Number(interval):undefined,
      /* [사용자 요청 2026-12-27] 일정 추가 창 — 색 · 시간(하루 종일이 아니면) · 장소 · 메모. 같은 메모 항목 안 선택값 (예전 메모는 없음 = 하루 종일) */
      color:color||undefined,allDay:allDay===false?false:undefined,time:allDay===false?time:undefined,endTime:allDay===false?endTime:undefined,
      place:place||undefined,detail:detail||undefined};
    if(memo&&memo.legacy){   // 옛 메모를 고치면 새 목록으로 옮긴다
      setDayMemos(p=>{ const n={...p}; delete n[mKeyOf(cid,dateStr)]; return n; });
      memo=null;
    }
    if(!memo){
      const item={id:`memo_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,text:t,date:(rep!=="dates"&&date)?date:dateStr,...rule,skip:[]};
      /* [2026-12-03 캘린더 C1] 같은 날·같은 반복·같은 글의 메모는 하나만 — 연속 클릭도 갱신 함수 안에서 막는다 */
      const sig=(x)=>JSON.stringify([String(x.text||"").trim(),x.date,x.repeat||"none",x.days||null,x.mday||null,x.md||null,x.dates||null,x.academyId||null,x.interval||null]);
      const same=(list)=>(list||[]).some(x=>sig(x)===sig(item));
      if(same(memoList[cid])){ showToast("이미 있는 메모예요"); return; }
      setMemoList(p=>same(p[cid])?p:({...p,[cid]:[...(p[cid]||[]),item]}));
      showToast("메모를 저장했어요");   // [C12] 저장했다는 표시가 없었다
      return;
    }
    /* [버그 점검 2026-12-27] 메모 창(색·시간 칸 없음)으로 고칠 때 예전에 넣어 둔 색·시간·장소·메모는 지우지 않는다 */
    ["color","allDay","time","endTime","place","detail"].forEach(k=>{ if(!(k in (arg||{}))) delete rule[k]; });
    if(!("interval" in (arg||{}))&&rep===(memo.repeat||"none")) delete rule.interval;   // 주기를 그대로 두면 'N주마다'도 그대로
    setMemoList(p=>({...p,[cid]:(p[cid]||[]).map(x=>x.id===memo.id?{...x,text:t,...rule,date:(rep!=="dates"&&date)?date:x.date}:x)}));
    showToast("메모를 저장했어요");
  };
  // 지우기: scope "one"(반복 메모의 이 날짜만) | "all"(통째로)
  const deleteMemo=(cid,dateStr,memo,scope="all")=>{
    if(!memo) return;
    if(memo.legacy){ setDayMemos(p=>{ const n={...p}; delete n[mKeyOf(cid,dateStr)]; return n; }); return; }
    if(scope==="one"&&memo.repeat&&memo.repeat!=="none"){
      setMemoList(p=>({...p,[cid]:(p[cid]||[]).map(x=>x.id===memo.id?{...x,skip:[...(x.skip||[]),dateStr]}:x)}));
      return;
    }
    setMemoList(p=>({...p,[cid]:(p[cid]||[]).filter(x=>x.id!==memo.id)}));
  };
  const calDays=getCalDays(calDate.getFullYear(),calDate.getMonth());

  // 공통 스타일
  /* [2026-08-10] minWidth:0 — input 은 기본 최소폭이 내용 기준이라 flex 안에서 안 줄어든다.
     이게 없으면 좁은 기기(360px 이하)에서 입력 줄이 화면 밖으로 밀려 나간다. */
  /* [사용자 확정 2026-08-16] 폼 라벨·입력칸이 17 이라 '학원 수정' 같은 화면에서 글씨가 너무 컸다.
     이 둘은 12개 모달 96곳이 함께 쓰는 공용 스타일이라, 여기만 내리면 폼 화면이 한꺼번에 정돈된다.
     라벨(13)을 값(14)보다 한 단 낮춰 '무엇을 적는 칸인지 → 적힌 값' 순으로 읽히게 한다. */
  const inp={ width:"100%",boxSizing:"border-box",minWidth:0,background:CT.faint,border:`1px solid ${CT.faintB}`,borderRadius:RAD.sm,padding:"12px 14px",color:C.text,fontSize:FS.cardTitle,outline:"none",fontFamily:"inherit" };
  const lbl={ fontSize:FS.body,color:C.sub,display:"block",marginBottom:7,fontWeight:FW.normal };
  /* [사용자 확정 2026-08-17] 라벨 뒤 괄호 부연 — '(선택)', '(미션 화면에서 눌러 추가)'.
     예전엔 한쪽은 12.5/400, 다른 쪽은 14/700+흐리게라 같은 뜻인데 다르게 보였다. */
  const hintSpan={ fontSize:FS.sub,color:C.sub,fontWeight:FW.normal,opacity:0.7 };
  /* 라벨 = 선 아이콘 + 글자. 이 화면의 작은 라벨은 전부 이 모양이다. */
  const lblIcon={ ...lbl,fontSize:FS.cardTitle,display:"flex",alignItems:"center",gap:6 };
  /* 입력칸 오른쪽에 붙는 보조 버튼 (주소록·지도검색) — '추가' 버튼과 크기·굵기·여백을 맞춘다.
     색만 다르다: 추가는 채운 테마색(주요 행동), 이쪽은 흰 바탕 회색 테두리(보조). */
  const sideBtn={ padding:"0 16px",borderRadius:RAD.sm,border:`1px solid ${C.border}`,background:"#fff",color:C.text,
    fontSize:FS.cardTitle,fontWeight:FW.normal,cursor:"pointer",whiteSpace:"nowrap",flexShrink:0,
    display:"flex",alignItems:"center",gap:5,fontFamily:"inherit" };
  /* [사용자 확정 2026-12-07] 학원 추가/수정 창 전용 — 연분홍 바탕이 화면 전체를 흐리게 만들었다.
     입력칸은 흰 바탕 + 연회색 테두리, 라벨 #394052 · 값 #202338 · 안내 글자 #858B99.
     공용 inp/lbl 은 다른 11개 모달이 함께 쓰므로 건드리지 않고 이 창만 따로 둔다. */
  const AC_LINE="#E5E7EB", AC_LBL="#394052", AC_VAL="#202338", AC_PH="#858B99", AC_OFF="#F5F6F8", AC_HELP="#727888"; /* AC_HELP = 안내·부가 설명 글자 (2026-12-07 보충) */
  const acInp={ ...inp,background:"#fff",border:`1px solid ${AC_LINE}`,color:AC_VAL };
  const acLbl={ ...lbl,color:AC_LBL,fontWeight:FW.semi };
  const acLblIcon={ ...acLbl,fontSize:FS.cardTitle,display:"flex",alignItems:"center",gap:6 };
  const acSubLbl={ ...acLblIcon,fontSize:13 };   /* 아코디언 안 소제목 — 헤더(15px·Bold)보다 한 단 아래 (2026-12-07) */
  const acSideBtn={ ...sideBtn,border:`1px solid ${AC_LINE}`,color:AC_LBL };
  /* (이동됨) devBtn·devMiniBtn·devGroup·devGroupTitle — DevToolsPanel.jsx 로 분리 */
  /* ── 보상 탭 관리 카드 ───────────────────────────────────────────────
     [사용자 확정 2026-08-11]
     · 접힌 카드가 높아 한 화면에 셋밖에 안 들어왔다 → 여백·글자를 한 단계씩 줄인다.
     · 분홍 '열기 ▼' 캡슐이 버튼처럼 세 보였다. 카드 전체가 이미 눌리므로
       화살표 하나만 남기고 열리면 돌아간다.
     · 하나를 열면 나머지는 닫힌다 — 넷이 다 열리면 화면이 한없이 길어진다. */
  /* [사용자 확정 2026-08-11] 바깥 카드도 연분홍, 안쪽 구역 카드도 연분홍이라 단계가 겹쳐
     화면이 뿌옇게 보였다 → 바깥은 흰색 / 구역은 아주 옅은 회색 / 세부는 흰색 3단으로.
     테두리도 대부분 연회색으로 내리고, 분홍은 강조가 필요한 곳(승인 카드·버튼)에만. */
  const rewardSecCard={background:"#fff",borderRadius:18,padding:"13px 14px",marginBottom:11,border:`1px solid ${C.border}`,boxShadow:SHADOW.sm};
  /* [사용자 확정 2026-08-16] '보상 관리'는 바깥 흰 카드를 벗긴다 — 목록이 길어서
     카드 안에 카드가 스무 개씩 쌓이니 답답했다. 제목·목록이 배경 위에 바로 놓인다.
     (수동 점수 조정처럼 짧은 칸은 카드를 그대로 둔다 — 접힌 줄 하나는 카드가 있어야 잡힌다) */
  const rewardSecOpen={background:"transparent",borderRadius:0,padding:"3px 2px",marginBottom:11,border:"none",boxShadow:"none"};
  const rewardSecInner={background:"#F8F6F8",border:`1px solid ${C.border}`,borderRadius:14,padding:"12px"};
  const rewardSecTitle={fontSize:15,fontWeight:900,margin:"0 0 2px",color:C.text};
  const rewardSecSub={fontSize:12,color:C.sub,margin:0,fontWeight:600};
  const rewardSecArrow=(open)=>({fontSize:13,fontWeight:900,color:th.main,flexShrink:0,marginLeft:10,
    transition:"transform .2s",transform:open?"rotate(180deg)":"none",display:"inline-block"});
  /* [사용자 확정 2026-08-12] 한 칸을 열면 먼저 열려 있던 칸이 접힌다 → 그만큼 문서가 짧아져
     방금 누른 칸이 화면 위로 올라가 버리고, 화면은 아래에 그대로 남아 다시 스크롤해야 했다.
     누른 칸을 화면 맨 위로 데려온다 (접을 때는 그대로 둔다 — 제자리에 있으니 옮길 이유가 없다).
     레이아웃이 다시 잡힌 뒤에 재야 하므로 rAF 두 번 뒤에 옮긴다. */
  /* [2026-08-16] 여닫는 칸이 '수동 점수 조정' 하나만 남아 아코디언(하나 열면 나머지 닫기)이
     할 일이 없어졌다 → XpAdjustCard 가 제 상태만 직접 여닫는다. */
  const parentInnerTitle={fontSize:15,fontWeight:900,color:C.text,margin:"0 0 4px"};
  const parentInnerSub={fontSize:12,fontWeight:700,color:C.sub,margin:0,lineHeight:1.45};

  if(!loaded) return (
    <div style={{background:C.bg,minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column"}}>
      <div style={{fontSize:48}}>🎒</div>
      <p style={{color:C.sub,fontSize:17,marginTop:12}}>불러오는 중...</p>
    </div>
  );

  /* [사용자 요청 2026-12-16] 온보딩 앞 시작 화면 — [새 가족 시작하기] 면 기존 온보딩, [가족 코드로 들어가기] 면 참여 요청·승인 대기 */
  if(showOnboarding) return startPick==="new"
    ? <OnboardingFlow onFinish={finishOnboarding} />
    : <FamilyStartScreen family={family} initialCode={pendingJoinCode} onClearCode={()=>setPendingJoinCode("")} onNew={()=>setStartPick("new")} />;

  /* [사용자 요청 2026-12-16] 가족 공유로 볼 수 있는 아이가 하나도 없으면(방장이 지움) 다른 아이를 보여 주지 않는다 */
  if(noAllowedKids) return <FamilyNoKidsScreen family={family} />;

  if(appMode==="child") {
    const childDt=new Date(childDate+"T00:00:00");
    const childTodayDN=["일","월","화","수","목","금","토"][childDt.getDay()];
    const isChildToday=childDate===TODAY;
    /* [사용자 확정 2026-08-13] 아이 지도는 엄마용 '오늘의 학원'과 같은 목록을 본다.
       getDayPlan 이 '요일 수업 − 휴원 + 그날 보충'을 시간순으로 만들어 준다.
       아이용은 여기서 결석한 학원을 아예 뺀다 (엄마용은 카드를 남기고 시간 자리에 '결석'을 쓴다).
       각 항목에 _time·_duration·_label 이 붙어 있다 — 보충은 시간이 없으면
       앞 수업 종료 +30분으로 잡히므로, 정렬·완료 판정은 반드시 _time 을 쓴다. */
    const childTodayAc=getDayPlan(curAc,curAbsLive,childDate,childTodayDN,
      (acId)=>isVacationDay(childId,acId,childDate)).filter(a=>!a._absent);
    // 캐릭터 상태창 (HUD) — '내 캐릭터' 탭 안에서 사용
    const childHud=(()=>{
            const level=getChildLevel(childId);
            const evo=getCharacterEvolution(childId);
            const nextLevel=getNextLevel(childId);
            const progress=getLevelProgressInfo(childId);
            const title=getSelectedTitle(childId);
            const coin=getChildCoin(childId);
            const xp=getChildXP(childId);
            return (
              <>
              <div style={kidSkin==="cute"
                ?{position:"relative",overflow:"hidden",background:`linear-gradient(160deg, ${mixWhite(th.main,0.55)}, ${mixWhite(th.main,0.32)})`,borderRadius:34,padding:"17px",boxShadow:`0 14px 30px ${th.main}3a, inset 0 2px 6px rgba(255,255,255,0.9), inset 0 -8px 18px ${th.main}22`,color:GP.boxText,border:"2px solid #fff",marginBottom:12}
                // 캐릭터 탭(탐험): '호수' 느낌 — SkyLight(#B5DBEE) 계열 밝은 그라데이션 + 은은한 종이 질감, 글씨는 딥블루로 대비
                :{position:"relative",overflow:"hidden",background:`radial-gradient(1.3px 1.3px at 20% 28%, rgba(255,255,255,0.35), transparent), radial-gradient(1.2px 1.2px at 68% 16%, rgba(255,255,255,0.28), transparent), radial-gradient(1.3px 1.3px at 82% 64%, rgba(255,255,255,0.3), transparent), linear-gradient(150deg, #CBE7F8, #B4DAF1)`,borderRadius:GP.radCard,padding:"17px",boxShadow:"0 10px 28px rgba(78,130,168,0.28)",color:"#355D76",border:"1px solid #7DB7D8",marginBottom:12}}>
                {kidSkin==="cute"&&<div style={{position:"absolute",top:0,left:0,right:0,height:"42%",background:"linear-gradient(180deg, rgba(255,255,255,0.5), rgba(255,255,255,0))",borderRadius:"34px 34px 50% 50%",pointerEvents:"none"}}/>}
                <DungeonCardGlow/>
                {/* 레벨 + 상장 — 윗줄(라벨+상장뱃지) / 아랫줄(레벨명 한 줄 전체)로 분리해 겹침 방지 */}
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,position:"relative",zIndex:1}}>
                  <p style={{fontSize:12,fontWeight:900,letterSpacing:1.5,margin:0,color:kidSkin==="cute"?GP.boxSub:"#8A6A2E"}}>{T.heroStatus}</p>
                  <p style={{display:"inline-block",...jellyChip({background:kidSkin==="cute"?`linear-gradient(160deg, ${mixWhite(th.main,0.9)}, ${mixWhite(th.main,0.8)})`:"#EDF8FD",border:kidSkin==="cute"?`2px solid ${mixWhite(th.main,0.78)}`:"1px solid rgba(125,183,216,0.6)",borderRadius:20},{radius:20}),fontSize:13,fontWeight:900,color:kidSkin==="cute"?GP.boxText:"#355D76",padding:"5px 12px",margin:0,maxWidth:"58%",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",flexShrink:0,boxShadow:kidSkin==="cute"?`0 4px 11px ${th.main}22, inset 0 1.5px 3px rgba(255,255,255,0.7)`:"none"}}>
                    <EmojiIcon emoji={title.emoji} size={13} style={{verticalAlign:"-0.18em",marginRight:3}}/>{title.name}
                  </p>
                </div>
                <div style={{marginTop:5,marginBottom:13,position:"relative",zIndex:1,minWidth:0}}>
                  {(()=>{
                    // 레벨 이름이 길거나 레벨이 두 자리면 글씨를 단계적으로 줄여 한 줄에 맞춘다(말줄임 X)
                    const rawName=level.name||"";
                    const nameLen=rawName.length;
                    const lvDigits=String(level.level).length;
                    const longish=nameLen+lvDigits;
                    const fs= longish>=8 ? 17 : longish>=7 ? 19 : 21;
                    return (
                      <p style={{fontSize:fs,fontWeight:900,margin:0,color:kidSkin==="cute"?GP.boxText:"#355D76",lineHeight:1.2,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{level.emoji} Lv.{level.level} {level.name}</p>
                    );
                  })()}
                </div>
                {(()=>{
                  const coinXpBlock=(
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginTop:14,marginBottom:6,position:"relative",zIndex:1}}>
                      <div style={{background:kidSkin==="cute"?`linear-gradient(160deg, ${mixWhite(th.main,0.9)}, ${mixWhite(th.main,0.8)})`:"#EDF8FD",border:kidSkin==="cute"?`2px solid ${mixWhite(th.main,0.78)}`:"none",borderRadius:kidSkin==="cute"?16:18,padding:"8px 11px",display:"flex",alignItems:"center",gap:8,position:"relative",zIndex:1,boxShadow:kidSkin==="cute"?`0 4px 11px ${th.main}22, inset 0 1.5px 3px rgba(255,255,255,0.7)`:"none"}}>
                        <EmojiIcon emoji={TM.coinEmoji} size={20}/>
                        <div style={{minWidth:0}}>
                          <p style={{fontSize:11,fontWeight:800,opacity:0.7,margin:0,letterSpacing:0.5}}>보유 {TM.coin}</p>
                          <p style={{fontSize:17,fontWeight:900,margin:"1px 0 0",lineHeight:1}}>{coin}</p>
                        </div>
                      </div>
                      <div style={{background:kidSkin==="cute"?`linear-gradient(160deg, ${mixWhite(th.main,0.9)}, ${mixWhite(th.main,0.8)})`:"#EDF8FD",border:kidSkin==="cute"?`2px solid ${mixWhite(th.main,0.78)}`:"none",borderRadius:kidSkin==="cute"?16:18,padding:"8px 11px",display:"flex",alignItems:"center",gap:8,position:"relative",zIndex:1,boxShadow:kidSkin==="cute"?`0 4px 11px ${th.main}22, inset 0 1.5px 3px rgba(255,255,255,0.7)`:"none"}}>
                        <EmojiIcon emoji={TM.xpEmoji} size={20}/>
                        <div style={{minWidth:0}}>
                          <p style={{fontSize:11,fontWeight:800,opacity:0.7,margin:0,letterSpacing:0.5}}>누적 {TM.xp}</p>
                          <p style={{fontSize:17,fontWeight:900,margin:"1px 0 0",lineHeight:1}}>{xp}</p>
                        </div>
                      </div>
                    </div>
                  );
                  const progressBlock=(
                    <div style={{marginTop:kidSkin==="cute"?0:0}}>
                      {kidSkin==="cute"&&(
                      <div style={{display:"flex",justifyContent:"flex-end",alignItems:"center",marginBottom:6}}>
                        <span style={{fontSize:11,fontWeight:900,opacity:0.86}}>{nextLevel?`${progress.currentXp}/${progress.needXp}`:"MAX LEVEL"}</span>
                      </div>
                      )}
                      <JellyBar percent={progress.percent} height={14} fallbackTrack="rgba(47,86,112,0.16)" fallbackBorder="1px solid rgba(143,201,237,0.7)" />
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,marginTop:6,fontSize:11.5,fontWeight:800,opacity:0.88}}>
                        <span style={{minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{nextLevel?<>다음 레벨 : <EmojiIcon emoji={nextLevel.emoji} size={11.5} style={{verticalAlign:"-0.18em",marginRight:3}}/>Lv.{nextLevel.level} {nextLevel.name}</>:<EmojiText>🏆 최고 레벨 달성!</EmojiText>}</span>
                        <span style={{opacity:0.78,flexShrink:0}}>{nextLevel?(kidSkin==="cute"?`${progress.remainXp}${TM.xpUnit} 남음`:`${progress.currentXp}/${progress.needXp} · ${progress.remainXp} 남음`):""}</span>
                      </div>
                    </div>
                  );
                  // 탐험 구조로 통일: 진행바 → 보유코인/누적XP
                  return <>{progressBlock}{coinXpBlock}</>;
                })()}
                {/* 성장 단계별 격려 문구 (탐험 구조로 통일 — 양쪽 표시) */}
                {(()=>{
                  const msg=evoMsgView(evo.name,kidSkin)||EVOLUTION_MESSAGES[CHARACTER_EVOLUTIONS[0].name];
                  return (
                    <div style={{marginTop:16,marginBottom:4,position:"relative",zIndex:1}}>
                      <p style={{fontSize:12.5,fontWeight:700,margin:0,lineHeight:1.4,opacity:0.9,textAlign:"center"}}>“{msg}”</p>
                    </div>
                  );
                })()}
              </div>
              </>
            );
    })();
    // 날짜 이동 바 — 탐험장소/미션 탭 공용. 탐험=밝은 숲색, 미션=원목 브라운 (탭 테마 연동).
    const dateNav=(()=>{
      const _dn=kidSkin!=="cute";
      const _dnBg=childTab==="today"?"#79A6BB":childTab==="growth"?"#6F8E63":"#B38A60";  // 미션=블루·캐릭터=그린·탐험=브라운 (사용자 확정: 미션↔캐릭터 톤 맞교환)
      const _dnBtn=childTab==="today"?"#8FB7C9":childTab==="growth"?"#83A177":"#C69C6F";
      // (캐릭터 탭은 지금 날짜바를 안 쓴다 — 사용자 확정. 되살릴 때를 대비해 색만 맞춰 둔다)
      // 밝은 버튼 위 화살표·'오늘' 글씨용 진한 색 (가독성) — 각 탭의 바 색과 같은 계열로 맞춘다
      // (예전 탐험↔미션 맞교환 때 이 줄만 안 따라와서 브라운 바에 초록 화살표가 얹혀 있었다 — 이번에 함께 정리)
      const _dnDeep=childTab==="today"?"#28495C":childTab==="growth"?"#2F4A2C":"#5C452C";
      return (
      /* [사용자 확정 2026-08-11] 날짜바는 조작 자리일 뿐인데 그림자가 세서 지도보다 먼저 보였다 →
         그림자를 약 35% 낮추고 바 높이도 한 단계 줄인다(6/10 → 5/9, 글씨 15 → 14).
         좌우 화살표도 바와 같은 계열의 불투명 칩이라 덩어리가 커 보였다 →
         흰색 반투명으로 바꿔 바에 얹힌 조작 버튼처럼 보이게 한다. */
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",...jellyBox({background:_dn?_dnBg:GP.boxBg,border:_dn?"1px solid rgba(240,243,243,0.18)":`1px solid ${GP.boxBorder}`,borderRadius:16,boxShadow:_dn?"0 4px 12px rgba(70,55,38,0.16)":`0 6px 18px ${GP.boxShadowCol}`},{radius:18}),padding:"5px 9px",marginBottom:12}}>
        <button className="km-hit" aria-label="이전 날" onClick={()=>{const d=new Date(childDate+"T00:00:00");d.setDate(d.getDate()-1);setChildDate(toStr(d));}}
          style={{...jellyChip({background:_dn?"rgba(255,255,255,0.20)":GP.chipBg,border:_dn?"1px solid rgba(255,255,255,0.30)":`1px solid ${GP.chipBorder}`,borderRadius:10},{radius:12}),color:_dn?"#FFF8EB":GP.chipText,width:28,height:28,fontSize:16,cursor:"pointer",fontWeight:900}}>‹</button>
        <div style={{textAlign:"center"}}>
          <p className="km-num" style={{fontSize:14,fontWeight:900,margin:0,color:_dn?KID_PAPER.onDeep:GP.boxText}}>{childDt.getMonth()+1}월 {childDt.getDate()}일 {childTodayDN}요일</p>
          {!isChildToday&&<p style={{fontSize:10.5,color:_dn?"#FFF8EB":GP.gold,margin:"1px 0 0",fontWeight:800}}>오늘과 다른 날짜예요</p>}
        </div>
        <div style={{display:"flex",gap:6,alignItems:"center"}}>
          {!isChildToday&&<button onClick={()=>setChildDate(TODAY)}
            /* 옆 › 화살표의 넓힌 터치 판(44px)이 이 버튼 끝 2px를 덮지 않게 위로 올린다 (버그점검 2026-12-07) */
            style={{position:"relative",zIndex:1,background:_dn?"#FFF8EB":`linear-gradient(135deg, ${GP.gold}, ${th.main})`,border:"none",color:_dn?_dnDeep:"#fff",borderRadius:10,padding:"5px 9px",fontSize:11,cursor:"pointer",fontWeight:900}}>오늘</button>}
          <button className="km-hit" aria-label="다음 날" onClick={()=>{const d=new Date(childDate+"T00:00:00");d.setDate(d.getDate()+1);setChildDate(toStr(d));}}
            style={{...jellyChip({background:_dn?"rgba(255,255,255,0.20)":GP.chipBg,border:_dn?"1px solid rgba(255,255,255,0.30)":`1px solid ${GP.chipBorder}`,borderRadius:10},{radius:12}),color:_dn?"#FFF8EB":GP.chipText,width:28,height:28,fontSize:16,cursor:"pointer",fontWeight:900}}>›</button>
        </div>
      </div>
      );
    })();
    return (
      /* [사용자 확정 2026-12-07] 아이 모드 글씨 구분(써라운드 제목 · 고딕 보조) + 작은 버튼 터치 44px — styles/kidTypography.css */
      <div className="km-type" style={{fontFamily:kidSkin!=="cute"
          // 탐험: 본문 전체를 Pretendard로 통일 — 손글씨는 헤드라인(의연체)·타일 제목(콘콘체)만
          ?"'Cafe24Ssurround','Apple SD Gothic Neo','Noto Sans KR',sans-serif"
          :"'Cafe24Ssurround','Apple SD Gothic Neo','Noto Sans KR',sans-serif",background:kidSkin!=="cute"
          // 탐험(개방감): 루트 바탕도 시트와 같은 아이보리 — 시트·콘텐츠·바닥이 한 장의 종이처럼 이어짐 (카드만 색 유지)
          ?KID_PAPER.bg
          :(GP.appPattern?`${GP.appPattern}, ${GP.appBg}`:(GP.appBg||`linear-gradient(180deg, ${mixWhite(th.main,0.86)} 0%, ${C.bg} 38%, ${C.bg} 100%)`)),backgroundSize:GP.appPattern&&kidSkin==="cute"?`${GP.appPatternSize}, ${GP.appPatternSize}, cover`:"auto",backgroundPosition:GP.appPattern&&kidSkin==="cute"?`${GP.appPatternPos}, 0 0`:"0 0",minHeight:"100vh",maxWidth:430,margin:"0 auto",color:C.text,paddingBottom:30,position:"relative",overflowX:"clip",overflowY:"visible",wordBreak:"keep-all"}}>
      {/* 꾸미기 전면 개편 환불 안내 — 앱을 켤 때 1회 (부모·아이 화면 어디서 열든 뜬다) */}
      <AvatarResetModal notice={avatarResetNotice} onClose={()=>setAvatarResetNotice(null)} />
        {/* 말랑한 배경 블롭 */}
        <div style={{position:"absolute",top:-40,right:-50,width:170,height:170,borderRadius:"50%",background:`radial-gradient(circle at 35% 35%, ${th.main}26, transparent 70%)`,filter:"blur(6px)",animation:"blobShift 11s ease-in-out infinite",pointerEvents:"none",zIndex:0}}/>
        <div style={{position:"absolute",top:240,left:-60,width:150,height:150,borderRadius:"50%",background:`radial-gradient(circle at 50% 50%, ${GP.gold}24, transparent 70%)`,filter:"blur(6px)",animation:"blobShift 14s ease-in-out infinite 1.5s",pointerEvents:"none",zIndex:0}}/>
        {/* 동화책 탐험 분위기: 아주 희미한 배경 데코 (탐험모드 전용) */}
        {kidSkin!=="cute"&&(()=>{
          const deco=[
            {e:"☁️",top:"6%",left:"8%",size:30,op:0.10},
            {e:"✨",top:"11%",left:"82%",size:18,op:0.14},
            {e:"🦋",top:"30%",left:"72%",size:20,op:0.12},
            {e:"🌿",top:"48%",left:"5%",size:24,op:0.11},
            {e:"☁️",top:"58%",left:"68%",size:26,op:0.09},
            {e:"🌳",top:"74%",left:"10%",size:28,op:0.11},
            {e:"✨",top:"80%",left:"86%",size:16,op:0.13},
            {e:"🌿",top:"90%",left:"60%",size:22,op:0.10},
          ];
          return deco.map((d,i)=>(
            <div key={`deco${i}`} style={{position:"absolute",top:d.top,left:d.left,fontSize:d.size,opacity:d.op,filter:"grayscale(0.2)",pointerEvents:"none",zIndex:0,userSelect:"none"}}>{d.e}</div>
          ));
        })()}
        <style dangerouslySetInnerHTML={{__html:`
          @keyframes boxBounce{0%{transform:scale(1) rotate(-3deg)}40%{transform:scale(1.18) rotate(3deg)}70%{transform:scale(1.08) rotate(-2deg)}100%{transform:scale(1) rotate(0deg)}}
          @keyframes shimmer{0%,100%{opacity:0.6}50%{opacity:1}}
          @keyframes gamePop{0%{transform:scale(.65);opacity:0}65%{transform:scale(1.08);opacity:1}100%{transform:scale(1);opacity:1}}
          @keyframes sparkleFloat{0%{transform:translateY(0) scale(1);opacity:1}100%{transform:translateY(-36px) scale(1.25);opacity:0}}
          @keyframes shineMove{0%{transform:translateX(-120%)}100%{transform:translateX(120%)}}
          /* ── 말랑(젤리) 모션 ── */
          @keyframes jellyIn{0%{transform:scale(0.5);opacity:0}55%{transform:scale(1.15)}75%{transform:scale(0.94)}100%{transform:scale(1);opacity:1}}
          @keyframes checkPop{0%{transform:scale(0)}45%{transform:scale(1.45)}68%{transform:scale(0.85)}84%{transform:scale(1.1)}100%{transform:scale(1)}}
          /* ── 미완료 체크 버튼: 맥박 링 + 점선 회전 ── */
          @keyframes checkRing{0%{transform:scale(1);opacity:0.6}70%{transform:scale(1.7);opacity:0}100%{transform:scale(1.7);opacity:0}}
          @keyframes dashSpin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
          @keyframes tapNudge{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
          /* ── 도장 찍기(베이커리) ── */
          @keyframes stampDrop{
            0%{transform:translateY(-22px) scale(2.1) rotate(-14deg);opacity:0}
            55%{transform:translateY(0) scale(0.82) rotate(-8deg);opacity:1}
            70%{transform:translateY(0) scale(1.12) rotate(-11deg)}
            85%{transform:translateY(0) scale(0.96) rotate(-9deg)}
            100%{transform:translateY(0) scale(1) rotate(-10deg);opacity:1}
          }
          @keyframes stampInk{0%{box-shadow:0 0 0 0 rgba(214,69,90,0.5)}100%{box-shadow:0 0 0 14px rgba(214,69,90,0)}}
          @keyframes squishCard{0%{transform:scale(1)}30%{transform:scale(1.04,0.96)}55%{transform:scale(0.97,1.03)}78%{transform:scale(1.01,0.99)}100%{transform:scale(1)}}
          @keyframes burstPop{0%{transform:translate(0,0) scale(0.2);opacity:1}100%{transform:translate(var(--bx),var(--by)) scale(1.1);opacity:0}}
          @keyframes floatBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
          @keyframes floatHero{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
          @keyframes shadowPulse{0%,100%{transform:translateX(-50%) scale(1);opacity:1}50%{transform:translateX(-50%) scale(0.78);opacity:0.7}}
          @keyframes shadowPulsePet{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(0.93);opacity:0.85}}
          @keyframes floatHat{0%,100%{transform:translateX(-50%) translateY(0)}50%{transform:translateX(-50%) translateY(-3px)}}
          @keyframes wiggle{0%,100%{transform:rotate(0deg)}25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}
          @keyframes eggWiggle{0%,86%,100%{transform:rotate(0deg)}88%{transform:rotate(-9deg)}90%{transform:rotate(8deg)}92%{transform:rotate(-6deg)}94%{transform:rotate(4deg)}96%{transform:rotate(-2deg)}98%{transform:rotate(0deg)}}
          @keyframes eggSparkle{0%,82%,100%{opacity:0;transform:scale(0.5)}88%{opacity:1;transform:scale(1.15)}96%{opacity:0.4;transform:scale(0.9)}}
          @keyframes petSparkle{0%,100%{opacity:0;transform:scale(0.5)}50%{opacity:1;transform:scale(1.1)}}
          @keyframes blobShift{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(14px,-12px) scale(1.08)}66%{transform:translate(-10px,10px) scale(0.94)}}
          @keyframes barStripe{0%{background-position:0 0}100%{background-position:28px 0}}
          @keyframes popInUp{0%{transform:translateY(14px) scale(0.96);opacity:0}100%{transform:translateY(0) scale(1);opacity:1}}
          @keyframes tabBounce{0%{transform:scale(1)}40%{transform:scale(1.12)}70%{transform:scale(0.96)}100%{transform:scale(1)}}
          /* ── 즉각 피드백 모션 ── */
          @keyframes floatUpFade{0%{transform:translate(-50%,0) scale(0.7);opacity:0}20%{transform:translate(-50%,-10px) scale(1.15);opacity:1}100%{transform:translate(-50%,-58px) scale(1);opacity:0}}
          @keyframes coinPop{0%{transform:translate(-50%,-50%) translate(0,0) scale(0.3) rotate(0deg);opacity:1}100%{transform:translate(-50%,-50%) translate(var(--cx),var(--cy)) scale(1.1) rotate(var(--cr));opacity:0}}
          @keyframes charJump{0%{transform:translateY(0) scale(1)}25%{transform:translateY(-16px) scale(1.12,0.92)}45%{transform:translateY(-22px) scale(0.94,1.08)}65%{transform:translateY(0) scale(1.08,0.92)}82%{transform:translateY(0) scale(0.98,1.02)}100%{transform:translateY(0) scale(1)}}
          @keyframes bubblePop{0%{transform:translateX(-50%) scale(0);opacity:0}20%{transform:translateX(-50%) scale(1.15);opacity:1}80%{transform:translateX(-50%) scale(1);opacity:1}100%{transform:translateX(-50%) scale(0.9);opacity:0}}
          @keyframes bubbleIn{0%{transform:scale(0.3);opacity:0}55%{transform:scale(1.12);opacity:1}75%{transform:scale(0.96)}100%{transform:scale(1);opacity:1}}
          @keyframes bgTintIn{0%{opacity:0}100%{opacity:1}}
          
          @keyframes metalShine{0%{background-position:0% 50%}100%{background-position:200% 50%}}
          @keyframes rainbowFlow{0%{background-position:0% 50%}100%{background-position:200% 50%}}
          @keyframes gaugeShine{0%{background-position:0 0}100%{background-position:32px 0}}
          @keyframes barPulse{0%,100%{opacity:0.55}50%{opacity:1}}
          @keyframes barStripeMove{0%{background-position:0 0}100%{background-position:24px 0}}
          /* ── 중앙 보상 연출 ── */
          @keyframes cheerTextIn{0%{transform:scale(0.3);opacity:0}40%{transform:scale(1.25);opacity:1}60%{transform:scale(0.92)}80%{transform:scale(1.06)}100%{transform:scale(1);opacity:1}}
          @keyframes cheerTextOut{0%{opacity:1}100%{opacity:0;transform:scale(0.9) translateY(-10px)}}
          @keyframes bigCoinBurst{0%{transform:translate(-50%,-50%) scale(0.4);opacity:1}100%{transform:translate(calc(-50% + var(--bcx)),calc(-50% + var(--bcy))) scale(1.2) rotate(var(--bcr));opacity:0}}
          /* 눌림 연출(.jelly-tap/.icon-tap/.card-tap/.nav-tap)은 index.html 전역으로 옮겼다 —
             이 <style>은 아이 모드 반환부 안에 있어서, 엄마용 화면에서는 적용되지 않았다. */
          /* 가방 카드 소식 — 톡 떠오른 뒤 이모지만 살짝 흔들린다 (1분 뒤 레벨 화면으로 복귀) */
          @keyframes bagNewsIn{0%{opacity:0;transform:translateY(8px) scale(.86)}60%{opacity:1;transform:translateY(0) scale(1.06)}100%{transform:scale(1)}}
          @keyframes bagNewsBob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-4px) rotate(3deg)}}
          /* 빈 칸(탐험 없는 날·미션 없는 날)에서 앉아 쉬는 캐릭터 — 숨 쉬듯 아주 조금만 */
          @keyframes sitBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
        `}}/>
        {toast&&<div style={{position:"fixed",top:20,left:"50%",transform:"translateX(-50%)",background:th.main,color:"#fff",padding:"10px 24px",borderRadius:20,fontSize:17,fontWeight:700,zIndex:99999,boxShadow:`0 4px 16px ${th.main}55`}}><EmojiText>{toast}</EmojiText></div>}

        {showKidCoachmark&&(
          kidSkin==="cute"
            ? <KidCoachmark th={th} skin={kidSkin} onFinish={()=>{ setShowKidCoachmark(false); save("v6_kid_guide_seen","1"); }} />
            /* 탐험 — [사용자 확정 2026-12-08] 엄마 가이드처럼 실제 화면을 짚는 투어 (components/KidTour.jsx).
               예전 5장 그림 안내(KidGuide.jsx)는 샘플 아이가 없을 때만 쓴다 */
            : kidTour
            ? <KidTour TM={TM} childTab={childTab} setChildTab={setChildTab}
                doneCount={getTodayQuestProgress(childId,TODAY).done}
                hasPending={getChildQuestBoardItems(childId,TODAY).some(it=>!it.done&&!it.failed&&it.date===TODAY)}
                cheerOn={!!charCheer}
                onHoldCheer={(on)=>{ cheerHoldRef.current=on; }}
                onClearCheer={()=>setCharCheer(null)}
                gender={((children.find(c=>c.id===(kidTour.prev||childId))||{}).gender)==="girl"?"girl":"boy"}
                childName={(children.find(c=>c.id===(kidTour.prev||childId))||{}).name||""}
                onFinish={finishKidTour} />
            : sampleChildForTour
            ? null   /* 샘플 아이로 바꾸는 중 (아래 effect) */
            : <KidGuide gender={(curChild?.gender)==="girl"?"girl":"boy"} TM={TM}
                coin={getChildCoin(childId)} xp={getChildXP(childId)} streak={getQuestStreak(childId)}
                onFinish={()=>{ setShowKidCoachmark(false); save("v6_kid_guide_seen","1"); }} />
        )}
        {BAKERY_ENABLED&&showModeSelect&&(
          <ModeSelect onPick={(skin)=>{ setKidSkin(skin); setShowModeSelect(false); showToast(skin==="cute"?"🧁 베이커리 게임 시작!":"🧭 탐험 게임 시작!"); load("v6_kid_guide_seen").then(seen=>{ if(!seen) setTimeout(()=>setShowKidCoachmark(true),350); }); }} />
        )}

        {/* ── 아이용 미션 추가 모달 ── */}
        {showKidAddModal&&(()=>{
          const cute=kidSkin==="cute";
          const acOptions=[...curAc,{id:EXTRA_QUEST_ID,name:"할일"}];
          /* [사용자 확정 2026-08-11] 짙은 초록 바탕 + 강한 핑크 버튼이라 앞의 민트·베이지
             탐험 화면과 따로 놀았다. 입력칸의 분홍 테두리는 오류 상태처럼 보였다 →
             밝은 아이보리 바탕 / 진한 브라운 제목 / 흰 입력칸 + 연한 베이지 테두리 /
             등록은 미션 탭 파랑 / 닫기는 연회색 원. 베이커리는 원래 톤 그대로. */
          const sheetBg=cute?"#fff":"#FBF6EC";
          const titleColor=cute?th.main:"#4B3A2F";
          const subColor=cute?C.sub:"#8A8072";
          const fieldBg=cute?mixWhite(th.main,0.93):"#fff";
          const fieldBorder=cute?mixWhite(th.main,0.7):"#E4DCC8";
          const fieldText=cute?C.text:"#3E3832";
          const canAdd=!!kidAddAcId&&!!kidAddText.trim();
          const inputStyle={width:"100%",boxSizing:"border-box",background:fieldBg,border:`1.5px solid ${fieldBorder}`,borderRadius:cute?16:14,padding:"13px 14px",color:fieldText,fontSize:15,fontWeight:700,outline:"none",fontFamily:"inherit"};
          return (
          <div onClick={()=>setShowKidAddModal(false)} style={{position:"fixed",inset:0,zIndex:400,background:"rgba(20,16,28,0.55)",backdropFilter: "blur(3px)", WebkitBackdropFilter: "blur(3px)",display:"flex",alignItems:"flex-end",justifyContent:"center"}}>
            <div onClick={e=>e.stopPropagation()} style={{width:"100%",maxWidth:430,background:sheetBg,borderRadius:"28px 28px 0 0",boxShadow:"0 -10px 40px rgba(0,0,0,0.3)",padding:"22px 20px 40px",boxSizing:"border-box",animation:"popInUp .35s ease both"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
                {/* 제목의 ✨ 는 운영체제 이모지라 수채화 화면에서 튀었다 → 글자만 (사용자 확정) */}
                <p style={{fontSize:18,fontWeight:900,margin:0,color:titleColor}}>{cute?"🧁 미션 추가하기":"나만의 미션 만들기"}</p>
                <button onClick={()=>setShowKidAddModal(false)} aria-label="닫기"
                  style={{border:"none",background:cute?mixWhite(th.main,0.88):"#EDE7DA",color:cute?th.main:"#8A8072",width:32,height:32,borderRadius:"50%",fontSize:16,fontWeight:900,cursor:"pointer",fontFamily:"inherit"}}>✕</button>
              </div>
              {/* 종류 선택 (학원들 + 할일) — [사용자 확정 2026-12-07] 드롭다운 대신 한 번에 탭하는 둥근 칩 */}
              <p style={{fontSize:13,fontWeight:800,margin:"0 0 8px",color:subColor}}>어떤 미션이야?</p>
              <div role="radiogroup" aria-label="어떤 미션이야?" style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:16}}>
                {acOptions.map(a=>{
                  const on=String(kidAddAcId)===String(a.id);
                  const ic=acIconOf(a.id,a.name);
                  const onCol=cute?th.main:"#5E93C5";
                  return (
                    <button key={a.id} type="button" role="radio" aria-checked={on} onClick={()=>setKidAddAcId(a.id)} className="jelly-tap"
                      style={{display:"inline-flex",alignItems:"center",gap:6,padding:"8px 14px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",
                        fontSize:14.5,fontWeight:900,whiteSpace:"nowrap",
                        border:`1.5px solid ${on?onCol:fieldBorder}`,background:on?(cute?mixWhite(th.main,0.85):"#E3EEF7"):fieldBg,
                        color:on?onCol:fieldText,boxShadow:on?`0 3px 10px ${onCol}33`:"none"}}>
                      {ic&&<EmojiIcon emoji={ic} size={16}/>}{a.name}
                    </button>
                  );
                })}
              </div>
              {/* 내용 입력 */}
              <p style={{fontSize:13,fontWeight:800,margin:"0 0 7px",color:subColor}}>무엇을 할 거야?</p>
              <input value={kidAddText} onChange={e=>setKidAddText(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&canAdd&&kidAddMission()} autoFocus
                placeholder="예: 책 30분 읽기"
                style={{...inputStyle,marginBottom:12}}/>
              {/* [사용자 확정 2026-08-11] 보상이 늘 10/10 로 정해져 있는데 어디에도 안 적혀 있었다 */}
              <p style={{fontSize:12.5,fontWeight:800,margin:"0 0 14px",color:subColor,textAlign:"center"}}>
                성공하면 받을 선물 <EmojiIcon emoji={TM.xpEmoji} size={12.5} style={{verticalAlign:"-0.18em",marginRight:3}}/>{DEFAULT_HOMEWORK_SCORE}{TM.xpUnit} · <EmojiIcon emoji={TM.coinEmoji} size={12.5} style={{verticalAlign:"-0.18em",marginRight:3}}/>{questCoin(DEFAULT_HOMEWORK_SCORE)} {TM.coin}
              </p>
              {/* 내용은 적었는데 종류를 안 골랐으면 버튼 바로 위에 한 줄로 알려 준다 (2026-12-07) */}
              {!!kidAddText.trim()&&!kidAddAcId&&(
                <p role="alert" style={{fontSize:13.5,fontWeight:900,margin:"0 0 8px",color:cute?th.main:"#C2661C",textAlign:"center"}}>
                  <EmojiIcon emoji="☝️" size={14} style={{verticalAlign:"-0.18em",marginRight:4}}/>어떤 미션인지도 골라줘!
                </p>
              )}
              {/* 등록 버튼 — 아무것도 안 넣었으면 못 누르게 (빈 상태인데 색이 진해 눌리는 줄 알았다) */}
              <button onClick={kidAddMission} disabled={!canAdd}
                style={{width:"100%",padding:"15px",borderRadius:cute?18:14,border:"none",fontFamily:"inherit",
                  background:!canAdd?"#E4DCC8":(cute?`linear-gradient(135deg, ${th.main}, ${mixWhite(th.main,0.3)})`:"linear-gradient(135deg, #6E9CB8, #5E93C5)"),
                  color:!canAdd?"#A79E8D":"#fff",fontSize:16,fontWeight:900,cursor:canAdd?"pointer":"default",
                  boxShadow:!canAdd?"none":(cute?`0 8px 20px ${th.main}40`:"0 6px 18px rgba(40,73,92,0.30)")}}>
                미션 만들기!
              </button>
            </div>
          </div>
          );
        })()}

        {/* ── 아이용 꾸미기 상점 모달 ── */}
        {/* ── 꾸미기 상점 — 내용은 src/components/camp/DecorShopSheet.jsx 로 분리 (CLAUDE.md 3).
               구매·장착 로직(buyDecor·toggleEquipDecor)과 코인 차감은 여기 App에 그대로 남는다. */}
        <DecorShopSheet
          open={showDecorShop} onClose={()=>setShowDecorShop(false)}
          kidSkin={kidSkin} th={th} TM={TM}
          coin={getChildCoin(childId)}
          ownedCount={getOwnedCount(childId)}
          avatarOwnedCount={getAvatarOwned(childId).length}
          equipped={equippedDecor[childId]||{}}
          isOwned={(id)=>isDecorOwned(childId,id)}
          priceOf={getDecorPrice}
          maxPet={isMaxPet(childId)}
          onBuy={buyDecor}
          onEquip={toggleEquipDecor}
          onOpenAvatarShop={()=>{ setShowDecorShop(false); setShowEquipShop(true); }}
          avatarNew={shopNewIds(childId).length>0}
          gender={childGender}
        />

        {/* 연속 성공 시트 — 보상 탭 '연속 성공' 카드에서 연다.
             [사용자 확정 2026-12-08] 3·3·3 으로 되돌리며 '나의 펫'에 합쳤던 것을 다시 따로 뺐다 (기록 + 도우미).
             [주의] 시트는 아이 모드 반환부 안에 있어야 한다 — 부모 모드 반환부에 두면 아이 모드에서 안 그려진다. */}
        <StreakSheet open={openStreak} onClose={()=>setOpenStreak(false)}
          dark={kidSkin!=="cute"} streak={getQuestStreak(childId)} best={getBestStreak(childId)}
          faint={CT.faint} gold={GP.gold}>
          <div style={{marginTop:20}}>
            <p style={{fontSize:15,fontWeight:900,margin:"0 0 10px",color:kidSkin!=="cute"?CAMP_SHEET.text:C.text}}>🧭 도우미</p>
            <StreakShieldCard count={getShield(childId).count} price={STREAK_SHIELD_PRICE} coin={getChildCoin(childId)}
              rescue={openStreak?getShieldRescue(childId):null} onBuy={buyStreakShield} onUse={useStreakShield} cute={kidSkin==="cute"} th={th} TM={TM}/>
          </div>
        </StreakSheet>
        {/* 상장 시트 — 캐릭터 탭 '상장' 카드에서 연다 */}
        <TitleSheet open={openTitle} onClose={()=>setOpenTitle(false)}
          dark={kidSkin!=="cute"} titles={getAllTitles(childId)}
          isUnlocked={(id)=>isTitleUnlocked(childId,id)} selectedId={getSelectedTitle(childId).id}
          onSelect={selectTitle} faint={CT.faint}
          unlockedCount={getUnlockedTitles(childId).length} totalCount={getAllTitles(childId).length} />
        {/* 레벨 상세 시트 — 캐릭터 탭 가방 카드를 누르면 연다.
            가방에는 자리가 좁아 못 넣은 것들(진화 모습·레벨 설명·남은 XP)을 여기서 본다.
            값은 전부 기존 계산 함수 그대로 쓰고, 시트는 그리기만 한다. */}
        {openLevel&&(()=>{
          const lv=getChildLevel(childId);
          const evo=getCharacterEvolution(childId);
          const g=(children.find(c=>c.id===childId)?.gender)==="girl"?"girl":"boy";
          const imgSet=(kidSkin==="cute"?BAKERY_CHAR_IMG:ADV_CHAR_IMG)[g];
          /* 다음 성장 단계 레벨과 그때 받는 성장 장비 (탐험 스킨만 — 베이커리는 장비 보상이 없다) */
          const nextEvoLevel=CHARACTER_EVOLUTIONS.find(e=>e.minLevel>lv.level)?.minLevel??null;
          const nextEvoGear=(kidSkin!=="cute"&&nextEvoLevel)
            ?((GROWTH_GEAR[g]?.[nextEvoLevel])||[]).map(id=>getAvatarItem(id)).filter(Boolean)
              .map(it=>`${itemEmoji(it,g)} ${itemLabel(it,g)}`).join(", ")||null
            :null;
          return (
            <LevelSheet open onClose={()=>setOpenLevel(false)}
              level={lv} nextLevel={getNextLevel(childId)}
              progress={getLevelProgressInfo(childId)}
              desc={LEVEL_DESCRIPTION[lv.level]||""}
              title={getSelectedTitle(childId)}
              charImg={imgSet[ADV_CHAR_STAGE_OF(lv.level)]}
              evo={{emoji:(kidSkin!=="cute"?evo.badge:null)||evo.avatar?.[g]||evo.badge||"🧬",stage:ADV_CHAR_STAGE_OF(lv.level),
                name:evo.name,msg:evoMsgView(evo.name,kidSkin)||""}}
              coin={getChildCoin(childId)} xp={getChildXP(childId)} streak={getQuestStreak(childId)}
              nextEvoLevel={nextEvoLevel}
              nextEvoGear={nextEvoGear}
              labels={{coin:TM.coin,xp:TM.xp,xpUnit:TM.xpUnit,coinEmoji:TM.coinEmoji,xpEmoji:TM.xpEmoji}} />
          );
        })()}
        {/* 탐험 기록 시트 — 캐릭터 탭 '탐험 기록' 카드에서 연다 */}
        <HistorySheet open={openHistory} onClose={()=>setOpenHistory(false)}
          dark={kidSkin!=="cute"} items={getScoreHistory(childId)}
          logInfo={getAdventureLogInfo} logBar={getDungeonLogBar}
          logName={T.logName||"활동 기록"} faint={CT.faint}
          xpEmoji={TM.xpEmoji} coinEmoji={TM.coinEmoji} gold={GP.gold}
          onOpenReport={kidSkin!=="cute"?()=>setReportOpen({cid:childId,auto:false}):undefined} />
        {/* 나의 펫 시트 — 캐릭터 탭 '나의 펫' 카드에서 연다 */}
        <PetSheet open={openPet} onClose={()=>setOpenPet(false)}
          dark={kidSkin!=="cute"} stage={getPetStage(childId)} skin={kidSkin}
          pet={getPet(childId)}
          themeMain={th.main} boxName={TM.box} boxEmoji={TM.boxEmoji}
          streak={getQuestStreak(childId)} best={getBestStreak(childId)}>
          {/* [2026-12-08] 연속 기록·도우미는 다시 '연속 성공' 시트로 돌려보냈다 (3·3·3 복구) */}
          {/* [사용자 확정 2026-11-30] 펫(최종 진화 시 해제) — 꾸미기 상점에서 옮겨 왔다. 잠금·구매·착용은 그대로 */}
          {DECOR_GROUPS.filter(g=>g.key==="petskin").map(g=>(
            <DecorGroup key={g.key} grp={g} kidSkin={kidSkin} th={th} TM={TM} marginTop={20}
              coin={getChildCoin(childId)} equipped={equippedDecor[childId]||{}}
              isOwned={(id)=>isDecorOwned(childId,id)} priceOf={getDecorPrice}
              maxPet={isMaxPet(childId)} onBuy={buyDecor} onEquip={toggleEquipDecor}/>
          ))}
        </PetSheet>
        {/* 보물창고 시트 — 캐릭터 탭 '보물창고' 카드에서 연다 */}
        <TreasureSheet open={openTreasure} onClose={()=>setOpenTreasure(false)}
          dark={kidSkin!=="cute"} skin={kidSkin} treasure={getChildTreasure(childId)}
          onOpen={openTreasureBox} themeMain={th.main} faint={CT.faint}
          boxName={TM.box} bookEmoji={TM.bookEmoji} bookName={TM.book} />
        {/* 은행 — src/components/camp/BankSheet.jsx (코인 옮기기·저장은 위 bankDeposit/bankWithdraw) */}
        <BankSheet open={openBank} onClose={()=>setOpenBank(false)}
          dark={kidSkin!=="cute"} today={TODAY} bank={getChildBank(bankData,childId)} coin={getChildCoin(childId)}
          coinEmoji={TM.coinEmoji} coinName={TM.coin}
          onDeposit={(pid,amt)=>bankDeposit(childId,pid,amt)}
          onClaim={(id)=>bankWithdraw(childId,id,false)}
          onWithdrawEarly={(id)=>bankWithdraw(childId,id,true)} />
        {/* 아이템 상점 시트 — 캐릭터 탭 '아이템 상점' 카드에서 연다 */}
        <ItemShopSheet open={openRewardShop} onClose={()=>setOpenRewardShop(false)}
          dark={kidSkin!=="cute"} skin={kidSkin} coin={getChildCoin(childId)}
          rewards={getChildRewards()} hasPending={(id)=>hasPendingRewardRequest(childId,id)}
          onRequest={requestReward} themeMain={th.main}
          coinName={TM.coin} coinEmoji={TM.coinEmoji} goldDark={GP.dark} gold={GP.gold}
          approvedCount={getApprovedRewardCount(childId)} parentLabel={PT.role}
          /* [사용자 확정 2026-12-08] 저축이 보상 탭 카드로 돌아가 상점 머리 저축 칩은 뺐다 (bankChip 미전달 → 안 그림) */ />
        {/* ── 아바타 꾸미기 상점 모달 (신규) ── */}
        <EquipmentShop
          open={showEquipShop}
          onClose={()=>setShowEquipShop(false)}
          coins={getChildCoin(childId)}
          owned={getAvatarOwned(childId)}
          equipped={getAvatarEquipped(childId)}
          baseCharImg={getAvatarBaseCharImg(childId)}
          gender={(children.find(c=>c.id===childId)?.gender)==="girl"?"girl":"boy"}
          coinEmoji={TM.coinEmoji}
          onBuy={buyAvatarItem}
          onBuyMany={buyAvatarItems}
          onToggle={toggleAvatarItem}
          level={getChildLevel(childId)?.level||1}
          newIds={shopNewIds(childId)}
          onSeeItem={(id)=>markShopSeen(childId,"items",[id])}
        />
        {/* 발견 도감 — 탐험일지의 '도감' 버튼으로 연다 */}
        <DiscoveryBook
          open={openDiscoveryBook}
          onClose={()=>setOpenDiscoveryBook(false)}
          data={discoveryData}
          childId={childId}
          childName={children.find(c=>c.id===childId)?.name||""}
        />

        {/* 아이용 헤더 - RPG 상태창 */}
        <div style={kidSkin==="cute"
          ?{position:"relative",zIndex:1,background:`radial-gradient(130% 100% at 85% -20%, ${mixWhite(th.main,0.30)}, transparent 60%), ${GP.headerBg}`,
            padding:"18px 18px 20px",color:GP.onDark,borderRadius:"0 0 32px 32px",boxShadow:`0 10px 32px ${th.main}33`,overflow:"hidden"}
          // 탐험(목업형): 헤더를 장면 위 absolute 오버레이로 — 높이와 무관하게 배경이 화면 최상단까지 참
          :{position:"absolute",top:0,left:0,right:0,zIndex:6,
            background:"linear-gradient(180deg, rgba(245,250,255,0.30) 0%, rgba(245,250,255,0.0) 62%, transparent 100%)",
            padding:"18px 18px 0",color:GP.onDark,pointerEvents:"none"}}>
          {/* 헤더 장식 버블 (베이커리만) */}
          {kidSkin==="cute"&&<>
          <div style={{position:"absolute",top:-30,right:30,width:90,height:90,borderRadius:"50%",background:`${th.main}1f`,pointerEvents:"none"}}/>
          <div style={{position:"absolute",bottom:-24,left:-10,width:70,height:70,borderRadius:"50%",background:GP.bubble,pointerEvents:"none"}}/>
          </>}
          {/* [사용자 확정 2026-11-27] 맨 위 상태바 — 코인 · 점수 · 연속달성을 반투명 흰 알약 한 줄로.
              아래 인사말·원형 버튼들은 이 줄 높이만큼(약 48px) 자연스럽게 내려간다. 캐릭터 발밑 Lv·상장은 그대로. */}
          {/* [사용자 확정 2026-11-27] 화면 맨 위에 바짝(위 약 9px)·양옆 14px 만 남기고 가로로 넓게 */}
          {/* [사용자 요청 2026-12-06] 첫 줄 ⭐ · 💎 · 🔥 유리 알약 + 그 아래 테두리 없는 목표 줄.
              둘째 줄은 레벨 진행(왼쪽) · 펫 진행(오른쪽)을 양 끝에 두고, 막대는 양쪽 같은 길이(115px). */}
          <div style={{display:"flex",flexDirection:"column",gap:4,margin:"-9px -4px 14px",position:"relative",pointerEvents:"none"}}>
            <div role="status" aria-label={`${TM.xp} ${getChildXP(childId).toLocaleString()}${TM.xpUnit}, ${TM.coin} ${getChildCoin(childId).toLocaleString()}, 연속 ${getQuestStreak(childId)}일`}
              /* [사용자 확정 2026-11-27] 맑은 유리 느낌 — 둥근 네모·흐림 10px·얇은 흰 테두리·아주 옅은 그림자, 위아래 슬림.
                 [2026-12-07] ⭐ · 💎 · 🔥 순서로 가운데에 고르게 모은다 */
              style={{display:"flex",alignItems:"center",justifyContent:"center",gap:16,padding:"5px 12px",borderRadius:11,background:"rgba(255,255,255,0.76)",
                backdropFilter:"blur(10px)",WebkitBackdropFilter:"blur(10px)",boxShadow:"0 2px 8px rgba(0,0,0,0.06)",border:"1px solid rgba(255,255,255,0.9)",
                fontFamily:"'Cafe24Ssurround','Apple SD Gothic Neo','Noto Sans KR',sans-serif",whiteSpace:"nowrap",maxWidth:"100%",boxSizing:"border-box",lineHeight:1.4}}>
              {[
                {e:TM.xpEmoji,n:getChildXP(childId).toLocaleString(),u:TM.xpUnit},
                {e:TM.coinEmoji,n:getChildCoin(childId).toLocaleString(),u:""},
                {e:"🔥",n:String(getQuestStreak(childId)),u:"일"},
              ].map((it,i)=>(
                <Fragment key={i}>
                  {i>0&&<span aria-hidden="true" style={{width:1,height:11,background:"rgba(0,0,0,0.08)"}}/>}
                  {/* 숫자는 진하게, 단위는 한 단계 작고 연하게 */}
                  <span style={{display:"inline-flex",alignItems:"center",gap:4}}>
                    <EmojiIcon emoji={it.e} size={14}/>
                    {/* 숫자와 단위는 붙여서 '80점' (사이 띄우지 않음) */}
                    <span><span className="km-num" style={{fontSize:14,fontWeight:700,color:"#2F2416"}}>{it.n}</span>{it.u&&<span style={{fontSize:11,color:"#9CA3AF"}}>{it.u}</span>}</span>
                  </span>
                </Fragment>
              ))}
            </div>
            {/* [사용자 확정 2026-11-30] 목표 안내 — 레벨업까지 남은 점수 · 펫 진화까지 남은 연속 일수.
                펫은 '최고 연속 기록'으로 진화하지만, 남은 일수는 '현재 연속' 기준으로 센다(사용자 확정 2026-12-04).
                [2026-12-06] 알약 없이 배경 위에 바로 — 글자는 작고 연하게 + 흰 그림자로 가독성, 막대는 무지개 */}
            {(()=>{
              const nx=getNextLevel(childId), lp=getLevelProgressInfo(childId);
              const pst=getPetStage(childId), goal=nextPetStreakGoal(pst), cur=getQuestStreak(childId);
              const cuteK=kidSkin==="cute";
              const B=({children})=><span style={{fontSize:11.5,fontWeight:700,color:"rgba(47,36,22,0.88)"}}>{children}</span>;
              const lvPct=nx?Math.max(0,Math.min(100,Number(lp.percent)||0)):100;
              const petPct=goal==null?100:(goal>0?Math.min(100,Math.round((cur/goal)*100)):100);
              /* [사용자 확정 2026-12-07] 무지개 대신 아이콘에 맞춘 2색 — 레벨 ⭐ 노랑→주황, 펫 🔥 주황→코랄 */
              const GRAD_LV="linear-gradient(90deg, #FFD43B 0%, #FF922B 100%)";
              const GRAD_PET="linear-gradient(90deg, #FFA94D 0%, #FF6B6B 100%)";
              const Bar=({pct,label,fill})=>(
                <span role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}
                  style={{display:"block",width:115,flexShrink:0,height:3.5,marginTop:2,borderRadius:2,background:"rgba(255,255,255,0.45)",overflow:"hidden"}}>
                  <span style={{display:"block",width:`${pct}%`,height:"100%",borderRadius:2,background:fill,transition:"width .4s ease"}}/>
                </span>
              );
              /* 막대는 양쪽 모두 115px로 같은 길이 (2026-12-07) — 왼쪽은 왼끝, 오른쪽은 오른끝에 맞춰 대칭.
                 문구가 115px보다 길어도 글자는 잘리지 않고 막대만 끝선에 붙는다. */
              /* [사용자 확정 2026-12-08] 누르면 — 레벨 쪽은 보상 탭 가방과 같은 레벨 시트, 펫 쪽은 '나의 펫' 시트.
                 글자·막대가 작아 위아래로 손가락 자리를 넓혀 두고(패딩 + 같은 크기 음수 여백) 자리는 그대로 */
              const Item=({children,pct,label,align,textAlign=align,fill,onPress,aria})=>(
                <button type="button" onClick={onPress} aria-label={aria}
                  style={{display:"inline-flex",flexDirection:"column",alignItems:align,flexShrink:0,
                    background:"none",border:"none",padding:"6px 0 10px",margin:"-6px 0 -10px",font:"inherit",color:"inherit",textShadow:"inherit",
                    cursor:"pointer",pointerEvents:"auto",WebkitTapHighlightColor:"transparent",textAlign:"inherit"}}>
                  {/* 왼쪽 항목은 글자도 막대 왼끝에, 오른쪽 항목(진화까지 N일)은 글자를 막대 가운데에 (사용자 요청 2026-12-07) */}
                  <span style={{display:"flex",alignItems:"center",justifyContent:textAlign,alignSelf:"stretch",gap:3}}>{children}</span>
                  <Bar pct={pct} label={label} fill={fill}/>
                </button>
              );
              const petWord=cuteK?"성장":"진화";
              return (
                <div aria-label="다음 목표"
                  style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8,padding:"2px 18px 0",background:"none",border:"none",boxShadow:"none",backdropFilter:"none",WebkitBackdropFilter:"none",
                    fontFamily:"'Cafe24Ssurround','Apple SD Gothic Neo','Noto Sans KR',sans-serif",fontSize:10.5,color:"rgba(47,36,22,0.72)",textShadow:"0 1px 2px rgba(255,255,255,0.65)",
                    whiteSpace:"nowrap",lineHeight:1.25,boxSizing:"border-box",overflow:"hidden"}}>
                  <Item pct={lvPct} label="다음 레벨 진행률" align="flex-start" fill={GRAD_LV}
                    aria="내 레벨 자세히 보기" onPress={()=>setOpenLevel(true)}>
                    {nx
                      ? <><EmojiIcon emoji={TM.xpEmoji} size={11}/>다음 레벨까지 <B>{Math.max(0,Number(lp.remainXp)||0).toLocaleString()}{TM.xpUnit}</B></>
                      : <><EmojiIcon emoji={TM.xpEmoji} size={11}/>최고 레벨 달성!</>}
                  </Item>
                  <Item pct={petPct} label={`펫 ${petWord} 진행률`} align="flex-end" textAlign="center" fill={GRAD_PET}
                    aria="나의 펫 보기" onPress={()=>{ setOpenPet(true);
                      if(goal==null&&!petShopSeen[childId]){ const n={...petShopSeen,[childId]:true}; setPetShopSeen(n); save("v6_petshop_hint",n); } }}>
                    {goal==null
                      ? <><EmojiIcon emoji="🐾" size={11}/>{petWord} 완료!</>
                      : <><EmojiIcon emoji="🔥" size={11}/>{petWord}까지 <B>{Math.max(1,goal-cur)}일</B></>}
                  </Item>
                </div>
              );
            })()}
          </div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:kidSkin==="cute"?"center":"flex-start",position:"relative",pointerEvents:"auto"}}>
            {kidSkin==="cute" ? (
            <div style={{display:"flex",alignItems:"center",gap:11}}>
              <div style={{width:52,height:52,borderRadius:"50%",background:GP.chipBg,border:`2.5px solid ${GP.chipBorder}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0,boxShadow:"0 4px 14px rgba(0,0,0,0.10)"}}>{_skin.selectEmoji}</div>
              <div>
                <p style={{fontSize:13,opacity:0.75,margin:0,fontWeight:900,letterSpacing:1.5,color:GP.onDarkSub}}>BAKER</p>
                <h1 style={{fontSize:24,fontWeight:900,margin:"3px 0 0",color:GP.onDark}}>{curChild?.name}</h1>
              </div>
            </div>
            ) : (()=>{
              // 개방감: 나침반·PLAYER·이름 대신 말풍선 문구를 헤더 텍스트로 (목업 스타일: 진한 글자 + 초록 2색)
              const _q=getTodayQuestProgress(childId,childDate||TODAY);
              const _msg=getHeaderGreeting(_q,getTotalTreasureCount(childId),childDate||TODAY);
              // 문구 끝 이모지는 글자보다 커 보여서 분리해 작게 표시
              const _em=_msg.match(/([\p{Extended_Pictographic}\u{FE0F}\u{200D}]+)\s*$/u);
              const _emoji=_em?_em[1]:"";
              // 줄바꿈은 문구 데이터의 \n이 정한다 (gameData.jsx의 SKINS[].progress).
              // 예전엔 여기서 '첫 띄어쓰기'를 기계적으로 잘라 "거의 / 다 왔어, 조금만 더!"처럼
              // 의미가 끊겼다. \n이 없는 문구는 그냥 한 줄로 나온다.
              const _lines=(_em?_msg.slice(0,_em.index):_msg).trimEnd().split("\n");
              // 꾸미기 배경(darkStage: 밤 톤) 장착 시 무대가 어두워짐 → 응원문구를 밝은 크림색+어두운 그림자로 반전해 가독성 유지
              const _onDark=!!getEquipped(childId,"bg")?.darkStage;
              /* "전부 클리어!"만 있으면 심심하다 (사용자 확정 ⑥) — 발견 지점을 지나간
                 날엔 그 아래에 오늘의 발견 한 줄 + (이벤트 날) 만남 한 줄을 작게 붙인다.
                 발견은 미션과 무관하므로 미션 진행 문구("조금만 더!") 아래에도 붙을 수 있다.
                 [버그 수정] 만남(이벤트)은 발견과 완전히 별개다 — 예전엔 발견이 있는 날에만
                 만남 줄을 계산해서, 지도엔 동물이 나타났는데 무대엔 아무 말이 없는 날이 있었다
                 (학원이 없는 날·아직 발견 지점을 안 지난 시간대). 이제 각자 판정한다. */
              const _dde=getDiscoveryOn(discoveryData,childId,childDate||TODAY);
              const _ddi=_dde?getDiscovery(_dde.id):null;
              const _dev=rollEvent(childId,childDate||TODAY);
              /* [버그 수정 2026-08-13] 무지개는 이벤트 뽑기와 별개로 확률(3.3%)로도 뜬다.
                 그런 날엔 지도엔 무지개가 걸렸는데 무대엔 아무 말이 없었다.
                 그날 이벤트가 무지개가 아니면서 무지개가 떠 있으면 그 한 줄을 따로 붙인다. */
              const _rain=rollRainbow(childId,childDate||TODAY,_dev?.id||null);
              const _rainLine=(_rain&&_dev?.id!=="ev_rainbow")
                ? DISCO_EVENTS.find(e=>e.id==="ev_rainbow") : null;
              /* [사용자 확정 2026-08-05] 전설 탈것이 걸린 날 뜨던 한 줄
                 ("✨ 오늘은 특별한 탐험! 🐉 드래곤과 함께 떠나요!")은 뺐다.
                 무대 문구는 응원 한 줄 + 발견/만남 한 줄이면 충분하다.
                 탈것은 미션 탭에서 직접 타는 것으로 충분히 드러난다. */
              // 써라운드는 그 자체가 Bold(700) 폰트라 예전의 0.4px 스트로크 보정은 제거 (겹치면 뭉개진다)
              return (
                /* [사용자 확정 2026-12-07] 인사말을 누르면 바로 미션 탭으로 */
                <h1 data-kid-greet="" role="button" tabIndex={0} aria-label={`${_msg.replace(/\n/g," ")} — 미션 보러 가기`}
                  onClick={goKidMissionTab}
                  onKeyDown={e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); goKidMissionTab(); } }}
                  style={{cursor:"pointer",fontFamily:"'Cafe24Ssurround','Apple SD Gothic Neo','Noto Sans KR',sans-serif",fontSize:22,fontWeight:400,margin:"14px 0 0 24px",position:"relative",top:18,left:7,lineHeight:1.3,letterSpacing:"0.01em",maxWidth:"62%",
                  /* '내아바타' 안내가 떠 있는 동안은 인사말을 잠깐 숨긴다 — 같은 자리에 겹친다 (2026-11-21) */
                  color:_onDark?"#FFF3D9":"#3F2D1C",
                  // 밝은 무대: 흰 글로우 대신 옅은 웜브라운 그림자 — 흰 구름 위에서도 글자가 묻히지 않게
                  textShadow:_onDark?"0 1px 2px rgba(10,20,15,0.6), 0 3px 14px rgba(0,0,0,0.4)":"0 1px 0 rgba(255,255,255,0.65), 0 0 8px rgba(255,255,255,0.35)"}}>{/* 밝은 무대: 어두운 그림자 대신 옅은 흰 테두리 빛 — 깔끔하고 또렷하게 (2026-11-27) */}
                  {/* 줄 사이에 띄어쓰기를 함께 둔다 — 한 줄로 이어 읽힐 때 '신나는탐험'처럼 붙지 않게 (2026-11-26) */}
                  {/* [브랜딩 2단계 2026-12-13] 데이터 연동 문구는 줄이 길다 — 2줄을 넘으면 글자를 1px씩 줄여(최소 GREET_FONT_MIN) 2줄에 맞춘다 */}
                  <span ref={fitGreetLines} style={{display:"block"}}>
                    {_lines.map((ln,i)=><Fragment key={i}>{i>0&&<>{" "}<br/></>}{ln}</Fragment>)}
                    {_emoji&&<EmojiIcon emoji={_emoji} size="0.64em" style={{verticalAlign:"-0.08em",marginLeft:3}}/>}
                  </span>
                  {/* 발견·만남 줄은 응원 문구에서 한 뼘 떨어뜨린다 (사용자 조정: 9→18px) */}
                  {_ddi&&<span style={{display:"block",fontSize:13.5,marginTop:18,opacity:0.96}}><DiscoveryIcon d={_ddi} size={13.5} style={{verticalAlign:"-0.18em",marginRight:3}}/>{_ddi.msg}</span>}
                  {_dev&&<span style={{display:"block",fontSize:13.5,marginTop:_ddi?4:18,opacity:0.9}}><EmojiIcon emoji={_dev.emoji} size={13.5} style={{verticalAlign:"-0.18em",marginRight:3}}/>{_dev.msg}</span>}
                  {_rainLine&&<span style={{display:"block",fontSize:13.5,marginTop:(_ddi||_dev)?4:18,opacity:0.9}}><EmojiIcon emoji={_rainLine.emoji} size={13.5} style={{verticalAlign:"-0.18em",marginRight:3}}/>{_rainLine.msg}</span>}
                </h1>
              );
            })()}
            {/* [사용자 확정 2026-11-27] 상단 상태바와 띄우고 왼쪽 인사말 높이와 맞추려 탐험 뱃지 묶음을 16px 내림
                [사용자 확정 2026-12-07] 인사말과 함께 12px 더 내림 — 아래 무대가 밀리지 않게 자리(top)만 옮긴다 */}
            <div style={{display:"flex",flexDirection:"column",gap:kidSkin==="cute"?7:9,alignItems:kidSkin==="cute"?"stretch":"flex-end",marginTop:kidSkin==="cute"?0:16,
              ...(kidSkin==="cute"?null:{position:"relative",top:12})}}>
              {/* [탐험] 사용자 원화 원형 뱃지 버튼 2종 위아래 배치 (엄마용 / 아이 전환) — 베이커리는 기존 칩·셀렉트 유지
                  [사용자 확정 2026-09-28] 보호자 호칭(엄마/아빠)에 맞춰 뱃지 그림 자체가 바뀐다 —
                  btn-parent.webp(엄마모드) / btn-parent-dad.webp(아빠모드), 둘 다 그림 안에 글자가
                  박혀 있다. */}
              {isKidOnly?null:kidSkin==="cute"?(
              <div style={{display:"flex",gap:7,alignItems:"center",justifyContent:"flex-end"}}>
                <button onClick={()=>{ setAppMode("parent"); setTab("home"); }}
                  style={{...jellyChip({border:`1.5px solid ${GP.chipBorder}`,background:GP.chipBg,borderRadius:14}),flex:kidsView.length>1?1:"none",color:GP.chipText,padding:"9px 13px",fontSize:13,fontWeight:900,cursor:"pointer",whiteSpace:"nowrap",boxShadow:`0 3px 9px ${th.main}26`,textShadow:"none"}}>
                  <EmojiIcon emoji={PT.emoji} size={13} style={{verticalAlign:"-0.15em",marginRight:4}}/>{PT.chip}
                </button>
              </div>
              ):(
              <button onClick={()=>{ setAppMode("parent"); setTab("home"); }} className="jelly-tap"
                style={{background:"none",border:"none",padding:0,cursor:"pointer",lineHeight:0}}>
                <img src={parentGender==="dad"?"assets/btn-parent-dad.webp":"assets/btn-parent.webp"} alt={PT.roleMode}
                  style={{width:47,height:"auto",display:"block",filter:"drop-shadow(0 3px 9px rgba(155,114,74,0.30))"}}/>
              </button>
              )}
              {kidsView.length>1&&(kidSkin==="cute"?(
                <select value={childId} onChange={e=>{
                  setChildId(e.target.value);
                  setChildDate(TODAY);
                  setChildTab("area");
                  setShowChildRewards(false);
                  setShowChildXP(false);
                  setOpenRewardId(null);
                }} style={{...jellyChip({border:`1.5px solid ${GP.chipBorder}`,background:GP.chipBg,borderRadius:14}),width:"100%",boxSizing:"border-box",color:GP.chipText,padding:"9px 10px",fontSize:13,fontWeight:900,outline:"none",boxShadow:`0 3px 9px ${th.main}26`,textShadow:"none"}}>
                  {kidsView.map(c=>(
                    <option key={c.id} value={c.id} style={{color:C.text}}>{getGenderEmoji(c)} {c.name}</option>
                  ))}
                </select>
              ):(
                /* 아이 전환 뱃지 — 앱이 직접 그리는 목록을 뱃지 오른쪽 끝에 맞춰 아래로 편다.
                   [버그 수정 2026-08-16] 예전엔 그림 위에 투명 <select>를 겹쳐 브라우저 기본 목록을
                   띄웠는데, PC에서는 그 목록이 52px짜리 뱃지 왼쪽 끝에 붙어 오른쪽으로 펼쳐져
                   430px 앱 화면 밖 — 화면 끄트머리 — 에 걸쳐 떠 버렸다(사용자 제보).
                   right:0 로 붙이면 목록이 앱 안쪽으로만 자라므로 어떤 화면 폭에서도 안 삐져나온다. */
                <div style={{position:"relative",lineHeight:0,zIndex:40}}>
                  <button className="jelly-tap" onClick={()=>setChildPickOpen(v=>!v)}
                    aria-haspopup="listbox" aria-expanded={childPickOpen} aria-label="아이 선택"
                    style={{background:"none",border:"none",padding:0,cursor:"pointer",lineHeight:0,display:"block"}}>
                    <img src="assets/btn-child-switch.webp" alt="아이 선택"
                      style={{width:47,height:"auto",display:"block",filter:"drop-shadow(0 3px 9px rgba(155,114,74,0.30))"}}/>
                  </button>
                  {childPickOpen&&(<>
                    {/* 바깥 아무 데나 누르면 닫힌다 */}
                    <div onClick={()=>setChildPickOpen(false)} style={{position:"fixed",inset:0,zIndex:0}}/>
                    <div role="listbox" aria-label="아이 선택"
                      style={{position:"absolute",top:"100%",right:0,marginTop:6,zIndex:1,minWidth:134,maxWidth:230,
                        background:GP.boxSolid,border:`1px solid ${GP.boxBorder}`,borderRadius:14,padding:5,
                        boxShadow:"0 12px 28px rgba(0,0,0,0.38)",lineHeight:1.2,animation:"popInUp .18s ease both"}}>
                      {kidsView.map(c=>{
                        const on=c.id===childId;
                        return (
                          <button key={c.id} role="option" aria-selected={on}
                            onClick={()=>{
                              setChildPickOpen(false);
                              setChildId(c.id);
                              setChildDate(TODAY);
                              setChildTab("area");
                              setShowChildRewards(false);
                              setShowChildXP(false);
                              setOpenRewardId(null);
                            }}
                            style={{display:"block",width:"100%",textAlign:"left",border:"none",fontFamily:"inherit",
                              background:on?`${GP.themePoint||th.main}55`:"transparent",color:GP.boxText,
                              borderRadius:10,padding:"10px 12px",fontSize:13.5,fontWeight:900,cursor:"pointer",
                              whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
                            {getGenderEmoji(c)} {c.name}
                          </button>
                        );
                      })}
                    </div>
                  </>)}
                </div>
              ))}
              {/* (삭제됨 2026-11-27) 성장↔내아바타 전환 뱃지·첫 구매 안내 — 캐릭터를 아바타 하나로 통합(사용자 확정). 엄마모드·아이선택만 남김 */}
            </div>
          </div>
        </div>

        {/* ── 대형 캐릭터 영웅 무대 (메인 주인공) ── */}
        {/* 무대 — src/components/HeroStage.jsx 로 분리 (CLAUDE.md 3). 값·함수는 D 하나로 전달 */}
        <div>
          <HeroStage D={{ GP, th, kidSkin, childId, childDate, children, discoveryData, dungeonShinyBg, DungeonScenery, BakeryScenery, AdventureBgScenery, getAvatarBaseCharImg, getAvatarEquipped, getCharMode, getChildLevel, getEquipped, getPet, getProgressMessage, getSelectedTitle, getTodayQuestProgress, setChildTab, toggleCharDisplayMode }} />
        </div>

        {/* 아이용 탭 */}
        {(()=>{
          const charLabel = kidSkin==="cute" ? T.tabs.character : `${getGenderEmoji(curChild)} 내 캐릭터`;
          const isCute=kidSkin==="cute";
          const tabEls = [["area",T.tabs.area],["today",T.tabs.quest],["growth",charLabel]].map(([k,label])=>{
            const on=childTab===k;
            // RPG 스킨: 선택 탭 = 테마별 판타지 3단 그라데이션 (진→중→밝).
            const fan=GP.themeFan||[mixBlack(th.main,0.30),th.main,mixWhite(th.main,0.20)];
            const tpBase=GP.themePoint||th.main;
            const rpgActiveBg=`linear-gradient(135deg, ${fan[0]} 0%, ${fan[1]} 55%, ${fan[2]} 100%)`;
            return (
            <button key={k} onClick={()=>setChildTab(k)} className="jelly-tap"
              style={{flex:1,position:"relative",overflow:"hidden",
                border:isCute?"none":(on?"1px solid rgba(255,255,255,.15)":"1px solid rgba(255,255,255,.10)"),
                borderRadius:14,padding:"12px 4px",
                background:on?(isCute?(GP.tabActive||`linear-gradient(135deg, ${GP.gold}, ${th.main})`):rpgActiveBg):"transparent",
                color:on?"#fff":(isCute?GP.boxSub:"rgba(255,255,255,.86)"),fontSize:14.5,fontWeight:900,cursor:"pointer",letterSpacing:0.3,whiteSpace:"nowrap",
                boxShadow:on?(isCute?`0 5px 16px ${th.main}44`:`0 0 18px rgba(255,255,255,.10), 0 0 30px ${tpBase}55, inset 0 1px 0 rgba(255,255,255,.18)`):"none",
                textShadow:on&&!isCute?"0 1px 3px rgba(20,15,60,.4)":(!isCute?"0 1px 3px rgba(0,0,0,.6)":"none"),
                animation:on?"tabBounce .4s ease-out":"none",transition:"color .2s"}}>
              {label}
            </button>
          );});
          // 베이커리: 기존 카드형 탭 유지
          if(isCute) return (
            <div style={{position:"relative",zIndex:1,display:"flex",background:GP.boxSolid,margin:"16px 16px 0",borderRadius:18,padding:6,border:`1px solid ${GP.boxBorder}`,boxShadow:SHADOW.md,gap:6}}>
              {tabEls}
            </div>
          );
          // 탐험: 하단 시트(레벨바+3타일) — 표시부는 HomeSheet 컴포넌트로 분리(CLAUDE.md 3번 점진 분리)
          const _cur=getChildLevel(childId);
          const _qp=getTodayQuestProgress(childId,childDate||TODAY);
          /* [사용자 확정 2026-12-07] 할 일이 있을 때만 탭에 알림 — 미션: 남은 개수 배지, 보상: 빨간 점
             (열 수 있는 보물상자가 있거나 만기된 저축이 있을 때. 휴대폰 날짜를 되돌린 경우 만기는 안 센다) */
          const _b=getChildBank(bankData,childId);
          const _matured=bankClockBack(_b,TODAY)?0:bankMaturedCount(_b,TODAY);
          const _tiles=[
            {k:"area",title:"탐험",sub:`${childTodayAc.length}곳`,icon:"🗺️"},
            {k:"today",title:"미션",sub:_qp.total>0?`${_qp.total-Math.round(_qp.total*_qp.percent/100)}개 남음`:"지금 주세요",icon:"🎯",
              badge:Math.max(0,_qp.total-_qp.done)},
            {k:"growth",title:"보상",sub:`레벨 ${_cur.level}`,icon:getGenderEmoji(curChild),
              dot:getTotalTreasureCount(childId)>0||_matured>0},
          ];
          return (
            /* [사용자 확정 2026-08-08] 캐릭터 탭에는 날짜바를 안 쓴다 —
               레벨·코인처럼 '오늘'과 무관한 값만 있어서 날짜를 옮길 일이 없다.
               null 을 주면 시트가 날짜바 칸 자체를 그리지 않는다. */
            <HomeSheet dateNav={childTab==="growth"?null:dateNav}
              tiles={_tiles} activeTab={childTab} onSelect={setChildTab} />
          );
        })()}

        {/* 탭 본문 — 세 탭 모두 종이색(KID_PAPER.sheet).
            원래는 캐릭터 탭만 #FBF3ED 였다: 가방·아이콘 원화가 회청색(#F0F3F3) 위에서
            가장자리가 떠 보였기 때문. 탐험 탭도 양피지 지도·초록 일지·원화 아이콘이
            들어오면서 같은 문제가 생겨, 2026-08-27 전체 색 점검 때 셋을 통일했다.
            (사용자 확정: 배경 그림은 안 쓴다) */}
        <div key={childTab} className={kidSkin==="cute"?undefined:"amTabFill"} style={{padding:kidSkin==="cute"?"16px":"6px 16px 16px",position:"relative",zIndex:2,animation:"popInUp .35s ease-out",background:kidSkin==="cute"?undefined:KID_PAPER.sheet}}>
          {/* ── 탐험장소 탭 (학원카드) ── */}
          {childTab==="area"&&(
            <>
              {kidSkin==="cute"&&<div style={{marginBottom:12}}>{dateNav}</div>}
              {/* 오늘의 탐험 장소 요약 카드 (가는 학원 이름 + 총 곳 수) */}
              {(()=>{
                const total=childTodayAc.length;
                // 링에 넘길 학원별 데이터(시각·수업길이·아이콘·미션완료율)
                const ringItems=childTodayAc.map(ac=>{
                  const e=getDailyEntry(childId,ac.id,childDate);
                  const hw=e.homeworks||[], td=e.todos||[];
                  const totalCnt=hw.length+td.length;
                  const doneCnt=hw.filter(h=>h.done).length+td.filter(t=>t.done).length;
                  return {
                    // id 는 _key — 같은 학원이 '보통 수업 + 보충'으로 두 번 담겨도 눌렀을 때 구분된다
                    id:ac._key, name:acKindLabel(ac), color:ac.color,
                    // 보충은 시각 대신 '보충 14:00' · '보충' 이 이름표에 찍힌다 (_label)
                    time:ac._label||ac._time||"", duration:ac._duration||40, at:ac._time||"",
                    icon:getAcademyTheme(ac.name,kidSkin,ac.kind).icon,
                    done:doneCnt, total:totalCnt,
                  };
                });
                // [탐험] 사용자 확정: '오늘의 탐험 장소' 헤더·N곳 배지·올리브 카드 삭제 —
                //        지도를 탭 바로 아래에서 화면 폭 풀블리드로 확장 (콘텐츠 패딩 상쇄)
                if(kidSkin!=="cute"){
                  /* [사용자 확정 2026-09-26] 학원이 없는 날에도 지도를 보여 준다.
                     예전엔 0곳이면 지도를 통째로 안 그려서, 학원을 안 다니는 아이는
                     탐험 탭에 '쉬는 날' 상자 하나만 있었다 — 탐험 탭인데 탐험할 게 없었다.
                     지도는 건물만 없을 뿐 길·동물·보물상자가 그대로 있어서 그림책처럼 남는다.
                     (아래 '오늘은 탐험 장소가 없어요' 상자는 그대로 둔다 — 일정이 없다는 안내다) */
                  return (
                    <>
                    {/* 섹션 구분 — 탐험지도 (캐릭터 탭 즐기기·내기록과 같은 디자인, 갈색톤 — 사용자 확정. 탭과의 여백 축소) */}
                    <div style={{display:"flex",alignItems:"center",gap:12,margin:"-4px 2px 12px"}}>
                      <div style={{flex:1,height:2,borderRadius:2,background:"linear-gradient(90deg, rgba(138,107,71,0) 10%, rgba(138,107,71,0.32))"}}/>
                      <span style={{flexShrink:0,fontSize:13.5,fontWeight:900,letterSpacing:0.4,color:"#8A6B47"}}>탐험지도</span>
                      <div style={{flex:1,height:2,borderRadius:2,background:"linear-gradient(90deg, rgba(138,107,71,0.32), rgba(138,107,71,0) 90%)"}}/>
                    </div>
                    {/* [사용자 확정 2026-08-11] 지도~탐험장소~탐험일지 사이 여백이 커서
                        아래로 한참 내려야 했다 → 구간마다 20~25%씩 줄인다 (26 → 20). */}
                    <div style={{margin:"-4px -16px 20px"}}>
                      <AdventureMap
                        items={ringItems}
                        fullBleed
                        onPick={setJournalAcId}
                        mode={isChildToday?"today":(childDate<TODAY?"past":"future")}
                        /* [사용자 확정 2026-11-27] 지도 위 아이 = 성장 캐릭터 원화(성별·진화 단계 연동, 투명 배경) */
                        charEmoji={(kidSkin==="cute"?BAKERY_CHAR_IMG:ADV_CHAR_IMG)[curChild?.gender==="girl"?"girl":"boy"]?.[ADV_CHAR_STAGE_OF(getChildLevel(childId).level)]||getMapWalker(th.main, curChild?.gender)}
                        charPlain
                        /* (삭제됨) 아이 머리 위 발견 말풍선(bubble) — 무대의 발견 한 줄과
                           중복이라 뺐다 (사용자 확정). 발견 표시는 발견 지점 칩이 계속 맡는다. */
                        spark={(()=>{
                          // 길 위 '오늘의 발견' 지점 — 자리는 날마다 다르고(고정 시드), 발견 전엔 ✨만.
                          // gain: 펫 연결 발견이면 발견 팝 순간 "🍖 먹이 +1"이 그 물건 위로 떠오른다.
                          const _dd=childDate||TODAY;
                          const _de=getDiscoveryOn(discoveryData,childId,_dd);
                          const _d=_de?getDiscovery(_de.id):null;
                          /* [사용자 확정 2026-08-27] 발견 지점은 '오늘' 아니면 안 그린다 —
                             앞날에 아무것도 없듯이, 못 받고 지나간 날도 비워 둔다.
                             그날 이미 받아 둔 게 있으면(_d) 그건 기록이라 계속 보여 준다. */
                          if(!_d && !canDiscoverOn(childId,_dd)) return null;
                          /* [사용자 확정 2026-09-26] 갈 곳이 없는 날엔 발견 지점도 안 그린다.
                             학원이 0곳이면 아이가 길을 걷지 않아(targetT=0) 그 지점에 닿을 수
                             없다 — 닿지도 못할 ✨ 를 깜빡이게 두면 헛기다리게 된다.
                             같은 이유로 아래 '오늘의 발견' 힌트 줄도 0곳인 날엔 숨긴다
                             (2026-08-09 확정). 이미 받아 둔 날(_d)은 기록이라 계속 보여 준다. */
                          if(!_d && childTodayAc.length===0) return null;
                          return {t:rollSparkT(childId,_dd),id:_d?.id||null,emoji:_d?.emoji||null,found:!!_d,gain:_d?.pet||null};   /* id: 도감 그림(DiscoveryIcon)용 (2026-12-07) */
                        })()}
                        onSparkPass={()=>handleSparkPass(childDate||TODAY)}
                        /* 발견 팝("🍖 펫 먹이")을 '그날 한 번'으로 묶는 열쇠 — 날짜를 넘겨도
                           지도는 다시 만들어지지 않아서 컴포넌트가 스스로 날을 구분하지 못한다 */
                        dayKey={childDate||TODAY}
                        eventId={rollEvent(childId,childDate||TODAY)?.id||null}
                        /* 지도에 오늘 나오는 동물 두 마리 (사용자 확정: 다섯 중 랜덤 2).
                           이벤트 동물이 그 다섯 중 하나면 반드시 포함된다 —
                           없는 동물 위에 👋 말풍선만 뜨는 일이 없도록. */
                        dayAnimals={rollMapAnimals(childId,childDate||TODAY,rollEvent(childId,childDate||TODAY)?.id||null)}
                        /* 무지개는 동물 뽑기와 별개로 드물게(5%) 뜬다 */
                        showRainbow={rollRainbow(childId,childDate||TODAY,rollEvent(childId,childDate||TODAY)?.id||null)}
                      />
                    </div>
                    </>
                  );
                }
                return (
                  <div style={kidSkin==="cute"
                    ?{position:"relative",overflow:"hidden",background:`linear-gradient(160deg, ${mixWhite(th.main,0.55)}, ${mixWhite(th.main,0.32)})`,border:`2px solid #fff`,borderRadius:34,padding:"16px",marginBottom:14,color:GP.boxText,boxShadow:`0 14px 30px ${th.main}3a, inset 0 2px 6px rgba(255,255,255,0.9), inset 0 -8px 18px ${th.main}22`,boxSizing:"border-box",display:"flex",flexDirection:"column",animation:"jellyIn .5s cubic-bezier(.34,1.56,.64,1) both"}
                    // 탐험 탭(탐험): '풀숲 들판' 느낌 — Olive(#A9B448) 계열 그라데이션 + 은은한 종이 질감, 글씨는 딥올리브로 대비
                    :{position:"relative",overflow:"hidden",background:`radial-gradient(1.3px 1.3px at 20% 30%, rgba(255,255,255,0.3), transparent), radial-gradient(1.2px 1.2px at 70% 18%, rgba(255,255,255,0.25), transparent), radial-gradient(1.3px 1.3px at 84% 66%, rgba(255,255,255,0.25), transparent), linear-gradient(150deg, #CFE175, #C2D65B)`,border:"1px solid #8EA54A",borderRadius:GP.radCard,padding:"16px",marginBottom:14,color:"#48663D",boxShadow:"0 10px 30px rgba(90,102,44,0.28), inset 0 1px 0 rgba(255,255,255,0.25)",boxSizing:"border-box",display:"flex",flexDirection:"column"}}>
                    <DungeonCardGlow/>
                    {kidSkin==="cute"&&<div style={{position:"absolute",top:0,left:0,right:0,height:"45%",background:"linear-gradient(180deg, rgba(255,255,255,0.55), rgba(255,255,255,0))",borderRadius:"34px 34px 50% 50%",pointerEvents:"none"}}/>}
                    <div style={{position:"absolute",top:-26,right:-20,width:90,height:90,borderRadius:"50%",background:"rgba(255,255,255,0.07)",pointerEvents:"none"}}/>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:total>0?4:0,position:"relative"}}>
                      <div>
                        {kidSkin==="cute"&&T.areaTag&&<p style={{fontSize:13,opacity:0.75,margin:0,fontWeight:900,letterSpacing:1.2}}>{T.areaTag}</p>}
                        <p style={{fontSize:20,fontWeight:900,margin:"3px 0 0"}}><span style={{display:"inline-block",animation:"floatBob 2.6s ease-in-out infinite"}}>{T.areaCountIcon}</span> {isChildToday?T.todayArea:`${childDt.getMonth()+1}/${childDt.getDate()} ${T.dateAreaSuffix}`}</p>
                      </div>
                      <div style={{borderRadius:999,padding:"7px 16px",background:kidSkin==="cute"?`radial-gradient(circle at 38% 30%, #fff, ${mixWhite(th.main,0.55)})`:"#EEF4D7",border:`${kidSkin==="cute"?"3px":"2px"} solid ${kidSkin==="cute"?"#fff":"#DCE8B4"}`,display:"flex",alignItems:"center",gap:5,boxShadow:kidSkin==="cute"?`0 5px 14px ${th.main}4a, inset 0 2px 4px rgba(255,255,255,0.9)`:"none",flexShrink:0,whiteSpace:"nowrap"}}>
                        <span style={{fontSize:18,fontWeight:900,color:kidSkin==="cute"?th.main:"#48663D",lineHeight:1}}>{T.areaCountIcon} {total}</span>
                        <span style={{fontSize:13,fontWeight:900,opacity:0.85,lineHeight:1}}>곳</span>
                      </div>
                    </div>
                    {total>0&&(
                    <div style={{position:"relative",marginTop:8}}>
                      {/* 탐험: 그림책 초원 맵(AdventureMap — 사용자 원화 배경+건물 오버레이) / 베이커리: 기존 캔디랜드 IslandMap 유지 */}
                      {kidSkin==="cute"?(
                      <IslandMap
                        items={ringItems}
                        night={false}
                        mode={isChildToday?"today":(childDate<TODAY?"past":"future")}
                        charEmoji={(()=>{
                          const evo=getCharacterEvolution(childId);
                          const g=curChild?.gender==="girl"?"girl":"boy";
                          return evo?.avatar?.[g] || evo?.emoji || "";
                        })()}
                      />
                      ):(
                      <AdventureMap
                        items={ringItems}
                        mode={isChildToday?"today":(childDate<TODAY?"past":"future")}
                        /* [사용자 확정 2026-11-27] 지도 위 아이 = 성장 캐릭터 원화(성별·진화 단계 연동, 투명 배경) */
                        charEmoji={(kidSkin==="cute"?BAKERY_CHAR_IMG:ADV_CHAR_IMG)[curChild?.gender==="girl"?"girl":"boy"]?.[ADV_CHAR_STAGE_OF(getChildLevel(childId).level)]||getMapWalker(th.main, curChild?.gender)}
                        charPlain
                      />
                      )}
                    </div>
                    )}
                  </div>
                );
              })()}
              {/* 탐험장소 선택 줄 — 시간순 학원을 지도 건물 아이콘으로 나열, 누르면 아래 탐험일지에 표시 (사용자 확정) */}
              {kidSkin!=="cute"&&childTodayAc.length>0&&(()=>{
                const mOf=(t)=>{const [h,m]=String(t||"23:59").split(":").map(Number);return (h||0)*60+(m||0);};
                const jList=[...childTodayAc].sort((a,b)=>mOf(a._time)-mOf(b._time));
                /* [버그 수정 2026-08-13] 같은 학원이 '보통 수업 + 보충'으로 두 번 담기면
                   id 가 같아서 두 칸이 한꺼번에 골드로 켜졌다 → 칸 구분은 _key 로 한다.
                   (_key 는 보충이면 'id-mk' 라 겹치지 않는다) */
                const _pickId=pickJournalAc(childTodayAc,childTodayDN,isChildToday);
                const _keyOf=(id)=>(childTodayAc.find(a=>a.id===id)?._key)||id;
                const selId=childTodayAc.some(a=>a._key===journalAcId)?journalAcId:_keyOf(_pickId);
                // 진행 상태(지나온/현재) — 오늘만 시간 기준, 과거 날짜는 전부 지나온 것으로
                const _now=new Date(), _nowMin=_now.getHours()*60+_now.getMinutes();
                const curId=_keyOf(_pickId);
                const isPast=(ac)=>{
                  if(childDate<TODAY) return true;
                  if(!isChildToday) return false;
                  return _nowMin >= mOf(ac._time)+(ac._duration||40);
                };
                return (
                  <AdventureSpotPicker
                    items={jList.map(ac=>({id:ac._key,name:ac._makeup?`${acKindLabel(ac)} (보충)`:acKindLabel(ac),icon:getAcademyTheme(ac.name,kidSkin,ac.kind).icon,
                      passed:isPast(ac), current:isChildToday&&ac._key===curId}))}
                    selectedId={selId}
                    onSelect={setJournalAcId}
                  />
                );
              })()}
              {/* 섹션 구분 — 탐험일지 (탐험 스킨 전용, 지도 아래·학원카드 위, 갈색톤 — 사용자 확정) */}
              {kidSkin!=="cute"&&(
                <div style={{display:"flex",alignItems:"center",gap:12,margin:"32px 2px 11px"}}>{/* [사용자 요청 2026-10-05] 탐험장소와 구분되게 21 → 32 */}
                  <div style={{flex:1,height:2,borderRadius:2,background:"linear-gradient(90deg, rgba(138,107,71,0) 10%, rgba(138,107,71,0.32))"}}/>
                  <span style={{flexShrink:0,fontSize:13.5,fontWeight:900,letterSpacing:0.4,color:"#8A6B47"}}>탐험일지</span>
                  <div style={{flex:1,height:2,borderRadius:2,background:"linear-gradient(90deg, rgba(138,107,71,0.32), rgba(138,107,71,0) 90%)"}}/>
                </div>
              )}
              {/* [사용자 확정 2026-08-24] 탐험일지 수첩 "위" — 발견은 지도를 지나오며 이미 얻은 것이라
                  수첩을 펴기 전에 먼저 보인다. [2026-10-01] '탐험일지' 머리말 아래 수첩에 붙인 메모지로. */}
              {/* 오늘의 발견 — 발견 지점을 지나갔으면 무엇을 찾았는지, 아직이면 펫이 흘리는 힌트.
                  힌트는 오늘 발견의 hint라 "오늘은 반짝이는 걸 찾을 것 같아!" → 기대하며 시작하게 된다. */}
              {kidSkin!=="cute"&&(()=>{
                const _dd=childDate||TODAY;
                const _de=getDiscoveryOn(discoveryData,childId,_dd);
                const _d=_de?getDiscovery(_de.id):null;
                /* [사용자 확정 2026-08-09] 탐험 갈 곳이 없는 날엔 힌트를 안 띄운다 —
                   발견은 지도 위를 지나가야 생기는데, 갈 곳이 없으면 오늘은 아예 못 만난다.
                   못 만날 걸 "찾을 것 같아!" 하고 기대시키면 안 된다.
                   이미 찾은 날이면(_d) 그건 힌트가 아니라 결과라 그대로 보여 준다. */
                if(childTodayAc.length===0&&!_d) return null;
                /* 학원 등록 전(또는 앞날)이라 오늘은 수집품을 얻을 수 없는 날 —
                   힌트를 띄우면 지나가도 아무 일이 없어 아이가 헛기다린다. */
                if(!canDiscoverOn(childId,_dd)&&!_d) return null;
                return (
                  <DiscoveryMemo found={!!_d} emoji={_d?.emoji} disc={_d}
                    text={_d?_d.name:getTodayHint(childId,_dd)}
                    count={getCollectedCount(discoveryData,childId)}
                    onOpenBook={()=>setOpenDiscoveryBook(true)}/>
                );
              })()}
              {/* 오늘 학원 일정 섹션 */}
              <div style={{marginTop:2,marginBottom:14}}>
                {childTodayAc.length===0?(
                  <div style={{textAlign:"center",padding:"28px 10px",color:kidSkin==="cute"?C.sub:"#8C7E6B",background:kidSkin==="cute"?"#fff":"#F8F3E8",borderRadius:20,border:kidSkin==="cute"?`1px dashed ${C.border}`:"1px dashed #D5BE96"}}>
                    {/* [사용자 확정 2026-08-09] 이모지 자리에 앉아 쉬는 캐릭터 (탐험 스킨만) */}
                    {kidSkin!=="cute"&&ADV_SIT_IMG[childGender]
                      ?<img src={ADV_SIT_IMG[childGender]} alt="" draggable={false}
                         style={{display:"block",height:ADV_SIT_EMPTY_H,width:"auto",maxWidth:"none",margin:"0 auto",
                           animation:"sitBob 3.2s ease-in-out infinite"}}/>
                      :<p style={{fontSize:38,margin:0,animation:"wiggle 2.4s ease-in-out infinite"}}>{T.noAreaEmoji}</p>}
                    <p style={{fontSize:16,fontWeight:800,margin:"8px 0 0"}}>{T.noArea}</p>
                  </div>
                ):kidSkin!=="cute"?(()=>{
                  // [탐험] 양피지 탐험일지 — 선택된 학원 1곳만, 책장 넘김(PageFlip)으로 전환 (사용자 확정)
                  const mOf=(t)=>{const [h,m]=String(t||"23:59").split(":").map(Number);return (h||0)*60+(m||0);};
                  const jList=[...childTodayAc].sort((a,b)=>mOf(a._time)-mOf(b._time));
                  const _pickId2=pickJournalAc(childTodayAc,childTodayDN,isChildToday);
                  const _k2=(childTodayAc.find(a=>a.id===_pickId2)?._key)||_pickId2;
                  const selId=childTodayAc.some(a=>a._key===journalAcId)?journalAcId:_k2;
                  const jIdx=Math.max(0,jList.findIndex(a=>a._key===selId));
                  const ac=jList[jIdx];
                  const goJournal=(d)=>{if(jList.length<2)return;setJournalAcId(jList[(jIdx+d+jList.length)%jList.length]._key);};
                  const sc=getScheduleForDay(ac,childTodayDN);
                  const entry=getDailyEntry(childId,ac.id,childDate);
                  const hw=entry.homeworks||[], sup=entry.supplies||[], todos=entry.todos||[];
                  const shuttleText=getShuttleText(ac,childTodayDN);
                  const totalTodoCnt=hw.length+todos.length;
                  const doneCnt=hw.filter(h=>h.done).length+todos.filter(t=>t.done).length;
                  const allDone=totalTodoCnt>0&&doneCnt===totalTodoCnt;
                  const dungeon=getAcademyTheme(ac.name,kidSkin,ac.kind);
                  const baseSup=(ac.baseSupplies||[]).filter(s=>!(entry.hiddenBase||[]).includes(s));
                  const rl=isChildToday?getRemainLabel(sc?.time,sc?.duration||40):null;
                  /* [사용자 확정 2026-09-26] 준비물도 미션 줄과 같은 신호등으로 —
                     아직 안 챙겼으면 주황(#B4652A), 챙기면 초록(#4E7B3A).
                     예전엔 안 챙긴 것도 옅은 갈색이라 '할 일이 남았다'로 안 읽혔다.
                     글자도 11 → 13.5 로 키웠다 (빠뜨리면 안 되는 거라 중요하다). */
                  const chipSty=(checked)=>({fontSize:13.5,padding:"5px 12px",borderRadius:999,cursor:"pointer",fontWeight:400,transition:"all .15s",
                    fontFamily:"'Cafe24Ssurround','Apple SD Gothic Neo','Noto Sans KR',sans-serif",
                    display:"inline-flex",alignItems:"center",gap:5,
                    background:checked?"rgba(127,163,90,0.30)":"rgba(212,138,74,0.16)",
                    border:checked?"1.5px solid #7FA35A":"1.5px solid #D4894A",
                    color:checked?"#3E5C28":"#B4652A"});
                  /* [사용자 확정 2026-08-11] 칩 앞의 ✅ ⬜ 도 운영체제 이모지라 종이 위에서 튀었다 →
                     칩 글자색을 그대로 따르는 작은 체크·빈 동그라미로. */
                  const chipMark=(checked)=>(
                    <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true" style={{flexShrink:0}}>
                      {checked
                        ? <path d="m5.5 12.6 4.2 4.2 8.8-9.6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        : <circle cx="12" cy="12" r="7.6" fill="none" stroke="currentColor" strokeWidth="2.4" opacity="0.6"/>}
                    </svg>
                  );
                  return (
                    <PageFlip flipKey={ac.id} order={jIdx} total={jList.length}>
                      <AdventureJournalCard
                        onPrev={()=>goJournal(-1)} onNext={()=>goJournal(1)}
                        icon={dungeon.icon} title={dungeon.label} name={ac._makeup?`${acKindLabel(ac)} (보충)`:acKindLabel(ac)}
                        /* [사용자 확정 2026-12-07] 수업·차량 시간을 라벨로 구분하고, 차량 문구 속 '16:00'도 '오후 4시'로 통일 */
                        time={sc?.time?`수업 ${toKoreanTime(sc.time)}`:"-"}
                        remain={rl?rl.text:""} remainTone={rl?rl.tone:""}
                        shuttle={shuttleText?`차량 ${shuttleText.replace(/\b(\d{1,2}:\d{2})\b/g,m=>toKoreanTime(m))}${getShuttleArrive(ac,childTodayDN)?` · 도착 ${toKoreanTime(getShuttleArrive(ac,childTodayDN))}`:""}`:"없음"}
                        /* [사용자 확정 2026-08-11] '미션 없음'은 빠진 것처럼 읽힌다 →
                           없는 게 정상인 날도 있으니 편안한 말로. 클리어의 🎉 도 뺀다. */
                        missionText={totalTodoCnt===0?"추가 미션은 없어!":allDone?"미션 클리어!":`미션 ${totalTodoCnt-doneCnt}개 남음`}
                        missionTone={totalTodoCnt===0?"#A2917C":allDone?"#4E7B3A":"#B4652A"}
                        supplies={<>
                          {baseSup.map((s,i)=>{
                            const checked=(entry.checkedSupplies||[]).includes(s);
                            return <button key={`b${i}`} onClick={()=>toggleSupplyChecked(childId,ac.id,childDate,s)} style={chipSty(checked)}>{chipMark(checked)}{s}</button>;
                          })}
                          {sup.map((s,i)=>{
                            const key="+"+s; const checked=(entry.checkedSupplies||[]).includes(key);
                            return <button key={`s${i}`} onClick={()=>toggleSupplyChecked(childId,ac.id,childDate,key)} style={chipSty(checked)}>{chipMark(checked)}{s}</button>;
                          })}
                          {baseSup.length===0&&sup.length===0&&<span style={{fontSize:13,color:"#8A7458",fontWeight:700,alignSelf:"center"}}>없음</span>}
                          {/* 준비물을 전부 챙겼으면 끝에 작은 초록 '준비 완료!' (2026-12-07) */}
                          {baseSup.length+sup.length>0
                            &&baseSup.every(x=>(entry.checkedSupplies||[]).includes(x))
                            &&sup.every(x=>(entry.checkedSupplies||[]).includes("+"+x))
                            &&<span style={{fontSize:11.5,fontWeight:800,color:"#4E7B3A",alignSelf:"center",whiteSpace:"nowrap"}}>준비 완료!</span>}
                        </>}
                      />
                    </PageFlip>
                  );
                })():(
                  childTodayAc.map(ac=>{
                    /* 보충은 그날 시간표가 없어 getScheduleForDay 가 null 이다 →
                       getDayPlan 이 정해 준 _time/_duration 을 쓴다 (사용자 확정 2026-08-13) */
                    const sc={time:ac._time,duration:ac._duration};
                    const entry=getDailyEntry(childId,ac.id,childDate);
                    const hw=entry.homeworks||[], sup=entry.supplies||[], todos=entry.todos||[];
                    const shuttleText=getShuttleText(ac,childTodayDN);
                    const totalTodoCnt=hw.length+todos.length;
                    const doneCnt=hw.filter(h=>h.done).length+todos.filter(t=>t.done).length;
                    const allDone=totalTodoCnt>0&&doneCnt===totalTodoCnt;
                    const dungeon=getAcademyTheme(ac.name,kidSkin,ac.kind);
                    // ── 탐험 카드 색 체계 (흰 카드 폐기, 다크 톤 통일) ── (이 분기는 베이커리 전용, dk는 항상 false)
                    const dk = kidSkin!=="cute";
                    // 카드 본체: 테마색을 머금은 다크. 헤더는 학원색을 살린 진한 톤.
                    const acCardBg = dk ? "linear-gradient(180deg, #3A4156 0%, #333A4C 100%)" : "#fff"; // 10% 밝게 + 남색기 완화
                    const acTx = dk ? "#FFFFFF" : C.text;
                    const acSub = dk ? "rgba(255,255,255,0.66)" : C.sub;
                    const acInner = dk ? "rgba(255,255,255,0.07)" : CT.faint;        // 내부 강조 박스
                    const acInnerBorder = dk ? "rgba(255,255,255,0.12)" : C.border;
                    return (
                      <div key={ac.id} style={{borderRadius:dk?26:(ST.on?(GP.radMid||22):22),overflow:"hidden",marginBottom:14,background:acCardBg,border:dk?"1px solid rgba(255,255,255,0.10)":`2px solid ${ST.on?softTint(ac.color,0.55):ac.color+"40"}`,boxShadow:dk?"0 10px 26px rgba(0,0,0,0.18)":(ST.on?`0 6px 18px ${GP.boxShadowCol}`:`0 8px 26px ${ac.color}26, 0 2px 6px rgba(0,0,0,0.06)`)}}>
                        {/* 헤더 - 탐험:진한 그라데이션 / 베이커리:부드러운 학원색 파스텔 */}
                        <div style={{position:"relative",overflow:"hidden",background:ST.on?`linear-gradient(135deg, ${softTint(ac.color,0.50)}, ${softTint(ac.color,0.62)})`:`linear-gradient(135deg, ${mixBlack(ac.color,0.42)}, ${mixBlack(ac.color,0.18)})`,padding:"11px 15px",display:"flex",alignItems:"center",gap:12}}>
                          {/* 헤더 장식 빛무리/버블 (베이커리 모드에서만) */}
                          {ST.on&&<>
                          <div style={{position:"absolute",top:-30,right:-20,width:110,height:110,borderRadius:"50%",background:"rgba(255,255,255,0.45)",pointerEvents:"none"}}/>
                          <div style={{position:"absolute",bottom:-26,left:30,width:70,height:70,borderRadius:"50%",background:"rgba(255,255,255,0.35)",pointerEvents:"none"}}/>
                          </>}
                          <div style={{position:"relative",width:50,height:50,borderRadius:16,background:ST.on?"rgba(255,255,255,0.7)":"rgba(255,255,255,0.22)",border:ST.on?`2px solid rgba(255,255,255,0.85)`:"2px solid rgba(255,255,255,0.45)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,boxShadow:ST.on?"0 3px 9px rgba(150,110,120,0.18)":"0 4px 12px rgba(0,0,0,0.22)"}}>
                            <EmojiIcon emoji={dungeon.icon} size={26}/>
                          </div>
                          <div style={{flex:1,minWidth:0,position:"relative"}}>
                            {/* 탐험 구조로 통일: 학원명(위) → 라벨(아래) + 남은시간 배지(우측 하단) */}
                            <p style={{fontSize:dk?17:16,fontWeight:dk?400:900,margin:0,color:dk?"#fff":GP.boxText,textShadow:dk?"0 1px 3px rgba(0,0,0,0.25)":"none",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",lineHeight:1.1}}>{ac.name}</p>
                            <p style={{fontSize:11.5,fontWeight:900,color:dk?"rgba(255,255,255,0.78)":GP.boxSub,margin:"3px 0 0",letterSpacing:1,paddingRight:96,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{dungeon.label}</p>
                            {isChildToday&&(()=>{
                              const rl=getRemainLabel(sc?.time,sc?.duration||40);
                              if(!rl) return null;
                              const tx = dk
                                ? (rl.tone==="urgent"?"#FFC089":rl.tone==="now"?"#A6F0CF":rl.tone==="soon"?"#FFFFFF":"rgba(255,255,255,0.6)")
                                : (rl.tone==="urgent"?C.orange:rl.tone==="now"?C.green:rl.tone==="soon"?GP.boxText:GP.boxSub);
                              return <span style={{position:"absolute",right:0,bottom:0,fontSize:10.5,fontWeight:900,color:tx,background:dk?mixBlack(ac.color,0.62):"rgba(255,255,255,0.9)",border:dk?`1px solid ${mixBlack(ac.color,0.35)}`:`1px solid ${ac.color}33`,borderRadius:999,padding:dk?"3px 9px":"5px 10px",whiteSpace:"nowrap",lineHeight:1.2,boxShadow:dk?"0 2px 5px rgba(0,0,0,0.20)":`0 2px 6px ${ac.color}22`}}>{rl.icon} {rl.text}</span>;
                            })()}
                          </div>
                        </div>
                        {/* 상세 정보 */}
                        <div style={{padding:"15px 16px 16px",background:dk?"linear-gradient(180deg, rgba(40,46,60,0.96), rgba(48,55,70,0.96))":"transparent"}}>
                        {/* 시간 (탐험 구조로 통일: 시작 시각만 / 남은시간은 헤더 배지로) */}
                        <p style={{fontSize:16,fontWeight:900,color:acTx,margin:"0 0 12px"}}>🕓 {toKoreanTime(sc?.time)} 시작</p>
                        {shuttleText&&<p style={{fontSize:13,color:acSub,margin:"0 0 8px"}}>🚌 셔틀 · {shuttleText}{getShuttleArrive(ac,childTodayDN)?` · ${getShuttleArrive(ac,childTodayDN)} 도착`:""}</p>}
                        {/* 준비물 (탐험 구조로 통일: ✅/⬜ 토글 버튼으로 챙김 여부 체크) */}
                        <div style={{marginTop:8,display:"flex",alignItems:"baseline",flexWrap:"wrap",gap:"6px 8px"}}>
                          <p style={{fontSize:15,fontWeight:800,color:dk?"rgba(255,255,255,0.82)":acSub,margin:0,flexShrink:0}}>🎒 준비물</p>
                          <div style={{display:"flex",flexWrap:"wrap",gap:6,flex:1,minWidth:0}}>
                            {/* 색 통일: 준비물 칩은 전부 학원색 계열, 챙기면 노랑 포인트 (탐험) */}
                            {(ac.baseSupplies||[]).filter(s=>!(entry.hiddenBase||[]).includes(s)).map((s,i)=>{
                              const checked=(entry.checkedSupplies||[]).includes(s);
                              return <button key={`b${i}`} onClick={()=>toggleSupplyChecked(childId,ac.id,childDate,s)} style={{fontSize:13,padding:"5px 12px",borderRadius:999,cursor:"pointer",background:checked?(dk?"rgba(246,209,143,0.22)":softTint(ac.color,0.62)):(dk?`${ac.color}1f`:`${ac.color}14`),border:checked?(dk?"1px solid #F6D18F":`1px solid ${ac.color}88`):`1px solid ${dk?ac.color+"55":ac.color+"33"}`,color:checked?(dk?"#FFE9BE":GP.boxText):(dk?softTint(ac.color,0.85):GP.boxText),fontWeight:800,transition:"all .15s"}}><span style={{fontSize:11,marginRight:1}}>{checked?"✅":"⬜"}</span> {s}</button>;
                            })}
                            {sup.map((s,i)=>{
                              const key="+"+s; const checked=(entry.checkedSupplies||[]).includes(key);
                              return <button key={`s${i}`} onClick={()=>toggleSupplyChecked(childId,ac.id,childDate,key)} style={{fontSize:13,padding:"5px 12px",borderRadius:999,cursor:"pointer",background:checked?(dk?"rgba(246,209,143,0.22)":softTint(ac.color,0.62)):(dk?`${ac.color}1f`:`${C.orange}14`),border:checked?(dk?"1px solid #F6D18F":`1px solid ${ac.color}88`):`1px solid ${dk?ac.color+"55":C.orange+"33"}`,color:checked?(dk?"#FFE9BE":GP.boxText):(dk?softTint(ac.color,0.85):C.orange),fontWeight:800,transition:"all .15s"}}><span style={{fontSize:11,marginRight:1}}>{checked?"✅":"⬜"}</span> {s}</button>;
                            })}
                            {(ac.baseSupplies||[]).filter(s=>!(entry.hiddenBase||[]).includes(s)).length===0&&sup.length===0&&<span style={{fontSize:13,color:acSub}}>없음</span>}
                          </div>
                        </div>
                        {/* 미션 요약 */}
                        <div style={{marginTop:16}}>
                          {(()=>{
                            const cellFilled=(i)=> dk ? i<doneCnt : i>=totalTodoCnt-doneCnt;
                            const cellMark=(i)=>{const on=cellFilled(i);return <span key={i} style={{color:on?(dk?mixBlack(ac.color,0.1):ac.color):(dk?"rgba(255,255,255,0.26)":ac.color+"4d"),fontWeight:900}}>{on?(dk?"■":"●"):(dk?"□":"○")}</span>;};
                            const cntText=<span style={{fontSize:13,fontWeight:900,color:allDone?(dk?"rgba(255,255,255,0.8)":C.green):(dk?"#FFB072":C.orange),whiteSpace:"nowrap"}}>{totalTodoCnt===0?"":allDone?"🎉 클리어!":`${doneCnt}/${totalTodoCnt}`}</span>;
                            // 미션 6개 이상이면 칸을 라벨 아래로 펼쳐 두 줄까지 wrap
                            const stacked=totalTodoCnt>=6;
                            return (
                              <div style={{background:dk?"rgba(255,255,255,0.045)":acInner,border:`1px solid ${dk?"rgba(255,255,255,0.10)":acInnerBorder}`,borderRadius:16,padding:"12px 15px"}}>
                                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,marginBottom:stacked&&totalTodoCnt>0?9:0}}>
                                  <p style={{fontSize:13,fontWeight:900,color:dk?"rgba(255,255,255,0.8)":acSub,margin:0}}>{T.remainMission}</p>
                                  {totalTodoCnt===0?<span style={{fontSize:13,fontWeight:900,color:acSub}}>미션 없음</span>
                                    :stacked?cntText
                                    :<div style={{display:"flex",alignItems:"center",gap:8,flexShrink:0}}>
                                       <div style={{display:"flex",gap:4,fontSize:15,lineHeight:1}}>{Array.from({length:totalTodoCnt}).map((_,i)=>cellMark(i))}</div>
                                       {cntText}
                                     </div>}
                                </div>
                                {stacked&&totalTodoCnt>0&&(
                                  <div style={{display:"flex",flexWrap:"wrap",gap:5,fontSize:15,lineHeight:1.4}}>
                                    {Array.from({length:totalTodoCnt}).map((_,i)=>cellMark(i))}
                                  </div>
                                )}
                              </div>
                            );
                          })()}
                        </div>
                        </div>{/* 상세 정보 end */}
                      </div>
                    );
                  })
                )}
              </div>
            </>
          )}

          {/* ── 오늘 탭 ── */}
          {childTab==="today"&&(
            <>
              {/* 날짜바는 시트(HomeSheet)로 이동 — 베이커리(구 탭바)에서만 본문에 표시 */}
              {kidSkin==="cute"&&dateNav}
              {/* 오늘의 진행 요약 카드(스킨 공용) */}
              {(()=>{
                const q=getTodayQuestProgress(childId,childDate||TODAY);
                const ready=q.total-q.done-q.failed;
                /* [탐험] 진행률 카드 대신 '하루 한 탐험' 씬 (사용자 기획서 확정 —
                   %·진행바가 아니라 미션 하나 끝낼 때마다 탐험가가 실제로 이동한다).
                   기존 진행률 카드는 베이커리에서 그대로 쓴다. */
                if(kidSkin!=="cute"){
                  return (
                    /* 풀블리드 — 콘텐츠 패딩(16px) 상쇄해 양옆 꽉 차게 (사용자 확정) */
                    <div style={{margin:"0 -16px 0"}}>
                      <ExpeditionTrack
                        date={childDate||TODAY}
                        done={q.done}
                        total={q.total}
                        charImg={getMapWalker(th.main, curChild?.gender)}
                        gender={curChild?.gender==="girl"?"girl":"boy"}
                        fullBleed
                      />
                    </div>
                  );
                }
                return (
                  <div style={kidSkin==="cute"
                    ?{position:"relative",overflow:"hidden",background:`linear-gradient(160deg, ${mixWhite(th.main,0.55)}, ${mixWhite(th.main,0.32)})`,border:`2px solid #fff`,borderRadius:34,padding:"16px",marginBottom:14,color:GP.boxText,boxShadow:`0 14px 30px ${th.main}3a, inset 0 2px 6px rgba(255,255,255,0.9), inset 0 -8px 18px ${th.main}22`,boxSizing:"border-box",display:"flex",flexDirection:"column",justifyContent:"space-between",minHeight:206,animation:"jellyIn .5s cubic-bezier(.34,1.56,.64,1) both"}
                    // 미션 탭(탐험): '탐험 지도·모래 사장' 느낌 — Sand(#F6D18F) 계열 밝은 그라데이션 + 은은한 종이 질감, 글씨는 진갈색으로 대비
                    :{position:"relative",overflow:"hidden",background:`radial-gradient(1.3px 1.3px at 20% 30%, rgba(255,255,255,0.35), transparent), radial-gradient(1.2px 1.2px at 70% 18%, rgba(255,255,255,0.3), transparent), radial-gradient(1.3px 1.3px at 84% 66%, rgba(255,255,255,0.3), transparent), linear-gradient(150deg, #CFE175, #C2D65B)`,border:"1px solid #8EA54A",borderRadius:GP.radCard,padding:"16px",marginBottom:14,color:"#48663D",boxShadow:"0 10px 30px rgba(90,102,44,0.28), inset 0 1px 0 rgba(255,255,255,0.35)",boxSizing:"border-box",display:"flex",flexDirection:"column",justifyContent:"space-between",minHeight:206}}>
                    <DungeonCardGlow/>
                    {/* 젤리 광택 */}
                    {kidSkin==="cute"&&<div style={{position:"absolute",top:0,left:0,right:0,height:"45%",background:"linear-gradient(180deg, rgba(255,255,255,0.55), rgba(255,255,255,0))",borderRadius:"34px 34px 50% 50%",pointerEvents:"none"}}/>}
                    <div style={{position:"absolute",top:-26,right:-20,width:90,height:90,borderRadius:"50%",background:"rgba(255,255,255,0.07)",pointerEvents:"none"}}/>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14,position:"relative"}}>
                      <div>
                        <p style={{fontSize:13,opacity:0.75,margin:0,fontWeight:900,letterSpacing:1.2}}>{T.dailyArea}</p>
                        <p style={{fontSize:20,fontWeight:900,margin:"3px 0 0"}}><span style={{display:"inline-block",animation:"floatBob 2.6s ease-in-out infinite"}}>{T.missionEmoji}</span> {T.todayQuest}</p>
                      </div>
                      <div style={{width:62,height:62,borderRadius:"50%",background:kidSkin==="cute"?`radial-gradient(circle at 38% 30%, #fff, ${mixWhite(th.main,0.55)})`:"#FBF3E6",border:`${kidSkin==="cute"?"3px":"2px"} solid ${kidSkin==="cute"?"#fff":"#D8BF90"}`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",boxShadow:kidSkin==="cute"?`0 5px 14px ${th.main}4a, inset 0 2px 4px rgba(255,255,255,0.9)`:"none"}}>
                        <p style={{fontSize:17,fontWeight:900,margin:0,color:kidSkin==="cute"?th.main:"#8E6845"}}>{q.percent}%</p>
                        <p style={{fontSize:11,fontWeight:900,margin:0,opacity:0.8}}>{T.clearShort}</p>
                      </div>
                    </div>
                    <div style={{marginBottom:12}}>
                      <JellyBar percent={q.percent} height={14} fallbackTrack="rgba(90,102,44,0.18)" fallbackBorder="1px solid rgba(140,162,79,0.55)" fallbackFill="linear-gradient(90deg,#C0955C,#D8B57F)" />
                    </div>
                    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,position:"relative"}}>
                      <div style={{background:kidSkin==="cute"?`linear-gradient(160deg, ${mixWhite(th.main,0.9)}, ${mixWhite(th.main,0.8)})`:"#FBF3E6",borderRadius:18,padding:"9px 6px",textAlign:"center",border:kidSkin==="cute"?`2px solid ${mixWhite(th.main,0.78)}`:"none",boxShadow:kidSkin==="cute"?`0 4px 11px ${th.main}24, inset 0 1.5px 3px rgba(255,255,255,0.7)`:"none"}}>
                        <p style={{fontSize:16,margin:0}}>✅</p>
                        <p style={{fontSize:14,fontWeight:900,margin:"1px 0 0"}}>{q.done}</p>
                        <p style={{fontSize:11,opacity:0.75,margin:0}}>{T.clearShort}</p>
                      </div>
                      <div style={{background:kidSkin==="cute"?`linear-gradient(160deg, ${mixWhite(th.main,0.9)}, ${mixWhite(th.main,0.8)})`:"#FBF3E6",borderRadius:18,padding:"9px 6px",textAlign:"center",border:kidSkin==="cute"?`2px solid ${mixWhite(th.main,0.78)}`:"none",boxShadow:kidSkin==="cute"?`0 4px 11px ${th.main}24, inset 0 1.5px 3px rgba(255,255,255,0.7)`:"none"}}>
                        <p style={{fontSize:16,margin:0}}>{T.missionEmoji}</p>
                        <p style={{fontSize:14,fontWeight:900,margin:"1px 0 0"}}>{ready}</p>
                        <p style={{fontSize:11,opacity:0.75,margin:0}}>{kidSkin==="cute"||rewardAgeGroup==="kid"?"남음":"READY"}</p>
                      </div>
                      <div style={{background:kidSkin==="cute"?`linear-gradient(160deg, ${mixWhite(th.main,0.9)}, ${mixWhite(th.main,0.8)})`:"#FBF3E6",borderRadius:18,padding:"9px 6px",textAlign:"center",border:kidSkin==="cute"?`2px solid ${mixWhite(th.main,0.78)}`:"none",boxShadow:kidSkin==="cute"?`0 4px 11px ${th.main}24, inset 0 1.5px 3px rgba(255,255,255,0.7)`:"none"}}>
                        <p style={{fontSize:16,margin:0}}>❌</p>
                        <p style={{fontSize:14,fontWeight:900,margin:"1px 0 0"}}>{q.failed}</p>
                        <p style={{fontSize:11,opacity:0.75,margin:0}}>{kidSkin==="cute"||rewardAgeGroup==="kid"?"실패":"FAILED"}</p>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* 미션 전체 카드 - 항상 오늘 기준 */}
              {(()=>{
                const allTodayTodos=getChildQuestBoardItems(childId,childDate);
                if(allTodayTodos.length===0) return (
                  <div style={{padding:"30px 16px",textAlign:"center",marginTop:2,marginBottom:14,borderRadius:22,background:kidSkin==="cute"?"#fff":"#FBF7EF",border:kidSkin==="cute"?`1px dashed ${C.border}`:"1px dashed #E8D6BA"}}>
                    {kidSkin!=="cute"&&ADV_SIT_IMG[childGender]
                      ?<img src={ADV_SIT_IMG[childGender]} alt="" draggable={false}
                         style={{display:"block",height:ADV_SIT_EMPTY_H,width:"auto",maxWidth:"none",margin:"0 auto 8px",
                           animation:"sitBob 3.2s ease-in-out infinite"}}/>
                      :<p style={{fontSize:42,margin:"0 0 8px",animation:"wiggle 2.4s ease-in-out infinite"}}>🗒️</p>}
                    <p style={{fontSize:17,fontWeight:900,color:kidSkin==="cute"?C.text:"#4B3A2F",margin:"0 0 4px"}}>{T.restDay}</p>
                    <p style={{fontSize:13,fontWeight:700,color:kidSkin==="cute"?C.sub:"#7E8C7B",margin:0}}>푹 쉬어도 좋아요 😌</p>
                  </div>
                );
                // 미션 강조박스 색 — 탐험:어두운 톤 / 베이커리:맑은 박스
                return (
                  <div style={{marginTop:2,marginBottom:14}}>
                    {/* 미션 아이템 목록 */}
                    <div style={{display:"flex",flexDirection:"column",gap:8}}>
                      {allTodayTodos.map((item,idx)=>{
                        /* 아이 화면 안내(KidTour)가 짚을 '첫 번째 아직 안 한 오늘 미션' 동그라미 */
                        const tourCheck=idx===allTodayTodos.findIndex(it=>!it.done&&!it.failed&&it.date===TODAY);
                        const status=getQuestStatus(item);
                        // 베이커리(cute)면 학원색을 따뜻한 쪽으로 부드럽게 보정(색 구분은 유지)
                        const acCol = item.academyColor||th.main;
                        return (
                          /* [사용자 확정 2026-08-11] 카드마다 조작이 셋(준비 배지·체크 버튼·실패)이라
                             무엇을 먼저 눌러야 하는지 알 수 없었다 → '준비' 배지를 없앤다.
                             상태는 왼쪽 동그라미 하나가 다 말한다(빈 원 → ✓ → ×).
                             학원마다 카드를 통째로 칠하니 넉 장이 이어지면 색이 내용보다 먼저 보이고,
                             빨강 계열 카드는 실패한 미션처럼 읽혔다 → 바탕은 아이보리로 통일하고
                             학원색은 왼쪽 세로 띠와 아이콘 배경에만 남긴다(엄마용 카드와 같은 규칙).
                             아이가 먼저 알아야 하는 건 '어디'가 아니라 '무엇'이다 →
                             학원명은 작고 연하게, 미션 내용을 키운다. '숙제 :' '할일 :' 머리말은 뺀다. */
                          <div key={`${item.kind}-${item.academyId}-${item.date}-${item.id}`} style={{borderRadius:GP.radMid||20,overflow:"hidden",display:"flex",
                            background:item.done?"#F1EFEA":item.failed?"#F2F0EC":(kidSkin==="cute"?"#fff":"#FDFAF2"),
                            border:`1.5px solid ${item.done||item.failed?"#DFDACE":"#E6DDC8"}`,
                            boxShadow:item.done||item.failed?"0 2px 8px rgba(80,70,50,0.06)":"0 4px 14px rgba(80,70,50,0.10)",
                            opacity:item.done?0.85:1,marginBottom:10,
                            animation:item.done?`squishCard .5s ease-out`:`jellyIn .4s cubic-bezier(.34,1.56,.64,1) ${idx*0.05}s both`}}>
                            {/* 학원 구분 — 왼쪽 세로 띠 하나 (완료·실패는 회색) */}
                            <div style={{width:4,flexShrink:0,background:item.done||item.failed?"#C9C4B8":acCol}}/>
                            <div style={{flex:1,minWidth:0}}>
                            {/* 머리줄 — 학원 아이콘 + 학원명만. 얇게 */}
                            <div style={{padding:"6px 12px 0",display:"flex",alignItems:"center",gap:7,minWidth:0}}>
                              <span style={{flexShrink:0,width:20,height:20,borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",
                                background:item.done||item.failed?"#E4E0D6":`${acCol}1F`}}>
                                <EmojiIcon emoji={acIconOf(item.academyId,item.academyName)} size={13}/></span>
                              <p style={{fontSize:12.5,fontWeight:700,color:"#8A8072",margin:0,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                                {item.academyName}
                              </p>
                            </div>
                            {/* 본문 — 동그라미 + 미션 내용 + 보상 */}
                            <div style={{padding:"6px 12px 11px",display:"flex",alignItems:"center",gap:11}}>
                              <div style={{position:"relative",flexShrink:0,width:38,height:38,display:"flex",alignItems:"center",justifyContent:"center"}}>
                                {/* 미완료: 맥박 링 + 점선 회전 (눌러봐 유혹) */}
                                {!item.done&&!item.failed&&!(ST.on&&item.done)&&(<>
                                  <span style={{position:"absolute",inset:0,borderRadius:"50%",border:`2px solid ${acCol}`,animation:"checkRing 1.8s ease-out infinite",pointerEvents:"none"}}/>
                                  <span style={{position:"absolute",inset:-3,borderRadius:"50%",border:`2px dashed ${acCol}66`,animation:"dashSpin 6s linear infinite",pointerEvents:"none"}}/>
                                </>)}
                                <button className="jelly-tap km-hit" data-guide={tourCheck?"kid-mission-check":undefined} aria-label={`${item.label} 완료`} onClick={()=>{
                                if(item.failed) return;
                                if(item.date<TODAY){ setPastQuestBlockModal({label:item.label,date:item.date}); return; }
                                if(item.kind==="homework") toggleHomeworkDone(childId,item.academyId,item.date,item.id);
                                else toggleTodoDone(childId,item.academyId,item.date,item.id);
                              }} style={ST.on&&item.done?{
                                // ── 베이커리 도장(완료) ──
                                position:"relative",width:40,height:40,borderRadius:"50%",
                                border:`2.5px solid ${ST.color}`,boxShadow:`0 0 0 2px #fff, 0 0 0 4px ${ST.color}, 0 3px 9px ${ST.color}44`,
                                background:`${ST.color}14`,color:ST.color,fontWeight:900,cursor:"pointer",flexShrink:0,fontSize:13,
                                display:"flex",alignItems:"center",justifyContent:"center",lineHeight:1.0,letterSpacing:-0.5,
                                animation:ST.anim
                              }:{
                                position:"relative",zIndex:1,width:38,height:38,borderRadius:"50%",border:`2.5px solid ${item.done?"#AEB4C2":item.failed?C.red:acCol}`,background:item.done?`linear-gradient(135deg,#B4BAC8,#C9CDD8)`:item.failed?C.red:"#fff",color:item.done||item.failed?"#fff":acCol,fontWeight:900,cursor:item.failed?"default":"pointer",flexShrink:0,padding:0,boxShadow:item.done?"0 3px 10px rgba(120,128,150,0.35)":item.failed?"none":`0 4px 12px ${acCol}44`,display:"flex",alignItems:"center",justifyContent:"center",animation:item.done||item.failed?"none":"tapNudge 1.8s ease-in-out infinite"}}>
                                {ST.on&&item.done
                                  ? <span style={{fontSize:17,lineHeight:1}}>{ST.face}</span>
                                  /* [사용자 확정 2026-12-07] 미완료는 빈 원 — 옅은 체크가 있으면 어른도 '이미 한 것'으로 착각한다.
                                     체크는 완료했을 때만, ✕는 (엄마가 지난 미션을 미완료로 마감한) 실패일 때만 그린다. */
                                  : (item.done||item.failed)&&<span style={{display:"flex",lineHeight:1,animation:item.done?"checkPop .45s cubic-bezier(.34,1.56,.64,1)":"none"}}>
                                      <svg viewBox="0 0 24 24" width={item.done||item.failed?18:19} height={item.done||item.failed?18:19} aria-hidden="true"
                                        style={{opacity:1}}>
                                        {item.failed
                                          ? <path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                                          : <path d="m5.4 12.4 4.3 4.3 8.9-9.6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>}
                                      </svg>
                                    </span>}
                              </button>
                              </div>
                              <div style={{flex:1,minWidth:0}}>
                                <p style={{fontSize:17,fontWeight:900,color:item.done||item.failed?C.sub:"#3E3832",textDecoration:item.done||item.failed?"line-through":"none",margin:"0 0 3px",lineHeight:1.3,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                                  {item.label}{item.byKid&&<span title="내가 추가" style={{fontSize:11,fontWeight:900,marginLeft:5,color:item.academyColor||th.main,background:`${item.academyColor||th.main}1A`,borderRadius:6,padding:"0 5px"}}>+</span>}
                                </p>
                                {item.failed
                                  ? <p style={{fontSize:12.5,fontWeight:900,color:C.red,margin:0}}>보상 없음</p>
                                  : kidSkin==="cute"
                                    ? <p style={{fontSize:12.5,fontWeight:900,color:GP.gold,margin:0}}><EmojiText>{getQuestRewardText(item)}</EmojiText></p>
                                    : (()=>{const pt=item.point||DEFAULT_HOMEWORK_SCORE;return (
                                        <div style={{display:"flex",gap:10,fontWeight:900,fontSize:13.5,opacity:item.done?0.7:1}}>
                                          <span style={{color:"#D89A26"}}><EmojiIcon emoji={TM.xpEmoji} size={13.5} style={{verticalAlign:"-0.18em",marginRight:3}}/>+{pt}{TM.xpUnit}</span>
                                          <span style={{color:"#2E8FD6"}}><EmojiIcon emoji={TM.coinEmoji} size={13.5} style={{verticalAlign:"-0.18em",marginRight:3}}/>+{itemCoin(item)} {TM.coin}</span>
                                        </div>
                                      );})()}
                              </div>
                              {/* [사용자 확정 2026-12-07] 아이 화면의 '실패' 버튼은 뺐다 — 표현이 강하고,
                                  끝내지 못한 미션은 엄마 모드 '지난 미션'에서 미완료로 마감한다 (markPastFailed). */}
                            </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* ── 미션 추가 버튼 (현재 보는 날짜) ── */}
              {/* [탐험] 미션 추가 버튼은 미션 탭 테마(블루 — 사용자 확정: 미션↔캐릭터 톤 맞교환에 맞춤)
                  [사용자 확정 2026-12-07] 화면 아래 고정을 걷어내고 마지막 미션 카드 바로 아래에 둔다.
                  문구도 아이 말투로 '내가 미션 만들기'. */}
              {(childDate||TODAY)>=TODAY&&(
                <button onClick={()=>{ setKidAddAcId(""); setKidAddText(""); setShowKidAddModal(true); }}
                  style={{width:"100%",marginTop:14,...jellyBox({background:kidSkin==="cute"?GP.boxBg:"#6E9CB8",border:kidSkin==="cute"?`1px solid ${GP.boxBorder}`:"1px solid #83B4D4",borderRadius:16,boxShadow:kidSkin==="cute"?`0 3px 9px ${GP.boxShadowCol}`:"0 3px 9px rgba(40,73,92,0.30)"},{radius:18}),
                    padding:"12px 12px",cursor:"pointer",fontFamily:"inherit",
                    display:"flex",alignItems:"center",justifyContent:"center",gap:8,
                    color:kidSkin==="cute"?GP.boxText:"#FFF8EB",fontSize:15.5,fontWeight:900}}>
                  <span style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:22,height:22,borderRadius:"50%",background:kidSkin==="cute"?`linear-gradient(135deg, ${GP.gold}, ${th.main})`:"rgba(255,248,235,0.28)",color:"#fff",fontSize:15,fontWeight:900,flexShrink:0}}>＋</span>
                  내가 미션 만들기
                </button>
              )}

            </>
          )}

          {/* ── 성장 탭 ── */}
          {childTab==="growth"&&(
            <>
              {/* ── 캐릭터 탭 본문 (가방 카드 + 아이콘 격자) ────────────────
                   [사용자 확정 2026-08-08] 캠프 그림(배경+텐트+그루터기+명패)을
                   걷어내고, 종이 위에 가방 카드 하나와 아이콘 여덟 개를 두 줄씩
                   놓는 배치로 바꿨다. 배경 그림은 쓰지 않는다.
                   내용은 전부 바텀시트에 있으므로 바뀐 것은 '겉모습'뿐이고
                   기능은 그대로다. 상태 정보(레벨·경험치·코인·XP)는 가방이
                   이어받았다 — 그래서 childHud를 따로 얹지 않는다.
                   그리기는 CharacterGrid, 데이터·동작은 여기(App)에 남는다. */}
              {(()=>{
                const level=getChildLevel(childId);
                const tre=getChildTreasure(childId);
                const boxCnt=getTotalTreasureCount(childId);
                const found=getCollectedCount(discoveryData,childId);
                return (
                  <CharacterGrid
                    level={level}
                    nextLevel={getNextLevel(childId)}
                    progress={getLevelProgressInfo(childId)}
                    coin={getChildCoin(childId)} xp={getChildXP(childId)}
                    labels={{coin:TM.coin,xp:TM.xp,coinEmoji:TM.coinEmoji,xpEmoji:TM.xpEmoji}}
                    /* [사용자 확정 2026-11-30] 상자 소식이 떠 있을 때 가방을 누르면 보물창고로 */
                    onOpenLevel={()=>{ if(bagEvent&&(bagEvent.nudge||bagEvent.box)&&getTotalTreasureCount(childId)>0) setOpenTreasure(true); else setOpenLevel(true); }}
                    /* [버그 2026-12-08] 아이 화면 안내(KidTour) 중엔 가방 소식(보물상자 등)을 띄우지 않는다 — 레벨 설명 단계에서 상자 문구가 먼저 보였다 */
                    event={kidTour?null:bagEvent}
                    /* [사용자 확정 2026-11-30] [캐릭터] → [보상] 탭 — 3섹션. (2026-12-07 2/2/3 → 2026-12-08 다시 3/3/3) 누르면 여는 시트는 예전 그대로 */
                    sections={(()=>{
                      const b=getChildBank(bankData,childId); const m=bankClockBack(b,TODAY)?0:bankMaturedCount(b,TODAY); const tot=bankTotal(b);
                      const pst=getPetStage(childId), best=getBestStreak(childId), cur=getQuestStreak(childId), goal=nextPetStreakGoal(pst);
                      const ng=nextTreasureGoal(tre);
                      /* [사용자 확정 2026-12-08] 3 / 3 / 3 으로 복구 — 코인(꾸미기·선물 상점·저축) / 선물(보물창고·나의 펫·상장 보관함) / 기록(연속 성공·발견 도감·탐험 기록) */
                      const petWord=kidSkin==="cute"?"성장":"진화";
                      return [
                        { title:"모아둔 코인을 써봐요", items:[
                          { key:"deco", img:"st-deco.webp", name:"꾸미기 상점",
                            badge:`${getOwnedCount(childId)+getAvatarOwned(childId).length}개 보유`,
                            /* [사용자 확정 2026-12-13] 이 아이 성별 상점에 안 본 새 아이템이 있으면 NEW — 상점을 열면 사라진다 */
                            newBadge:hasShopMenuNew(childId), onPress:()=>setShowDecorShop(true) },
                          { key:"item", img:"st-item.webp", name:"선물 상점",
                            /* [2026-12-08] 저축 카드가 다시 생겨 저축 알림은 저축 카드가 맡는다 */
                            badge:getApprovedRewardCount(childId)>0?`구매 ${getApprovedRewardCount(childId)}개`:"",
                            onPress:()=>setOpenRewardShop(true) },
                          /* [사용자 확정 2026-12-08] 3·3·3 복구 — 저축을 다시 카드로 꺼냈다 (선물 상점 머리 저축 칩도 그대로 둔다) */
                          { key:"bank", img:"st-bank.webp", name:"저축",   /* 시트 제목과 같게 — '저축해서 불리기'는 360px 폰에서 잘렸다 */
                            badge:m>0?`이자 받기 ${m}개!`:tot>0?`${tot.toLocaleString()}${TM.coin} 저금 중`:"",
                            alert:m>0, dotBadge:m>0, onPress:()=>setOpenBank(true) },
                        ]},
                        { title:"탐험 선물이에요", items:[
                          { key:"box", img:"st-box.webp", name:TM.book,
                            badge:boxCnt>0?`열 상자 ${boxCnt}개!`:`받기까지 미션 +${ng.left}개`, alert:boxCnt>0,
                            /* [사용자 확정 2026-12-07] 열 상자가 있으면 그림이 살랑 + 주황 숫자 — 다 열면 저절로 사라진다 */
                            shake:boxCnt>0, countBadge:boxCnt,
                            onPress:()=>setOpenTreasure(true) },
                          { key:"pet", img:"st-pet.webp", name:"나의 펫",
                            /* [2026-12-08] 최고기록은 '연속 성공' 카드가 다시 보여 주므로 진화까지 남은 날만 */
                            badge:goal==null
                              ?(petShopSeen[childId]?"최고 단계!":"펫 구매 가능!")
                              :`${petWord}까지 +${Math.max(1,goal-cur)}일`,
                            alert:goal==null&&!petShopSeen[childId],
                            onPress:()=>{ setOpenPet(true);
                              if(goal==null&&!petShopSeen[childId]){ const n={...petShopSeen,[childId]:true}; setPetShopSeen(n); save("v6_petshop_hint",n); } } },
                          { key:"title", img:"st-title.webp", name:"상장 보관함",
                            badge:`${getUnlockedTitles(childId).length}/${getAllTitles(childId).length}`,
                            /* 새로 받았는데 아직 못 본 상장이 있으면 NEW — 상장 보관함을 열면 사라진다 (아래 openTitle effect) */
                            newBadge:hasNewTitle(childId),
                            onPress:()=>setOpenTitle(true) },
                        ]},
                        { title:"이만큼이나 해냈어요", items:[
                          { key:"streak", img:"st-streak.webp", name:"연속 성공", badge:`최고 ${best}일`, onPress:()=>setOpenStreak(true) },
                          { key:"book", img:"st-book.webp", name:"발견 도감",
                            badge:`${found}/${DISCOVERIES.length}`, onPress:()=>setOpenDiscoveryBook(true) },
                          { key:"history", img:"st-history.webp", name:T.logName||"탐험 기록",
                            badge:"", onPress:()=>setOpenHistory(true) },
                        ]},
                      ];
                    })()}
                  />
                );
              })()}
            </>
          )}
        </div>

        {/* 개발자 도구 모달 (DEV_MODE=false 시 완전히 렌더 안 됨) */}
        {/* PIN 입력 모달 */}
        {/* 범용 PIN 게이트 모달 (보상탭 진입 · 위험구역 초기화 · 개발자도구 보호) */}
        {gateAction&&(
          /* [2026-11-14] 바깥을 누르거나 안드로이드 뒤로가기를 누르면 '취소'와 같게 닫는다.
             예전엔 취소 버튼으로만 닫혀서 뒤로가기가 먹지 않았다 (utils/native.js 는 바깥을 눌러 팝업을 닫는다). */
          <div onClick={()=>{ markPinHintSeen(); setGateAction(null); setGatePin(""); }}
            style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:20}}>
            <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:20,padding:28,width:"100%",maxWidth:350,boxSizing:"border-box"}}>
              <h3 style={{fontSize:20,fontWeight:900,margin:"0 0 6px",textAlign:"center"}}>🔒 비밀번호 확인</h3>
              <p style={{fontSize:14,fontWeight:700,color:C.sub,textAlign:"center",margin:"0 0 16px"}}>{gateAction.title}</p>
              <input type="password" inputMode="numeric" value={gatePin} autoFocus
                onChange={e=>setGatePin(e.target.value.replace(/\D/g,"").slice(0,4))}
                maxLength={4}
                onKeyDown={e=>e.key==="Enter"&&submitGatePin()}
                placeholder="비밀번호 4자리"
                style={{width:"100%",boxSizing:"border-box",padding:"14px",borderRadius:14,border:`1.5px solid ${C.border}`,fontSize:20,outline:"none",marginBottom:12,textAlign:"center",letterSpacing:6}}/>
              {parentPin==="1234"&&!pinHintSeen&&(
                <p style={{fontSize:13,fontWeight:700,color:th.main,background:`${th.main}12`,borderRadius:10,padding:"9px 12px",margin:"0 0 12px",textAlign:"center",lineHeight:1.5}}>
                  💡 처음 비밀번호는 <b>1234</b>예요.<br/>설정 &gt; 비밀번호 변경에서 바꿀 수 있어요.
                </p>
              )}
              <button onClick={submitGatePin}
                style={{width:"100%",padding:14,borderRadius:14,border:"none",background:th.grad,color:"#fff",fontSize:17,fontWeight:900,cursor:"pointer",marginBottom:8}}>
                확인
              </button>
              {recoveryQuestion&&(
                <button onClick={()=>{ setRecoveryAnswerInput(""); setShowRecoveryModal(true); }}
                  style={{width:"100%",padding:8,border:"none",background:"transparent",color:th.main,fontSize:13,fontWeight:800,cursor:"pointer",marginBottom:4,textDecoration:"underline"}}>
                  비밀번호를 잊으셨나요?
                </button>
              )}
              <button onClick={()=>{ markPinHintSeen(); setGateAction(null); setGatePin(""); }}
                style={{width:"100%",padding:12,borderRadius:14,border:`1px solid ${C.border}`,background:CT.faint,color:C.sub,fontSize:15,fontWeight:700,cursor:"pointer"}}>
                취소
              </button>
            </div>
          </div>
        )}

      {/* ── 보물상자 여는 중 — KidGameModals.jsx ── */}
      <TreasureOpeningOverlay open={openingTreasure} cute={kidSkin==="cute"} TM={TM} />

      {/* ── 보물상자 오픈 결과 모달 ── */}
      {/* 상자 열기 결과 '보물 발견!' — src/components/KidGameModals.jsx (2026-11-27 탐험 톤 정리) */}
      <TreasureResultModal tm={treasureModal} cute={kidSkin==="cute"} th={th} GP={GP} TM={TM} onClose={()=>setTreasureModal(null)} />

      {/* ── 미션 클리어 중앙 보상 연출 (화면을 가리지 않음, 스크롤 위치 무관하게 항상 중앙에 표시) ── */}
      {charCheer&&(
        /* 안내(KidTour) 중 잡아 둔 띠링은 안내의 어두운 배경(z 9990) 위로 — 말풍선(9992)보다는 아래 */
        <div key={charCheer.key} style={{position:"fixed",inset:0,zIndex:charCheer.hold?9991:1250,pointerEvents:"none",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
          {/* 사방으로 시원하게 튀는 코인/별 */}
          {[...Array(14)].map((_,si)=>{
            const emo=(kidSkin==="cute"?["🍪","⭐","✨","🧁","🍪","⭐","✨","🌟","🍪","⭐","✨","🎀","🍪","⭐"]:["💎","⭐","✨","🪙","💎","⭐","✨","🌟","💎","⭐","✨","🪙","💎","⭐"])[si];
            const ang=si/14*6.28;
            const dist=110+(si%3)*40;
            return (
              <span key={si} style={{position:"absolute",left:"50%",top:"50%",fontSize:34,"--bcx":`${Math.cos(ang)*dist}px`,"--bcy":`${Math.sin(ang)*dist}px`,"--bcr":`${(si%2?1:-1)*200}deg`,animation:"bigCoinBurst .8s ease-out forwards",animationDelay:`${(si%4)*0.03}s`}}>{emo}</span>
            );
          })}
          {/* 응원 문구 */}
          <div style={{background:"#fff",borderRadius:22,padding:"14px 24px",boxShadow:kidSkin==="cute"?`0 16px 50px ${th.main}3a`:"0 16px 50px rgba(0,0,0,0.28)",border:`3px solid ${kidSkin==="cute"?th.main:GP.gold}`,textAlign:"center",animation:charCheer.hold?"cheerTextIn .5s cubic-bezier(.34,1.56,.64,1) forwards":"cheerTextIn .5s cubic-bezier(.34,1.56,.64,1) forwards, cheerTextOut .35s ease-in .95s forwards"}}>
            <p style={{fontSize:26,fontWeight:900,color:GP.dark,margin:"0 0 6px",whiteSpace:"nowrap"}}>{charCheer.msg}</p>
            <p style={{fontSize:19,fontWeight:900,margin:0,whiteSpace:"nowrap"}}>
              <span style={{color:GP.gold}}><EmojiIcon emoji={TM.xpEmoji} size={19} style={{verticalAlign:"-0.18em",marginRight:3}}/>+{charCheer.xp}</span>
              <span style={{color:C.sub,margin:"0 8px"}}>·</span>
              <span style={{color:C.green}}><EmojiIcon emoji={TM.coinEmoji} size={19} style={{verticalAlign:"-0.18em",marginRight:3}}/>+{charCheer.coin!=null?charCheer.coin:questCoin(charCheer.xp)}</span>
            </p>
          </div>
        </div>
      )}

      {/* ── 미션 실패 안내 (클리어는 인라인 이펙트로 대체) · 지난 미션 차단 안내 — KidGameModals.jsx (탐험 톤, 2026-11-28) ── */}
      {questResultModal&&questResultModal.type==="failed"&&<QuestFailModal title={questResultModal.title||""} />}
      <PastQuestModal chip={PT.roleMode} role={PT.role} onClose={()=>setPastQuestBlockModal(null)}
        info={pastQuestBlockModal?{label:pastQuestBlockModal.label,dateText:(()=>{const d=parseLocal(pastQuestBlockModal.date);return `${d.getMonth()+1}월 ${d.getDate()}일`;})()}:null} />

      {/* ── 통합 게임 이벤트 모달 ── */}
      {/* 통합 게임 이벤트 팝업 — src/components/KidGameModals.jsx. 큐에서 한 번에 1개만 꺼내 그린다(위 effect). */}
      <GameEventModal ev={eventModal} more={eventQueue.length} cute={kidSkin==="cute"} th={th} GP={GP}
        onClose={()=>setEventModal(null)} onWearGear={wearGrowthGear} onShield={answerShield} />
      {appMode==="child"&&<DayMoodModal open={!!moodOpen}
        onPick={(key)=>{ if(moodOpen) saveDayMood(moodOpen.cid,moodOpen.date,key); }}
        onSkip={()=>{ if(moodOpen) saveDayMood(moodOpen.cid,moodOpen.date,DAY_MOOD_SKIP); setMoodOpen(null); }}
        onClose={()=>setMoodOpen(null)} />}
      {appMode==="child"&&<MindChargeModal open={!!mindOpen} line={mindOpen?.line}
        onStart={()=>{ const m=mindOpen; if(m) setMindSeen(p=>({...(p||{}),[m.cid]:m.date})); setMindOpen(null); goKidMissionTab(); }} />}
      {appMode==="child"&&<WeeklyReportModal open={!!reportOpen} report={reportOpen?getWeeklyReport(reportOpen.cid):null}
        onClose={()=>setReportOpen(null)} />}

      </div>
    );
  }

  /* 학원비 칸 — 홈 '전체 학원'과 하단 [학원 관리] 탭이 같은 것을 쓴다 (2026-11-30) */
  const feePanelNode=(
              <FeeTab embedded nameOf={acKindLabel}
                th={th} CT={CT} curAc={limAc(curAc.filter(a=>feeActiveIn(a,feeYear,feeMonth)).map(a=>withMonthFee(a,feeYear,feeMonth)))}
                feeMonth={feeMonth} setFeeMonth={setFeeMonth} feeYear={feeYear} setFeeYear={setFeeYear}
                isPaid={isPaid} payRec={payRec} payStatus={payStatus}
                feeMenu={feeMenu} setFeeMenu={setFeeMenu}
                onPay={(acId)=>{ setFeeMenu(null); setPaySheet({acId}); }}
                onEditFee={(v)=>{ setFeeMenu(null); setFeeEdit(v); }}
                onAddFee={(acId)=>setFeeEdit({id:acId,fee:"",payDay:"1",pick:true})}
                onSetMonthFee={(a)=>setMonthFeeAsk({acId:a.id})}
                onCopyAccount={(txt)=>{
                  copyText(txt).then(ok=>showToast(ok?"계좌번호를 복사했어요":"복사할 수 없어요"));
                }}
                /* [2026-12-03 A7] 확인 없이 바로 지워졌다 → 한 번 더 묻는다 (아래 feeDelAsk 창) */
                onDeleteFee={(acId)=>{ setFeeMenu(null); setFeeDelAsk(acId); }}
                 />
  );

  /* [사용자 확정 2026-12-08] 첫 사용 가이드 1단계에서 연 '학원 추가' 창 — 바깥 가이드처럼 지금 채울 칸을 네모 테두리로 짚는다.
     학원 종류 → 수업 요일 → 시작·수업 시간 → 저장 순. 수정 창·샘플 아이·가이드를 끝낸 뒤에는 나오지 않는다. */
  const acGuideStep=(()=>{
    if(!showCoachmark||appMode!=="parent"||editTarget!==null||isSampleChild(curChild)) return null;
    const realHasAc=Object.entries(academies||{}).some(([k,v])=>!String(k).startsWith(SAMPLE_CHILD_ID)&&Array.isArray(v)&&v.length>0);
    if(realHasAc) return null;
    const kindOk=!!(newAc.kind&&(newAc.kindLabel||getAcademyKind(newAc.kind)?.label));
    if(!kindOk) return "kind";
    const dayOk=newAc.useCustomSchedule?(newAc.schedules||[]).length>0:(newAc.days||[]).length>0;
    /* [사용자 확정 2026-12-09] 요일은 여러 개일 수 있다 — 하나 고르자마자 넘어가지 않고 '다 골랐어요'를 눌러야 다음으로 */
    if(!dayOk||!acGuideDaysOk) return "days";
    if(!acGuideTimeOk&&!newAc.useCustomSchedule) return "time";
    return "save";
  })();
  /* 가이드 테두리 — 가이드 중에는 늘 같은 여백을 둬서 단계가 바뀌어도 칸이 들썩이지 않는다 */
  const acGuideBox=(step,tag,children,extra=null)=>{
    if(!acGuideStep) return children;
    const on=acGuideStep===step;
    return (
      <div style={{position:"relative",margin:"0 -10px 4px",padding:"10px 10px 0",borderRadius:16,
        border:`2px solid ${on?th.main:"transparent"}`,background:on?mixWhite(th.main,0.97):"transparent",
        animation:on?"acGuidePulse 1.6s ease-in-out infinite":"none",transition:"border-color .2s, background .2s"}}>
        {on&&(
          <span style={{position:"absolute",top:-12,right:12,padding:"3px 10px",borderRadius:999,background:th.main,color:"#fff",
            fontSize:FS.tag,fontWeight:FW.bold,whiteSpace:"nowrap",boxShadow:`0 2px 8px ${th.main}55`}}>{tag}</span>
        )}
        {children}
        {on&&extra}
      </div>
    );
  };

  return (
    <div className="pm-type" style={{fontFamily:"'Cafe24Ssurround','Apple SD Gothic Neo','Noto Sans KR',sans-serif",background:"#FAFBFD",/* 시안 바탕 (2026-12-25, 예전 #fff) */minHeight:"100vh",maxWidth:430,margin:"0 auto",color:C.text,paddingBottom:90,wordBreak:"keep-all"}}>

      {/* 꾸미기 전면 개편 환불 안내 — 앱을 켤 때 1회 (부모·아이 화면 어디서 열든 뜬다) */}
      <AvatarResetModal notice={avatarResetNotice} onClose={()=>setAvatarResetNotice(null)} />

      {/* 토스트 */}
      {toast&&<div style={{position:"fixed",top:20,left:"50%",transform:"translateX(-50%)",background:th.main,color:"#fff",padding:"10px 24px",borderRadius:20,fontSize:17,fontWeight:700,zIndex:99999,boxShadow:`0 4px 16px ${th.main}55`}}><EmojiText>{toast}</EmojiText></div>}

      {/* 범용 PIN 게이트 모달 (부모모드: 보상탭 진입 · 위험구역 초기화 보호) */}
      {gateAction&&(
        /* 바깥·뒤로가기 = 취소 (위 아이 모드 비밀번호 창과 같다) */
        <div onClick={()=>{ markPinHintSeen(); setGateAction(null); setGatePin(""); }}
          style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:20}}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:20,padding:28,width:"100%",maxWidth:350,boxSizing:"border-box"}}>
            <h3 style={{fontSize:20,fontWeight:900,margin:"0 0 6px",textAlign:"center"}}>🔒 비밀번호 확인</h3>
            <p style={{fontSize:14,fontWeight:700,color:C.sub,textAlign:"center",margin:"0 0 16px"}}>{gateAction.title}</p>
            <input type="password" inputMode="numeric" value={gatePin} autoFocus
              onChange={e=>setGatePin(e.target.value.replace(/\D/g,"").slice(0,4))}
              maxLength={4}
              onKeyDown={e=>e.key==="Enter"&&submitGatePin()}
              placeholder="비밀번호 4자리"
              style={{width:"100%",boxSizing:"border-box",padding:"14px",borderRadius:14,border:`1.5px solid ${C.border}`,fontSize:20,outline:"none",marginBottom:12,textAlign:"center",letterSpacing:6}}/>
            {parentPin==="1234"&&!pinHintSeen&&(
              <p style={{fontSize:13,fontWeight:700,color:th.main,background:`${th.main}12`,borderRadius:10,padding:"9px 12px",margin:"0 0 12px",textAlign:"center",lineHeight:1.5}}>
                💡 처음 비밀번호는 <b>1234</b>예요.<br/>설정 &gt; 비밀번호 변경에서 바꿀 수 있어요.
              </p>
            )}
            <button onClick={submitGatePin}
              style={{width:"100%",padding:14,borderRadius:14,border:"none",background:th.grad,color:"#fff",fontSize:17,fontWeight:900,cursor:"pointer",marginBottom:8}}>
              확인
            </button>
            {recoveryQuestion&&(
              <button onClick={()=>{ setRecoveryAnswerInput(""); setShowRecoveryModal(true); }}
                style={{width:"100%",padding:8,border:"none",background:"transparent",color:th.main,fontSize:13,fontWeight:800,cursor:"pointer",marginBottom:4,textDecoration:"underline"}}>
                비밀번호를 잊으셨나요?
              </button>
            )}
            <button onClick={()=>{ markPinHintSeen(); setGateAction(null); setGatePin(""); }}
              style={{width:"100%",padding:12,borderRadius:14,border:`1px solid ${C.border}`,background:CT.faint,color:C.sub,fontSize:15,fontWeight:700,cursor:"pointer"}}>
              취소
            </button>
          </div>
        </div>
      )}

        {DEV_MODE && showDevTools && (
          /* 개발자 도구 — src/components/DevToolsPanel.jsx 로 분리 (CLAUDE.md 3) */
          <DevToolsPanel D={{ children, childId, childDate, kidSkin, th, CT, GP, TM, fmt, getChildLevel, getChildXP, getChildCoin, loadSampleData, generateTestData, generateLegendTestData, addDevQuests, addDevHomeworks, giveDevBox, getQuestStreak, getBestStreak, setDevStreak, setDevBestStreak, diagnoseStreak, stepDevLevel, setDevLevel, addDevXP, addDevCoin, unlockAllTitlesForDev, showDevEvent, devPetTo, getPetStage, PET_STAGES, devDiscoverNow, devClearTodayDiscovery, devDiscoverAs, devFillDiscoveryDays, devFillDiscoveryAll, devResetDiscovery, resetGameData, resetAllAppData, setShowDevTools, setShowExpPreview, discoveryData }} />
        )}
        {DEV_MODE && showExpPreview && (
          /* 미션 배경·동선 점검 — src/components/DevExpeditionPreview.jsx (CLAUDE.md 2) */
          <DevExpeditionPreview onClose={()=>setShowExpPreview(false)}
            gender={children.find(c=>c.id===childId)?.gender||"boy"} />
        )}



      {BAKERY_ENABLED&&showModeSelect&&(
        <ModeSelect onPick={(skin)=>{ setKidSkin(skin); setShowModeSelect(false); showToast(skin==="cute"?"🧁 베이커리 게임으로 변경!":"🧭 탐험 게임으로 변경!"); }} />
      )}

      {/* [사용자 확정 2026-12-07] 엄마 화면 첫 사용 가이드 — 실제 버튼을 짚고, 실제 행동으로 다음 단계로 넘어간다.
            1단계 학원 등록 → 2단계 미션 등록 → 3단계 아이용 보기. 이미 해 둔 단계는 건너뛴다(샘플 아이 제외).
            입력 창(학원 추가·미션 추가 등)이나 비밀번호 창이 떠 있는 동안은 숨는다. */}
      {showCoachmark&&appMode==="parent"&&(()=>{
        const real=(k)=>!String(k).startsWith(SAMPLE_CHILD_ID);
        const gHasAc=Object.entries(academies||{}).some(([k,v])=>real(k)&&Array.isArray(v)&&v.length>0);
        const gHasMission=Object.entries(dailyData||{}).some(([k,d])=>real(k)&&d&&(((d.homeworks||[]).length)||((d.todos||[]).length)))
          ||Object.entries(missionRules||{}).some(([k,v])=>real(k)&&Array.isArray(v)&&v.length>0);
        /* [사용자 요청 2026-12-11] '사용 가이드 다시 보기'는 이미 해 둔 단계도 1단계부터 보여 준다.
           다시 보기 중에는 실제로 입력하지 않아도 [다음]으로 넘어간다 (guideReplayStep 1→2→3) */
        const replay=guideReplayStep>0;
        const gSample=children.find(c=>isSampleChild(c));
        const phase=replay?guideReplayStep:(!gHasAc?1:!gHasMission?2:3);
        const nextOn=(cond,to)=>replay&&cond?{onNext:()=>setGuideReplayStep(to)}:{};
        const g=phase===1
          ? (tab==="academy"
              ? { target:"academy-add", text:"눌러서 다니는 곳을 입력해 주세요!", ...nextOn(true,2) }
              : { target:"nav-academy", text:"여기를 눌러 첫 학원을 등록해 볼까요?" })
          : phase===2
          ? (tab==="mission"
              ? { target:"mission-add", text:"오늘 아이가 할 미션을 하나 적어보세요!", ...nextOn(true,3) }
              : { target:"nav-mission", text:"이제 미션 탭으로 가볼까요?",
                  /* 미션 탭은 비밀번호로 열린다 — 누르기 전에 미리 알려 준다 (사용자 요청 2026-12-07) */
                  sub:(!rewardUnlocked&&parentPin==="1234")?"🔒 미션 탭은 비밀번호로 잠겨 있어요.\n처음 비밀번호는 1234예요.":"" })
          /* [사용자 요청 2026-12-15] 아이용 보기 전에 샘플 아이로 바꾸게 한다 —
             이름 버튼 → (시트) 샘플 아이 줄 → 아이용 보기. 샘플이 없거나 이미 샘플이면 바로 아이용 보기 */
          : (gSample&&!isSampleChild(curChild))
            ? (showChildSwitch
                ? { target:"child-sample", text:"샘플 아이를 눌러 주세요!", sub:"샘플로 마음껏 눌러 보고, 다 보면 [수정]에서 지울 수 있어요." }
                : { target:"child-switch", text:"이름을 누르면 아이를 바꿀 수 있어요.\n샘플 아이로 바꿔 볼까요?" })
            : { target:"kid-view", text:"잘 하셨어요! 이제 아이용 화면을 구경해 볼까요?" };
        return (
          <ParentGuide target={g.target} text={g.text} sub={g.sub} stepNo={phase} total={3} accent={th.main} onNext={g.onNext}
            hidden={anyModalOpen||!!gateAction||moreMenuOpen||showSettingsModal||familyModalOpen||(showChildSwitch&&g.target!=="child-sample")}
            onSkip={()=>setShowCoachmark(false)}/>
        );
      })()}

      {/* 보상 구매 거절 확인 모달 — 거절하면 코인을 돌려주고 요청이 사라진다.
          되돌릴 수 없는 일이라 한 번 물어본다 (사용자 확정 2026-08-11) */}
      {/* [사용자 확정 2026-08-17] 홈의 '보상승인' 칩이 열던 팝업을 없앴다 —
          보상 탭 맨 위가 이미 같은 '구매 승인 대기' 카드이고, 그 탭에 들어갈 때 받던
          비밀번호도 없어졌으니 한 겹 더 둘 이유가 사라졌다. 이제 칩은 탭으로 바로 보낸다. */}
      {pendingReject&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:20}} onClick={()=>setPendingReject(null)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:RAD.lg,padding:24,width:"100%",maxWidth:340,boxSizing:"border-box"}}>
            <h3 style={{fontSize:FS.modalTitle,fontWeight:FW.bold,margin:"0 0 8px",textAlign:"center",color:C.text}}>
              '{pendingReject.title}' 요청을 거절할까요?
            </h3>
            <p style={{fontSize:FS.body,fontWeight:FW.normal,color:C.sub,textAlign:"center",lineHeight:1.6,margin:"0 0 18px"}}>
              {TM.coin} {pendingReject.point}개를 돌려주고<br/>요청은 사라져요.
            </p>
            <button onClick={()=>{ rejectRewardRequest(pendingReject.id); setPendingReject(null); }} className="jelly-tap"
              style={{width:"100%",padding:13,borderRadius:RAD.md,border:"none",background:C.red,color:"#fff",fontSize:FS.title,fontWeight:FW.bold,cursor:"pointer",marginBottom:8,fontFamily:"inherit"}}>
              네, 거절할게요
            </button>
            <button onClick={()=>setPendingReject(null)} className="jelly-tap"
              style={{width:"100%",padding:12,borderRadius:RAD.md,border:`1px solid ${C.border}`,background:CT.faint,color:C.sub,fontSize:FS.cardTitle,fontWeight:FW.normal,cursor:"pointer",fontFamily:"inherit"}}>
              그대로 둘게요
            </button>
          </div>
        </div>
      )}

      {pendingRewardDel&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:20}} onClick={()=>setPendingRewardDel(null)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:RAD.lg,padding:24,width:"100%",maxWidth:340,boxSizing:"border-box"}}>
            <h3 style={{fontSize:FS.modalTitle,fontWeight:FW.bold,margin:"0 0 8px",textAlign:"center",color:C.text}}>
              '{pendingRewardDel.title}' 보상을 지울까요?
            </h3>
            <p style={{fontSize:FS.body,fontWeight:FW.normal,color:C.sub,textAlign:"center",lineHeight:1.6,margin:"0 0 18px"}}>
              지운 보상은 되돌릴 수 없어요.<br/>이미 들어온 구매 요청은 그대로 남아요.
            </p>
            <button onClick={()=>{ deleteReward(pendingRewardDel.id); setPendingRewardDel(null); }} className="jelly-tap"
              style={{width:"100%",padding:13,borderRadius:RAD.md,border:"none",background:C.red,color:"#fff",fontSize:FS.title,fontWeight:FW.bold,cursor:"pointer",marginBottom:8,fontFamily:"inherit"}}>
              네, 지울게요
            </button>
            <button onClick={()=>setPendingRewardDel(null)} className="jelly-tap"
              style={{width:"100%",padding:12,borderRadius:RAD.md,border:`1px solid ${C.border}`,background:CT.faint,color:C.sub,fontSize:FS.cardTitle,fontWeight:FW.normal,cursor:"pointer",fontFamily:"inherit"}}>
              그대로 둘게요
            </button>
          </div>
        </div>
      )}

      {/* 보상 연령대 변경 확인 모달 (window.confirm 대체) */}
      {dupAcAsk&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1200,padding:20}} onClick={()=>setDupAcAsk(null)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:20,padding:24,width:"100%",maxWidth:340,boxSizing:"border-box"}}>
            <h3 style={{fontSize:FS.modalTitle,fontWeight:FW.bold,color:C.text,margin:"0 0 10px",textAlign:"center",wordBreak:"keep-all"}}>같은 이름의 학원이 있어요</h3>
            <p style={{fontSize:FS.sub,...SUB_LABEL,textAlign:"center",lineHeight:1.6,margin:"0 0 18px",wordBreak:"keep-all"}}>
              ‘<b style={{color:C.text}}>{dupAcAsk}</b>’ 학원이 이미 있어요.<br/>그래도 {editTarget?"이 이름으로 저장할까요?":"추가할까요?"}
            </p>
            <div style={{display:"flex",gap:8}}>
              <button onClick={()=>setDupAcAsk(null)} style={{flex:"0 0 auto",padding:"12px 18px",borderRadius:RAD.md,border:`1px solid ${C.border}`,background:"#fff",color:C.sub,fontSize:FS.body,fontWeight:FW.bold,fontFamily:"inherit",cursor:"pointer"}}>취소</button>
              <button onClick={()=>{ setDupAcAsk(null); saveAcademy(true); }} style={{flex:1,padding:12,borderRadius:RAD.md,border:"none",background:th.main,color:"#fff",fontSize:FS.body,fontWeight:FW.bold,fontFamily:"inherit",cursor:"pointer"}}>{editTarget?"그래도 저장":"그래도 추가"}</button>
            </div>
          </div>
        </div>
      )}
      {pendingAgeChange&&(()=>{
        const {age:pAge,cid:pCid}=pendingAgeChange;
        const isCustom=pAge==="custom";
        const set=REWARD_SETS_BY_AGE[pAge];
        const label=isCustom?"✏️ 나만의 목록":`${set?.emoji} ${set?.label}`;
        const pName=children.find(c=>c.id===pCid)?.name||"이 아이";
        return (
          <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:20}} onClick={()=>setPendingAgeChange(null)}>
            <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:20,padding:26,width:"100%",maxWidth:350,boxSizing:"border-box"}}>
              <h3 style={{fontSize:19,fontWeight:900,margin:"0 0 10px",textAlign:"center"}}>{pName} 보상을<br/>{label}(으)로 바꿀까요?</h3>
              <p style={{fontSize:14,fontWeight:700,color:C.sub,textAlign:"center",lineHeight:1.6,margin:"0 0 20px"}}>
                {isCustom
                  ? <>지금 보상 목록이 <b style={{color:C.red}}>모두 삭제</b>되고,<br/>직접 추가해야 해요.</>
                  : <>지금 보상 목록(직접 수정한 항목 포함)이<br/><b style={{color:C.red}}>모두 새 목록으로 교체</b>돼요.</>}
                <br/><span style={{fontSize:12.5,opacity:0.8}}>형제 보상은 그대로예요.</span>
              </p>
              <button onClick={()=>applyAgeChange(pAge,pCid)}
                style={{width:"100%",padding:14,borderRadius:14,border:"none",background:th.grad,color:"#fff",fontSize:16,fontWeight:900,cursor:"pointer",marginBottom:8}}>
                네, 바꿀게요
              </button>
              <button onClick={()=>setPendingAgeChange(null)}
                style={{width:"100%",padding:12,borderRadius:14,border:`1px solid ${C.border}`,background:CT.faint,color:C.sub,fontSize:15,fontWeight:700,cursor:"pointer"}}>
                취소
              </button>
            </div>
          </div>
        );
      })()}

      {/* 백업 복원 확인 모달 (window.confirm 대체) */}
      {pendingRestore&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:20}} onClick={()=>setPendingRestore(null)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:20,padding:26,width:"100%",maxWidth:350,boxSizing:"border-box"}}>
            <h3 style={{fontSize:19,fontWeight:900,margin:"0 0 10px",textAlign:"center"}}>📂 백업으로 복원할까요?</h3>
            <p style={{fontSize:14,fontWeight:700,color:C.sub,textAlign:"center",lineHeight:1.6,margin:"0 0 20px"}}>
              지금 기기의 데이터가<br/><b style={{color:C.red}}>모두 백업 파일 내용으로 교체</b>돼요.<br/>되돌릴 수 없어요.
            </p>
            {/* [사용자 요청 2026-12-10] 가족 공유 중이면 복원 내용이 가족 모두에게 퍼진다 — 미리 알린다 */}
            {family?.connected&&(
              <p style={{fontSize:13,fontWeight:700,color:"#B45309",background:"#FFF7ED",border:"1px solid #FED7AA",borderRadius:12,textAlign:"center",lineHeight:1.55,padding:"9px 12px",margin:"-8px 0 18px",wordBreak:"keep-all"}}>
                ⚠️ 가족 공유 중이에요. 복원하면 <b>가족 모두의 데이터</b>가 백업 내용으로 바뀌어요.
                다른 가족 기기에서 그 뒤에 한 기록도 백업 시점으로 돌아가요.
              </p>
            )}
            <button onClick={()=>{ const d=pendingRestore; setPendingRestore(null); askPin(()=>applyRestore(d),"📂 백업으로 복원"); }}   /* [사용자 확정 2026-12-04] 복원도 비밀번호 확인 */
              style={{width:"100%",padding:14,borderRadius:14,border:"none",background:th.grad,color:"#fff",fontSize:16,fontWeight:900,cursor:"pointer",marginBottom:8}}>
              네, 복원할게요
            </button>
            <button onClick={()=>setPendingRestore(null)}
              style={{width:"100%",padding:12,borderRadius:14,border:`1px solid ${C.border}`,background:CT.faint,color:C.sub,fontSize:15,fontWeight:700,cursor:"pointer"}}>
              취소
            </button>
          </div>
        </div>
      )}

      {/* 백업 권유 넛지 모달 (엄마모드 진입 시, 백업 안 했거나 30일 경과) */}
      {showBackupNudge&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:20}} onClick={()=>setShowBackupNudge(false)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:20,padding:26,width:"100%",maxWidth:350,boxSizing:"border-box"}}>
            <div style={{fontSize:38,textAlign:"center",marginBottom:6}}>🗂️</div>
            <h3 style={{fontSize:19,fontWeight:900,margin:"0 0 10px",textAlign:"center"}}>데이터를 백업할까요?</h3>
            <p style={{fontSize:14,fontWeight:700,color:C.sub,textAlign:"center",lineHeight:1.6,margin:"0 0 20px",wordBreak:"keep-all"}}>
              {lastBackupDate===null
                ? <>아직 한 번도 백업하지 않았어요.<br/>기기를 바꾸거나 앱을 지우면<br/><b style={{color:C.red}}>모든 기록이 사라져요.</b></>
                : <>마지막 백업이 <b style={{color:C.red}}>{daysSinceBackup}일 전</b>이에요.<br/>지금 백업해두면 안전해요.</>}
            </p>
            <button onClick={()=>{ setShowBackupNudge(false); exportBackup(); }}
              style={{width:"100%",padding:14,borderRadius:14,border:"none",background:th.grad,color:"#fff",fontSize:16,fontWeight:900,cursor:"pointer",marginBottom:8}}>
              💾 지금 백업하기
            </button>
            <button onClick={()=>setShowBackupNudge(false)}
              style={{width:"100%",padding:12,borderRadius:14,border:`1px solid ${C.border}`,background:CT.faint,color:C.sub,fontSize:15,fontWeight:700,cursor:"pointer"}}>
              나중에 할게요
            </button>
          </div>
        </div>
      )}

      {/* ── 아이 띠 — [사용자 요청 2026-12-11] 인스타그램처럼 '지금 아이 이름 ▾' 버튼 하나.
             누르면 아이 선택 시트(바꾸기·수정·추가). 오른쪽엔 '아이용 보기'(전에는 맨 위 흰 바에 따로 있었다).
             온보딩 가이드가 data-guide="kid-view"를 가리킨다. ── */}
      {(()=>{ const raw=getChildTheme(curChild).main, band=mixWhite(raw,0.80), ink=bandTone(raw); return (
      <div style={{position:"relative",background:"#FAFBFD"/* 바탕과 같게 (2026-12-25 시안) */,padding:"13px 13px 0",height:48,boxSizing:"content-box",display:"flex",alignItems:"center",zIndex:5}}>
        {/* [사용자 요청 2026-12-18] 머리 시안 (932px → 390, ×0.42): 흰 바탕 · 위 29px(시안 70) · 좌우 21px(시안 50) — 웹뷰 기본 body 여백 8px 를 빼고 21·13 으로 적는다
            [왼쪽 아이 사진 46px(지름 110) = 아이 바꾸기]  [가운데 로고(미정 — 임시 글자)]  [오른쪽 보라 동그라미 42px(지름 100) = 아이용 보기] */}
        <button data-guide="child-switch" onClick={()=>setShowChildSwitch(true)} className="jelly-tap" aria-label={`${curChild?.name||"아이"}, 아이 바꾸기`} aria-haspopup="dialog"
          style={{flexShrink:0,width:46,height:46,borderRadius:"50%",padding:0,border:"none",background:"#fff",cursor:"pointer",overflow:"hidden",
            display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 1px 4px ${raw}40`,position:"relative"}}>
          {curChild?<ChildFace child={curChild} size={curChild.photo?46:36}/>:<span style={{fontSize:22,color:C.sub}}>＋</span>}
        </button>
        <span aria-label="미션팡" style={{position:"absolute",left:"50%",top:13,height:48,transform:"translateX(-50%)",display:"flex",alignItems:"center",
          fontFamily:"'Cafe24Ssurround','Apple SD Gothic Neo',sans-serif",fontSize:24,fontWeight:900,letterSpacing:"-0.5px",pointerEvents:"none",
          background:"linear-gradient(90deg,#4DB6E8,#7A63CC 50%,#F07AA0)",WebkitBackgroundClip:"text",backgroundClip:"text",color:"transparent"}}>미션팡</span>{/* 로고 미정 — 임시 */}
        <span style={{flex:1}}/>
        {!isGuest&&<button data-guide="kid-view" onClick={exitParentMode} className="jelly-tap" aria-label="아이용 화면으로 바꾸기"
          style={{flexShrink:0,width:46,height:46,borderRadius:"50%",border:"none",background:"#fff",cursor:"pointer",padding:0,overflow:"hidden",
            display:"flex",alignItems:"center",justifyContent:"center",position:"relative",boxShadow:`0 1px 4px ${raw}40`}}>
          {/* [사용자 시안 2026-12-27] 별 모자 웃는 얼굴 */}
          {/* [사용자 요청 2026-12-30] 왼쪽 아이 사진 버튼과 똑같이 — 46px 흰 동그라미 + 테마색 그림자 + 젤리 눌림.
              [사용자 요청 2026-12-30] 아이 선택 기준 통일 — 왼쪽 머리 그림이 흰 동그라미 안 36px 이므로
              별 모자 얼굴(그림 128px 중 색 있는 부분 세로 104px)도 36px 이 되게 44px 로 그린다 */}
          <img src="assets/dayicons/kid-star.webp" alt="" aria-hidden="true" draggable={false} style={{width:44,height:44,flexShrink:0,display:"block",marginTop:-1}}/>
        </button>}
        {/* [사용자 확정 2026-11-27] 샘플 아이를 처음 고르면 한 번 알려 준다 — 이제 이름 버튼을 가리킨다 */}
        {!sampleHintSeen&&isSampleChild(curChild)&&!showCoachmark&&(
          <div style={{position:"absolute",top:"calc(100% + 8px)",left:12,zIndex:30,maxWidth:240,
            background:"#fff",color:"#374151",border:`1.5px solid ${mixWhite(th.main,0.35)}`,borderRadius:14,padding:"11px 13px 11px",
            boxShadow:`0 10px 26px ${th.main}33, 0 2px 8px rgba(0,0,0,0.06)`,animation:"popInUp .25s ease both"}}>
            <span aria-hidden="true" style={{position:"absolute",top:-8,left:24,width:14,height:14,background:"#fff",
              borderLeft:`1.5px solid ${mixWhite(th.main,0.35)}`,borderTop:`1.5px solid ${mixWhite(th.main,0.35)}`,transform:"rotate(45deg)",borderRadius:"3px 0 0 0"}}/>
            <p style={{margin:0,fontSize:13.5,fontWeight:900,lineHeight:1.45,position:"relative"}}>
              <b style={{color:ink}}>사진</b>을 누르면 아이를 바꾸거나 추가할 수 있어요
            </p>
            <p style={{margin:"3px 0 9px",fontSize:12,fontWeight:700,color:"#6B7280",lineHeight:1.45,position:"relative"}}>샘플은 [수정]에서 삭제할 수 있어요. 여러 기능을 마음껏 눌러 보세요!</p>
            <button onClick={()=>{ setSampleHintSeen(true); save(SAMPLE_HINT_KEY,"1"); }}
              style={{position:"relative",border:"none",borderRadius:10,background:ink,color:"#fff",fontSize:12.5,fontWeight:900,padding:"6px 14px",cursor:"pointer",fontFamily:"inherit",boxShadow:`0 3px 8px ${th.main}44`}}>알겠어요</button>
          </div>
        )}
      </div>
      ); })()}
      {resetAllAsk&&(
        <ResetAllConfirmModal th={th} familyConnected={!!(family?.connected||family?.pending)}
          onBackup={()=>{ setResetAllAsk(false); exportBackup(); }}
          onReset={()=>{ setResetAllAsk(false); resetAllAppData(); }}
          onClose={()=>setResetAllAsk(false)}/>
      )}
      {showChildSwitch&&(
        <ChildSwitchSheet children={kidsView} currentId={childId} getTheme={getChildTheme}
          onPick={id=>{ setChildId(id); setRewardDate(TODAY); setShowChildSwitch(false); }}
          onEdit={isGuest?undefined:c=>{ setShowChildSwitch(false); setEditingChild(c.id); setChildForm({name:c.name,gender:c.gender,theme:c.theme||CHILD_THEME_COLORS[0],rewardAge:getChildRewardAge(c.id),photo:c.photo||""}); setShowChildMgr(true); }}
          onAdd={isGuest?undefined:()=>{ setShowChildSwitch(false); openAddChild(); }}
          onClose={()=>setShowChildSwitch(false)}/>
      )}

      {/* 탭 줄은 화면 맨 아래 고정 바(ParentNav)로 옮겼다 — 아래 </div> 바깥에 있다.
          본문은 그 바 높이 + 기기 안전영역만큼 아래를 비워 둬 마지막 내용이 안 가리게 한다. */}
      <div style={{padding:"16px 16px 0",paddingBottom:`calc(${PARENT_NAV_H + 100}px + env(safe-area-inset-bottom))`}}>

        {/* ════ 홈 탭 ════ */}
        {/* [2026-08-09] 화면 본문을 components/parent/ParentHomeTab.jsx 로 옮겼다
            (CLAUDE.md 규칙 3). 데이터·저장은 여전히 App에 있고, 값과 콜백만 내려보낸다. */}
        {tab==="home"&&(
          <ParentHomeTab onToast={(m)=>showToast(m)} canManage={canManageCal} dayOk={dayOk} feeOfMonth={(a,y,m)=>Number(withMonthFee(a,y,m).fee||0)}
            familyRequests={family?.isOwner?(family.requests||[]):[]}
            onGoFamily={()=>{ if(rewardUnlocked) setRewardUnlocked(false); setTab("etc"); setTimeout(()=>{ const el=document.querySelector('[data-family-card]'); if(el) el.scrollIntoView({block:"start"}); else window.scrollTo(0,0); },250); }}
            /* [사용자 요청 2026-12-09] 학원 카드 [결석·방학 ▾] — 캘린더 요약 카드 ⋮ 와 같은 방식으로 그 학원·그 날짜를 넣고 연다 */
            onAcAttendAction={(kind,ac,ds)=>{
              if(kind==="absent"){ setAbsMakeupMode(false); setMakeupLinkId(""); setAbsAcLock(true); setAbsBase(ds); setAbsMkPick("none"); setNewAbs({...EMPTY_ABS,academyId:String(ac.id),date:ds}); setShowAbsModal(true); return; }
              if(kind==="makeup"){
                const cand=makeupCand(ac.id,ds);
                setAbsMakeupMode(true); setMakeupLinkId(cand[0]?String(cand[0].id):"");
                setAbsAcLock(true); setAbsBase(ds); setAbsMkPick("none");
                setNewAbs({...EMPTY_ABS,academyId:String(ac.id),date:"",makeupDate:ds}); setShowAbsModal(true); return;
              }
              if(kind==="vacation"){ setVacPastN(10); setVacForm({academyId:String(ac.id),start:ds,end:ds}); setShowVacModal({date:ds,acList:curAc}); }
            }}
            onGoCalendar={(view)=>{
              if(rewardUnlocked) setRewardUnlocked(false);
              const d=new Date(homeDate.replace(/-/g,"/"));
              setCalDate(new Date(d.getFullYear(),d.getMonth(),1));
              setCalSelDate(homeDate);
              setCalView(view);
              setTab("calendar");
              window.scrollTo(0,0);
            }}
            th={th} CT={CT} TM={TM}
            childId={childId} childGender={childGender} kidSkin={kidSkin}
            curAc={curAc} curAbs={curAbsLive}
            homeDate={homeDate} setHomeDate={setHomeDate}
            homeAcOpen={homeAcOpen} setHomeAcOpen={setHomeAcOpen}
            navH={PARENT_NAV_H}
            isVacationDay={isVacationDay} getDailyEntry={getDailyEntry}
            getQuestItemsForDate={getQuestItemsForDate} getChildRewardRequests={getChildRewardRequests}
            acKindLabel={acKindLabel} getAcademyTheme={getAcademyTheme}
            onGoTab={(k)=>{ if(rewardUnlocked) setRewardUnlocked(false);
              /* [버그 수정 2026-12-03 · B9] 결석·보충 줄 → 캘린더가 늘 오늘로 열렸다. 메모 줄처럼 홈에서 보던 날짜·그 달로 맞춘다 */
              if(k==="absence"){ const d=new Date(homeDate.replace(/-/g,"/")); setCalDate(new Date(d.getFullYear(),d.getMonth(),1)); setCalSelDate(homeDate); setAbsMonth(homeDate.slice(0,7)); }
              setTab(k); window.scrollTo(0,0); }}
            onGoReward={()=>setShowRewardApprove(true)}
            onOpenSupplyCheck={(d)=>setShowSupplyCheck(typeof d==="string"?d:homeDate)}
            isFeePaid={(acId,month,year)=>readPaid(childId,year||new Date().getFullYear(),month,acId)}
            /* [사용자 확정 2026-11-23] 학원비 탭을 없애고 홈 '전체 학원' 아래로 옮겼다 — 여기선 달만 맞춘다 */
            onGoFee={(month,year)=>{ setFeeMonth(month); if(year) setFeeYear(year); }}
            questCoinOf={itemCoin} coinEmoji={TM.coinEmoji}
            /* [사용자 요청 2026-11-23] 대시보드에 그날 달력 메모도 — 누르면 달력의 그날로 */
            dayMemo={getMemosForDate(childId,homeDate).map(mm=>mm.text).join("\n")}
            dayMemosList={getMemosForDate(childId,homeDate)}
            dayEventsList={getEventsForDate(childId,homeDate)}
            /* openMemo=true: '오늘 챙길 일'의 메모 줄 — 캘린더로 가면서 [메모 관리] 창까지 바로 연다 (사용자 확정 2026-12-03) */
            onGoMemo={(openMemo,acId)=>{
              /* [사용자 확정 2026-12-03] 메모 줄은 다른 줄(준비물·미션)처럼 홈에 머문 채 팝업만 띄운다. 휴원 줄(인자 없음)은 그대로 캘린더로 */
              if(openMemo===true&&!canManageCal) openMemo=false;   // 캘린더 관리가 없는 기기는 메모 창 대신 그 날짜 캘린더로
              if(openMemo===true){ setHomeMemoAcId(acId?String(acId):""); setHomeMemoOpen(true); return; }
              const d=new Date(homeDate.replace(/-/g,"/")); setCalDate(new Date(d.getFullYear(),d.getMonth(),1)); setCalSelDate(homeDate); if(rewardUnlocked) setRewardUnlocked(false); setMoreTab("calendar"); if(openMemo===true) setMemoOpenReq(true); setTab("calendar"); }}
            onToggleSupply={(acId,date,key)=>toggleSupplyChecked(childId,acId,date,key)}
            /* [2026-12-25] 학원 카드 준비물 줄 ✓ — 한 번에 모두 챙김/모두 취소 (같은 checkedSupplies 칸을 한 번에 쓴다) */
            onSetSupplyChecked={(acId,date,list)=>{ const e=getDailyEntry(childId,acId,date); setDailyEntry(childId,acId,date,{...e,checkedSupplies:list}); }}
            onToggleQuest={(item)=>{ if(item.kind==="homework") toggleHomeworkDone(childId,item.academyId,item.date,item.id); else toggleTodoDone(childId,item.academyId,item.date,item.id); }}
            onOpenMissionCheck={()=>setShowMissionCheck(homeDate)}
            onSms={(ac)=>{ setShowSmsModal(ac); setSmsDraft(""); }}
            /* [사용자 확정 2026-08-16] 홈의 '오늘의 학원' 자리에서 '등록 학원'으로 토글해
               학원 탭 내용을 그대로 본다. 학원 탭에 넘기던 것과 같은 콜백을 그대로 넘긴다 —
               두 화면이 같은 동작을 쓰므로 한쪽만 고쳐져 어긋나는 일이 없다. */
            childrenList={children}
            showSample={hoursSinceInstall!==null && hoursSinceInstall<24}
            onSeedSample={addStarterAcademy}
            onEditDaily={(ac,date)=>{
              /* [사용자 확정 2026-08-11] 미션 편집은 권한을 일부러 두 단계로 둔다 —
                 여기(홈의 '수정')는 비밀번호 없이 여는 자리라 '오늘 할 일을 넣는' 것까지만.
                 점수를 고치거나 미션을 지우는 건 비밀번호를 넣고 들어가는 미션 탭에서.
                   홈    : 미션·준비물 추가 ○ / 점수 수정 ✕ / 삭제 ✕ / 완료 체크 ✕
                   미션 탭 : 전부 ○ (PIN 통과 = rewardUnlocked)
                 ※ 한때 여기도 PIN 뒤로 옮겼다가 되돌렸다. 두 단계가 맞다. */
              /* [사용자 확정 2026-11-22] 홈의 오늘 학원 카드에서는 '준비물 수정'만 — 학원 수정 창과 같은 모양의 준비물 창(항상 체크) */
              setDaySupplyEdit({acId:ac.id,date}); return;
              setDailyHwInput(""); setDailySupInput(""); setDailyTodoInput("");
              setDailyHwPoint(DEFAULT_HOMEWORK_SCORE); setDailyTodoPoint(DEFAULT_HOMEWORK_SCORE);
            }}
            /* [사용자 확정 2026-11-28] 홈의 '미션 수정' — 미션 탭과 같은 미션 창을 연다.
               점수·삭제까지 되는 창이라 미션 탭과 같은 비밀번호 확인을 거친다(엄마 권한이 이미 열려 있으면 안 묻는다). */
            /* [사용자 확정 2026-11-28 → 11-30] 홈의 '미션 수정' — 준비물 수정과 같은 모양의 시트(그날만 적용).
               지우기·고치기가 되는 자리라 미션 탭과 같은 비밀번호 확인을 거친다(엄마 권한이 이미 열려 있으면 안 묻는다). */
            onEditMission={(ac,date)=>{
              /* [사용자 확정 2026-12-03] 홈의 미션 수정은 비밀번호 없이 바로 연다 — 그날 미션 글자 추가·수정·삭제만 되는 창이고
                 완료한 미션은 지울 수 없다(체크를 풀어야 함). 점수·반복 규칙은 여전히 잠긴 [미션] 탭에서만. 엄마 권한(rewardUnlocked)도 켜지 않는다. */
              /* [사용자 요청 2026-12-31] 홈의 미션 수정도 미션 탭과 같은 미션 창으로 — 반복 설정(오늘만·수업일마다·매일·요일·날짜)까지 고를 수 있게 */
              const life=String(ac.id)===String(EXTRA_QUEST_ID);
              const real=life?null:curAc.find(x=>String(x.id)===String(ac.id));
              setShowDailyModal({academyId:ac.id,date,acName:life?"생활 습관 미션":(real?.name||ac.name),acColor:life?th.main:(real?.color||ac.color),
                baseSupplies:life?[]:(real?.baseSupplies||[]),fromMission:true,acPick:false});
              setMissionRepeat({type:"once",days:[],dates:[]}); setMissionCoin(null);
              setDailyHwInput(""); setDailySupInput(""); setDailyTodoInput("");
              setDailyHwPoint(DEFAULT_HOMEWORK_SCORE); setDailyTodoPoint(DEFAULT_HOMEWORK_SCORE);
            }}
            onHolidayRest={(name)=>{
              const hd=new Date(homeDate.replace(/-/g,"/"));
              const dn=["일","월","화","수","목","금","토"][hd.getDay()];
              // 처음 열 때는 지금 휴원인 학원에 체크가 들어가 있다
              const ids=acsOnDate(curAc,homeDate).filter(a=>hasClassOnDay(a,dn)&&isVacationDay(childId,a.id,homeDate)).map(a=>String(a.id));
              setHolidayRest({name,ids});
            }} />
        )}

        {/* ════ 학원 탭 ════
             [사용자 확정 2026-08-09] 홈에 접혀 있던 '등록 학원'을 하단 메뉴의 한 칸으로 꺼냈다.
             [2026-08-09] 화면 본문은 components/parent/AcademyTab.jsx 로 옮겼다. */}
        {/* (삭제됨) 학원 탭 — 홈의 '등록 학원' 토글로 옮겼다 (사용자 확정 2026-08-16).
             components/parent/AcademyTab.jsx 파일은 남겨 둔다: 홈의 등록 학원 목록이
             그 안의 scheduleLabel·dayGroupLabel·Row·RowAct 를 그대로 가져다 쓴다.
             (화면 본문 부분은 지금 쓰이지 않지만, 되돌릴 일에 대비해 지우지 않았다) */}

        {/* ════ 달력 탭 ════ */}
        {/* [2026-08-09] 화면 본문을 components/parent/CalendarTab.jsx 로 옮겼다
            (CLAUDE.md 규칙 3 — 화면을 고칠 때 그 화면을 컴포넌트로 뺀다).
            데이터·저장은 여전히 여기 App에 있고, 아래로는 값과 콜백만 내려보낸다. */}
        {/* [사용자 확정 2026-11-24] 달력 탭 = 달력 + 그 아래 결석·보충. 예전 'absence' 탭으로 오면 같은 화면에서 결석·보충 칸으로 내려 준다 */}
        {(tab==="calendar"||tab==="absence")&&(
          <CalendarTab dayOk={dayOk}
            onGoDaily={()=>{
              if(calSelDate) setHomeDate(calSelDate);
              setTab("home");
              window.scrollTo(0,0);
            }}
            th={th} CT={CT} childId={childId} childGender={childGender}
            curAc={limAc(curAc)} curAbs={limAbs(curAbsLive)}
            calDate={calDate} setCalDate={setCalDate} calDays={calDays}
            calSelDate={calSelDate} setCalSelDate={setCalSelDate}
            calView={calView} setCalView={setCalView}
            dayMemos={dayMemos} setDayMemos={setDayMemos}
            memoEdit={memoEdit} setMemoEdit={setMemoEdit}
            memoDraft={memoDraft} setMemoDraft={setMemoDraft}
            mKey={mKey} isVacationDay={isVacationDay} isHolidayRestDay={isHolidayRestDay} getDailyEntry={getDailyEntry}
            getMemosForDate={(d)=>getMemosForDate(childId,d)} getAllMemos={()=>limMemos(getAllMemos(childId))}
            openMemoReq={memoOpenReq} onMemoReqDone={()=>setMemoOpenReq(false)}
            onSaveMemo={(d,memo,v)=>saveMemo(childId,d,memo,v)} onDeleteMemo={(d,memo,scope)=>deleteMemo(childId,d,memo,scope)}
            getEventsForDate={(d)=>getEventsForDate(childId,d)} onSaveEvent={(d,ev,v)=>saveEvent(childId,d,ev,v)} onDeleteEvent={(d,ev,scope)=>deleteEvent(childId,d,ev,scope)}
            getWeeklySchedule={getWeeklySchedule} acKindLabel={acKindLabel} toggleMakeup={toggleMakeup}
            isFeePaidOn={(acId,month,year)=>readPaid(childId,year||new Date().getFullYear(),month,acId)}
            onSms={(ac)=>{ setShowSmsModal(ac); setSmsDraft(""); }}
            canManage={canManageCal}
            onVacation={()=>{ setVacPastN(10); setVacForm({academyId:"",start:TODAY,end:TODAY}); setShowVacModal({date:TODAY,acList:curAc}); }}
            /* [사용자 확정 2026-12-05] 요약 카드 학원 줄 ⋮ — 그 학원·그 날짜를 미리 넣고 연다 */
            onDayAction={(kind,ac,ds)=>{
              if(kind==="absent"){ setAbsMakeupMode(false); setMakeupLinkId(""); setAbsAcLock(true); setAbsBase(ds); setAbsMkPick("none"); setNewAbs({...EMPTY_ABS,academyId:String(ac.id),date:ds}); setShowAbsModal(true); return; }
              if(kind==="makeup"){
                const cand=makeupCand(ac.id,ds);
                setAbsMakeupMode(true); setMakeupLinkId(cand[0]?String(cand[0].id):"");
                setAbsAcLock(true); setAbsBase(ds); setAbsMkPick("none");
                setNewAbs({...EMPTY_ABS,academyId:String(ac.id),date:"",makeupDate:ds}); setShowAbsModal(true); return;
              }
              if(kind==="supply"){ setDaySupplyEdit({acId:ac.id,date:ds}); return; }
            }} />
        )}

        {/* ════ 학원비 탭 — 없앰 (사용자 확정 2026-11-23) ════
            화면(FeeTab)은 홈 '전체 학원' 아래로 옮겼다 (위 ParentHomeTab 의 feePanel). */}

        {/* ════ 결석 탭 ════ */}
        {/* ════ 결석·보충 탭 ════ */}
        {/* [2026-08-17] 화면 본문을 components/parent/AbsenceTab.jsx 로 옮겼다
            (CLAUDE.md 규칙 3). 데이터·저장은 여전히 App에 있고, 값과 콜백만 내려보낸다. */}
        {(tab==="calendar"||tab==="absence")&&canManageCal&&(
          /* [사용자 확정 2026-11-26] 홈 '학원비'와 같은 그룹 카드로 감싼다 — 배경은 깔끔한 흰색, 얇은 테두리·그림자만 */
          /* [사용자 확정 2026-12-03] 세 번째 관리 메뉴 [결석·보충 관리 ›] — 위 '메모 관리'·'방학 기간 관리'와 같은 버튼·같은 바텀시트.
             (2026-11-30 의 '카드 안에서 아래로 펼치기'를 바꿨다) */
          <div ref={absSecRef} style={{marginTop:8}}>
          <ManageMenuButton label="결석·보충 관리" icon="absent" th={th} onClick={()=>setAbsMgrOpen(true)}/>
          {absMgrOpen&&(
            <div onClick={closeAbsMgr} style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.5)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:190}}>
              <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"22px 22px 0 0",padding:"22px 20px calc(26px + env(safe-area-inset-bottom))",
                width:"100%",maxWidth:430,margin:"0 auto",boxSizing:"border-box",maxHeight:"85vh",overflowY:"auto"}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                  <span style={{color:th.main,display:"flex"}}><CareIcon name="absent" size={17}/></span>
                  <p style={{flex:1,margin:0,fontSize:FS.modalTitle,fontWeight:FW.bold,color:C.text}}>결석·보충 관리</p>
                  <button onClick={closeAbsMgr} aria-label="닫기" style={CLOSE_BTN}>✕</button>
                </div>
                <AbsenceTab embedded
                  th={th} CT={CT} curAc={curAc}
                  /* 지워진 학원의 '주인 없는 기록'은 여기서 미리 걸러서 넘긴다 */
                  absList={limAbs(curAbsLive)}
                  absMonth={absMonth} setAbsMonth={setAbsMonth}
                  absFilter={absFilter} setAbsFilter={setAbsFilter}
                  absMenu={absMenu} setAbsMenu={setAbsMenu}
                  absTimeEdit={absTimeEdit} setAbsTimeEdit={setAbsTimeEdit}
                  makeupPick={makeupPick} setMakeupPick={setMakeupPick}
                  onAdd={()=>{ /* [버그 수정 2026-12-05] 캘린더에서 고른 날을 결석일 기본값으로 (전엔 늘 오늘) */ setAbsMakeupMode(false); setMakeupLinkId(""); setAbsAcLock(false); setAbsBase(calSelDate||TODAY); setAbsMkPick("none"); setNewAbs(p=>({...p,date:calSelDate||TODAY,makeupDate:"",makeupStart:"",makeupEnd:""})); setShowAbsModal(true); }}
                  onAddMakeup={(ab)=>{
                    /* [사용자 요청 2026-12-09] '보충 추가' → 결석·보충 등록 [보충] 탭. 학원 고정 + 그 결석 연결, 보충 날짜는 오늘(결석일이 뒤면 결석일) */
                    const mk=ab.date>TODAY?ab.date:TODAY;
                    setAbsMakeupMode(true); setAbsAcLock(true); setAbsBase(mk); setAbsMkPick("none"); setMakeupLinkId(String(ab.id));
                    setNewAbs({...EMPTY_ABS,academyId:String(ab.academyId),date:"",makeupDate:mk}); setShowAbsModal(true);
                  }}
                  onPatch={(id,patch)=>setAbsences(p=>({...p,[childId]:(p[childId]||[]).map(x=>x.id===id?{...x,...patch}:x)}))}
                  onResult={(id,k)=>setMakeupResult(id,k)}
                  onDelete={(id)=>deleteAbs(id)}
                  onSms={(ac)=>{ setShowSmsModal(ac); setSmsDraft(""); }} />
              </div>
            </div>
          )}
          </div>
        )}

        {/* ════ 미션 탭 ════ */}
        {/* [사용자 확정 2026-08-10] 보상 탭 안에 접혀 있던 '미션 관리'를 독립 탭으로 뺐다.
            날마다 들여다보는 화면인데 보상 탭을 열고 카드를 또 펴야 해서 손이 많이 갔다.
            내용은 그대로 옮겼고, 저장 키(v6_daily 등)도 손대지 않는다. */}
        {tab==="mission"&&(
          <div>
            {(()=>{
              return (
                /* [사용자 확정 2026-08-11] 카드·항목·버튼이 다 연분홍이라 무엇이 중요한지 구분이 안 됐다
                   → 카드는 흰색, 테두리만 아주 연한 테마색. 진한 색은 '미션 추가' 하나에만 쓴다. */
                /* [사용자 확정 2026-08-16] 화면 전체를 감싸던 흰 카드를 없앴다 — 홈 탭처럼
                   네모 칸 없이 바로 날짜 줄이 온다. 카드 안에 카드가 겹쳐 보이던 것도 사라진다. */
                <div style={{marginBottom:14}}>
                  {/* [사용자 확정 2026-08-12] 제목 줄('미션 관리 / 날짜별 미션 추가·수정 · 점수 관리')을 뺐다.
                      탭 이름이 이미 '미션'이라 같은 말을 두 번 하는 자리였고, 매일 쓰는 날짜 이동이
                      한 화면 아래로 밀려 있었다. 카드를 열면 바로 날짜 줄이 온다. */}
                  {(
                    <div>
                      {/* (뺐음 2026-11-30 사용자 확정) 날짜 이동 줄 — 이 탭은 등록·관리만 한다(그날 체크는 홈). 추가는 오늘 기준 */}
                      {/* [사용자 확정 2026-08-09] 두 버튼은 미션 목록 아래로 —
                          위에 있으면 미션보다 버튼이 먼저 눈에 들어왔다 */}
                      {/* [사용자 확정 2026-12-05] 맨 위 3단 서브탭 — 미션 | 준비물 | 보상. 보상에는 승인 대기 개수 배지 */}
                      <SegmentTabs variant="underline" style={{margin:"11px -3px 26px"}} label="미션 탭 보기" th={th} value={missionSub} onChange={setMissionSub}
                        items={[{key:"mission",label:"미션"},{key:"supply",label:"준비물"},
                          {key:"reward",label:"보상",badge:getChildRewardRequests(childId).filter(r=>r.status==="pending").length}]}/>
                      {missionSub!=="reward"&&(
                      <div style={{display:"flex",flexDirection:"column",gap:8}}>
                        {/* [사용자 확정 2026-08-11] 연분홍 버튼이라 일반 영역과 구분이 안 됐다 →
                            핵심 행동이므로 진한 테마색으로 채운다. 문구도 상태에 따라 바꾼다 —
                            미션이 없으면 '오늘 미션 추가', 있으면 '미션 추가·관리'.
                            [사용자 확정 2026-08-16] 누르면 팝업 대신 학원 목록이 이 버튼 아래로
                            펼쳐진다. 학원을 고르면 그때 미션 수정 팝업이 열린다. */}
                        {/* [사용자 확정 2026-08-16] 버튼과 펼친 내용을 한 칸으로 묶는다 —
                            버튼 아래에 따로 떨어져 나오면 '갑자기 메뉴가 나타난' 느낌이었다.
                            상자 하나를 아래로 늘리는 모양이라 같은 컴포넌트로 읽힌다. */}
                        {/* [사용자 확정 2026-11-25] 홈 카드와 같은 톤 — 흰 카드 + 연라벤더 머리(진한 그라데이션 대신) */}
                        {/* [사용자 확정 2026-12-03] 카드 위 색 띠 머리를 걷고, 아래 섹션들과 같은 1단계 머리(SectionHead)를 카드 바깥 위에 */}
                        {!limDays&&<SectionHead icon={missionSub==="supply"?"bag":"mission"} label={missionSub==="supply"?"준비물 추가":"미션 추가"} th={th} style={{margin:"0 0 2px"}}/>}
                        <div data-guide="mission-add" style={{...(limDays?{display:"none"}:{}),borderRadius:16,overflow:"hidden",boxShadow:SHADOW_PM.sm,
                          border:"none",background:"#fff"}}>

                        {/* 학원 목록 — 버튼 아래로 펼친다 */}
                        {(()=>{
                          /* [사용자 확정 2026-08-16] 학원마다 독립된 큰 카드로 늘어놓으니
                             '오늘 미션'보다 아래 관리 메뉴가 더 중요해 보였다. 학원이 5곳만
                             돼도 한 화면을 다 먹었다. 여기서 하는 일은 "어느 학원의 미션을
                             관리할까?" 하나뿐이므로 위계를 낮춘다.
                               · 카드 5장 → 흰 목록 패널 하나 (줄 사이는 구분선만)
                               · 학원색은 테두리·배경에서 빼고 왼쪽 점에만 남긴다
                                 (오늘 미션 카드의 학원 표시와 같은 규칙이라 색 연결은 유지)
                               · 줄마다 '등록된 미션 N개'를 보여 준다 — 들어가면 무엇을
                                 하는 자리인지 분명해진다
                               · 일반 미션은 성격이 달라 목록 밖으로 분리
                             [사용자 확정 2026-10-06] 다시 '반복 / 학원별 / 생활' 세 줄로 — 학원 목록은 시트로 뺐다. */
                          const openEdit=(acId,acName,acColor,baseSupplies,acPick=false)=>{
                            setDailyAcListOpen(false);
                            setShowDailyModal({academyId:acId,date:rewardDate,acName,acColor,baseSupplies:baseSupplies||[],fromMission:true,acPick}); setMissionRepeat({type:"once",days:[],dates:[]}); setMissionCoin(null);
                            setDailyHwInput(""); setDailySupInput(""); setDailyTodoInput("");
                            setDailyHwPoint(DEFAULT_HOMEWORK_SCORE); setDailyTodoPoint(DEFAULT_HOMEWORK_SCORE);
                          };
                          return (
                          <div style={{padding:"10px 12px 12px"}}>
                            {/* [사용자 확정 2026-11-22] 세 줄만 — 학원별 숙제 / 생활 습관 미션 / 지난 미션 관리.
                                '반복 미션 추가'는 뺐다(반복은 미션 창 안 '반복 설정'으로). 줄마다 아래에 설명 한 줄. */}
                            {[
                              /* [사용자 확정 2026-12-05] 버튼 이름은 할 일 그대로 — 개수(n)는 아래 목록에 있으므로 뺐다 */
                              {key:"ac",icon:"🏫",label:"학원 숙제",desc:"학원 숙제나 연습할 일을 등록해요.",tab:"mission",
                                onClick:()=>{ if(!curAc.length){ showToast("등록된 학원이 없어요"); return; }
                                  /* [사용자 확정 2026-12-05] 학원이 1곳이면 그 학원으로 바로, 2곳 이상이면 학원 목록을 펼친 채로 연다 */
                                  if(curAc.length===1){ const a=curAc[0]; openEdit(a.id,a.name,a.color,a.baseSupplies||[]); return; }
                                  openEdit(null,"","#C9CED8",[],true); setDailyAcListOpen(true); }},
                              {key:"life",icon:"🌱",label:"생활 미션",desc:"독서, 양치 등 일상 속 할 일을 등록해요.",tab:"mission",
                                onClick:()=>openEdit(EXTRA_QUEST_ID,"생활 습관 미션",th.main,[])},
                              /* [사용자 확정 2026-11-30] 학원별 준비물 — 학원·이름·(학원 가는 날마다 / 요일 / 특정 날짜) */
                              {key:"sup",icon:"🎒",label:"학원 준비물",desc:"학원에 가져갈 준비물을 등록해요.",tab:"supply",
                                onClick:openSupplyAdd},
                            ].filter(r=>r.tab===missionSub).map((r,ri)=>(
                              <button key={r.key} onClick={r.onClick} className="jelly-tap"
                                style={{display:"flex",alignItems:"center",gap:10,padding:"11px 2px",width:"100%",
                                  border:"none",borderTop:ri?`1px solid ${C.border}`:"none",background:"transparent",
                                  cursor:"pointer",textAlign:"left",fontFamily:"inherit"}}>
                                <span aria-hidden="true" style={{width:18,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                                  <EmojiIcon emoji={r.icon} size={15}/>
                                </span>
                                <span style={{flex:1,minWidth:0}}>
                                  <span style={{display:"flex",alignItems:"baseline",gap:5}}>
                                    <span style={{minWidth:0,fontSize:FS.cardTitle,fontWeight:FW.bold,color:C.text,
                                      overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.label}</span>
                                  </span>
                                  <span style={{display:"block",fontSize:FS.tag,fontWeight:FW.normal,color:C.sub,marginTop:2}}>{r.desc}</span>
                                </span>
                                {/* [사용자 요청 2026-12-09] 추가 버튼이라 끝 기호는 › 대신 ＋ */}
                                <span aria-hidden="true" style={{flexShrink:0,fontSize:18,color:"#B9B3AD",fontWeight:900,lineHeight:1}}>＋</span>
                              </button>
                            ))}
                          </div>
                          );
                        })()}

                        {/* (뺐음 2026-11-22) 엄마 권한 칸 — 미션 탭 자체를 비밀번호로 열므로 안쪽 잠금이 필요 없다.
                            '지난 미션 관리'는 상자 아래 따로 둔다(사용자 확정 2026-11-22). */}
                        </div>
                        {/* [사용자 요청 2026-12-11] '지난 미션 관리' 버튼은 '등록된 미션' 제목 오른쪽(MissionSupplyManage)으로 옮겼다 */}
                      </div>
                      )}
                      {/* ── 등록된 미션·준비물 관리 (사용자 확정 2026-11-30) — '오늘의 미션'·'반복 미션' 목록을 대신한다.
                          [미션 전체 보기 | 준비물 전체 보기], 줄마다 [수정] → ManageItemModal ── */}
                      {(()=>{ const rows=limRows(buildManageRows());
                        /* [사용자 확정 2026-12-04] rows.missions 는 배열이 아니라 {lifeRepeat,acadRepeat,life,acad,…} 묶음이라
                           .length 가 없다 → '미션 전체 보기'에 나오는 줄 수(생활+학원)를 더해 보상 관리 미리보기 조건으로 넘긴다 */
                        const m=rows.missions, manageMissionCount=m.lifeRepeat.length+m.life.length+m.acadRepeat.length+m.acad.length;
                        return (<>
                        {missionSub!=="reward"&&<MissionSupplyManage view={missionSub} missions={rows.missions} supplies={rows.supplies} onEdit={limDays?undefined:openManageEdit} th={th}
                          pastCount={getPastQuestCandidates(childId,TODAY).filter(c=>dayIn(dowKo(c.date))).length} onOpenPast={()=>setShowPastMissionModal(TODAY)} />}
                      {/* ── 보상 서브탭 (사용자 확정 2026-12-05) — 구매 승인 대기(있을 때) + 보상 관리 전체 목록(접지 않음).
                          미션 탭은 비밀번호로 들어오므로 여기선 바로 고칠 수 있다(parentLocked=false). ── */}
                      {missionSub==="reward"&&(
                      <div>
                        {getChildRewardRequests(childId).some(r=>r.status==="pending")&&(
                          <div style={{marginBottom:18}}>
                            <RewardApprovals
                              requests={getChildRewardRequests(childId).filter(r=>r.status==="pending")}
                              childName={curChild?.name||""} showWho={false} /* 선택된 아이 요청만 보이므로 이름 배지 뺌 (사용자 확정 2026-11-26) */
                              coinLabel={TM.coin} th={th} CT={CT}
                              onApprove={approveRewardRequest}
                              onReject={(req)=>setPendingReject(req)} />
                          </div>
                        )}
                        <RewardTab D={{
                          CT, TM, PT, approveRewardRequest, childId, children, curChild, deleteReward:askDeleteReward,
                          getChildRewardRequests, getChildRewards, openEditReward, rewardAgeGroup,
                          setEditingRewardId, setPendingReject, setRewardForm, setShowRewardModal,
                          th, parentLocked, unlockRewardManage, rewardSecOpen,
                          embedded:true, open:rewardMgrOpen, setOpen:setRewardMgrOpen,
                          onPickAge:(age)=>setPendingAgeChange({age,cid:childId}),
                          manageMissionCount, fullList:true,
                        }}/>
                        {/* [사용자 확정 2026-12-05] 수동 코인 조정 — 설정 탭에서 옮겨 와 늘 펼쳐 둔다 (지급·차감 로직은 그대로).
                            [사용자 확정 2026-12-07] 보상 관리 위 → 맨 아래 '+ 보상 추가' 버튼 아래로 */}
                        <XpAdjustCard D={{ TM, th, childId, addChildScore, showToast, getChildCoin, coinMax:MANUAL_COIN_MAX,
                          alwaysOpen:true, open:true, setOpen:()=>{},
                          locked:parentLocked(),
                          unlock:(after)=>askPin(()=>{ setRewardUnlocked(true); after&&after(); },"수동 코인 조정"),
                          sign:xpAdjustSign, setSign:setXpAdjustSign,
                          label:xpAdjustLabel, setLabel:setXpAdjustLabel,
                          input:xpAdjustInput, setInput:setXpAdjustInput,
                          card:{background:"#fff",border:"none",borderRadius:16,padding:"14px 14px",marginTop:22,boxShadow:SHADOW_PM.sm},
                          secTitle:{fontSize:FS.title,fontWeight:FW.bold,margin:"0 0 3px",color:C.text},
                          secSub:{fontSize:FS.sub,color:C.sub,margin:0,lineHeight:1.45} }}/>
                      </div>
                      )}
                      </>); })()}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        )}

        {/* ════ 보상 탭 ════ */}
        {/* ════ 보상 탭 ════ */}
        {/* [분리 2026-08-12] 화면은 components/parent/RewardTab.jsx 가 그린다 (CLAUDE.md 3).
            상태·게임 로직은 여기 App 에 그대로 두고, 필요한 값·함수만 D 하나로 넘긴다
            (HeroStage 와 같은 방식). 넘기는 것 외에는 아무것도 바뀌지 않았다. */}
        {tab==="reward"&&(
          <RewardTab D={{
            CT, TM, PT, approveRewardRequest, childId, children, curChild, deleteReward:askDeleteReward,
            getChildRewardRequests, getChildRewards, openEditReward, rewardAgeGroup,
            setEditingRewardId, setPendingReject, setRewardForm, setShowRewardModal,
            th, parentLocked, unlockRewardManage, rewardSecOpen,
          }}/>
        )}

        {/* ════ 문자 탭 ════ */}
        {/* ════ 기타 탭 ════ */}
        {/* [2026-08-18] 화면 본문을 components/parent/EtcTab.jsx 로 옮겼다
            (CLAUDE.md 규칙 3). 데이터·저장은 여전히 App에 있고, 값과 콜백만 내려보낸다. */}
        {/* [사용자 확정 2026-11-30] 하단 [학원 관리] 탭 — 학원비(맨 위) · 전체 학원 · 추가/복사 */}
        {tab==="academy"&&(
          <AcademyManageTab th={th} CT={CT} curAc={limAc(curAc)} acKindLabel={acKindLabel} getAcademyTheme={getAcademyTheme} kidSkin={kidSkin}
            feePanel={feePanelNode}
            todayAcIds={!dayOk(TODAY)?new Set():new Set(getDayPlan(curAc,curAbsLive,TODAY,todayDN(),(acId)=>isVacationDay(childId,acId,TODAY)).filter(a=>!a._absent).map(a=>String(a.id)))}
            canCopy={children.filter(c=>c.id!==childId).length>0}
            readOnly={!!limDays}
            onAddAcademy={limDays?limBlock:openAdd} onEditAcademy={limDays?undefined:(ac)=>openEdit(ac)}
            today={TODAY}
            onCancelNext={limDays?undefined:(ac)=>{ setAcademies(prev=>({...prev,[childId]:(prev[childId]||[]).map(x=>x.id===ac.id?(({nextSchedule:_n,...r})=>r)(x):x)})); showToast("바뀔 일정을 취소했어요"); }}
            onCopyAcademy={limDays?limBlock:()=>{ acCopyingRef.current=false; setCopySourceChildId(children.find(c=>c.id!==childId)?.id||""); setCopySelectedAcademyIds([]); setShowAcademyCopyModal(true); }}
            onSms={(ac)=>{ setShowSmsModal(ac); setSmsDraft(""); }}
            onCopyAccount={(txt)=>{ copyText(txt).then(ok=>showToast(ok?"계좌번호를 복사했어요":"복사할 수 없어요")); }}
            onOpenMap={(addr)=>openExternal(`https://map.naver.com/p/search/${encodeURIComponent(addr)}`,{noPin:true})} />
        )}
        {tab==="etc"&&(
          <EtcTab D={{
            th, CT, TM, childId, children, kidSkin, getSkin,
            bakeryEnabled:BAKERY_ENABLED, skinChosen:!!skinByChild[childId],
            onOpenGuide:()=>{ setShowSettingsModal(false); setTab("home"); setGuideReplayStep(1); setShowCoachmark(true); },   /* [사용자 요청 2026-12-11] 다시 보기는 1단계부터 */
            onOpenModeSelect:()=>{ setShowSettingsModal(false); setShowModeSelect(true); },
            /* (옮김 2026-12-05 사용자 확정) 수동 코인 조정 → 미션 탭 보상 서브탭 */
            smsOpen:openSmsManage, setSmsOpen:setOpenSmsManage,
            templates,
            onNewTmpl:()=>{ setShowTmplEdit("new"); setEditTmpl({title:"",body:""}); },
            onEditTmpl:(t)=>{ setShowTmplEdit(t.id); setEditTmpl({title:t.title,body:t.body}); },
            onDeleteTmpl:(id)=>{ setTemplates(p=>p.filter(t=>t.id!==id)); showToast("삭제됨"); },
            onPinChange:()=>setShowPinChangeModal(true),
            family, familyDefaultNick:parentGender==="dad"?"아빠":"엄마", showToast,
            joinCode:pendingJoinCode, onClearJoinCode:()=>setPendingJoinCode(""), onFamilyModal:setFamilyModalOpen,
            askPin,   /* [사용자 요청 2026-12-16] 방장 넘기기 전 비밀번호 확인 */
            onCopyText:(txt)=>copyText(txt).then(ok=>showToast(ok?"가족 코드를 복사했어요":"복사할 수 없어요")),
            onOpenNavOrder:()=>setShowNavOrder(true), navOrderCustom:!isDefaultNavOrder(navOrder),
            sfx:{ on:sfxOn, toggle:()=>{ const v=!sfxOn; setSfxOn(v); setSfxEnabled(v); save("v6_sfx_on",v); if(v) playSfx("discovery"); } },
            onOpenExternal:openExternal,
            onRecoverySetup:()=>{ setSetupRecoveryQ(recoveryQuestion||""); setSetupRecoveryA(""); setSetupVerifyInput(""); setSetupVerifyBy("answer"); setShowRecoverySetupModal(true); },
            recoveryQuestion,
            backup:{ lastDate:lastBackupDate, daysSince:daysSinceBackup, daysSinceInstall,
              nudgeDays:BACKUP_NUDGE_DAYS, nudgeFirstDays:BACKUP_NUDGE_FIRST_DAYS,
              onExport:()=>exportBackup(), onShare:()=>exportBackup("share"), isNative:isNativeApp(),
              onImport:(f)=>importBackup(f) },
            onResetChild:()=>resetGameData(childId),
            onResetAll:()=>setResetAllAsk(true),   /* 백업 확인 창을 먼저 (개발자 도구 버튼은 바로 resetAllAppData) */
          }}/>
        )}
      </div>

      {/* ── 하단 고정 메뉴 (사용자 확정 2026-08-09) ──
           위쪽에 몰려 있던 여섯 칸 탭을 화면 맨 아래 다섯 칸으로 옮겼다.
           스크롤과 상관없이 늘 같은 자리에 있고, 기기 안전영역만큼 아래를 더 띄운다.
           '더보기'는 달력·학원비·결석을 묶은 칸이라 그 셋 중 어디에 있어도 켜져 보인다. */}
      {(()=>{
        /* [사용자 확정 2026-08-10] 팝업이 떠 있는 동안엔 하단 메뉴를 감춘다.
           예전엔 학원 수정 중에 아래 '홈'을 눌러도 팝업에 가려 화면이 안 바뀌어
           고장난 것처럼 보였다. 안 보이면 애초에 누를 일이 없다. */
        if(anyModalOpen) return null;
        // 다른 칸으로 갈 땐 열려 있던 '더보기' 메뉴를 먼저 닫는다
        const go=(k)=>()=>{ setMoreMenuOpen(false); if(rewardUnlocked) setRewardUnlocked(false); setTab(k); };   // 미션·보상 밖으로 나가면 잠금이 다시 걸린다
        const MORE_ICON={calendar:"calendar",fee:"fee",absence:"absence"};
        /* [사용자 확정 2026-11-30] 기본 [홈][학원 관리][미션][캘린더][기타] — 가운데 셋은 기타 > '하단 탭 순서 변경'으로 바꾼다 */
        const NAV_ITEM=Object.fromEntries([
              { key:"home",     label:"홈",     icon:"home",     active:tab==="home",     onPress:go("home") },
              /* [사용자 확정 2026-08-16] '학원' 칸을 뺐다 — 홈의 '오늘의 학원 / 등록 학원'
                 토글에서 같은 일을 다 할 수 있다(학원 탭이 쓰던 값·동작을 전부 옮겼음을
                 필드 단위로 대조해 확인). 매일 보는 화면이 아닌데 홈 옆자리를 차지했다. */
              // [사용자 확정 2026-08-10] 보상 안에 접혀 있던 미션 관리를 이 자리로 꺼냈다.
              // 미션은 매일 보는 화면이라 보상보다 앞에 둔다.
              { key:"mission",  label:"미션",   icon:"mission",  active:tab==="mission",
                onPress:()=>{ setMoreMenuOpen(false); goMissionTab(); } },
              /* (뺐음 2026-11-24 사용자 확정) '보상' 칸 — 보상 관리는 미션 탭 맨 아래, 승인은 미션 탭 위·홈 '오늘 챙길 일'에서 */
              /* [사용자 확정 2026-11-24] 하단은 홈·미션·달력·기타 넷. '더보기'를 없애고 달력(결석·보충 포함)을 꺼냈다 */
              /* [사용자 확정 2026-11-30] 가운데에 [학원 관리] — 학원비·전체 학원·추가/복사 */
              { key:"academy",  label:"학원 관리", icon:"academy", active:tab==="academy",  onPress:()=>{ go("academy")(); window.scrollTo(0,0); } },
              { key:"calendar", label:"캘린더", icon:"calendar", active:tab==="calendar"||tab==="absence",
                onPress:()=>{ setMoreMenuOpen(false); if(rewardUnlocked) setRewardUnlocked(false); setTab("calendar"); window.scrollTo(0,0); } },
              { key:"etc",      label:"설정",   icon:"settings", active:tab==="etc",      onPress:go("etc") },
        ].map(it=>[it.key,it]));

        // 비활성 색은 따뜻한 갈회색 대신 중성 회청색 — 화면의 파랑 계열과 겉돌지 않게 (사용자 확정 2026-08-10)
        /* 1회 안내 — 학원 1곳 + 미션 1개 이상(샘플 아이 제외), 앱 3번째 실행부터, 순서를 바꾼 적·닫은 적 없을 때 */
        const real=(k)=>!String(k).startsWith(SAMPLE_CHILD_ID);
        const hasAc=Object.entries(academies||{}).some(([k,v])=>real(k)&&Array.isArray(v)&&v.length>0);
        const hasMission=Object.entries(dailyData||{}).some(([k,d])=>real(k)&&d&&(((d.homeworks||[]).length)||((d.todos||[]).length)))
          ||Object.entries(missionRules||{}).some(([k,v])=>real(k)&&Array.isArray(v)&&v.length>0);
        const showHint=!!navHint&&!navHint.done&&navHint.visits>=NAV_HINT_MIN_VISITS&&hasAc&&hasMission&&!moreMenuOpen;
        const hintDone=()=>{ const nh={...(navHint||{visits:0}),done:true}; setNavHint(nh); save(NAV_HINT_KEY,nh); };
        return (<>
          {showHint&&<NavOrderHint th={th} bottom={`calc(${PARENT_NAV_H}px + env(safe-area-inset-bottom))`}
            onClose={hintDone}
            onGo={()=>{ hintDone(); if(rewardUnlocked) setRewardUnlocked(false); setTab("etc"); window.scrollTo(0,0); setShowNavOrder(true); }}/>}
          <ParentNav accent={th.main} dim="#8A93A0" maxWidth={430} parentRole={PT.role}
            menu={{
              open:moreMenuOpen,
              onClose:()=>setMoreMenuOpen(false),
              items:MORE_TABS.map(m=>({ key:m.k, label:m.l, icon:MORE_ICON[m.k], active:tab===m.k,
                onPress:()=>{ setMoreMenuOpen(false); if(rewardUnlocked) setRewardUnlocked(false); setMoreTab(m.k); setTab(m.k); } })),
            }}
            items={fullNavOrder(navOrder).filter(k=>canOpenTab(famAccess,k)).map(k=>NAV_ITEM[k])}/>
        </>);
      })()}

      {/* ════════ 모달들 ════════ */}

      {/* [사용자 확정 2026-11-30] 기타 > 하단 탭 순서 변경 */}
      <NavOrderSheet open={showNavOrder} order={navOrder} th={th} onClose={()=>setShowNavOrder(false)}
        onSave={(o)=>{ const n=normalizeNavOrder(o); setNavOrder(n); save(NAV_ORDER_KEY,n);
          if(!isDefaultNavOrder(n)){ const nh={...(navHint||{visits:0}),done:true}; setNavHint(nh); save(NAV_HINT_KEY,nh); }
          setShowNavOrder(false); showToast("하단 탭 순서를 저장했어요"); }}/>

      {/* ── 공휴일 '쉬는 학원 고르기' 시트 (사용자 확정 2026-08-10) ──
             빨간날에 앱이 학원을 알아서 다 빼면, 그날 여는 학원이 있을 때
             준비물·미션이 통째로 안 보인다. 그래서 엄마가 그날 쉬는 곳만 고른다.
             고른 결과는 기존 방학·휴원(v6_vac)에 하루짜리로 들어간다. */}
      {holidayRest&&(()=>{
        const hd=new Date(homeDate.replace(/-/g,"/"));
        const dn=["일","월","화","수","목","금","토"][hd.getDay()];
        const list=acsOnDate(curAc,homeDate).filter(a=>hasClassOnDay(a,dn)&&acActiveOn(a,homeDate));
        const toggle=(id)=>setHolidayRest(v=>({...v,
          ids:v.ids.includes(String(id))?v.ids.filter(x=>x!==String(id)):[...v.ids,String(id)]}));
        const allOn=list.length>0&&list.every(a=>holidayRest.ids.includes(String(a.id))||isVacationDay(childId,a.id,homeDate));
        return (
        <div onClick={()=>setHolidayRest(null)} style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:1000}}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"22px 22px 0 0",padding:"10px 18px calc(26px + env(safe-area-inset-bottom))",width:"100%",maxWidth:430,boxSizing:"border-box",maxHeight:"84vh",overflowY:"auto"}}>
            <div aria-hidden="true" style={{width:38,height:4,borderRadius:RAD.pill,background:C.border,margin:"0 auto 12px"}}/>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}>
              <h3 style={{margin:0,fontSize:FS.modalTitle,fontWeight:FW.bold,color:C.text,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                {holidayRest.name}, 쉬는 학원
              </h3>
              <button onClick={()=>setHolidayRest(null)} aria-label="닫기" className="jelly-tap"
                style={{...CLOSE_BTN,marginLeft:"auto"}}>✕</button>
            </div>
            <p style={{fontSize:FS.sub,color:C.sub,fontWeight:FW.normal,margin:"0 0 12px",lineHeight:1.5}}>
              {`${hd.getMonth()+1}월 ${hd.getDate()}일`}에 쉬는 학원을 골라 주세요. 고른 학원만 그날 쉬는 날로 표시돼요.
            </p>
            {list.length===0?(
              <p style={{fontSize:FS.body,fontWeight:FW.normal,color:C.sub,margin:"18px 0 22px",textAlign:"center"}}>이 날 수업이 있는 학원이 없어요</p>
            ):(<>
              {/* [사용자 확정 2026-11-27] 밑줄 링크 → 다른 창과 같은 작은 둥근 버튼 */}
              <button onClick={()=>setHolidayRest(v=>({...v,ids:allOn?[]:list.map(a=>String(a.id))}))} className="jelly-tap"
                style={{marginBottom:10,background:mixWhite(th.main,0.9),border:`1px solid ${th.main}40`,borderRadius:999,padding:"5px 12px",color:mixBlack(th.main,0.3),fontSize:FS.sub,fontWeight:FW.semi,cursor:"pointer",fontFamily:"inherit"}}>
                {allOn?"모두 해제":"모두 쉬어요"}
              </button>
              <div style={{display:"flex",flexDirection:"column",gap:7,marginBottom:14}}>
                {list.map(a=>{
                  const locked=isVacationDay(childId,a.id,homeDate);       // 여러 날짜리 방학 중 — 여기서 못 바꾼다
                  const on=locked||holidayRest.ids.includes(String(a.id));
                  return (
                    <button key={a.id} onClick={()=>!locked&&toggle(a.id)} className={locked?"":"jelly-tap"}
                      aria-pressed={on} disabled={locked}
                      style={{display:"flex",alignItems:"center",gap:10,width:"100%",padding:"11px 12px",borderRadius:RAD.md,
                        border:`1px solid ${on?th.main+"55":C.border}`,background:on?mixWhite(th.main,0.94):"#fff",
                        cursor:locked?"default":"pointer",fontFamily:"inherit",textAlign:"left",opacity:locked?0.7:1}}>
                      <span style={{width:20,height:20,borderRadius:6,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",
                        border:`1.5px solid ${on?th.main:C.border}`,background:on?th.main:"#fff",color:"#fff",fontSize:FS.sub,fontWeight:FW.bold}}>{on?"✓":""}</span>
                      <span style={{width:4,height:18,borderRadius:RAD.sm,background:a.color,flexShrink:0}}/>
                      <span style={{flex:1,minWidth:0,fontSize:FS.cardTitle,fontWeight:FW.semi,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{a.name}</span>
                      {locked&&<span style={{flexShrink:0,fontSize:FS.tag,fontWeight:FW.semi,color:C.orange}}>방학 중</span>}
                    </button>
                  );
                })}
              </div>
              <button onClick={()=>{ applyHolidayRest(homeDate,holidayRest.ids); setHolidayRest(null);
                  showToast(holidayRest.ids.length?`${holidayRest.ids.length}곳 쉬는 날로 표시했어요`:"쉬는 날 표시를 지웠어요"); }}
                className="jelly-tap"
                style={{width:"100%",padding:13,borderRadius:RAD.md,border:"none",background:th.grad,color:"#fff",fontSize:FS.title,fontWeight:FW.bold,cursor:"pointer",fontFamily:"inherit"}}>
                완료
              </button>
            </>)}
          </div>
        </div>
        );
      })()}

      {/* (삭제됨) 미션 수정 '학원 선택 피커' 팝업 — 미션 탭에서 '미션 추가·관리' 버튼
          아래로 목록을 펼치는 방식으로 바꿨다 (사용자 확정 2026-08-16).
          팝업을 한 번 더 띄우지 않고 목록에서 바로 학원을 고른다. */}

      {/* ── 지난 미션 보기 모달 (엄마용: 못한 지난 미션 확인 + 체크/실패로 마감) ── */}
      {/* ── 오늘 챙길 일: 🎁 보상 승인 (사용자 확정 2026-11-24) — 여기서 바로 승인/거절 ── */}
      {showRewardApprove&&(
        <RewardApproveModal tone={careTone} coinLabel={TM.coin} whoLabel={children.length>1?(curChild?.name||""):""}
          requests={getChildRewardRequests(childId).filter(r=>r.status==="pending")}
          onClose={()=>setShowRewardApprove(false)}
          /* [버그 수정 2026-11-24] 승인 뒤 남은 개수로 판단한다(요청 목록 ref 는 바로 바뀐다) — 예전엔 하나 남았는데 창이 닫혔다 */
          onApprove={(id)=>{ approveRewardRequest(id); if(getChildRewardRequests(childId).filter(r=>r.status==="pending").length===0) setShowRewardApprove(false); }}
          /* 거절은 확인 창을 한 번 더 띄운다 — 시트를 닫고 그 창을 연다 */
          onReject={(req)=>{ setShowRewardApprove(false); setPendingReject(req); }}/>
      )}
      {/* ── 오늘 챙길 일: 🎒 준비물 확인 ─────────────────────────────────
           그날 수업이 있는 학원별로 준비물을 묶고, 아이가 탐험일지에서 체크한
           상태를 그대로 비춘다. 체크 키 규칙은 탐험일지와 같다 —
           기본 준비물은 이름 그대로, 그날 추가분은 앞에 '+'. */}
      {showSupplyCheck&&(()=>{
        const date=showSupplyCheck;
        const dn=["일","월","화","수","목","금","토"][new Date(date.replace(/-/g,"/")).getDay()];
        /* [사용자 확정 2026-08-17] 홈의 '준비물 N개'와 같은 목록을 본다 — 예전에는
           여기만 그날 정규 수업(hasClassOnDay)을 훑어서, 결석한 학원이 그대로 남고
           보충으로 가는 학원은 빠졌다. getDayPlan 은 홈·아이용 지도가 이미 쓰는
           '그날 실제 일정'이라 세 화면이 같은 것을 본다. 시간순 정렬도 그 안에서 끝난다.
             · 결석  → 안 가니까 뺀다
             · 보충  → 가니까 넣는다 (항상 챙길 준비물이 그대로 붙어 있다)
             · 같은 학원이 정규+보충으로 두 번이면 가방은 하나라 한 번만 */
        const acList=[...getDayPlan(curAc,curAbsLive,date,dn,(acId)=>isVacationDay(childId,acId,date))
          .filter(a=>!a._absent)
          .reduce((m,a)=>m.set(String(a.id),a),new Map()).values()];
        const groups=acList.map(ac=>{
          const entry=getDailyEntry(childId,ac.id,date);
          const hidden=entry.hiddenBase||[], checked=entry.checkedSupplies||[];
          // toggleKey는 아이 탐험일지와 같은 규칙이어야 양쪽이 같은 값을 켜고 끈다
          // (기본 준비물은 이름 그대로, 그날 추가분은 앞에 '+')
          const items=[
            ...(ac.baseSupplies||[]).filter(x=>!hidden.includes(x))
              .map(x=>({key:`b-${x}`,toggleKey:x,label:x,checked:checked.includes(x),extra:false})),
            ...(entry.supplies||[])
              .map(x=>({key:`s-${x}`,toggleKey:"+"+x,label:x,checked:checked.includes("+"+x),extra:true})),
          ];
          return {acId:ac.id,name:ac.name,icon:getAcademyTheme(ac.name,kidSkin,ac.kind).icon,color:ac.color,items};
        }).filter(g=>g.items.length>0);
        return <SupplyCheckModal dateLabel={dateLabelOf(date)} groups={groups}
          tone={careTone} onClose={()=>setShowSupplyCheck(null)}
          onToggle={(acId,key)=>toggleSupplyChecked(childId,acId,date,key)} />;
      })()}

      {/* ── 오늘 챙길 일: 🎯 미션 확인 ───────────────────────────────────
           숙제와 미션을 한 목록으로 합쳐 학원별로 묶고, 남은 것과 끝낸 것을
           위아래로 나눈다. 실패 처리된 것은 끝낸 쪽에 '실패'로 남긴다. */}
      {showMissionCheck&&(()=>{
        const date=showMissionCheck;
        const items=getQuestItemsForDate(childId,date);
        const pack=(list)=>{
          const by=new Map();
          list.forEach(it=>{
            /* [2026-12-07] 생활 미션 묶음은 홈과 같은 이름·그림으로 ('🎯 할일'로 나왔다) */
            const isLife=String(it.academyId)===String(EXTRA_QUEST_ID);
            if(!by.has(it.academyId)) by.set(it.academyId,
              {acId:it.academyId,name:isLife?"생활 미션":it.academyName,icon:isLife?"🌱":acIconOf(it.academyId,it.academyName),
               color:it.academyColor,items:[]});
            by.get(it.academyId).items.push(
              {key:`${it.kind}-${it.academyId}-${it.id}`,label:it.label,kind:it.kind,failed:!!it.failed,done:!!it.done,
               id:it.id,academyId:it.academyId,date:it.date});
          });
          return [...by.values()];
        };
        const groups={
          remain: pack(items.filter(it=>!it.done&&!it.failed)),
          done:   pack(items.filter(it=>it.done||it.failed)),
          all:    pack(items.filter(it=>!it.failed)),   // 체크 목록 — 넣은 순서 그대로 (체크해도 자리가 안 바뀌게)
        };
        /* [사용자 요청 2026-12-07] 준비물 확인처럼 여기서 바로 체크 — 홈 카드 체크와 같은 처리(완료·XP·코인) */
        return <MissionCheckModal dateLabel={dateLabelOf(date)} groups={groups}
          tone={careTone} onClose={()=>setShowMissionCheck(null)}
          onToggle={(it)=>{ if(it.kind==="homework") toggleHomeworkDone(childId,it.academyId,it.date,it.id); else toggleTodoDone(childId,it.academyId,it.date,it.id); }} />;
      })()}

      {showPastMissionModal&&(()=>{
        const date=showPastMissionModal;
        const cands=getPastQuestCandidates(childId,date)
          .filter(c=>dayIn(dowKo(c.date)))   // [2026-12-27] 요일 제한 보호자 — 정한 요일 것만
          .slice()
          .sort((a,b)=> a.date<b.date?1:a.date>b.date?-1:0); // 최근 날짜 먼저
        return (
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:1000}} onClick={()=>setShowPastMissionModal(null)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"22px 22px 0 0",padding:"22px 18px 44px",width:"100%",maxWidth:430,boxSizing:"border-box",maxHeight:"82vh",overflowY:"auto"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
              <h3 style={{margin:0,fontSize:17,fontWeight:900,color:C.text,display:"flex",alignItems:"center",gap:7}}>
                <span style={{color:th.main,display:"flex"}}><CareIcon name="clock" size={17}/></span>지난 미션 보기
              </h3>
              <button aria-label="닫기" onClick={()=>setShowPastMissionModal(null)} style={CLOSE_BTN}>✕</button>
            </div>
            <p style={{fontSize:13,color:C.sub,fontWeight:600,margin:"0 0 14px",lineHeight:1.55}}>지난 날짜에 미완료로 남아 있는 미션이에요.<br/>완료 또는 미완료로 처리할 수 있어요.</p>
            {cands.length===0?(
              /* [사용자 확정 2026-08-11] 이모지 폭죽 대신 앱이 쓰는 선 아이콘으로 —
                 기기마다 모양이 달라지지 않고 다른 화면의 빈 상태와 톤이 맞는다. */
              <div style={{textAlign:"center",padding:"28px 10px",color:C.sub}}>
                <span style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:52,height:52,borderRadius:"50%",background:`${C.green}14`,color:C.green}}>
                  <CareIcon name="makeup" size={26}/>
                </span>
                <p style={{fontSize:14,fontWeight:800,margin:"10px 0 0",color:C.text}}>처리할 지난 미션이 없어요</p>
                <p style={{fontSize:12,fontWeight:600,margin:"4px 0 0"}}>모든 미션을 정리했어요.</p>
              </div>
            ):(()=>{
              /* [사용자 확정 2026-08-11]
                 · '실패'는 아이에게도 부모에게도 세게 읽힌다 → '미완료'로. 색도 빨강에서 회색으로.
                 · 카드마다 '8월 7일'이 되풀이돼 목록이 길수록 읽기 힘들었다 → 날짜로 묶고
                   날짜는 그룹 제목에만 한 번 쓴다. 카드가 낮아져 한 화면에 더 들어온다. */
              const byDate=new Map();
              cands.forEach(it=>{ if(!byDate.has(it.date)) byDate.set(it.date,[]); byDate.get(it.date).push(it); });
              const dow=["일","월","화","수","목","금","토"];
              return (
              <div style={{display:"flex",flexDirection:"column",gap:16}}>
                {[...byDate.entries()].map(([d,list])=>{
                  const dt=parseLocal(d);
                  return (
                  <div key={d}>
                    <p style={{fontSize:12.5,fontWeight:800,color:C.sub,margin:"0 0 7px 2px"}}>
                      {dt.getMonth()+1}월 {dt.getDate()}일 {dow[dt.getDay()]}요일
                      <span style={{fontWeight:600,opacity:0.75}}> · {list.length}개</span>
                    </p>
                    <div style={{display:"flex",flexDirection:"column",gap:8}}>
                      {list.map(item=>(
                        <div key={carriedKeyOf(childId,item)} style={{display:"flex",alignItems:"center",gap:8,padding:"10px 12px",borderRadius:13,border:`1px solid ${C.border}`,background:"#fff"}}>
                          <div style={{flex:1,minWidth:0}}>
                            <p style={{fontSize:14,fontWeight:900,margin:0,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.label}</p>
                            <p style={{fontSize:11.5,color:C.sub,margin:"2px 0 0",fontWeight:600}}>{item.academyName}</p>
                          </div>
                          <button onClick={()=>markPastFailed(item)} className="jelly-tap"
                            style={{flexShrink:0,height:38,borderRadius:19,border:`1px solid ${C.border}`,background:"#fff",color:C.sub,fontSize:12.5,fontWeight:800,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap",padding:"0 11px"}}
                            title="미완료로 마감">미완료로 마감</button>
                          <button onClick={()=>{
                            if(item.kind==="homework") toggleHomeworkDone(childId,item.academyId,item.date,item.id);
                            else toggleTodoDone(childId,item.academyId,item.date,item.id);
                          }} className="jelly-tap"
                            style={{flexShrink:0,height:38,borderRadius:19,border:`1px solid ${C.green}`,background:`${C.green}0C`,color:mixBlack(C.green,0.28),fontSize:12.5,fontWeight:800,cursor:"pointer",fontFamily:"inherit",whiteSpace:"nowrap",padding:"0 11px"}}
                            title="완료 처리">완료 처리</button>
                        </div>
                      ))}
                    </div>
                  </div>
                  );
                })}
              </div>
              );
            })()}
          </div>
        </div>
        );
      })()}

      {/* ── 보상 추가 모달 ── */}
      {showRewardModal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:1000}} onClick={()=>setShowRewardModal(false)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"22px 22px 0 0",padding:"24px 20px 48px",width:"100%",maxWidth:430,maxHeight:"90vh",overflowY:"auto",boxSizing:"border-box"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <h3 style={{margin:0,fontSize:17,fontWeight:900,color:C.text}}>🎁 {editingRewardId?"보상 수정":"보상 추가"}</h3>
              <button aria-label="닫기" onClick={()=>setShowRewardModal(false)} style={CLOSE_BTN}>✕</button>
            </div>
            {/* [사용자 확정 2026-08-17] 이모지를 직접 치게 하니 폰에서 이모지 자판을 불러야 했고,
                앱이 그림을 갖고 있지 않은 이모지가 들어오면 그 줄만 운영체제 이모지로 그려져
                그림체가 섞였다 → 앱이 그림을 가진 것들 중에서 고른다.
                예전에 적어 둔 이모지(목록 밖)는 맨 앞에 그대로 놔둬 고른 채로 열린다 —
                고치다가 저장해도 그림이 바뀌지 않는다. */}
            <label style={lbl}>보상 그림</label>
            {(()=>{
              const cur=rewardForm.emoji||"";
              const list=cur&&!REWARD_EMOJI.includes(cur)?[cur,...REWARD_EMOJI]:REWARD_EMOJI;
              return (
                <div style={{marginBottom:16}}>
                  {/* 접힌 줄 — 고른 그림 하나만. 다른 입력칸(inp)과 같은 높이·색이라 한 벌로 읽힌다 */}
                  <button type="button" onClick={()=>setRewardEmojiOpen(v=>!v)}
                    aria-expanded={rewardEmojiOpen}
                    style={{...inp,marginBottom:0,height:44,boxSizing:"border-box",padding:"0 12px",cursor:"pointer",
                      display:"flex",alignItems:"center",gap:8}}>
                    <EmojiIcon emoji={cur||"🎁"} size={24}/>
                    <span style={{flex:1,textAlign:"left",fontSize:FS.body,fontWeight:FW.normal,color:C.sub}}>
                      {rewardEmojiOpen?"아래에서 골라 주세요":"눌러서 그림 고르기"}
                    </span>
                    <span aria-hidden style={{fontSize:12,color:C.sub,fontWeight:FW.bold,
                      transition:"transform .2s",transform:rewardEmojiOpen?"rotate(180deg)":"none"}}>⌄</span>
                  </button>
                  {rewardEmojiOpen&&(
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(44px,1fr))",gap:6,
                    marginTop:8,maxHeight:232,overflowY:"auto",padding:2}}>
                    {list.map(em=>{
                      const on=em===cur;
                      return (
                        /* 고르면 바로 접는다 — 고르기가 끝났는데 격자가 남아 있을 이유가 없다 */
                        <button key={em} type="button"
                          onClick={()=>{ setRewardForm(p=>({...p,emoji:em})); setRewardEmojiOpen(false); }}
                          aria-label={`보상 그림 ${em}`} aria-pressed={on}
                          style={{height:44,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",
                            borderRadius:RAD.sm,background:on?`${th.main}18`:CT.faint,
                            border:`1.5px solid ${on?th.main:"transparent"}`,padding:0,fontFamily:"inherit"}}>
                          <EmojiIcon emoji={em} size={24}/>
                        </button>
                      );
                    })}
                  </div>
                  )}
                </div>
              );
            })()}
            <label style={lbl}>보상 이름 *</label>
            <input value={rewardForm.title} maxLength={REWARD_TITLE_MAX} onChange={e=>setRewardForm(p=>({...p,title:e.target.value}))}
              placeholder="예: 아이스크림, 게임 30분, 치킨"
              style={{...inp,marginBottom:16}}/>
            {/* (뺐음 2026-11-24 사용자 확정) '등급' 고르기 — 보상에 등급을 쓰지 않는다. 저장값 grade 는 'common' 그대로 둔다 */}
            <label style={lbl}>필요 {TM.coin} *</label>
            <input type="text" inputMode="numeric" value={rewardForm.point}
              /* [사용자 제보 2026-11-17] 칸을 비우면 곧바로 0이 다시 들어가 지워지지 않고 '010'처럼 뒤에 붙었다
                 (빈칸을 Number("")=0 으로 바꿔 넣었기 때문). 입력 중에는 글자 그대로 두고 숫자만 받으며
                 앞자리 0은 뗀다. 저장할 때 숫자로 바꾼다(submit 의 Number(rewardForm.point||0)). */
              onChange={e=>{ const v=e.target.value.replace(/\D/g,"").replace(/^0+(?=\d)/,"").slice(0,7); setRewardForm(p=>({...p,point:v})); }}
              placeholder="예: 300"
              style={{...inp,marginBottom:20}}/>
            <div style={{background:th.light,border:`1px solid ${th.main}30`,borderRadius:14,padding:"14px",marginBottom:20}}>
              <p style={{fontSize:13,fontWeight:800,color:th.main,margin:"0 0 6px"}}>미리보기</p>
              {/* 미리보기도 목록에 나올 그림 그대로 — 여기만 운영체제 이모지면 저장 후 달라 보인다 */}
              <p style={{fontSize:17,fontWeight:900,color:C.text,margin:0,display:"flex",alignItems:"center",gap:6}}>
                <EmojiIcon emoji={rewardForm.emoji||"🎁"} size={20}/>
                {rewardForm.title||"보상 이름"} · {rewardForm.point||0} {TM.coin}
              </p>
            </div>
            <button onClick={addRewardItem}
              style={{width:"100%",padding:15,borderRadius:14,border:"none",background:th.grad,color:"#fff",fontSize:17,fontWeight:900,cursor:"pointer",boxShadow:`0 4px 16px ${th.main}40`}}>
              {editingRewardId?"수정 완료":"보상 추가하기"}
            </button>
          </div>
        </div>
      )}

      {/* ── 비밀번호 변경 모달 ── */}
      {/* [2026-11-16 사용자 제보] 키보드가 올라오면 비밀번호 창(복구 질문 칸 포함)이 화면보다 길어져
          위가 잘렸다(가운데 정렬 때문). 비밀번호 관련 창 4개는 바깥을 스크롤되게 하고, 상자는 margin:auto 로
          공간이 남으면 가운데·넘치면 위부터 보이게 한다. */}
      {showPinChangeModal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",justifyContent:"center",zIndex:1000,padding:20,overflowY:"auto"}} onClick={()=>setShowPinChangeModal(false)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:20,padding:24,width:"100%",maxWidth:360,boxSizing:"border-box",boxShadow:"0 20px 60px rgba(0,0,0,0.18)",margin:"auto 0",flexShrink:0}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
              <h3 style={{fontSize:20,fontWeight:900,margin:0,color:C.text}}>🔐 {PT.role} 비밀번호 변경</h3>
              <button aria-label="닫기" onClick={()=>setShowPinChangeModal(false)} style={CLOSE_BTN}>✕</button>
            </div>
            <label style={lbl}>기존 비밀번호</label>
            <input type="password" inputMode="numeric" value={oldPinInput} onChange={e=>setOldPinInput(e.target.value.replace(/\D/g,"").slice(0,4))} maxLength={4}
              placeholder="현재 비밀번호 4자리"
              style={{...inp,marginBottom:14,textAlign:"center",letterSpacing:4,fontSize:20}}/>
            <label style={lbl}>새 비밀번호</label>
            <input type="password" inputMode="numeric" value={newPinInput} onChange={e=>setNewPinInput(e.target.value.replace(/\D/g,"").slice(0,4))} maxLength={4}
              placeholder="새 비밀번호 4자리"
              style={{...inp,marginBottom:14,textAlign:"center",letterSpacing:4,fontSize:20}}/>
            <label style={lbl}>새 비밀번호 확인</label>
            <input type="password" inputMode="numeric" value={newPinConfirm} onChange={e=>setNewPinConfirm(e.target.value.replace(/\D/g,"").slice(0,4))} maxLength={4}
              onKeyDown={e=>e.key==="Enter"&&changeParentPin()}
              placeholder="새 비밀번호 다시 입력"
              style={{...inp,marginBottom:18,textAlign:"center",letterSpacing:4,fontSize:20}}/>

            {!recoveryQuestion&&(
            <div style={{borderTop:`1px solid ${C.border}`,paddingTop:16,marginBottom:4}}>
              <p style={{fontSize:13,fontWeight:800,color:C.text,margin:"0 0 4px"}}>
                🔑 복구 질문 <span style={{color:C.red}}>*필수</span>
              </p>
              <p style={{fontSize:11.5,fontWeight:600,color:C.sub,lineHeight:1.5,margin:"0 0 12px"}}>
                비밀번호를 잊었을 때, 이 질문의 답으로 다시 설정할 수 있어요.
                <br/><b style={{color:C.red}}>비밀번호를 처음 바꿀 땐 꼭 등록해야 해요.</b>
              </p>
              <label style={lbl}>복구 질문</label>
              {recQPicker(newRecoveryQ,setNewRecoveryQ,newQCustom,setNewQCustom)}
              <label style={lbl}>복구 질문의 답</label>
              <input type="text" value={newRecoveryA} onChange={e=>setNewRecoveryA(e.target.value)}
                placeholder="답을 입력 (대소문자 구분 안 함)"
                style={{...inp,marginBottom:18}}/>
            </div>
            )}

            <button onClick={changeParentPin}
              style={{width:"100%",padding:15,borderRadius:14,border:"none",background:th.grad,color:"#fff",fontSize:17,fontWeight:900,cursor:"pointer",marginBottom:8}}>
              변경 완료
            </button>
            <button onClick={()=>{ setShowPinChangeModal(false); setOldPinInput(""); setNewPinInput(""); setNewPinConfirm(""); setNewRecoveryQ(""); setNewRecoveryA(""); setNewQCustom(false); }}
              style={{width:"100%",padding:12,borderRadius:14,border:`1px solid ${C.border}`,background:CT.faint,color:C.sub,fontSize:15,fontWeight:700,cursor:"pointer"}}>
              취소
            </button>
          </div>
        </div>
      )}

      {/* ── 복구 질문 설정/변경 모달 ── */}
      {showRecoverySetupModal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",justifyContent:"center",zIndex:1000,padding:20,overflowY:"auto"}} onClick={closeRecoverySetup}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:20,padding:24,width:"100%",maxWidth:360,boxSizing:"border-box",boxShadow:"0 20px 60px rgba(0,0,0,0.18)",margin:"auto 0",flexShrink:0}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <h3 style={{fontSize:19,fontWeight:900,margin:0,color:C.text}}>🔑 비밀번호 찾기 질문/답 {recoveryQuestion?"변경":"설정"}</h3>
              <button aria-label="닫기" onClick={closeRecoverySetup} style={CLOSE_BTN}>✕</button>
            </div>
            <p style={{fontSize:11.5,fontWeight:600,color:C.sub,lineHeight:1.5,margin:"0 0 16px"}}>
              비밀번호를 잊었을 때, 이 질문의 답으로 다시 설정할 수 있어요.
              {recoveryQuestion&&<><br/>현재 질문: <b style={{color:th.main}}>{recoveryQuestion}</b></>}
            </p>
            {/* 본인 확인 — 바꾸기 전에 지금 답(또는 지금 비밀번호)을 맞춰야 저장된다 */}
            {(()=>{
              const by=(recoveryQuestion&&recoveryAnswer)?setupVerifyBy:"pin";
              return (
              <div style={{background:`${th.main}10`,borderRadius:12,padding:"12px 14px",marginBottom:16}}>
                <label style={{...lbl,marginTop:0}}>{by==="answer"?"본인 확인 · 지금 복구 질문의 답":"본인 확인 · 지금 비밀번호"}</label>
                {by==="answer"
                  ? <input type="text" value={setupVerifyInput} onChange={e=>setSetupVerifyInput(e.target.value)}
                      placeholder="지금 등록된 답 (대소문자 구분 안 함)" style={{...inp,marginBottom:6}}/>
                  : <input type="password" inputMode="numeric" value={setupVerifyInput} maxLength={4}
                      onChange={e=>setSetupVerifyInput(e.target.value.replace(/\D/g,"").slice(0,4))}
                      placeholder="지금 비밀번호 4자리" style={{...inp,marginBottom:6,textAlign:"center",letterSpacing:4,fontSize:20}}/>}
                {recoveryQuestion&&recoveryAnswer&&(
                  <button type="button" onClick={()=>{ setSetupVerifyBy(by==="answer"?"pin":"answer"); setSetupVerifyInput(""); }}
                    style={{background:"none",border:"none",padding:"2px 0",color:th.main,fontSize:12,fontWeight:800,cursor:"pointer",textDecoration:"underline"}}>
                    {by==="answer"?"답이 기억 안 나요 → 지금 비밀번호로 확인":"지금 복구 질문의 답으로 확인"}
                  </button>
                )}
              </div>);
            })()}
            <label style={lbl}>{recoveryQuestion?"새 질문":"질문"}</label>
            {recQPicker(setupRecoveryQ,setSetupRecoveryQ,setupQCustom,setSetupQCustom)}
            <label style={lbl}>{recoveryQuestion?"새 질문의 답":"질문의 답"}</label>
            <input type="text" value={setupRecoveryA} onChange={e=>setSetupRecoveryA(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&saveRecoverySetup()}
              placeholder="답을 입력 (대소문자 구분 안 함)"
              style={{...inp,marginBottom:18}}/>
            <button onClick={saveRecoverySetup}
              style={{width:"100%",padding:15,borderRadius:14,border:"none",background:th.grad,color:"#fff",fontSize:17,fontWeight:900,cursor:"pointer",marginBottom:8}}>
              저장
            </button>
            <button onClick={closeRecoverySetup}
              style={{width:"100%",padding:12,borderRadius:14,border:`1px solid ${C.border}`,background:CT.faint,color:C.sub,fontSize:15,fontWeight:700,cursor:"pointer"}}>
              취소
            </button>
          </div>
        </div>
      )}

      {/* ── 비밀번호 찾기(복구 질문) 모달 ── */}
      {showRecoveryModal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",justifyContent:"center",zIndex:1100,padding:20,overflowY:"auto"}} onClick={()=>{ setShowRecoveryModal(false); setRecoveryAnswerInput(""); }}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:20,padding:24,width:"100%",maxWidth:360,boxSizing:"border-box",boxShadow:"0 20px 60px rgba(0,0,0,0.18)",margin:"auto 0",flexShrink:0}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
              <h3 style={{fontSize:20,fontWeight:900,margin:0,color:C.text}}>🔑 비밀번호 찾기</h3>
              <button aria-label="닫기" onClick={()=>{ setShowRecoveryModal(false); setRecoveryAnswerInput(""); }} style={CLOSE_BTN}>✕</button>
            </div>
            <div style={{background:`${th.main}10`,borderRadius:12,padding:"12px 14px",marginBottom:16}}>
              <p style={{fontSize:12,fontWeight:700,color:C.sub,margin:"0 0 4px"}}>복구 질문</p>
              <p style={{fontSize:15,fontWeight:900,color:C.text,margin:0,wordBreak:"keep-all"}}>{recoveryQuestion}</p>
            </div>
            <label style={lbl}>답 입력</label>
            <input type="text" value={recoveryAnswerInput} autoFocus
              onChange={e=>setRecoveryAnswerInput(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&submitRecovery()}
              placeholder="질문의 답을 입력하세요"
              style={{...inp,marginBottom:18}}/>
            <button onClick={submitRecovery}
              style={{width:"100%",padding:15,borderRadius:14,border:"none",background:th.grad,color:"#fff",fontSize:17,fontWeight:900,cursor:"pointer",marginBottom:8}}>
              확인
            </button>
            <button onClick={()=>{ setShowRecoveryModal(false); setRecoveryAnswerInput(""); }}
              style={{width:"100%",padding:12,borderRadius:14,border:`1px solid ${C.border}`,background:CT.faint,color:C.sub,fontSize:15,fontWeight:700,cursor:"pointer"}}>
              취소
            </button>
          </div>
        </div>
      )}

      {/* ── 복구 성공 후 새 비밀번호 설정 모달 (기존 PIN 불필요) ── */}
      {showResetPinModal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",justifyContent:"center",zIndex:1100,padding:20,overflowY:"auto"}} onClick={()=>{ setShowResetPinModal(false); setResetNewPin(""); setResetNewPinConfirm(""); }}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:20,padding:24,width:"100%",maxWidth:360,boxSizing:"border-box",boxShadow:"0 20px 60px rgba(0,0,0,0.18)",margin:"auto 0",flexShrink:0}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
              <h3 style={{fontSize:20,fontWeight:900,margin:0,color:C.text}}>🔓 새 비밀번호 설정</h3>
              <button aria-label="닫기" onClick={()=>{ setShowResetPinModal(false); setResetNewPin(""); setResetNewPinConfirm(""); }} style={CLOSE_BTN}>✕</button>
            </div>
            <p style={{fontSize:12.5,fontWeight:700,color:C.sub,lineHeight:1.5,margin:"0 0 18px"}}>
              본인 확인이 완료됐어요. 새 비밀번호를 정해 주세요.
            </p>
            <label style={lbl}>새 비밀번호</label>
            <input type="password" inputMode="numeric" value={resetNewPin} onChange={e=>setResetNewPin(e.target.value.replace(/\D/g,"").slice(0,4))} maxLength={4} autoFocus
              placeholder="새 비밀번호 4자리"
              style={{...inp,marginBottom:14,textAlign:"center",letterSpacing:4,fontSize:20}}/>
            <label style={lbl}>새 비밀번호 확인</label>
            <input type="password" inputMode="numeric" value={resetNewPinConfirm} onChange={e=>setResetNewPinConfirm(e.target.value.replace(/\D/g,"").slice(0,4))} maxLength={4}
              onKeyDown={e=>e.key==="Enter"&&submitResetPin()}
              placeholder="새 비밀번호 다시 입력"
              style={{...inp,marginBottom:18,textAlign:"center",letterSpacing:4,fontSize:20}}/>
            <button onClick={submitResetPin}
              style={{width:"100%",padding:15,borderRadius:14,border:"none",background:th.grad,color:"#fff",fontSize:17,fontWeight:900,cursor:"pointer",marginBottom:8}}>
              설정 완료
            </button>
            <button onClick={()=>{ setShowResetPinModal(false); setResetNewPin(""); setResetNewPinConfirm(""); }}
              style={{width:"100%",padding:12,borderRadius:14,border:`1px solid ${C.border}`,background:CT.faint,color:C.sub,fontSize:15,fontWeight:700,cursor:"pointer"}}>
              취소
            </button>
          </div>
        </div>
      )}

      {/* ── 방학 설정 모달 ── */}
      {showVacModal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.5)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:300}} onClick={()=>setShowVacModal(null)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"22px 22px 0 0",padding:"24px 20px 48px",width:"100%",maxWidth:430,maxHeight:"90vh",overflowY:"auto",boxSizing:"border-box"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <h3 style={{margin:0,fontSize:17,fontWeight:900,color:C.text}}>🏖️ 방학 기간 설정</h3>
              <button onClick={()=>setShowVacModal(null)} aria-label="닫기" className="jelly-tap"
                style={CLOSE_BTN}>✕</button>
            </div>

            {/* 방학 추가 폼 — [사용자 확정 2026-11-26] 노란 테두리 상자·주황 그라데이션 버튼을 걷고
                '결석 기록 추가'처럼 흰 바탕 + 라벨 + 연한 테마 틴트 입력칸 + 테마색 버튼으로 통일 */}
            <label style={lbl}>학원 선택</label>
            <select value={vacForm.academyId} onChange={e=>setVacForm(p=>({...p,academyId:e.target.value}))} style={{...inp,marginBottom:14}}>
              <option value="">학원을 선택하세요</option>
              {(showVacModal.acList||[]).map(a=><option key={a.id} value={a.id}>{a.name}</option>)}
            </select>
            {/* [2026-08-10] 날짜 칸 두 개가 안 줄어들어 좁은 기기에서 팝업을 화면 밖으로 밀어냈다.
                minWidth:0 + width:0 으로 줄어들게 한다. */}
            <div style={{display:"flex",gap:8,marginBottom:18,minWidth:0}}>
              <div style={{flex:1,minWidth:0}}>
                <label style={lbl}>시작일</label>
                <input type="date" value={vacForm.start} onChange={e=>setVacForm(p=>({...p,start:e.target.value}))}
                  style={{...inp,width:"100%",minWidth:0,display:"block",padding:"12px 8px",fontSize:FS.body}}/>
              </div>
              <div style={{flex:1,minWidth:0}}>
                <label style={lbl}>종료일</label>
                <input type="date" value={vacForm.end} onChange={e=>setVacForm(p=>({...p,end:e.target.value}))}
                  style={{...inp,width:"100%",minWidth:0,display:"block",padding:"12px 8px",fontSize:FS.body}}/>
              </div>
            </div>
            <button onClick={addVacation} className="jelly-tap" style={{width:"100%",padding:15,borderRadius:14,border:"none",background:th.grad,color:"#fff",fontSize:17,fontWeight:700,cursor:"pointer",fontFamily:"inherit",marginBottom:24}}>
              방학 등록
            </button>

            {/* 등록된 방학 목록 — [사용자 확정 2026-11-30] 진행 중·예정은 전부, 끝난 방학은 [더보기]로 10개씩 (기록은 지우지 않는다) */}
            {(()=>{
              const kor=(d)=>{ const [,mm,dd]=String(d).split("-").map(Number); return `${mm}월 ${dd}일`; };
              /* 공휴일 하루 '쉬는 학원'은 방학이 아니라 목록에서 뺀다 (2026-12-08 — 홈의 공휴일 줄 [바꾸기]에서 고친다) */
              const all=[]; curAc.forEach(ac=>getVacations(childId,ac.id).forEach(v=>{ if(v.start===v.end&&getHolidayName(v.start)) return; all.push({ac,v}); }));
              const live=all.filter(x=>x.v.end>=TODAY).sort((p,q)=>p.v.start.localeCompare(q.v.start));
              const past=all.filter(x=>x.v.end<TODAY).sort((p,q)=>q.v.end.localeCompare(p.v.end));
              const row=({ac,v},old)=>(
                <div key={v.id} style={{display:"flex",alignItems:"center",gap:9,padding:"9px 11px",borderRadius:10,background:old?"#F9FAFB":"#FFF8E1",border:old?"1px solid #E5E7EB":"1px solid #F0A50055",marginBottom:6,minWidth:0}}>
                  <span style={{width:8,height:8,borderRadius:"50%",background:ac.color,flexShrink:0,opacity:old?0.5:1}}/>
                  <div style={{flex:1,minWidth:0}}>
                    <p style={{fontSize:12,...SUB_LABEL,margin:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{ac.name}{v.start<=TODAY&&TODAY<=v.end&&<span style={{marginLeft:6,color:"#C79A00",fontWeight:700}}>방학 중</span>}</p>
                    <p style={{fontSize:13,fontWeight:800,color:old?C.sub:C.text,margin:"2px 0 0"}}>{kor(v.start)} ~ {kor(v.end)}
                      <span style={{fontSize:11.5,...SUB_LABEL,marginLeft:6}}>{Math.ceil((new Date(v.end)-new Date(v.start))/86400000)+1}일간</span></p>
                  </div>
                  <button onClick={()=>deleteVacation(ac.id,v.id)} aria-label="방학 삭제"
                    style={{flexShrink:0,background:"none",border:"none",color:C.sub,cursor:"pointer",fontSize:15,fontFamily:"inherit"}}>✕</button>
                </div>
              );
              return (<>
                <p style={{fontSize:13,fontWeight:800,color:C.sub,margin:"0 0 10px"}}>진행 중·예정 방학</p>
                {live.length?live.map(x=>row(x,false)):(
                  <div style={{textAlign:"center",padding:"18px",color:C.sub,fontSize:13.5,fontWeight:700,background:"#F9FAFB",border:"1.5px dashed #E5E7EB",borderRadius:14}}>
                    {past.length?"앞으로 있을 방학이 없어요":"등록된 방학이 없어요"}
                  </div>
                )}
                {past.length>0&&(<>
                  <p style={{fontSize:13,fontWeight:800,color:C.sub,margin:"16px 0 10px"}}>지난 방학 {past.length}개</p>
                  {past.slice(0,vacPastN).map(x=>row(x,true))}
                  {past.length>vacPastN&&(
                    <button onClick={()=>setVacPastN(n=>n+10)}
                      style={{width:"100%",padding:"8px",borderRadius:10,border:`1px solid ${C.border}`,background:"#F7F8FB",fontSize:FS.sub,...SUB_LABEL,cursor:"pointer"}}>
                      ▽ 지난 방학 더보기 ({Math.min(10,past.length-vacPastN)}개 더)
                    </button>
                  )}
                </>)}
              </>);
            })()}
          </div>
        </div>
      )}

      {/* ── 아이 관리 모달 ── */}
      {cropFile&&(
        <PhotoCropSheet file={cropFile} th={th}
          onDone={(url)=>{ setChildForm(p=>({...p,photo:url})); setCropFile(null); }}
          onCancel={()=>setCropFile(null)}
          onError={(m)=>{ showToast(m); setCropFile(null); }}/>
      )}
      {showChildMgr&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:300}} onClick={()=>{ setShowChildMgr(false); setEditingChild(null); }}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"22px 22px 0 0",padding:"24px 20px 48px",width:"100%",maxWidth:430,maxHeight:"90vh",overflowY:"auto",boxSizing:"border-box"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <h3 style={{margin:0,fontSize:17,fontWeight:800,color:C.text}}>{editingChild?"아이 정보 수정":"아이 추가"}</h3>
              <button aria-label="닫기" onClick={()=>{ setShowChildMgr(false); setEditingChild(null); }} style={CLOSE_BTN}>✕</button>
            </div>

            {/* [사용자 요청 2026-12-10] 프로필 사진 — 고르면 128px JPEG로 줄여 아이 정보(children)에 같이 저장 */}
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:18}}>
              <span style={{width:68,height:68,borderRadius:"50%",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",
                background:mixWhite(childForm.theme?.main||GENDER_THEME[childForm.gender].main,0.82)}}>
                <ChildFace child={{gender:childForm.gender,photo:childForm.photo}} size={childForm.photo?68:54}/>
              </span>
              <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                <label className="jelly-tap" style={{padding:"8px 13px",borderRadius:10,border:`1px solid ${C.border}`,background:"#fff",color:C.text,fontSize:13.5,fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>
                  사진 고르기
                  <input type="file" accept="image/*" style={{display:"none"}} onChange={async e=>{
                    const f=e.target.files&&e.target.files[0]; e.target.value="";
                    if(!f) return;
                    if(!/^image\//.test(f.type||"image/")){ showToast("사진 파일이 아니에요"); return; }
                    setCropFile(f);   // [사용자 확정 2026-12-10] 바로 넣지 않고 자르기 화면을 거친다
                  }}/>
                </label>
                {childForm.photo&&(
                  <button onClick={()=>setChildForm(p=>({...p,photo:""}))} className="jelly-tap"
                    style={{padding:"8px 13px",borderRadius:10,border:`1px solid ${C.border}`,background:"#fff",color:C.sub,fontSize:13.5,fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>기본 캐릭터로</button>
                )}
              </div>
            </div>

            <label style={lbl}>이름 *</label>
            <input value={childForm.name} maxLength={CHILD_NAME_MAX} onChange={e=>setChildForm(p=>({...p,name:e.target.value}))} placeholder="예: 이연우" style={{...inp,marginBottom:20}}/>

            <label style={lbl}>성별 *</label>
            <div style={{display:"flex",gap:12,marginBottom:20}}>
              {[{key:"boy",label:"👦 남자아이"},{key:"girl",label:"👧 여자아이"}].map(g=>(
                <button key={g.key} onClick={()=>setChildForm(p=>({...p,gender:g.key}))}
                  style={{flex:1,padding:"14px",borderRadius:14,border:`2px solid ${childForm.gender===g.key?GENDER_THEME[g.key].main:C.border}`,
                    background:childForm.gender===g.key?`${GENDER_THEME[g.key].main}12`:CT.faint,
                    color:childForm.gender===g.key?GENDER_THEME[g.key].main:C.sub,
                    fontSize:17,fontWeight:700,cursor:"pointer"}}>
                  {g.label}
                </button>
              ))}
            </div>

            <label style={lbl}>배경색 *</label>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:20}}>
              {CHILD_THEME_COLORS.map((theme,ti)=>{
                const locked = isLocked() && ti>=FREE_THEME_COUNT; // 무료 개수 초과분은 잠금
                const selected = childForm.theme?.main===theme.main;
                return (
                  <button key={theme.name}
                    onClick={()=>{
                      if(locked){ showToast("✨ 프리미엄에서 더 많은 색을 쓸 수 있어요"); return; }
                      setChildForm(p=>({...p,theme}));
                    }}
                    style={{width:58,height:42,borderRadius:14,position:"relative",
                      border:`2px solid ${selected?theme.main:C.border}`,
                      background:theme.grad,cursor:"pointer",
                      opacity:locked?0.5:1,
                      boxShadow:selected?`0 0 0 3px ${theme.light}`:"none"}}
                    title={locked?`${theme.name} (프리미엄)`:theme.name}>
                    {locked&&<span style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",fontSize:15}}>🔒</span>}
                  </button>
                );
              })}
            </div>

            {/* [사용자 확정 2026-08-17] 보상은 아이별이라 여기서 나이에 맞는 목록을 고른다.
                수정할 때도 바꿀 수 있다 — 다만 목록이 통째로 갈리므로 저장할 때 한 번 묻는다.
                (기타 탭에 있던 '보상 연령대'는 같은 일을 두 군데서 하게 되어 없앴다) */}
            {(<div style={{marginBottom:20}}>
              <label style={lbl}>보상 연령대 *</label>
              {(()=>{
                const OPTS=[...Object.entries(REWARD_SETS_BY_AGE).map(([k,v])=>({k,label:v.label,emoji:v.emoji})),
                  {k:"custom",label:"나만의 목록",emoji:"✏️"}];
                const cur=childForm.rewardAge||"kid";
                const curOpt=OPTS.find(o=>o.k===cur)||OPTS[0];
                return (<>
                  {/* 접힌 줄 — 고른 것 하나만. 다른 입력칸(inp)과 같은 높이·색이라 한 벌로 읽힌다 */}
                  <button type="button" onClick={()=>setChildAgeOpen(v=>!v)} aria-expanded={childAgeOpen}
                    style={{...inp,marginBottom:0,height:44,boxSizing:"border-box",padding:"0 12px",cursor:"pointer",
                      display:"flex",alignItems:"center",gap:8}}>
                    <EmojiIcon emoji={curOpt.emoji} size={20}/>
                    <span style={{flex:1,textAlign:"left",fontSize:FS.cardTitle,fontWeight:FW.normal,color:C.text}}>{curOpt.label}</span>
                    <span aria-hidden style={{fontSize:12,color:C.sub,fontWeight:FW.bold,
                      transition:"transform .2s",transform:childAgeOpen?"rotate(180deg)":"none"}}>⌄</span>
                  </button>
                  {childAgeOpen&&(
                  <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8,marginTop:8}}>
                    {OPTS.map(o=>{
                      const on=cur===o.k;
                      return (
                        /* 고르면 바로 접는다 — 고르기가 끝났는데 칸이 남아 있을 이유가 없다 */
                        <button key={o.k} type="button"
                          onClick={()=>{ setChildForm(p=>({...p,rewardAge:o.k})); setChildAgeOpen(false); }}
                          style={{padding:"11px 10px",borderRadius:RAD.md,cursor:"pointer",fontFamily:"inherit",
                            border:`2px solid ${on?th.main:C.border}`,background:on?`${th.main}12`:CT.faint,
                            color:on?th.main:C.sub,fontSize:FS.cardTitle,fontWeight:on?FW.bold:FW.normal,
                            display:"flex",alignItems:"center",justifyContent:"center",gap:5}}>
                          <EmojiIcon emoji={o.emoji} size={16}/>{o.label}
                        </button>
                      );
                    })}
                  </div>
                  )}
                </>);
              })()}
            </div>)}

            <button onClick={saveChild} style={{width:"100%",padding:15,borderRadius:14,border:"none",background:`linear-gradient(165deg, ${headerTone(childForm.theme?.main||GENDER_THEME[childForm.gender].main,0.42)} 0%, ${headerTone(childForm.theme?.main||GENDER_THEME[childForm.gender].main,0.64)} 100%)`,color:mixBlack(childForm.theme?.main||GENDER_THEME[childForm.gender].main,0.45),fontSize:17,fontWeight:800,cursor:"pointer",boxShadow:`0 4px 16px ${(childForm.theme?.main||GENDER_THEME[childForm.gender].main)}40`}}>
              {editingChild?"수정 완료 ✓":"추가하기"}
            </button>

            {/* [사용자 요청 2026-12-15] 아이 정보 수정 화면에서도 바로 삭제 — 목록의 삭제와 같은 비밀번호 확인을 거친다 */}
            {editingChild&&children.length>1&&(()=>{ const ec=children.find(c=>c.id===editingChild); if(!ec) return null; return (
              <button onClick={()=>askPin(()=>{ deleteChild(ec.id); setEditingChild(null); setShowChildMgr(false); },`'${ec.name}' 삭제 — 모든 기록이 지워져요`)}
                style={{width:"100%",marginTop:10,padding:12,borderRadius:14,border:`1px solid ${C.red}30`,background:`${C.red}0A`,color:C.red,fontSize:15,fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>
                {ec.sample?"샘플 아이 삭제하기":"이 아이 삭제하기"}
              </button>); })()}

            {/* 등록된 아이 목록 */}
            {!editingChild&&children.length>0&&(
              <div style={{marginTop:24,borderTop:`1px solid ${C.border}`,paddingTop:18}}>
                <p style={{fontSize:17,fontWeight:700,color:C.sub,margin:"0 0 12px"}}>등록된 아이 ({children.length})</p>
                {/* [사용자 확정 2026-08-10] 위·아래 화살표로 순서를 바꾼다 —
                    이 순서가 그대로 화면 위쪽 아이 선택 탭의 순서가 된다.
                    저장은 기존 v6_children 배열 순서를 그대로 쓰므로 새 키가 필요 없다. */}
                {children.map((c,ci)=>{
                  return (
                    <div key={c.id} style={{display:"flex",alignItems:"center",gap:8,padding:"10px 4px 10px 2px",borderTop:ci?`1px solid ${C.border}`:"none"}}>{/* 옅은 칸 → 얇은 가로선 (2026-12-05) */}
                      <div style={{display:"flex",flexDirection:"column",gap:2,flexShrink:0}}>
                        <button onClick={()=>moveChild(ci,-1)} disabled={ci===0} aria-label={`${c.name} 위로`}
                          style={{width:26,height:20,borderRadius:7,border:`1px solid ${C.border}`,background:ci===0?"transparent":"#fff",color:ci===0?"#D8D2CC":C.sub,fontSize:11,fontWeight:900,cursor:ci===0?"default":"pointer",fontFamily:"inherit",lineHeight:1,padding:0}}>▲</button>
                        <button onClick={()=>moveChild(ci,1)} disabled={ci===children.length-1} aria-label={`${c.name} 아래로`}
                          style={{width:26,height:20,borderRadius:7,border:`1px solid ${C.border}`,background:ci===children.length-1?"transparent":"#fff",color:ci===children.length-1?"#D8D2CC":C.sub,fontSize:11,fontWeight:900,cursor:ci===children.length-1?"default":"pointer",fontFamily:"inherit",lineHeight:1,padding:0}}>▼</button>
                      </div>
                      <ChildFace child={c} size={26} bg={mixWhite(getChildTheme(c).main,0.86)}/>
                      <span style={{flex:1,minWidth:0,fontSize:14.5,fontWeight:800,color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.name}</span>
                      <button onClick={()=>{ setEditingChild(c.id); setChildForm({name:c.name,gender:c.gender,theme:c.theme||CHILD_THEME_COLORS[0],rewardAge:getChildRewardAge(c.id),photo:c.photo||""}); }} style={{flexShrink:0,padding:"5px 11px",borderRadius:10,border:`1px solid ${C.border}`,background:"#fff",color:C.sub,fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>수정</button>
                      {/* [사용자 확정 2026-12-03] 아이 삭제는 그 아이의 기록을 전부 지운다 — 엄마 권한이 열려 있어도 비밀번호를 한 번 더 받는다 */}
                      <button onClick={()=>askPin(()=>deleteChild(c.id),`'${c.name}' 삭제 — 모든 기록이 지워져요`)} style={{flexShrink:0,padding:"5px 11px",borderRadius:10,border:`1px solid ${C.red}30`,background:`${C.red}0A`,color:C.red,fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>삭제</button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── 학원 복사 모달 ── */}
      {showAcademyCopyModal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:2000}} onClick={()=>setShowAcademyCopyModal(false)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"22px 22px 0 0",padding:"24px 20px 44px",width:"100%",maxWidth:430,maxHeight:"88vh",overflowY:"auto",boxSizing:"border-box"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
              <div>
                <h3 style={{margin:0,fontSize:FS.modalTitle,fontWeight:FW.bold,color:C.text}}>📚 아이별 학원 복사</h3>
                <p style={{margin:"4px 0 0",fontSize:FS.body,color:C.sub,fontWeight:FW.normal}}>다른 아이의 학원을 {curChild?.name}에게 복사해요</p>
              </div>
              <button aria-label="닫기" onClick={()=>setShowAcademyCopyModal(false)} style={CLOSE_BTN}>✕</button>
            </div>

            <label style={lbl}>가져올 아이</label>
            <select value={copySourceChildId} onChange={e=>{ setCopySourceChildId(e.target.value); setCopySelectedAcademyIds([]); }} style={{...inp,marginBottom:16}}>
              <option value="">아이 선택</option>
              {children.filter(c=>c.id!==childId).map(c=>(
                <option key={c.id} value={c.id}>{getGenderEmoji(c)} {c.name}</option>
              ))}
            </select>

            {copySourceChildId&&(
              <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:16}}>
                {getChildAcademies(copySourceChildId).length===0?(
                  <div style={{textAlign:"center",padding:"24px 10px",borderRadius:RAD.md,background:CT.faint,color:C.sub,fontSize:FS.body,fontWeight:FW.normal}}>복사할 학원이 없어요</div>
                ):(
                  getChildAcademies(copySourceChildId).map(ac=>{
                    const selected=copySelectedAcademyIds.includes(ac.id);
                    return (
                      <button key={ac.id} onClick={()=>toggleCopyAcademy(ac.id)}
                        style={{width:"100%",textAlign:"left",borderRadius:RAD.md,padding:"13px 14px",border:`1.7px solid ${selected?ac.color:C.border}`,background:selected?`${ac.color}10`:"#fff",cursor:"pointer"}}>
                        <div style={{display:"flex",alignItems:"center",gap:10}}>
                          <div style={{width:22,height:22,borderRadius:"50%",border:`2px solid ${selected?ac.color:"#CCC"}`,background:selected?ac.color:"transparent",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:FS.body,fontWeight:FW.bold,flexShrink:0}}>
                            {selected?"✓":""}
                          </div>
                          <div style={{flex:1}}>
                            <p className="pm-title" style={{fontSize:FS.title,fontWeight:FW.bold,margin:0,color:C.text}}>{ac.name}</p>
                            <p style={{fontSize:FS.body,fontWeight:FW.normal,color:C.sub,margin:"3px 0 0"}}>
                              {(ac.useCustomSchedule&&ac.schedules?.length)?[...ac.schedules].sort((a,b)=>DAYS.indexOf(a.day)-DAYS.indexOf(b.day)).map(s=>`${s.day} ${s.time}`).join(" / "):`${(ac.days||[]).join("·")} ${ac.time||""}`}
                            </p>
                            {(ac.teacher||ac.phone)&&<p style={{fontSize:FS.body,fontWeight:FW.normal,color:C.sub,margin:"2px 0 0"}}>{ac.teacher} {ac.phone}</p>}
                          </div>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            )}

            <button onClick={copyAcademiesToCurrentChild}
              style={{width:"100%",border:"none",borderRadius:RAD.md,padding:"14px",background:th.grad,color:"#fff",fontSize:FS.title,fontWeight:FW.bold,cursor:"pointer"}}>
              선택한 학원 복사하기
            </button>
          </div>
        </div>
      )}

      {/* ── 학원비 넣기/고치기 (학원비 탭) ──
             저장은 학원 정보(fee·payDay)에 그대로 들어간다 → 학원 탭 카드에도 바로 반영된다 */}
      {/* ── 학원비 납부 완료 처리 (바텀시트) ── */}
      {paySheet&&(()=>{
        const ac=curAc.find(a=>a.id===paySheet.acId);
        if(!ac) return null;
        return (
          <FeePaySheet ac={withMonthFee(ac,feeYear,feeMonth)} month={feeMonth} today={TODAY} value={payRec(ac.id)}
            tone={{text:C.text,sub:C.sub,border:C.border,faint:CT.faint,green:C.green,red:C.red,orange:C.orange,main:th.main,grad:th.grad}}
            onClose={()=>setPaySheet(null)}
            onSave={(rec)=>{ savePayRec(ac.id,rec); setPaySheet(null); showToast("납부 처리했어요"); }}
            onUnpay={()=>{ clearPayRec(ac.id); setPaySheet(null); showToast("미납으로 되돌렸어요"); }} />
        );
      })()}

      {/* [사용자 요청 2026-12-31] 개학 일주일 전 — 방학 중 등록한 학원이 개학 뒤 기관 수업과 겹치면 종료일을 묻는다 */}
      {appMode==="parent"&&tab==="home"&&!isGuest&&!vacOverlapLater&&!anyModalOpen&&!showCoachmark&&(()=>{
        const slotsOf=(a,dn)=>{ const sc=getScheduleForDay(a,dn); const s=ovMin(sc?.time); return s==null?null:{s,e:s+(Number(sc.duration)>0?Number(sc.duration):40)}; };
        for(const S of curAc){
          if(!isLongVacKind(S)||!acActiveOn(S,TODAY)) continue;
          const g=gaehakOf(TODAY,(ds)=>isVacationDay(childId,S.id,ds),(dn)=>hasClassOnDay(S,dn)); if(!g) continue;
          const n=daysBetween(TODAY,g.gaehak); if(n<1||n>GAEHAK_NOTICE_DAYS) continue;
          for(const A2 of curAc){
            if(String(A2.id)===String(S.id)||isLongVacKind(A2)) continue;
            if(A2.endDate&&A2.endDate<g.gaehak) continue;
            const key=`${childId}|${A2.id}|${g.gaehak}`; if(vacOverlapSeen[key]) continue;
            const S2=acOnDate(S,g.gaehak), B2=acOnDate(A2,g.gaehak);   // 개학일 기준 일정 (날짜 정해 바꾼 일정 반영)
            const hits=DAYS.flatMap(dn=>{ if(!hasClassOnDay(S2,dn)||!hasClassOnDay(B2,dn)) return []; const x=slotsOf(S2,dn), y=slotsOf(B2,dn);
              return x&&y&&ovHit(x.s,x.e,y.s,y.e)?[`${dn} ${acKindLabel(S)} ${ovHHMM(x.s)}~${ovHHMM(x.e)} · ${acKindLabel(A2)} ${ovHHMM(y.s)}~${ovHHMM(y.e)}`]:[]; });
            if(!hits.length) continue;
            const markSeen=()=>{ const nx={...vacOverlapSeen,[key]:true}; setVacOverlapSeen(nx); try{ localStorage.setItem(VAC_OVERLAP_SEEN_KEY,JSON.stringify(nx)); }catch{ /* 무시 */ } };
            return <VacOverlapSheet key={key} schoolName={S.name||acKindLabel(S)} acName={A2.name||acKindLabel(A2)} acColor={A2.color} gaehak={g.gaehak} hits={hits} today={TODAY} th={th}
              onLater={()=>setVacOverlapLater(true)}
              onEditSchedule={()=>{ setVacOverlapLater(true); openEdit(A2,g.gaehak); }}
              onKeep={()=>{ markSeen(); showToast("계속 다니는 걸로 둘게요"); }}
              onEnd={(d)=>{ setAcademies(prev=>({...prev,[childId]:(prev[childId]||[]).map(x=>String(x.id)===String(A2.id)?{...x,endDate:d}:x)})); markSeen();
                showToast(`${acKindLabel(A2)} · ${Number(d.slice(5,7))}월 ${Number(d.slice(8,10))}일까지로 넣었어요`); }}/>;
          }
        }
        return null;
      })()}
      {/* [사용자 요청 2026-12-30] '매달 달라요' 학원 — 보는 달 금액 넣기 (학원 객체의 monthFees["YYYY-MM"]) */}
      {monthFeeAsk&&(()=>{
        const ac=curAc.find(a=>a.id===monthFeeAsk.acId); if(!ac) return null;
        const k=monthKey(feeYear,feeMonth);
        return <MonthFeeSheet ac={{...ac,name:acKindLabel(ac)}} year={feeYear} month={feeMonth} value={(ac.monthFees||{})[k]||0} th={th}
          onClose={()=>setMonthFeeAsk(null)}
          onSave={(n)=>{ setAcademies(prev=>({...prev,[childId]:(prev[childId]||[]).map(x=>x.id===ac.id?{...x,monthFees:{...(x.monthFees||{}),[k]:n}}:x)}));
            setMonthFeeAsk(null); showToast(`${feeMonth}월 학원비를 넣었어요`); }}
          onSaveAndPay={readPaid(childId,feeYear,feeMonth,ac.id)?undefined:(n)=>{ setAcademies(prev=>({...prev,[childId]:(prev[childId]||[]).map(x=>x.id===ac.id?{...x,monthFees:{...(x.monthFees||{}),[k]:n}}:x)}));
            setMonthFeeAsk(null); setPaySheet({acId:ac.id}); }}/>;
      })()}
      {/* [사용자 확정 2026-08-17] '학원비 수정'과 '납부 기록'이 따로 뜨던 두 시트를 하나로.
          같은 학원비를 두 군데서 만지는 셈이었다. 이미 낸 달이면 기록 칸까지 함께 나온다. */}
      {feeEdit&&(()=>{
        const ac=curAc.find(a=>a.id===feeEdit.id);
        if(!ac) return null;
        const rec=payRec(ac.id);
        return (
          <FeePaySheet ac={feeTypeOf(ac)==="month"||!hasFeeSetup(ac)?ac:withMonthFee(ac,feeYear,feeMonth)} month={feeMonth} today={TODAY} value={rec}
            showFee showRecord={!!rec}
            /* [사용자 요청 2026-12-30] 수업 횟수로·매달 달라요 — 금액 칸 대신 방식 안내 (방식·1회 금액은 학원 수정에서) */
            feeNote={feeTypeOf(ac)==="month"||!hasFeeSetup(ac)?null:feeLabel(ac)}
            /* 미등록 '＋ 학원비 추가' — 맨 위에서 학원을 고른다 (사용자 확정 2026-11-23) */
            pickList={feeEdit.pick?curAc.filter(a=>!hasFeeSetup(a)):null}
            onPick={(id)=>setFeeEdit(p=>p&&({...p,id}))}
            tone={{text:C.text,sub:C.sub,border:C.border,faint:CT.faint,green:C.green,red:C.red,orange:C.orange,main:th.main,grad:th.grad}}
            onClose={()=>setFeeEdit(null)}
            onSave={(v)=>{
              /* 학원비를 아직 안 적은 학원(1회 수업료 0원 등)은 여기서 넣는 금액이 '매달 같은 금액'이 된다 */
              const fixed=feeTypeOf(ac)==="month"||!hasFeeSetup(ac);
              setAcademies(prev=>({...prev,[childId]:(prev[childId]||[]).map(x=>x.id===ac.id?{...x,...(fixed?{fee:v.fee,feeType:"month"}:{}),payDay:v.payDay}:x)}));
              if(rec) savePayRec(ac.id,{date:v.date,amount:v.amount,method:v.method,memo:v.memo,fee:fixed?v.fee:(Number(rec.fee)||Number(withMonthFee(ac,feeYear,feeMonth).fee)||0)});
              setFeeEdit(null); showToast("학원비를 저장했어요");
            }}
            onUnpay={rec?()=>{ clearPayRec(ac.id); setFeeEdit(null); showToast("미납으로 되돌렸어요"); }:undefined} />
        );
      })()}

      {/* ── 학원비 삭제 확인 — 2026-12-03 A7. 학원비를 지우면 낸 기록도 목록·합계에서 안 보이게 되므로 한 번 더 묻는다 ── */}
      {feeDelAsk&&(()=>{
        const ac=curAc.find(a=>a.id===feeDelAsk);
        if(!ac) return null;
        return (
          <div onClick={()=>setFeeDelAsk(null)} style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.55)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:1000}}>
            <div role="alertdialog" onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"22px 22px 0 0",padding:"20px 18px calc(22px + env(safe-area-inset-bottom))",width:"100%",maxWidth:430,boxSizing:"border-box"}}>
              <p className="pm-title" style={{margin:"0 0 6px",fontSize:FS.title,fontWeight:FW.bold,color:C.text}}>'{ac.name}' 학원비를 지울까요?</p>
              <p style={{margin:"0 0 16px",fontSize:FS.sub,fontWeight:FW.normal,color:C.sub,lineHeight:1.5}}>모든 달의 학원비 목록·합계에서 빠지고 '미등록'으로 바뀌어요. 이미 적어 둔 납부 기록은 남아 있어서, 학원비를 다시 넣으면 그대로 보여요.</p>
              <div style={{display:"flex",gap:8}}>
                <button onClick={()=>setFeeDelAsk(null)} className="jelly-tap" style={{flex:1,padding:"13px 0",borderRadius:RAD.md,border:`1px solid ${C.border}`,background:"#fff",color:C.sub,fontSize:FS.body,fontWeight:FW.semi,cursor:"pointer",fontFamily:"inherit"}}>취소</button>
                <button onClick={()=>{ const id=feeDelAsk; setFeeDelAsk(null);
                    setAcademies(prev=>({...prev,[childId]:(prev[childId]||[]).map(x=>x.id===id?{...x,fee:0,feeType:"month"}:x)}));   // [2026-12-30] 계산 방식도 기본으로 — 안 그러면 '매달 달라요'는 지워지지 않는다
                    showToast("학원비를 지웠어요"); }}
                  className="jelly-tap" style={{flex:1,padding:"13px 0",borderRadius:RAD.md,border:"none",background:C.red,color:"#fff",fontSize:FS.body,fontWeight:FW.bold,cursor:"pointer",fontFamily:"inherit"}}>지우기</button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── 학원 종류 고르기 (학원 추가/수정 모달 위에 뜬다) ── */}
      <AcademyKindPicker open={showKindPicker} value={newAc.kind||""} customLabel={newAc.kindLabel||""}
        accent={th.main} onClose={()=>setShowKindPicker(false)}
        onPick={(key,label)=>{ setNewAc(p=>({...p,kind:key,kindLabel:label})); setShowKindPicker(false); }} />

      {/* ── 학원 추가/수정 모달 ── */}
      {showAddAcModal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.5)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:200}} onClick={()=>setShowAddAcModal(false)}>
          {/* [사용자 확정 2026-08-10] 제목이 브라우저 주소창에 바짝 붙어 잘려 보였다 →
              위 여백 22px, 제목과 ✕ 를 세로 중앙에, 닫기 영역은 44×44px.
              아이 이름은 괄호 대신 작은 보조 줄로 뺐다.
              저장 버튼은 아래에 고정한다 — 긴 화면에서 끝까지 내려가 찾지 않아도 되게. */}
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"22px 22px 0 0",width:"100%",maxWidth:430,maxHeight:"93vh",boxSizing:"border-box",display:"flex",flexDirection:"column"}}>
            <div style={{padding:"22px 20px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,borderBottom:`1px solid ${C.border}`,flexShrink:0}}>
              <div style={{minWidth:0}}>
                <h3 style={{margin:0,fontSize:FS.modalTitle,fontWeight:FW.bold,color:C.text}}>{editTarget?"학원 수정":"학원 추가"}</h3>
                <p style={{margin:"3px 0 0",fontSize:FS.sub,fontWeight:FW.normal,color:C.sub,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                  {curChild?.name}의 학원 정보를 {editTarget?"수정해요":"등록해요"}
                </p>
              </div>
              <button onClick={()=>setShowAddAcModal(false)} aria-label="닫기" className="jelly-tap"
                style={CLOSE_BTN}>✕</button>
            </div>
            <div className="ac-form" style={{flex:1,minHeight:0,overflowY:"auto",padding:"16px 20px 20px"}}>
            <style>{`.ac-form input::placeholder,.ac-form textarea::placeholder{color:${AC_PH};opacity:1}
              @keyframes acGuidePulse{0%,100%{box-shadow:0 0 0 0 ${th.main}33}50%{box-shadow:0 0 0 6px ${th.main}22}}`}</style>
            {/* [사용자 확정 2026-12-07] 맨 아래 '필수 정보 입력 완료' 안내 대신, 처음부터 위에서 알려 준다 */}
            <div style={{display:"flex",alignItems:"center",gap:7,padding:"10px 12px",marginBottom:16,borderRadius:RAD.sm,background:AC_OFF,color:AC_HELP,fontSize:FS.sub,fontWeight:FW.semi,lineHeight:1.45}}>
              <CareIcon name="check" size={14}/>학원 종류와 수업 요일만 선택해도 저장할 수 있어요
            </div>
            {/* 학원 종류 * — 눌러서 목록에서 고른다 (검색·직접 입력).
                종류를 골라 두면 지도·일지·미션에 쓰는 이모지가 이름과 상관없이 정확히 붙는다. */}
            {acGuideBox("kind","① 다니는 곳을 골라요",<>
            <label style={acLbl}>학원 종류 *</label>
            {(()=>{
              const k=getAcademyKind(newAc.kind);
              const lab=newAc.kindLabel||k?.label||"";
              const ic=newAc.kind===ACADEMY_KIND_CUSTOM?"✏️":(k?.icon||"🏫");
              /* [사용자 요청 2027-01-01] 수정 창에서는 학원 종류를 못 바꾼다 — 나머지 정보는 그 학원 그대로라 종류만 바뀌면 헷갈린다.
                 (예전 데이터처럼 저장된 종류가 없는 학원은 고를 수 있게 둔다) */
              const orig=editTarget!==null?(curAc||[]).find(a=>a.id===editTarget):null;
              /* [사용자 확정 2027-01-01] 자물쇠·안내 문구 없이 — 눌러도 안 열리고, 칸이 살짝 흔들려 막혔다는 티만 낸다 */
              if(orig&&orig.kind) return (<>
                <div role="button" aria-disabled="true" aria-label={`학원 종류 ${lab} (바꿀 수 없어요)`}
                  onClick={e=>{ try{ e.currentTarget.animate([{transform:"translateX(0)"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(-4px)"},{transform:"translateX(3px)"},{transform:"translateX(0)"}],{duration:360,easing:"ease-out"}); }catch{ /* 애니메이션 미지원 */ } }}
                  style={{...acInp,marginBottom:16,display:"flex",alignItems:"center",gap:10,textAlign:"left",border:`1px solid ${AC_LINE}`,background:"#F4F5F7",cursor:"default"}}>
                  {newAc.kind!==ACADEMY_KIND_CUSTOM&&kindImgSrc(k)?<img src={kindImgSrc(k)} alt="" aria-hidden="true" style={{width:25,height:25,objectFit:"contain",flexShrink:0}}/>:<span style={{fontSize:21,flexShrink:0}}>{ic}</span>}
                  <span style={{flex:1,minWidth:0,fontWeight:900,color:AC_VAL,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{lab}</span>
                </div>
              </>);
              return (
                <button onClick={()=>setShowKindPicker(true)} className="jelly-tap"
                  style={{...acInp,marginBottom:16,display:"flex",alignItems:"center",gap:10,cursor:"pointer",textAlign:"left",
                    border:lab?`1.5px solid ${th.main}55`:`1px solid ${AC_LINE}`,background:lab?mixWhite(th.main,0.94):"#fff"}}>
                  {newAc.kind!==ACADEMY_KIND_CUSTOM&&kindImgSrc(k)?<img src={kindImgSrc(k)} alt="" aria-hidden="true" style={{width:25,height:25,objectFit:"contain",flexShrink:0}}/>:<span style={{fontSize:21,flexShrink:0}}>{ic}</span>}
                  <span style={{flex:1,minWidth:0,fontWeight:lab?900:600,color:lab?AC_VAL:AC_PH,
                    overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                    {lab||"다니는 곳 고르기"}{/* (사용자 확정 2026-12-02) '눌러서 골라줘 (검색·직접 입력)' → '다니는 곳 고르기' */}
                  </span>
                  <span style={{flexShrink:0,color:AC_HELP,fontSize:15}}>›</span>
                </button>
              );
            })()}
            </>)}

            {/* 학원 이름 — 선택. 비우면 종류 이름이 그대로 학원 이름이 된다 */}
            <label style={acLbl}>학원 이름 <span style={{fontSize:FS.body,fontWeight:FW.normal,color:AC_HELP}}>(선택)</span></label>
            <input value={newAc.name} maxLength={ACADEMY_NAME_MAX} onChange={e=>setNewAc(p=>({...p,name:e.target.value}))}
              placeholder={newAc.kindLabel?`비우면 '${newAc.kindLabel}'${roJosa(newAc.kindLabel)} 표시돼요`:"예: 000영어학원"}
              style={{...acInp,marginBottom:16}}/>
            {acGuideBox("days","② 수업 요일을 모두 골라요",<>
            <label style={acLbl}>수업 요일 *</label>
            <div style={{display:"flex",gap:5,marginBottom:12}}>
              {DAYS.map(day=>{
                const sel=(newAc.days||[]).includes(day);
                return (
                  <button key={day} onClick={()=>{
                    setNewAc(p=>{
                      const days=p.days||[];
                      const newDays=sel?days.filter(d=>d!==day):[...days,day];
                      if(newDays.length===0) setAcGuideDaysOk(false);
                      // useCustomSchedule 켜져있으면 schedules도 동기화
                      if(p.useCustomSchedule){
                        const schedules=sel
                          ?(p.schedules||[]).filter(s=>s.day!==day)
                          :[...(p.schedules||[]),{day,time:p.time||"15:00",duration:p.duration||40}];
                        return {...p,days:newDays,schedules};
                      }
                      return {...p,days:newDays};
                    });
                  /* [사용자 확정 2026-08-10] 요일마다 다른 색을 쓰면 '어느 요일을 골랐나'보다
                     무지개가 먼저 보인다. 고른 요일만 테마색으로 채우고 나머지는 회색.
                     일요일은 안 고른 상태에서도 글자만 붉게 (달력과 같은 규칙). */
                  }} style={{flex:1,minWidth:0,padding:"9px 0",borderRadius:RAD.sm,fontFamily:"inherit",
                    border:`1.5px solid ${sel?"transparent":AC_OFF}`,
                    background:sel?th.main:AC_OFF,
                    color:sel?"#fff":day==="일"?"#E74C3C":day==="토"?"#3498DB":AC_LBL,
                    fontSize:FS.title,fontWeight:sel?900:700,cursor:"pointer"}}>{day}</button>
                );
              })}
            </div>
            </>,
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,margin:"-4px 0 10px"}}>
                <span style={{fontSize:FS.tag,fontWeight:FW.normal,color:AC_HELP}}>여러 요일을 골라도 돼요</span>
                <button type="button" disabled={!(newAc.days||[]).length} onClick={()=>setAcGuideDaysOk(true)} className="jelly-tap"
                  style={{padding:"7px 14px",borderRadius:999,border:"none",background:th.main,color:"#fff",fontSize:FS.sub,fontWeight:FW.bold,
                    cursor:(newAc.days||[]).length?"pointer":"default",opacity:(newAc.days||[]).length?1:0.4,fontFamily:"inherit",flexShrink:0}}>
                  다 골랐어요 ✓
                </button>
              </div>)}

            {acGuideBox("time","③ 시작·종료 시간을 맞춰요",<>
            {/* 공통 시간 입력 — [사용자 요청 2026-12-15] 첫 줄 시작~종료, 둘째 줄 수업 시간(분). 셋은 서로 맞물려 움직인다.
                 [버그 수정 2026-12-02] 아이폰에서 시간 칸이 제 폭을 고집해 겹쳤다 → minWidth:0 · 높이 48 · 기본 모양(appearance) 끔 */}
            {!newAc.useCustomSchedule&&(()=>{
              const durV=newAc.duration===""?"":(newAc.duration||40);
              const draft=(newAc._endDraft||{}).all;
              const endV=draft!=null?draft:endOfClass(newAc.time,durV);
              const tInp={...acInp,display:"block",width:"100%",minWidth:0,height:48,WebkitAppearance:"none",appearance:"none",textAlign:"left"};
              const setDraft=(v)=>setNewAc(p=>{ const d={...(p._endDraft||{})}; if(v==null) delete d.all; else d.all=v; return {...p,_endDraft:d}; });
              const guideOk=()=>{ if(acGuideStep==="time") setAcGuideTimeOk(true); };
              return (<>
              <div style={{display:"flex",alignItems:"flex-end",gap:8,marginBottom:6,minWidth:0}}>
                <div style={{flex:1,minWidth:0}}><label style={acLbl}>시작 시간</label>
                  <input type="time" value={newAc.time||""} style={tInp}
                    onChange={e=>{ const v=e.target.value; setNewAc(p=>{ const d={...(p._endDraft||{})}; delete d.all; return {...p,time:v,_endDraft:d}; }); }}/></div>
                <span aria-hidden="true" style={{flexShrink:0,height:48,display:"flex",alignItems:"center",fontSize:FS.title,color:AC_HELP}}>~</span>
                <div style={{flex:1,minWidth:0}}><label style={acLbl}>종료 시간</label>
                  <input type="time" value={endV} onBlur={guideOk} style={{...tInp,...(draft!=null?{borderColor:C.red}:{})}}
                    onChange={e=>{ const v=e.target.value; const sm=hmToMin(newAc.time), em=hmToMin(v);
                      if(sm==null||em==null) { setDraft(v||null); return; }
                      if(em<=sm){ setDraft(v); return; }
                      setNewAc(p=>{ const d={...(p._endDraft||{})}; delete d.all; return {...p,duration:em-sm,_endDraft:d}; }); }}/></div>
              </div>
              {/* [사용자 요청 2026-12-15] 수업 시간 칸은 뺐다 — 시작~종료로 계산한 총 시간만 작게 보여 준다 (저장은 time + duration 그대로) */}
              {draft!=null
                ? <p style={{margin:"0 0 12px",fontSize:FS.sub,fontWeight:FW.semi,color:C.red}}>{hmToMin(newAc.time)==null?"시작 시간을 먼저 넣어 주세요":"종료 시간이 시작 시간보다 빨라요"}</p>
                : (Number(durV)>0&&<p style={{margin:"0 0 12px",fontSize:FS.sub,fontWeight:FW.normal,color:AC_HELP,display:"flex",alignItems:"center",gap:5}}><CareIcon name="clock" size={13}/>총 {Number(durV)}분 수업</p>)}
              </>);
            })()}
            </>,
              <div style={{display:"flex",justifyContent:"flex-end",margin:"-4px 0 10px"}}>
                <button type="button" onClick={()=>setAcGuideTimeOk(true)} className="jelly-tap"
                  style={{padding:"7px 14px",borderRadius:999,border:"none",background:th.main,color:"#fff",fontSize:FS.sub,fontWeight:FW.bold,cursor:"pointer",fontFamily:"inherit"}}>
                  시간 맞아요 ✓
                </button>
              </div>)}

            {/* 요일별 시간 토글 버튼 */}
            <button onClick={()=>{
              if(!newAc.useCustomSchedule){
                // 켜기: 선택된 요일로 schedules 생성 (기존 schedules 있으면 유지)
                const existing=newAc.schedules||[];
                const schedules=(newAc.days||[]).map(day=>{
                  const ex=existing.find(s=>s.day===day);
                  return ex||{day,time:newAc.time||"15:00",duration:newAc.duration||40};
                });
                setNewAc(p=>({...p,useCustomSchedule:true,schedules}));
              } else {
                setNewAc(p=>({...p,useCustomSchedule:false}));
              }
            }} style={{width:"100%",height:42,boxSizing:"border-box",padding:"0 16px",borderRadius:RAD.sm,border:`${newAc.useCustomSchedule?1.5:1}px solid ${newAc.useCustomSchedule?th.main:AC_LINE}`,background:newAc.useCustomSchedule?`${th.main}10`:"#fff",color:newAc.useCustomSchedule?th.main:AC_LBL,fontSize:FS.cardTitle,fontWeight:FW.normal,cursor:"pointer",marginBottom:12,display:"flex",alignItems:"center",justifyContent:"center",gap:6,fontFamily:"inherit"}}>
              {/* 아래 '요일별 셔틀' 토글과 짝이라 모양을 같게 둔다 — 켜지면 ✓ 자리에 check 아이콘 */}
              <CareIcon name={newAc.useCustomSchedule?"check":"calendar"} size={14}/>
              {newAc.useCustomSchedule?"요일별 시간 설정 중":"요일별 시간 설정"}
            </button>

            {/* 요일별 시간 개별 입력 */}
            {newAc.useCustomSchedule&&(
              <div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:12,background:`${th.main}06`,borderRadius:RAD.md,padding:"12px"}}>
                {/* [사용자 확정 2026-08-17] 고른 순서대로 쌓여 목·금·토·일·월… 처럼 뒤섞였다 →
                    늘 월화수목금토일 순으로 보여 준다 (저장 순서는 건드리지 않는다). */}
                {[...(newAc.schedules||[])].sort((a,b)=>DAYS.indexOf(a.day)-DAYS.indexOf(b.day)).map(sc=>(
                  <div key={sc.day} style={{display:"flex",flexWrap:"wrap",alignItems:"center",columnGap:6,rowGap:2,background:"#fff",border:`1.5px solid ${DAY_COLORS[sc.day]}40`,borderRadius:RAD.sm,padding:"8px 10px 6px"}}>
                    <span style={{width:24,fontSize:FS.title,fontWeight:FW.normal,color:DAY_COLORS[sc.day],flexShrink:0}}>{sc.day}</span>
                    {/* [사용자 요청 2026-12-15] [요일] [시작] ~ [종료] — 저장은 시작 + duration(분), 오른쪽에 계산된 분을 작게 */}
                    {(()=>{ const draft=(newAc._endDraft||{})[sc.day]; const du=sc.duration===""?"":(sc.duration||40);
                      const endV=draft!=null?draft:endOfClass(sc.time,du);
                      const ti={...acInp,flex:1,width:0,minWidth:0,fontSize:FS.body,padding:"7px 8px",height:34,boxSizing:"border-box",WebkitAppearance:"none",appearance:"none",textAlign:"left"};
                      const upd=(fn)=>setNewAc(p=>{ const d={...(p._endDraft||{})}; const r2=fn(p,d); return {...p,...r2,_endDraft:d}; });
                      return (<>
                    <input type="time" value={sc.time||""} aria-label={`${sc.day} 시작 시간`} style={ti}
                      onChange={e=>{ const v=e.target.value; upd((p,d)=>{ delete d[sc.day]; return {schedules:(p.schedules||[]).map(x=>x.day===sc.day?{...x,time:v}:x)}; }); }}/>
                    <span aria-hidden="true" style={{flexShrink:0,color:AC_HELP}}>~</span>
                    <input type="time" value={endV} aria-label={`${sc.day} 종료 시간`} style={{...ti,...(draft!=null?{borderColor:C.red}:{})}}
                      onChange={e=>{ const v=e.target.value; const sm=hmToMin(sc.time), em=hmToMin(v);
                        upd((p,d)=>{ if(sm==null||em==null||em<=sm){ d[sc.day]=v; return {}; } delete d[sc.day]; return {schedules:(p.schedules||[]).map(x=>x.day===sc.day?{...x,duration:em-sm}:x)}; }); }}/>
                    <span style={{flexBasis:"100%",textAlign:"right",fontSize:FS.tag,lineHeight:1.3,color:draft!=null?C.red:AC_HELP}}>{draft!=null?"종료 시간을 확인해 주세요":(du?`${du}분 수업`:"")}</span>
                      </>); })()}
                  </div>
                ))}
                {(newAc.schedules||[]).some(sc=>(newAc._endDraft||{})[sc.day]!=null)&&<p style={{margin:"2px 2px 0",fontSize:FS.sub,fontWeight:FW.semi,color:C.red}}>종료 시간이 시작 시간보다 빨라요</p>}
                {(newAc.schedules||[]).length===0&&<p style={{fontSize:FS.body,color:AC_HELP,margin:0,textAlign:"center"}}>위에서 요일을 먼저 선택해주세요</p>}
              </div>
            )}
            {/* [사용자 확정 2026-12-10] 다른 학원과 시간이 겹치면 알려만 준다 (저장은 그대로) */}
            {/* [사용자 요청 2026-12-31] 요일·시간을 바꾸면 — 언제부터 바꿀지 (오늘부터 / 날짜 정하기) */}
            {editTarget!==null&&(newAc._schedFrom||schedSig(newAc)!==newAc._schedOrig)&&(()=>{
              const fromOn=!!newAc._schedFrom;
              const chip=(on)=>({border:`1.5px solid ${on?th.main:C.border}`,background:on?`${th.main}12`:"#fff",color:on?th.main:"#4B5160",borderRadius:999,padding:"7px 14px",fontSize:FS.sub,fontWeight:FW.semi,fontFamily:"inherit",cursor:"pointer"});
              return <div style={{background:"#F7F8FA",borderRadius:RAD.sm,padding:"10px 12px",margin:"-2px 0 14px"}}>
                <div style={{fontSize:FS.sub,fontWeight:FW.semi,color:C.text,marginBottom:8}}>📅 언제부터 바꿀까요?</div>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  <button type="button" onClick={()=>setNewAc(p=>({...p,_schedFrom:""}))} style={chip(!fromOn)}>오늘부터</button>
                  <button type="button" onClick={()=>setNewAc(p=>({...p,_schedFrom:p._schedFrom||addDays(TODAY,1)}))} style={chip(fromOn)}>날짜 정하기</button>
                </div>
                {fromOn&&<><input type="date" aria-label="새 일정 시작일" value={newAc._schedFrom} min={addDays(TODAY,1)} onChange={e=>setNewAc(p=>({...p,_schedFrom:e.target.value&&e.target.value>TODAY?e.target.value:addDays(TODAY,1)}))}
                    style={{...acInp,marginTop:8,marginBottom:0,background:"#fff",fontSize:FS.title,padding:"10px 12px"}}/>
                  <p style={{margin:"6px 0 0",fontSize:FS.tag,color:AC_HELP,lineHeight:1.5,wordBreak:"keep-all"}}>{Number(newAc._schedFrom.slice(5,7))}월 {Number(newAc._schedFrom.slice(8,10))}일 전날까지는 지금 일정 그대로, 그날부터 새 요일·시간으로 나와요</p></>}
                {!fromOn&&newAc.nextSchedule&&newAc.nextSchedule.from>TODAY&&<p style={{margin:"6px 0 0",fontSize:FS.tag,color:AC_HELP}}>이미 {Number(newAc.nextSchedule.from.slice(5,7))}월 {Number(newAc.nextSchedule.from.slice(8,10))}일부터 바뀔 일정이 있어요 (학원 목록에서 취소할 수 있어요)</p>}
              </div>; })()}
            {OverlapNote({msgs:acOverlapMsgs(),mb:14})}
            {/* [사용자 요청 2026-12-31] 방학 중인 기관 — 겹쳐도 괜찮다는 안내 한 줄 */}
            {(()=>{ const vs=curAc.filter(a=>(editTarget===null||String(a.id)!==String(editTarget))&&longVacQuiet(a));
              if(!vs.length||isLongVacKind(newAc)) return null;
              return <div role="note" style={{background:"#EEF4FF",border:"1px solid #C9DAFB",borderRadius:RAD.sm,padding:"8px 11px",margin:"-4px 0 14px",fontSize:FS.tag,color:"#35579A",lineHeight:1.5,wordBreak:"keep-all"}}>
                🏖️ {vs.map(a=>acKindLabel(a)).join("·")} 방학 중이라 그 시간에 다른 학원을 넣어도 괜찮아요. 개학 일주일 전에 겹치는지 알려 드릴게요.</div>; })()}
            {/* 일정 색상 — 필수 화면 (2026-12-07 '색상' → '일정 색상') */}
            <label style={acLbl}>일정 색상</label>
            <div style={{display:"flex",gap:8,marginBottom:18,flexWrap:"wrap"}}>
              {(()=>{
                const usedColors=(curAc||[]).filter(a=>!editTarget||String(a.id)!==String(editTarget)).map(a=>(a.color||"").toUpperCase());
                /* [사용자 확정 2026-11-26] 고른 색 하나에는 반드시 링+흰 체크.
                   대소문자 차이는 무시하고, 팔레트 밖 색(예전 첫 학원의 #6C63FF 등)으로 저장된
                   학원이면 그 색을 맨 앞 원으로 보여 주며 고른 상태로 둔다 — 저장된 색은 안 바꾼다. */
                const curColor=(newAc.color||"").toUpperCase();
                const inPal=(c)=>PALETTE.some(x=>x.toUpperCase()===(c||"").toUpperCase());
                /* 다른 색을 눌러도 원래 색 원이 사라져 줄이 밀리지 않게, 저장돼 있던 색 기준으로 붙인다 */
                const savedColor=editTarget?((curAc||[]).find(a=>String(a.id)===String(editTarget))?.color||""):"";
                const extra=[savedColor,newAc.color].find(c=>c&&!inPal(c));
                const colors=extra?[extra,...PALETTE]:PALETTE;
                return colors.map(c=>{
                  const isUsed=usedColors.includes(c.toUpperCase());
                  const isSel=curColor===c.toUpperCase();
                  return (
                    <button key={c} onClick={()=>setNewAc(p=>({...p,color:c}))} title={isUsed?"다른 학원이 사용 중":""}
                      style={{position:"relative",width:32,height:32,borderRadius:"50%",background:c,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",
                        boxShadow:isSel?`0 0 0 3px #fff,0 0 0 5px ${c}`:"0 2px 6px rgba(0,0,0,0.15)"}}>
                      {/* [사용자 확정 2026-08-10] 고른 색에 흰 체크 — 예전의 흰 점은 라디오 버튼처럼 보였다 */}
                      {isSel&&<svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                      {/* (뺐음 2026-11-26 사용자 확정) 다른 학원이 쓰는 색의 흰 점 — 안 고른 색은 모두 채운 단색 원으로 통일 */}
                    </button>
                  );
                });
              })()}
            </div>

            {/* (뺐음 2026-11-21 사용자 확정) 그날 미션 칸 — 미션은 옆 탭에서 따로 관리한다.
                학원 창에는 준비물까지만 기본 정보로. (숙제 즐겨찾기는 2026-11-30 없앴다) */}
            {/* (뺐음 2026-11-30 사용자 확정) ① '숙제 즐겨찾기' 칸 — 개념을 앱에서 없앴다. 저장된 학원의 baseHomeworks 값은 지우지 않고 그대로 둔다(CLAUDE.md 8) */}

            {/* ── 추가 정보 (선택) ── [사용자 확정 2026-12-07]
                '상세 정보 추가' 점선 버튼(이중 접기)을 없애고 다섯 줄을 처음부터 보여 준다.
                줄마다 접혀 있고, 이미 적힌 내용은 접힌 줄 오른쪽에 짧게 요약한다. 저장 구조는 그대로. */}
            {(()=>{
              const supAll=[...(newAc.baseSupplies||[]),...acDaySup];
              const supSum=supAll.length===0?"":supAll.length===1?supAll[0]:`${supAll[0]} 외 ${supAll.length-1}개`;
              const sh=parseShuttle(newAc.shuttleInfo||"");
              const shSum=newAc.useCustomShuttle?`요일별 ${(newAc.shuttleSchedules||[]).filter(x=>x.time||x.place||x.arrive).length}일`:[sh.time&&`${sh.time} 출발`,newAc.shuttleArrive&&`${newAc.shuttleArrive} 도착`,sh.place].filter(Boolean).join(" · ");
              const feeN=Number(newAc.fee||0);
              const feeT=feeTypeOf(newAc), feeR=Number(newAc.feePerClass||0);
              const feeSum=feeT==="class"?[feeR>0?`1회 ${feeR.toLocaleString()}원`:"수업 횟수로",newAc.payDay?`매월 ${newAc.payDay}일`:""].filter(Boolean).join(" · ")
                :feeT==="vary"?["매달 달라요",newAc.payDay?`매월 ${newAc.payDay}일`:""].filter(Boolean).join(" · ")
                :[feeN>0?`${feeN.toLocaleString()}원`:"",(feeN>0&&newAc.payDay)?`매월 ${newAc.payDay}일`:"",(!feeN&&newAc.account)?"계좌 등록됨":""].filter(Boolean).join(" · ");
              const tSum=newAc.teacher||newAc.phone||newAc.address||"";
              const mSum=(newAc.memo||"").split("\n")[0];
              /* 학원 등록월 — 비어 있으면 저장할 때 이번 달로 들어간다 (2026-12-08) */
              const ymText=(v)=>`${v.slice(0,4)}년 ${Number(v.slice(5,7))}월`;
              const enSum0=/^\d{4}-\d{2}$/.test(newAc.enrolledMonth||"")?ymText(newAc.enrolledMonth):`이번 달 (${TODAY.slice(0,4)}년 ${Number(TODAY.slice(5,7))}월)`;
              const enSum=newAc.endDate?`${enSum0} · ${Number(newAc.endDate.slice(5,7))}/${Number(newAc.endDate.slice(8,10))} 종료`:enSum0;
              const enVal=/^\d{4}-\d{2}$/.test(newAc.enrolledMonth||"")?newAc.enrolledMonth:TODAY.slice(0,7);
              const enY=Number(enVal.slice(0,4)), enM=Number(enVal.slice(5,7)), thisY=Number(TODAY.slice(0,4));
              const enYears=[]; for(let y=thisY;y>=Math.min(2018,enY);y--) enYears.push(y);
              const setEn=(y,m)=>setNewAc(p=>({...p,enrolledMonth:`${y}-${String(m).padStart(2,"0")}`}));
              const ic=(n)=><span style={{color:AC_LBL,display:"flex"}}><CareIcon name={n} size={15}/></span>;
              /* 접힌 '추가 정보'에서 보일 줄 — 적힌 내용이 있거나 지금 펼쳐 둔 줄.
                 등록월은 새 학원에 이번 달이 기본으로 들어가 있어 '직접 바꿨거나 저장돼 있던 값'일 때만 적힌 것으로 본다 */
              const enFilled=/^\d{4}-\d{2}$/.test(newAc.enrolledMonth||"")&&(editTarget!==null||newAc.enrolledMonth!==TODAY.slice(0,7));
              const acVis={sup:!!supSum||acSecSup, shuttle:!!shSum||acSecShuttle, fee:!!feeSum||acSecFee, info:!!tSum||acSecInfo,
                enrolled:enFilled||acSecEnrolled, memo:!!mSum||acSecMemo};
              const showRow=(k)=>acMoreOpen||acVis[k];
              const firstRow=["sup","shuttle","fee","info","enrolled","memo"].find(showRow);
              return (
            <div style={{marginTop:4}}>
              {/* [사용자 확정 2026-12-08] '추가 정보 (선택)'은 처음에 접어 둔다 — 눌러야 여섯 줄이 다 나온다.
                  접혀 있어도 이미 적힌 줄(요약이 있는 줄)과 지금 펼쳐 둔 줄은 그대로 보인다. */}
              <button type="button" onClick={()=>setAcMoreOpen(v=>!v)} aria-expanded={acMoreOpen}
                style={{width:"100%",display:"flex",alignItems:"center",gap:6,margin:0,padding:"16px 2px 4px",borderTop:`1px solid ${AC_LINE}`,
                  borderLeft:"none",borderRight:"none",borderBottom:"none",background:"none",cursor:"pointer",fontFamily:"inherit",textAlign:"left",
                  fontSize:FS.body,fontWeight:FW.semi,color:AC_LBL}}>
                <span style={{flexShrink:0}}>추가 정보 <span style={{fontWeight:FW.normal,color:AC_HELP}}>(선택)</span></span>
                <span style={{flex:1,minWidth:0,textAlign:"right",fontSize:FS.sub,fontWeight:FW.normal,color:AC_HELP,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                  {acMoreOpen?"접기":Object.values(acVis).some(Boolean)?"전체 보기":"준비물 · 셔틀 · 학원비 등"}
                </span>
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"
                  style={{flexShrink:0,transform:acMoreOpen?"rotate(180deg)":"none",transition:"transform .18s ease"}}>
                  <path d="M6 9l6 6 6-6" fill="none" stroke="#9AA0AE" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <AcAccordion hidden={!showRow("sup")} first={firstRow==="sup"} icon={ic("bag")} title="준비물" summary={supSum} open={acSecSup} onToggle={()=>setAcSecSup(v=>!v)}>
            {/* ── 준비물 ── (2026-12-07 추가 정보 첫 줄로 옮김) [사용자 확정 2026-11-21]
                '항상' 버튼을 켜고 추가 → 항상 챙길 준비물 / 끄고 추가 → 그 날짜(홈에서 보던 날) 준비물.
                둘 다 '수정 완료'를 눌러야 저장된다. */}
            {(()=>{
              const supD=acSupDateFor(newAc);
              const dLabel=supD===TODAY?"오늘":supD===addDays(TODAY,1)?"내일":`${Number(supD.slice(5,7))}/${Number(supD.slice(8,10))}`;
              const dMD=`${Number(supD.slice(5,7))}/${Number(supD.slice(8,10))}(${["일","월","화","수","목","금","토"][new Date(supD.replace(/-/g,"/")).getDay()]})`;
              const dFull=dLabel===dMD.split("(")[0]?dMD:`${dLabel} ${dMD}`;
              const chipS=(always)=>({fontSize:FS.cardTitle,padding:"5px 10px",borderRadius:RAD.lg,
                background:always?`${th.main}18`:`${C.orange}14`,color:always?th.main:mixBlack(C.orange,0.15),
                display:"flex",alignItems:"center",gap:5,fontWeight:FW.semi});
              const xBtn=(on)=>({background:"none",border:"none",color:"inherit",cursor:"pointer",fontSize:14,padding:0,opacity:0.8});
              const base=newAc.baseSupplies||[];
              return (
                <div>
                  {(base.length>0||acDaySup.length>0)?(
                    <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:8}}>
                      {base.map((x,i)=>(
                        <span key={`b${i}`} style={chipS(true)}>
                          <span style={{fontSize:10.5,fontWeight:900,padding:"1px 6px",borderRadius:8,background:th.main,color:"#fff"}}>반복</span>
                          {x}<button aria-label={`${x} 빼기`} onClick={()=>setNewAc(p=>({...p,baseSupplies:p.baseSupplies.filter((_,j)=>j!==i)}))} style={xBtn()}>✕</button>
                        </span>
                      ))}
                      {acDaySup.map((x,i)=>(
                        <span key={`d${i}`} style={chipS(false)}>
                          <span style={{fontSize:10.5,fontWeight:900,opacity:0.8}}>{dLabel}</span>
                          {x}<button aria-label={`${x} 빼기`} onClick={()=>setAcDaySup(p=>p.filter((_,j)=>j!==i))} style={xBtn()}>✕</button>
                        </span>
                      ))}
                    </div>
                  ):(
                    <p style={{fontSize:FS.sub,color:AC_HELP,margin:"0 0 8px"}}>매일 챙겨야 할 준비물이 있다면 입력해주세요</p>
                  )}
                  {/* [사용자 요청 2026-12-27] [수업마다]/[이번만] 버튼은 뺐다 — 학원 창의 준비물은 늘 '수업마다'(창을 열 때 acSupAlways=true) */}
                  <div style={{display:"flex",gap:6}}>
                    <input value={supplyInput} onChange={e=>setSupplyInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addAcSupply()}
                      placeholder={acSupAlways?"수업마다 챙길 준비물 입력":`${dLabel} 준비물 입력`} style={{...acInp,flex:1,width:"auto",minWidth:0,fontSize:FS.title}}/>
                    <button onClick={addAcSupply} style={{padding:"0 15px",borderRadius:RAD.sm,border:"none",background:th.main,color:"#fff",fontWeight:FW.normal,fontSize:FS.cardTitle,cursor:"pointer",flexShrink:0}}>추가</button>
                  </div>
                  {/* [사용자 확정 2026-12-07] 두 줄 설명 → 한 줄. '이번만'이면 어느 날 수업인지 날짜까지 */}
                  <p style={{fontSize:FS.tag,color:acSupAlways?AC_HELP:mixBlack(C.orange,0.15),fontWeight:FW.semi,margin:"6px 0 0",lineHeight:1.5,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
                    {acSupAlways?"수업이 있는 날마다 챙길 준비물로 추가돼요":`${dFull} 수업에만 챙길 준비물로 추가돼요`}
                  </p>
                </div>
              );
            })()}
              </AcAccordion>
              <AcAccordion hidden={!showRow("shuttle")} first={firstRow==="shuttle"} icon={ic("shuttle")} title="셔틀버스" summary={shSum} open={acSecShuttle} onToggle={()=>setAcSecShuttle(v=>!v)}>
              {/* [사용자 확정 2026-08-17] 한 줄 자유 메모 → '장소 · 시간' 두 칸.
                  저장은 여전히 shuttleInfo 한 줄이라 기존 학원 데이터가 그대로 살아 있다. */}
              {/* [사용자 확정 2026-12-07 보충] 셔틀 시간도 위 '시작 시간'과 같은 시간 선택기·같은 크기(두 칸 반반, 높이 48)로 */}
              {/* [사용자 확정 2026-12-07] 요일별 셔틀을 켜면 기본 탑승 칸은 숨긴다 — 두 겹으로 보여 헷갈렸다.
                  값은 지우지 않는다: 요일별을 끄면 다시 보이고 그대로 쓰인다. */}
              {/* [사용자 요청 2026-12-09] 장소는 한 칸(위 한 줄 전체), 시각은 출발·도착 두 칸 */}
              {!newAc.useCustomShuttle&&(<>
              <div style={{marginBottom:10,minWidth:0}}><label style={acLbl}>장소</label>
                <input value={parseShuttle(newAc.shuttleInfo||"").place} placeholder="예: 아파트 정문"
                  onChange={e=>setBaseShuttle({place:e.target.value})}
                  style={{...acInp,display:"block",width:"100%",minWidth:0,height:48,marginBottom:0}}/></div>
              <div style={{display:"flex",gap:10,marginBottom:12,minWidth:0}}>
                <div style={{flex:1,minWidth:0}}><label style={acLbl}>출발 시간</label>
                  <TimeField value={parseShuttle(newAc.shuttleInfo||"").time}
                    onChange={e=>setBaseShuttle({time:e.target.value})}
                    hint="시간 선택" hintLeft={15} hintColor={AC_PH} boxStyle={{width:"100%"}}
                    style={{...acInp,display:"block",minWidth:0,height:48,marginBottom:0,WebkitAppearance:"none",appearance:"none",textAlign:"left"}}/></div>
                <div style={{flex:1,minWidth:0}}><label style={acLbl}>도착 시간</label>
                  <TimeField value={newAc.shuttleArrive||""}
                    onChange={e=>setBaseShuttle({arrive:e.target.value})}
                    hint="시간 선택" hintLeft={15} hintColor={AC_PH} boxStyle={{width:"100%"}}
                    style={{...acInp,display:"block",minWidth:0,height:48,marginBottom:0,WebkitAppearance:"none",appearance:"none",textAlign:"left"}}/></div>
              </div>
              </>)}
              <button type="button" onClick={()=>{
                /* [사용자 확정 2026-08-17] 요일별로 켤 때 빈 칸이 아니라 위에 적은 기본
                   장소·시간을 미리 채워 준다 — 요일별 수업시간과 같은 방식으로,
                   엄마는 다른 요일만 고치면 된다. 이미 적어 둔 값은 덮어쓰지 않는다. */
                setNewAc(p=>{
                  if(p.useCustomShuttle) return {...p,useCustomShuttle:false};
                  const base=parseShuttle(p.shuttleInfo||"");
                  const existing=p.shuttleSchedules||[];
                  const shuttleSchedules=(p.days||[]).map(day=>{
                    const ex=existing.find(s=>s.day===day)||{};
                    return {day,time:ex.time||base.time,place:ex.place||base.place,arrive:ex.arrive||p.shuttleArrive||"",memo:ex.memo||""};
                  });
                  return {...p,useCustomShuttle:true,shuttleSchedules};
                });
              }} style={{width:"100%",height:42,boxSizing:"border-box",padding:"0 16px",borderRadius:RAD.sm,border:`${newAc.useCustomShuttle?1.5:1}px solid ${newAc.useCustomShuttle?th.main:AC_LINE}`,background:newAc.useCustomShuttle?`${th.main}10`:"#fff",color:newAc.useCustomShuttle?th.main:AC_LBL,fontSize:FS.cardTitle,fontWeight:FW.normal,cursor:"pointer",marginBottom:newAc.useCustomShuttle?10:0,display:"flex",alignItems:"center",justifyContent:"center",gap:6,fontFamily:"inherit"}}>
                {/* 켜진 상태는 예전의 ✓ 자리에 같은 뜻의 선 아이콘을 둔다 */}
                <CareIcon name={newAc.useCustomShuttle?"check":"shuttle"} size={14}/>
                {newAc.useCustomShuttle?"요일별 셔틀 설정 중":"요일별 셔틀 정보가 달라요"}
              </button>

              {/* [사용자 확정 2026-08-17] 요일마다 카드를 세우고 메모까지 세 칸을 두니
                  위 '요일별 수업시간'과 딴 화면처럼 보였다 → 그쪽과 같은 모양으로 맞춘다.
                  요일 한 줄 = [요일][장소][시각], 감싸는 연한 테마색 상자, 같은 글자·여백.
                  메모 칸은 사용자 요청으로 뺀다 (이미 적어 둔 메모는 지우지 않고 그대로 둔다 —
                  학원 카드에서는 예전처럼 시각·장소 뒤에 이어 보인다). */}
              {newAc.useCustomShuttle&&(
                <div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:0}}>
                {/* (2026-12-07) 회색 본문 상자 안이라 감싸는 상자는 빼고 요일 줄만 흰색으로 — 시각 칸 폭을 확보 */}
                  {/* 요일별 셔틀도 늘 월화수목금토일 순으로 */}
                  {[...(newAc.days||[])].sort((a,b)=>DAYS.indexOf(a)-DAYS.indexOf(b)).map(day=>{
                    /* 요일을 나중에 추가하면 항목이 없다 → 기본 장소·시간을 미리 보여 준다
                       (칸을 고치는 순간 setShuttleDay 가 그 값 그대로 항목을 만든다). */
                    const base=parseShuttle(newAc.shuttleInfo||"");
                    const shuttle=(newAc.shuttleSchedules||[]).find(s=>s.day===day)||{time:base.time,place:base.place,arrive:newAc.shuttleArrive||""};
                    const tfSt={...acInp,minWidth:0,fontSize:FS.body,padding:"7px 8px",height:34,boxSizing:"border-box",WebkitAppearance:"none",appearance:"none",textAlign:"left"};
                    /* [사용자 요청 2026-12-09] 요일 한 칸 = 윗줄 [요일][장소], 아랫줄 [출발][도착] */
                    return (
                      <div key={day} style={{display:"flex",flexDirection:"column",gap:6,background:"#fff",border:`1.5px solid ${DAY_COLORS[day]}40`,borderRadius:RAD.sm,padding:"8px 10px"}}>
                        <div style={{display:"flex",alignItems:"center",gap:8}}>
                          <span style={{width:28,fontSize:FS.title,fontWeight:FW.normal,color:DAY_COLORS[day],flexShrink:0}}>{day}</span>
                          <input value={shuttle.place||""} placeholder="장소"
                            onChange={e=>setShuttleDay(day,{place:e.target.value})}
                            style={{...acInp,flex:1,width:"auto",minWidth:0,fontSize:FS.body,padding:"7px 10px",height:34,boxSizing:"border-box",marginBottom:0}}/>
                        </div>
                        <div style={{display:"flex",alignItems:"center",gap:6}}>
                          <span style={{fontSize:FS.tag,fontWeight:FW.normal,color:AC_HELP,flexShrink:0}}>출발</span>
                          <TimeField value={shuttle.time||""}
                            onChange={e=>setShuttleDay(day,{time:e.target.value})}
                            hint="출발" hintLeft={11} hintColor={AC_PH} boxStyle={{flex:1,minWidth:0}} style={tfSt}/>
                          <span style={{fontSize:FS.tag,fontWeight:FW.normal,color:AC_HELP,flexShrink:0}}>도착</span>
                          <TimeField value={shuttle.arrive||""}
                            onChange={e=>setShuttleDay(day,{arrive:e.target.value})}
                            hint="도착" hintLeft={11} hintColor={AC_PH} boxStyle={{flex:1,minWidth:0}} style={tfSt}/>
                        </div>
                      </div>
                    );
                  })}
                  {(newAc.days||[]).length===0&&<p style={{fontSize:FS.body,color:AC_HELP,margin:0,textAlign:"center"}}>위에서 요일을 먼저 선택해주세요</p>}
                </div>
              )}
              </AcAccordion>
              <AcAccordion hidden={!showRow("fee")} first={firstRow==="fee"} icon={ic("fee")} title="학원비 · 납부일 · 계좌" summary={feeSum} open={acSecFee} onToggle={()=>setAcSecFee(v=>!v)}>
              {/* [사용자 요청 2026-12-30] 학원비 계산 방식 — 매달 같은 금액 / 수업 횟수로 / 매달 달라요 */}
              {(()=>{ const ft=feeTypeOf(newAc); return (
                <div role="radiogroup" aria-label="학원비 계산 방식" style={{display:"flex",gap:6,marginBottom:12}}>
                  {FEE_TYPES.map(t=>{ const on=ft===t.key; return (
                    <button key={t.key} type="button" role="radio" aria-checked={on} onClick={()=>setNewAc(p=>({...p,feeType:t.key}))} className="jelly-tap"
                      style={{flex:1,minWidth:0,padding:"9px 2px",borderRadius:10,fontFamily:"inherit",cursor:"pointer",fontSize:"12.6px",fontWeight:on?600:500,whiteSpace:"nowrap",
                        border:`1.5px solid ${on?th.main:C.border}`,background:on?`${th.main}12`:"#fff",color:on?th.main:"#5F6672"}}>{t.label}</button>
                  ); })}
                </div>
              ); })()}
              <div style={{display:"flex",gap:10,marginBottom:12}}>
                {/* [사용자 확정 2026-08-10] 150000 보다 150,000 이 읽기 쉽다 — 치는 동안에도 콤마를 찍는다.
                    숫자 키패드는 inputMode 로 그대로 뜬다. */}
                {feeTypeOf(newAc)==="month"&&<div style={{flex:1,minWidth:0}}><label style={acSubLbl}><CareIcon name="fee" size={14}/>월 학원비(원)</label>
                  <input inputMode="numeric" value={Number(newAc.fee||0)>0?Number(newAc.fee).toLocaleString():""}
                    onChange={e=>{ const n=Number(String(e.target.value).replace(/[^0-9]/g,"")); setNewAc(p=>({...p,fee:Number.isNaN(n)?0:n})); }}
                    placeholder="예: 150,000" style={{...acInp,fontSize:FS.title,padding:"10px 12px",marginBottom:0}}/></div>}
                {feeTypeOf(newAc)==="class"&&<div style={{flex:1,minWidth:0}}><label style={acSubLbl}><CareIcon name="fee" size={14}/>1회 수업료(원)</label>
                  <input inputMode="numeric" value={Number(newAc.feePerClass||0)>0?Number(newAc.feePerClass).toLocaleString():""}
                    onChange={e=>{ const n=Number(String(e.target.value).replace(/[^0-9]/g,"")); setNewAc(p=>({...p,feePerClass:Number.isNaN(n)?0:n})); }}
                    placeholder="예: 25,000" style={{...acInp,fontSize:FS.title,padding:"10px 12px",marginBottom:0}}/></div>}
                <div style={{flex:1,minWidth:0}}><label style={acSubLbl}><CareIcon name="calendar" size={14}/>납부일</label>
                  <div style={{position:"relative"}}>
                    <input inputMode="numeric" value={newAc.payDay===""?"":String(newAc.payDay)}
                      onFocus={e=>e.target.select&&e.target.select()}
                      onChange={e=>{ const v=String(e.target.value).replace(/[^0-9]/g,""); setNewAc(p=>({...p,payDay:v===""?"":Math.min(31,Number(v))})); }}
                      style={{...acInp,fontSize:FS.title,padding:"10px 46px 10px 12px",marginBottom:0}}/>
                    <span style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",fontSize:FS.sub,fontWeight:FW.normal,color:AC_HELP,pointerEvents:"none"}}>일</span>
                  </div>
                  <p style={{margin:"4px 0 0",fontSize:FS.tag,fontWeight:FW.normal,color:AC_HELP}}>매월 {newAc.payDay||1}일</p>
                </div>
                {feeTypeOf(newAc)==="vary"&&<div style={{flex:1,minWidth:0}}/>}
              </div>
              {/* 방식별 안내 한 줄 */}
              {feeTypeOf(newAc)==="class"&&(()=>{ const [yy,mm]=TODAY.split("-").map(Number); const cnt=countClassesInMonth(newAc,yy,mm), r=Number(newAc.feePerClass||0), ds=classDaysOf(newAc);
                return <div style={{margin:"-2px 0 12px",padding:"9px 11px",borderRadius:10,background:`${th.main}0D`,fontSize:FS.tag,color:"#4B5160",lineHeight:1.5}}>
                  {/* [사용자 요청 2026-12-30] 어느 요일 기준인지 먼저 — '휴일 빼고 전부 센다'로 읽히지 않게 */}
                  {!ds.length?<>위 <b style={{color:C.text}}>수업 요일</b>을 고르면 그 요일만 세서 학원비를 계산해 드려요.</>
                    :<><b style={{color:C.text}}>{ds.join("·")} (주 {ds.length}회) 수업 기준</b>{r>0?<> → {mm}월 {cnt}회 × {r.toLocaleString()}원 = <b style={{color:C.text}}>{(cnt*r).toLocaleString()}원</b></>:<> · 1회 수업료를 넣으면 달마다 계산해 드려요</>}</>}
                  <br/><span style={{color:AC_HELP}}>수업 요일만 세고, 방학·휴원 날은 빼요. 결석 차감은 납부할 때 금액을 고쳐 주세요.</span></div>; })()}
              {feeTypeOf(newAc)==="vary"&&<div style={{margin:"-2px 0 12px",padding:"9px 11px",borderRadius:10,background:`${th.main}0D`,fontSize:FS.tag,color:"#4B5160",lineHeight:1.5}}>
                금액은 매달 <b style={{color:C.text}}>학원비 탭</b>에서 그달 안내받은 대로 넣어요.<br/><span style={{color:AC_HELP}}>과외·센터처럼 달마다 금액이 다른 곳에 맞아요.</span></div>}
              {/* [사용자 확정 2026-08-10] 이체할 때마다 문자를 찾아 헤매지 않게 계좌를 여기 적어 둔다.
                  선택 입력이고, 적어 두면 학원 카드에서 눌러 복사할 수 있다. */}
              <label style={acSubLbl}><CareIcon name="bank" size={14}/>입금 계좌 <span style={{...hintSpan,color:AC_HELP,opacity:1}}>(선택)</span></label>
              <input value={newAc.account||""} onChange={e=>setNewAc(p=>({...p,account:e.target.value}))}
                placeholder="예: 국민 123456-01-234567 (홍길동)" style={{...acInp,fontSize:FS.title,padding:"10px 12px",marginBottom:0}}/>
              </AcAccordion>
              <AcAccordion hidden={!showRow("info")} first={firstRow==="info"} icon={ic("teacher")} title="선생님 · 연락처 · 주소" summary={tSum} open={acSecInfo} onToggle={()=>setAcSecInfo(v=>!v)}>
              <label style={acSubLbl}><CareIcon name="teacher" size={14}/>담당 선생님</label>
              <input value={newAc.teacher} onChange={e=>setNewAc(p=>({...p,teacher:e.target.value}))} placeholder="예: 김민준 선생님" style={{...acInp,fontSize:FS.title,padding:"10px 12px",marginBottom:12}}/>
              <label style={acSubLbl}><CareIcon name="phone" size={14}/>연락처</label>
              <div style={{display:"flex",gap:8,marginBottom:12}}>
                <input value={newAc.phone} onChange={e=>setNewAc(p=>({...p,phone:e.target.value}))}
                  placeholder="예: 010-1234-5678" style={{...acInp,flex:1,width:"auto",fontSize:FS.title,padding:"10px 12px",marginBottom:0}}/>
                <button type="button" onClick={pickTeacherContact} style={acSideBtn}>
                  <CareIcon name="contacts" size={14}/>주소록
                </button>
              </div>
              <label style={acSubLbl}><CareIcon name="pin" size={14}/>주소</label>
              <div style={{display:"flex",gap:8,marginBottom:0}}>
                <input value={newAc.address} onChange={e=>setNewAc(p=>({...p,address:e.target.value}))}
                  placeholder="예: 서울시 강남구" style={{...acInp,flex:1,width:"auto",fontSize:FS.title,padding:"10px 12px",marginBottom:0}}/>
                <button type="button" onClick={openNaverMapSearch} style={acSideBtn}>
                  <CareIcon name="search" size={14}/>지도검색
                </button>
              </div>
              </AcAccordion>
              <AcAccordion hidden={!showRow("enrolled")} first={firstRow==="enrolled"} icon={ic("calendar")} title="학원 등록월 · 종료일" summary={enSum} open={acSecEnrolled} onToggle={()=>setAcSecEnrolled(v=>!v)}>
              {/* 모바일 웹뷰에서 <input type="month"> 가 안 뜨는 기기가 있어 연·월 select 두 개로 받는다 */}
              <div style={{display:"flex",gap:8}}>
                <select aria-label="등록 연도" value={enY} onChange={e=>setEn(e.target.value,enM)}
                  style={{...acInp,flex:1,width:"auto",fontSize:FS.title,padding:"10px 12px",marginBottom:0,background:"#fff"}}>
                  {enYears.map(y=><option key={y} value={y}>{y}년</option>)}
                </select>
                <select aria-label="등록 월" value={enM} onChange={e=>setEn(enY,e.target.value)}
                  style={{...acInp,flex:1,width:"auto",fontSize:FS.title,padding:"10px 12px",marginBottom:0,background:"#fff"}}>
                  {Array.from({length:12},(_,i)=>i+1).map(m=><option key={m} value={m}>{m}월</option>)}
                </select>
              </div>
              <p style={{margin:"6px 0 0",fontSize:FS.tag,fontWeight:FW.normal,color:AC_HELP}}>비워 두면 이번 달로 저장돼요</p>
              {/* [사용자 요청 2026-12-31] 수업 종료일 — 방학특강처럼 끝나는 날이 정해진 학원. 그다음 날부터 일정에서 빠진다 */}
              <label style={{...acSubLbl,marginTop:14}}><CareIcon name="calendar" size={14}/>수업 종료일 <span style={{...hintSpan,color:AC_HELP,opacity:1}}>(선택)</span></label>
              <div style={{display:"flex",gap:8}}>
                <input type="date" value={newAc.endDate||""} onChange={e=>setNewAc(p=>({...p,endDate:e.target.value}))}
                  style={{...acInp,flex:1,width:"auto",fontSize:FS.title,padding:"10px 12px",marginBottom:0,background:"#fff"}}/>
                {newAc.endDate&&<button type="button" onClick={()=>setNewAc(p=>({...p,endDate:""}))} style={acSideBtn}>지우기</button>}
              </div>
              <p style={{margin:"6px 0 0",fontSize:FS.tag,fontWeight:FW.normal,color:AC_HELP}}>{newAc.endDate?`${Number(newAc.endDate.slice(5,7))}월 ${Number(newAc.endDate.slice(8,10))}일 수업까지 나오고, 다음 날부터 일정에서 빠져요`:"방학특강처럼 끝나는 날이 있으면 넣어 주세요"}</p>
              </AcAccordion>
              <AcAccordion hidden={!showRow("memo")} first={firstRow==="memo"} icon={ic("memo")} title="비고" summary={mSum} open={acSecMemo} onToggle={()=>setAcSecMemo(v=>!v)}>
              <textarea value={newAc.memo} onChange={e=>setNewAc(p=>({...p,memo:e.target.value}))} placeholder="특이사항, 레벨, 기타 안내 등" style={{...acInp,fontSize:FS.title,padding:"10px 12px",minHeight:70,resize:"none",marginBottom:0}}/>
              </AcAccordion>
            </div>
              );
            })()}
            {/* [사용자 확정 2026-12-03 A2] 한 번 누르면 결석·준비물·숙제·반복 미션·방학까지 바로 지워졌다 →
                한 번 더 묻는다 (비밀번호는 받지 않는다 — 사용자 확정) */}
            {editTarget!==null&&!confirmDelAc&&(
              <button onClick={()=>setConfirmDelAc(true)} style={{width:"100%",marginTop:16,height:42,boxSizing:"border-box",padding:"0 16px",borderRadius:RAD.md,border:`1px solid ${C.red}35`,background:"#fff",color:C.red,fontSize:FS.cardTitle,fontWeight:FW.normal,cursor:"pointer",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
                <CareIcon name="trash" size={14}/>이 학원 삭제
              </button>
            )}
            {editTarget!==null&&confirmDelAc&&(
              <div role="alertdialog" style={{marginTop:16,background:`${C.red}0A`,border:`1px solid ${C.red}35`,borderRadius:RAD.md,padding:"12px 13px"}}>
                <p style={{margin:"0 0 4px",fontSize:FS.body,fontWeight:FW.bold,color:C.text}}>{(()=>{ const nm=(curAc.find(a=>a.id===editTarget)||{}).name||"이 학원"; return `'${nm}'${eulJosa(nm)} 삭제할까요?`; })()}</p>
                <p style={{margin:"0 0 10px",fontSize:FS.sub,fontWeight:FW.normal,color:AC_HELP,lineHeight:1.5}}>결석·준비물·숙제·반복 미션·방학 기록도 함께 지워지고 되돌릴 수 없어요.</p>
                <div style={{display:"flex",gap:8}}>
                  <button onClick={()=>setConfirmDelAc(false)} className="jelly-tap" style={{flex:1,padding:"10px 0",borderRadius:RAD.sm,border:`1px solid ${C.border}`,background:"#fff",color:C.sub,fontSize:FS.body,fontWeight:FW.semi,cursor:"pointer",fontFamily:"inherit"}}>취소</button>
                  <button onClick={()=>deleteAcademy(editTarget)} className="jelly-tap" style={{flex:1,padding:"10px 0",borderRadius:RAD.sm,border:"none",background:C.red,color:"#fff",fontSize:FS.body,fontWeight:FW.bold,cursor:"pointer",fontFamily:"inherit"}}>삭제</button>
                </div>
              </div>
            )}
            </div>
            {/* 아래 고정 — 스크롤과 상관없이 늘 보인다.
                필수(종류·요일)가 안 채워졌으면 눌러도 되지만 회색으로 눕혀 상태를 알린다. */}
            {(()=>{
              const kindOk=!!(newAc.kind&&(newAc.kindLabel||getAcademyKind(newAc.kind)?.label));
              const dayOk=newAc.useCustomSchedule?(newAc.schedules||[]).length>0:(newAc.days||[]).length>0;
              const ready=kindOk&&dayOk;
              return (
                <div style={{flexShrink:0,display:"flex",gap:9,padding:"12px 20px calc(16px + env(safe-area-inset-bottom))",borderTop:`1px solid ${C.border}`,background:"#fff"}}>
                  <button onClick={()=>setShowAddAcModal(false)} className="jelly-tap"
                    style={{flexShrink:0,padding:"14px 18px",borderRadius:RAD.md,border:`1px solid ${C.border}`,background:"#fff",color:C.sub,fontSize:FS.cardTitle,fontWeight:FW.semi,cursor:"pointer",fontFamily:"inherit"}}>취소</button>
                  <div style={{flex:1,position:"relative",display:"flex"}}>
                  {/* [사용자 확정 2026-12-08] 첫 가이드 마지막 칸 — 저장 단추를 테두리로 짚는다 */}
                  {acGuideStep==="save"&&(
                    <span style={{position:"absolute",top:-15,right:12,zIndex:1,padding:"3px 10px",borderRadius:999,background:th.main,color:"#fff",
                      fontSize:FS.tag,fontWeight:FW.bold,whiteSpace:"nowrap",boxShadow:`0 2px 8px ${th.main}55`}}>④ 다 됐어요! 눌러서 저장해요</span>
                  )}
                  <button onClick={()=>saveAcademy()} className="jelly-tap"
                    style={{flex:1,padding:14,borderRadius:RAD.md,border:"none",fontSize:FS.title,fontWeight:FW.bold,cursor:"pointer",fontFamily:"inherit",
                      background:ready?th.grad:AC_OFF,color:ready?"#fff":AC_PH,
                      outline:acGuideStep==="save"?`2.5px solid ${th.main}`:"none",outlineOffset:3,
                      animation:acGuideStep==="save"?"acGuidePulse 1.6s ease-in-out infinite":"none",
                      boxShadow:ready?`0 4px 16px ${th.main}40`:"none"}}>
                    {editTarget?"수정 완료":"학원 저장"}
                  </button>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* ── 학원 상세 모달 ── */}
      {showDetailModal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200,padding:20}} onClick={()=>setShowDetailModal(null)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:20,padding:24,width:"100%",maxWidth:390,boxShadow:"0 20px 60px rgba(0,0,0,0.18)",maxHeight:"88vh",overflowY:"auto"}}>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:18}}>
              <div style={{width:48,height:48,borderRadius:14,background:`${showDetailModal.color}15`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                <div style={{width:20,height:20,borderRadius:"50%",background:showDetailModal.color}}/>
              </div>
              <div style={{flex:1}}>
                <h3 style={{margin:0,fontSize:20,fontWeight:900,color:C.text}}>{showDetailModal.name}</h3>
                <p style={{margin:"3px 0 0",fontSize:17,color:C.sub}}>
                  {showDetailModal.useCustomSchedule
                    ? (showDetailModal.schedules||[]).map(s=>`${s.day} ${s.time}(${s.duration}분)`).join(" / ")
                    : `${(showDetailModal.days||[]).join("·")}요일 · ${showDetailModal.time} · ${showDetailModal.duration}분`}
                </p>
              </div>
            </div>
            {/* [사용자 확정 2026-08-11] 💰 📆 🎒 👩‍🏫 📍 는 기기마다 그림체가 달라
                한 줄씩 색이 튀었다 → 학원 탭·학원비 탭과 같은 선 아이콘으로. */}
            {[["fee",feeTypeOf(showDetailModal)==="month"?"월 학원비":"학원비",feeLabel(showDetailModal)],["calendar","납부일",`매월 ${showDetailModal.payDay}일`],["bag","기본 준비물",(showDetailModal.baseSupplies||[]).join(", ")||"없음"],...(showDetailModal.teacher?[["teacher","선생님",showDetailModal.teacher]]:[]),...(showDetailModal.address?[["pin","주소",showDetailModal.address]]:[])].map(([ic,k,v])=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:`1px solid ${C.border}`}}>
                <span style={{fontSize:17,color:C.sub,flexShrink:0,display:"flex",alignItems:"center",gap:7}}><CareIcon name={ic} size={15}/>{k}</span>
                <span style={{fontSize:17,fontWeight:600,color:C.text,textAlign:"right",maxWidth:"58%",marginLeft:8}}>{v}</span>
              </div>
            ))}
            {showDetailModal.memo&&(
              <div style={{background:`${C.orange}0D`,borderRadius:10,padding:"12px 14px",marginTop:12,border:`1px solid ${C.orange}30`}}>
                <p style={{fontSize:17,color:C.orange,margin:"0 0 4px",fontWeight:600,display:"flex",alignItems:"center",gap:7}}><CareIcon name="memo" size={15}/>비고</p>
                <p style={{fontSize:17,color:C.text,margin:0}}>{showDetailModal.memo}</p>
              </div>
            )}
            {showDetailModal.phone&&(
              <div style={{display:"flex",gap:8,marginTop:16,padding:"14px 0",borderTop:`1px solid ${C.border}`}}>
                <a href={`tel:${showDetailModal.phone}`} style={{flex:1,padding:12,borderRadius:10,background:`${C.green}12`,border:`1px solid ${C.green}30`,color:C.green,fontSize:17,fontWeight:700,textAlign:"center",textDecoration:"none",display:"block"}}>📞 {showDetailModal.phone}</a>
                <button onClick={()=>{ setShowSmsModal(showDetailModal); setShowDetailModal(null); setSmsDraft(""); }} style={{flex:1,padding:12,borderRadius:10,border:`1px solid ${C.purple}44`,background:C.purpleL,color:C.purple,fontSize:17,fontWeight:700,cursor:"pointer"}}>💬 문자 보내기</button>
              </div>
            )}
            <div style={{display:"flex",gap:8,marginTop:showDetailModal.phone?8:16}}>
              <button onClick={()=>openEdit(showDetailModal)} style={{flex:1,padding:12,borderRadius:10,border:`1px solid ${th.main}44`,background:th.light,color:th.main,fontSize:17,fontWeight:700,cursor:"pointer"}}>✏️ 수정</button>
              <button onClick={()=>deleteAcademy(showDetailModal.id)} style={{flex:1,padding:12,borderRadius:10,border:`1px solid ${C.red}44`,background:`${C.red}0D`,color:C.red,fontSize:17,fontWeight:600,cursor:"pointer"}}>🗑 삭제</button>
            </div>
          </div>
        </div>
      )}

      {/* ── 반복 미션 시트 (엄마용 미션탭 → 반복 미션 추가) ── */}
      <RepeatMissionSheet
        open={showRepeatSheet} onClose={()=>setShowRepeatSheet(false)}
        list={getRepeatMissions(childId)} academies={curAc}
        canScore={false} defaultPoint={DEFAULT_HOMEWORK_SCORE}   /* 점수 10점 고정 (사용자 확정 2026-11-23) */
        onAdd={addRepeat} onEdit={editRepeat} onRemove={removeRepeat}
        onQuickAdd={quickAddRepeat} parentRole={PT.role}
        tone={{text:C.text,sub:C.sub,border:C.border,faint:C.faint,main:th.main,grad:th.grad,red:C.red}}/>

      {/* ── 날짜별 숙제/준비물 모달 ── */}
      {/* ── 홈 [준비물 수정] · [미션 수정] — 같은 모양의 시트(DayItemsSheet, 사용자 확정 2026-11-30)
             고친 내용은 그 날짜에만 적용된다. '항상'(학원의 항상 준비물·반복 미션) 원본은 건드리지 않고
             그날 예외로 처리한다 — 준비물은 hiddenBase, 반복 미션은 skipRules (원래 쓰던 방식). */}
      {/* 홈 [메모] 줄 → 메모 관리 팝업 (캘린더와 같은 창, 2026-12-03) */}
      <HomeMemoPopup open={homeMemoOpen&&appMode==="parent"&&tab==="home"} onClose={()=>{ setHomeMemoOpen(false); setHomeMemoAcId(""); }}
        academies={curAc} acKindLabel={acKindLabel} defaultAcademyId={homeMemoAcId}
        date={homeDate} th={th} CT={CT} getAllMemos={()=>limMemos(getAllMemos(childId))}
        onSaveMemo={(d,memo,v)=>saveMemo(childId,d,memo,v)} onDeleteMemo={(d,memo,scope)=>deleteMemo(childId,d,memo,scope)} />
      {/* 미션·준비물 관리 탭의 추가·수정 창 (2026-11-30) */}
      <ManageItemModal item={manageItem} th={th} inp={inp} coinLabel={TM.coin} coinEmoji={TM.coinEmoji} xpEmoji={TM.xpEmoji} xpLabel={`${DEFAULT_HOMEWORK_SCORE}${TM.xpUnit}`}
        academies={manageItem?(manageItem.kind==="mission"?[{id:EXTRA_QUEST_ID,name:"생활 미션",color:th.main},...curAc.map(a=>({id:a.id,name:a.kindLabel||a.name,color:a.color}))]:curAc.map(a=>({id:a.id,name:a.kindLabel||a.name,color:a.color}))):[]}
        onSave={saveManageItem} onDelete={deleteManageItem} onClose={()=>setManageItem(null)} />
      {(daySupplyEdit||dayMissionEdit)&&(()=>{
        const ed=daySupplyEdit||dayMissionEdit, isM=!daySupplyEdit;
        const isLife=String(ed.acId)===String(EXTRA_QUEST_ID);
        const ac=isLife?{id:EXTRA_QUEST_ID,name:"생활 미션",color:th.main,baseSupplies:[]}:curAc.find(a=>String(a.id)===String(ed.acId));
        if(!ac) return null;
        const d=ed.date;
        const short=d===TODAY?"오늘":d===addDays(TODAY,1)?"내일":d===addDays(TODAY,-1)?"어제":`${Number(d.slice(5,7))}/${Number(d.slice(8,10))}`;
        const wd=["일","월","화","수","목","금","토"][new Date(d.replace(/-/g,"/")).getDay()];
        const dateText=`${Number(d.slice(5,7))}/${Number(d.slice(8,10))}(${wd})${short.includes("/")?"":` ${short}`}`;
        const entry=getDailyEntry(childId,ac.id,d);
        const close=()=>{ setDaySupplyEdit(null); setDayMissionEdit(null); };
        let items, onAdd, onEdit, onDelete;
        if(!isM){
          const hidden=entry.hiddenBase||[], day=entry.supplies||[];
          const shownBase=(ac.baseSupplies||[]).filter(x=>!hidden.includes(x));
          items=[...shownBase.map(x=>({key:`b:${x}`,text:x,always:true})),...day.map((x,i)=>({key:`d:${i}:${x}`,text:x,always:false,idx:i}))];
          const has=(v)=>day.includes(v)||shownBase.includes(v);
          /* [사용자 요청 2026-12-17] '언제' — once(그날만, 예전 그대로) · class(학원 가는 날마다) · days(요일) · date(특정 날짜). 나머지는 미션 관리 저장 규칙 그대로 */
          onAdd=(v,when="once",opt={})=>{
            if(when==="class"){
              if(!saveManageItem({row:{src:"new"},text:v,acId:ac.id,sched:"class",days:[],date:TODAY})) return false;
              /* [버그 점검 2026-12-17] 그날만 넣어 둔 같은 이름이 있으면 '항상'으로 올린 셈 — 그날 것은 거둬 두 번 안 보이게 (체크는 '항상' 이름으로 옮긴다) */
              if(day.includes(v)){ const ck=(entry.checkedSupplies||[]); const on=ck.includes("+"+v);
                setDailyEntry(childId,ac.id,d,{...entry,supplies:day.filter(x=>x!==v),checkedSupplies:[...ck.filter(x=>x!=="+"+v),...(on?[v]:[])]}); }
              return true;
            }
            if(when==="days"){ if(!(opt.days||[]).length){ showToast("요일을 골라 주세요"); return false; }
              return saveManageItem({row:{src:"new"},text:v,acId:ac.id,sched:"days",days:opt.days,date:TODAY})?true:false; }
            if(when==="date"){ if(!opt.date){ showToast("날짜를 골라 주세요"); return false; }
              return saveManageItem({row:{src:"new"},text:v,acId:ac.id,sched:"date",date:opt.date,days:[]})?true:false; }
            if(has(v)){ showToast("이미 있는 준비물이에요"); return false; } setDailyEntry(childId,ac.id,d,{...entry,supplies:[...day,v]}); };
          /* [버그 수정 2026-12-03 · B12] 체크 표시(checkedSupplies)는 이름으로 기억한다 — 항상 준비물은 '이름', 그날 준비물은 '+이름'.
             이름을 바꾸면 체크가 풀리고 옛 이름이 남았다 → 바꿀 때 체크도 새 이름으로 옮기고, 지울 때는 함께 덜어낸다. */
          const chk=entry.checkedSupplies||[];
          const ckOf=(it)=>it.always?it.text:"+"+it.text;
          onDelete=(it)=>{ const ck=chk.filter(x=>x!==ckOf(it));
                           if(it.always) setDailyEntry(childId,ac.id,d,{...entry,hiddenBase:[...hidden,it.text],checkedSupplies:ck});
                           else setDailyEntry(childId,ac.id,d,{...entry,supplies:day.filter((_,j)=>j!==it.idx),checkedSupplies:ck}); };
          onEdit=(it,v)=>{ if(has(v)){ showToast("이미 있는 준비물이에요"); return; }
            const wasOn=chk.includes(ckOf(it)); const ck=[...chk.filter(x=>x!==ckOf(it)),...(wasOn?["+"+v]:[])];
            if(it.always) setDailyEntry(childId,ac.id,d,{...entry,hiddenBase:[...hidden,it.text],supplies:[...day,v],checkedSupplies:ck});   // 항상 원본은 두고 그날만 바꿔 보이게
            else setDailyEntry(childId,ac.id,d,{...entry,supplies:day.map((x,j)=>j===it.idx?v:x),checkedSupplies:ck}); };
        } else {
          const list=[...(entry.homeworks||[]).map(x=>({...x,kind:"homework"})),...(entry.todos||[]).map(x=>({...x,kind:"todo"}))];
          items=list.map(x=>({key:`${x.kind}:${x.id}`,text:x.text,always:!!x.ruleId,done:!!x.done,
            ref:{kind:x.kind,academyId:ac.id,date:d,id:x.id,ruleId:x.ruleId,done:!!x.done,coin:x.coin,point:x.point}}));
          /* [사용자 확정 2026-12-03 · B6] 같은 날 같은 이름의 미션은 두 번 넣지 않는다 (준비물과 같은 규칙) */
          const hasM=(v,exceptId)=>list.some(x=>x.id!==exceptId&&String(x.text||"").trim()===String(v).trim());
          onAdd=(v)=>{ if(hasM(v)){ showToast("이미 있는 미션이에요"); return; }
            const it={id:newId(),text:v,done:false,point:DEFAULT_HOMEWORK_SCORE};
            setDailyEntry(childId,ac.id,d,isLife?{...entry,todos:[...(entry.todos||[]),it]}:{...entry,homeworks:[...(entry.homeworks||[]),it]}); };
          onEdit=(it,v)=>{ if(hasM(v,it.ref.id)){ showToast("이미 있는 미션이에요"); return; }
            /* [사용자 확정 2026-12-08] 반복 미션을 홈에서 고치면 '그날만' 바뀐다 — 그날 것은 반복에서 떼어 '이번만' 미션이 되고
               (ruleId 를 빼고 skipRules 에 적어 다시 안 만들어지게), 반복 원본은 [미션 관리] 그대로. 완료·점수·코인은 그대로 둔다. */
            if(it.ref.ruleId){
              const k=questListKey(it.ref);
              const L=(entry[k]||[]).map(x=>{ if(x.id!==it.ref.id) return x; const {ruleId,...rest}=x; return {...rest,text:v}; });
              setDailyEntry(childId,ac.id,d,{...entry,[k]:L,skipRules:[...new Set([...(entry.skipRules||[]),it.ref.ruleId])]});
              showToast(`${short}만 바꿨어요 ✓`); return;
            }
            saveQuestItem(childId,it.ref,{text:v,coin:itemCoin(it.ref)}); };   // 코인은 그대로 — 글자만 (완료·코인 규칙은 기존 함수 그대로)
          onDelete=(it)=>deleteQuestItem(childId,it.ref);                                   // 완료한 미션은 체크를 풀어야 지워진다 · 반복은 그날만 skipRules
        }
        return (
          <DayItemsSheet kind={isM?"mission":"supply"} name={ac.name} color={ac.color} dateText={dateText} dateLabel={short}
            items={items} onAdd={onAdd} onEdit={onEdit} onDelete={onDelete} onClose={close} th={th} inp={inp} minDate={TODAY} />
        );
      })()}
      {showDailyModal&&(()=>{
        const {academyId,date,acName,acColor,baseSupplies,fromMission,acPick,supplyOnly}=showDailyModal;   // supplyOnly: 준비물만 (홈 오늘 학원 카드, 2026-11-22)
        const isExtra=String(academyId)===String(EXTRA_QUEST_ID); // 기타 미션: 숙제·준비물 없이 미션만
        /* [사용자 확정 2026-10-06] '학원별 미션 추가'로 열면 처음엔 학원을 안 고른 상태 — 맨 위 '학원 선택'을 눌러 고른다.
           고르기 전에는 미션 입력 대신 모든 학원의 반복 숙제만 보여 준다(누르면 그 학원에 바로 넣는다). */
        const noAc=!!acPick&&!academyId;
        /* [사용자 확정 2026-08-16] 미션 탭에서 연 팝업에는 '오늘의 준비물'을 빼고 미션만 다룬다 —
           준비물은 홈탭 '준비물·미션 수정'에서 챙긴다. 같은 팝업을 두 곳에서 쓰므로
           연 자리를 fromMission 으로 구분한다. */
        const showSupplies=!isExtra&&!fromMission;
        const entry=getDailyEntry(childId,academyId,date);
        const hw=entry.homeworks||[], sup=entry.supplies||[], todos=entry.todos||[];
        const upd=(ne)=>{ dailyDirtyRef.current=true; setDailyEntry(childId,academyId,date,ne); };
        const isParent=(appMode==="parent");   // 엄마용: 수정 가능 + 완료 체크 비활성
        const isParentEdit=rewardUnlocked;      // 보상탭(PIN) 통과: 삭제·점수수정 허용
        const canCheck=(!isParent)||isParentEdit; // 체크 가능: 아이용 또는 보상탭 통과한 엄마 (엄마 홈탭은 체크 불가)
        const addHw=()=>{ const v=dailyHwInput.trim(); if(!v) return; const pt=isParentEdit?Number(dailyHwPoint||DEFAULT_HOMEWORK_SCORE):DEFAULT_HOMEWORK_SCORE; upd({...entry,homeworks:[...hw,{id:newId(),text:v,done:false,point:pt}]}); setDailyHwInput(""); };
        const addSup=()=>{ const v=dailySupInput.trim(); if(!v) return; upd({...entry,supplies:[...sup,v]}); setDailySupInput(""); };
        const addTodo=()=>{ const v=dailyTodoInput.trim(); if(!v) return; const pt=isParentEdit?Number(dailyTodoPoint||DEFAULT_HOMEWORK_SCORE):DEFAULT_HOMEWORK_SCORE; upd({...entry,todos:[...todos,{id:newId(),text:v,done:false,point:pt}]}); setDailyTodoInput(""); };
        /* [사용자 확정 2026-09-26] 반복 미션 칩 — 저장해 둔 미션을 눌러 이 자리에 바로 넣는다.
           · 넣을 곳은 지금 열려 있는 팝업(학원 또는 생활·일반)과 날짜다
           · 생활·일반(isExtra)은 숙제 칸이 없으므로 숙제로 저장한 것도 할 일로 들어간다
           · 점수는 저장된 값을 그대로 쓴다 — 만들 때 이미 엄마 권한으로 정한 값이다 */
        const pickRepeat=(item)=>{
          const r=applyRepeatToEntry(entry,{...item,point:DEFAULT_HOMEWORK_SCORE},{id:newId(),isExtra});
          if(!r.ok){ showToast("이미 오늘 미션에 있어요"); return; }
          /* [사용자 확정 2026-11-23] 점수 10점 고정 — 예전 반복 미션의 점수는 코인으로만 이어 준다 */
          const oldPt=Number(item.point)||DEFAULT_HOMEWORK_SCORE;
          if(oldPt!==DEFAULT_HOMEWORK_SCORE){ const k=r.kind==="hw"?"homeworks":"todos"; const L=r.next[k]||[]; const last=L[L.length-1]; if(last) r.next={...r.next,[k]:[...L.slice(0,-1),{...last,coin:questCoin(oldPt)}]}; }
          upd(r.next);
          showToast(`${item.text} 추가! ${r.kind==="hw"?"📘":"✅"}`);
        };
        /* [사용자 확정 2026-11-23] 점수는 미션당 10점 고정 — ✎ 에서는 글자와 코인만 고친다.
           editingDailyPoint 칸(이름은 예전 그대로)에 이제 코인 값을 담는다. */
        const startEditItem=(kind,id,text,item)=>{ setEditingDailyItem({kind,id}); setEditingDailyText(text); setEditingDailyPoint(String(itemCoin(item||{}))); };
        const saveEditItem=()=>{
          if(!editingDailyItem) return;
          const v=editingDailyText.trim(); if(!v){ showToast("미션 내용을 입력해 주세요"); return; }
          const sameL=editingDailyItem.kind==="hw"?hw:todos;
          if(sameL.some(x=>x.id!==editingDailyItem.id&&x.text===v)){ showToast("이미 있는 미션이에요"); return; }
          if(isParentEdit&&parseMissionCoin(editingDailyPoint,0)==null){ showToast(coinRangeMsg()); return; }
          // 엄마 권한(isParentEdit)일 때만 코인 수정 반영. 이미 완료한 미션은 코인을 안 바꾼다 —
          // 받은 코인과 체크를 풀 때 돌려받는 코인이 어긋나지 않게.
          let blocked=false;
          const applyCoin=(x)=>{
            if(!isParentEdit) return x;
            const raw=String(editingDailyPoint).trim(); if(raw==="") return x;
            const c=parseMissionCoin(raw,0);
            if(c===itemCoin(x)) return x;
            if(x.done){ blocked=true; return x; }
            return {...x,coin:c};
          };
          if(editingDailyItem.kind==="hw") upd({...entry,homeworks:hw.map(x=>x.id===editingDailyItem.id?applyCoin({...x,text:v}):x)});
          else upd({...entry,todos:todos.map(x=>x.id===editingDailyItem.id?applyCoin({...x,text:v}):x)});
          if(blocked) showToast(`완료한 미션은 ${TM.coin}을 바꿀 수 없어요`);
          setEditingDailyItem(null); setEditingDailyText(""); setEditingDailyPoint("");
        };
        /* [사용자 확정 2026-11-23] ✕ 를 빼고, ✎ 를 눌렀을 때 '저장' 아래 '삭제'로 지운다.
           반복 규칙에서 온 미션이면 그날만 다시 생기지 않게 skipRules 에 넣는다(예전 ✕ 와 같은 동작). */
        const deleteEditItem=()=>{
          if(!editingDailyItem) return;
          const {kind,id}=editingDailyItem;
          const L=kind==="hw"?hw:todos; const x=L.find(i=>i.id===id); if(!x){ setEditingDailyItem(null); return; }
          if(x.done){ showToast("완료한 미션은 체크를 풀고 지워 주세요"); return; }
          const skip=x.ruleId?{skipRules:[...(entry.skipRules||[]),x.ruleId]}:{};
          upd(kind==="hw"?{...entry,homeworks:hw.filter(i=>i.id!==id),...skip}:{...entry,todos:todos.filter(i=>i.id!==id),...skip});
          setEditingDailyItem(null); setEditingDailyText(""); setEditingDailyPoint("");
          showToast("미션을 지웠어요");
        };
        return (
          <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.5)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:300}} onClick={()=>setShowDailyModal(null)}>
            <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"22px 22px 0 0",padding:"24px 20px 48px",width:"100%",maxWidth:430,maxHeight:"88vh",overflowY:"auto",boxSizing:"border-box"}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:18}}>
                {!noAc&&<div style={{width:14,height:14,borderRadius:"50%",background:acColor}}/>}
                <div style={{flex:1,minWidth:0}}>
                  {/* [사용자 요청 2026-12-11] 아직 학원을 안 골랐으면 제목 자리에 질문 한 줄만 ('학원 선택 ▼' 알약과 아래 질문 줄을 합침).
                      누르면 목록을 접었다 펼 수 있게 버튼으로 둔다 (생김새는 제목) */}
                  {acPick&&noAc?(
                    <button onClick={()=>setDailyAcListOpen(v=>!v)} aria-expanded={dailyAcListOpen}
                      style={{display:"block",padding:0,border:"none",background:"none",cursor:"pointer",fontFamily:"inherit",textAlign:"left",
                        fontWeight:FW.bold,fontSize:FS.modalTitle,color:C.text}}>어느 학원의 숙제인가요?</button>
                  ):null}
                  {/* [사용자 확정 2026-10-06] '학원별 미션 추가'로 열면 제목(학원 이름)을 눌러 학원을 고른다 —
                      고르면 아래 미션이 그 학원 것으로 바뀐다 */}
                  {acPick&&noAc?null:acPick?(
                    <button onClick={()=>setDailyAcListOpen(v=>!v)} aria-expanded={dailyAcListOpen} className="jelly-tap"
                      style={{display:"inline-flex",alignItems:"center",gap:8,maxWidth:"100%",padding:"7px 12px 7px 14px",borderRadius:RAD.pill,
                        border:`1.5px solid ${noAc?th.main:C.border}`,background:noAc?`${th.main}12`:"#fff",cursor:"pointer",fontFamily:"inherit"}}>
                      <span style={{fontWeight:FW.bold,fontSize:FS.modalTitle,color:noAc?mixBlack(th.main,0.32):C.text,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{noAc?"학원 선택":acName}</span>
                      <span aria-hidden style={{flexShrink:0,fontSize:11,color:noAc?mixBlack(th.main,0.32):C.sub,transition:"transform .2s",transform:dailyAcListOpen?"rotate(180deg)":"none"}}>▼</span>
                    </button>
                  ):(
                  <p style={{fontWeight:FW.semi,fontSize:FS.modalTitle,margin:0,color:C.text}}>{acName}</p>
                  )}
                  {/* [사용자 확정 2026-08-11] 날짜가 학원 이름과 같은 17이라 둘 다 제목처럼 읽혔다 →
                      보조 정보이므로 다른 화면의 보조 줄(12~12.5)에 맞춘다. */}
                  <p style={{fontSize:FS.sub,color:C.sub,fontWeight:FW.normal,margin:"2px 0 0"}}>{fmt(date)} {date===TODAY?"(오늘)":""}</p>
                </div>
                <button aria-label="닫기" onClick={()=>setShowDailyModal(null)} style={CLOSE_BTN}>✕</button>
              </div>
              {/* [사용자 확정 2026-12-05] 학원을 아직 안 골랐으면 무엇을 고르는지 한 줄 */}
              {acPick&&dailyAcListOpen&&(
                <div style={{margin:noAc?"0 0 16px":"-8px 0 16px",border:`1px solid ${C.border}`,borderRadius:RAD.md,padding:"2px 12px"}}>
                  {curAc.map((a,i)=>(
                    <button key={a.id} onClick={()=>{
                        setDailyAcListOpen(false); setEditingDailyItem(null);
                        setDailyHwInput(""); setDailyTodoInput("");
                        setShowDailyModal({...showDailyModal,academyId:a.id,acName:a.name,acColor:a.color,baseSupplies:a.baseSupplies||[]});
                      }} className="jelly-tap"
                      style={{display:"flex",alignItems:"center",gap:10,padding:"11px 2px",width:"100%",border:"none",
                        borderTop:i?`1px solid ${C.border}`:"none",background:"transparent",cursor:"pointer",textAlign:"left",fontFamily:"inherit"}}>
                      <span style={{width:9,height:9,borderRadius:"50%",background:a.color,flexShrink:0}}/>
                      <span style={{flex:1,minWidth:0,fontSize:FS.cardTitle,fontWeight:String(a.id)===String(academyId)?FW.bold:FW.normal,
                        color:C.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{a.name}</span>
                      {String(a.id)===String(academyId)
                        ?<span aria-hidden style={{flexShrink:0,color:th.main,fontWeight:900,fontSize:13}}>✓</span>
                        :<span aria-hidden style={{flexShrink:0,color:"#B9B3AD",fontSize:16,fontWeight:700,lineHeight:1}}>›</span>}
                    </button>
                  ))}
                </div>
              )}
              {/* [사용자 확정 2026-08-16] 준비물을 미션보다 위로 올렸다 —
                  학원 갈 때 먼저 챙기는 것이 준비물이라 읽는 순서를 그대로 따른다.
                  (버튼 이름도 '준비물·미션 수정'으로 같이 맞췄다) */}
              {showSupplies&&(()=>{
              const hiddenBase=entry.hiddenBase||[];
              const visibleBase=(baseSupplies||[]).filter(s=>!hiddenBase.includes(s));
              const hideBase=(s)=>upd({...entry,hiddenBase:[...hiddenBase,s]});
              const restoreBase=(s)=>upd({...entry,hiddenBase:hiddenBase.filter(x=>x!==s)});
              return (<>
              <p className="pm-title" style={{fontSize:FS.title,fontWeight:FW.bold,color:C.text,margin:"0 0 10px",display:"flex",alignItems:"center",gap:7}}>
                <span style={{color:acColor,display:"flex"}}><CareIcon name="bag" size={15}/></span>오늘의 준비물
              </p>
              {visibleBase.length===0&&sup.length===0&&<p style={{fontSize:FS.body,fontWeight:FW.normal,color:C.sub,marginBottom:10}}>등록된 준비물이 없어요. 아래에서 추가할 수 있어요.</p>}
              <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:hiddenBase.length>0?8:10}}>
                {visibleBase.map((s,i)=>(
                  /* [사용자 확정 2026-08-11] 꽉 찬 학원색이라 정작 중요한 미션보다 먼저 보였다 →
                     연한 배경 + 진한 글씨로 낮춘다. 그날 추가분과는 앞의 📌 로 구분된다. */
                  /* [사용자 확정 2026-08-11] 긴 이름이 들어오면 줄이 무너졌다 → 최대 폭 + 말줄임.
                     ✕ 는 누르기 쉽게 32px 자리를 준다. 📌 는 태그마다 반복하지 않고 제목에만. */
                  <span key={`base${i}`} style={{maxWidth:"100%",fontSize:FS.body,padding:"5px 4px 5px 12px",borderRadius:RAD.lg,background:mixWhite(acColor,0.86),color:mixBlack(acColor,0.32),display:"flex",alignItems:"center",gap:2,fontWeight:FW.normal,minWidth:0}}>
                    <span style={{minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s}</span>
                    <button onClick={()=>hideBase(s)} aria-label={`${s} 오늘 제외`} className="jelly-tap" style={{flexShrink:0,width:32,height:26,background:"none",border:"none",color:mixBlack(acColor,0.32),opacity:0.65,cursor:"pointer",fontSize:13,padding:0,lineHeight:1,fontFamily:"inherit"}}>✕</button>
                  </span>
                ))}
                {sup.map((s,i)=>(
                  <span key={`day${i}`} style={{maxWidth:"100%",fontSize:FS.body,padding:"5px 4px 5px 12px",borderRadius:RAD.lg,background:`${acColor}15`,color:mixBlack(acColor,0.2),display:"flex",alignItems:"center",gap:2,fontWeight:FW.normal,minWidth:0}}>
                    <span style={{minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s}</span>
                    <button onClick={()=>upd({...entry,supplies:sup.filter((_,j)=>j!==i)})} aria-label={`${s} 지우기`} className="jelly-tap" style={{flexShrink:0,width:32,height:26,background:"none",border:"none",color:mixBlack(acColor,0.2),opacity:0.65,cursor:"pointer",fontSize:13,padding:0,lineHeight:1,fontFamily:"inherit"}}>✕</button>
                  </span>
                ))}
              </div>
              {hiddenBase.length>0&&(
                <div style={{marginBottom:10}}>
                  <p style={{fontSize:FS.body,color:C.sub,margin:"0 0 5px"}}>오늘 제외한 준비물 (눌러서 되돌리기)</p>
                  <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                    {hiddenBase.map((s,i)=>(
                      <button key={`hb${i}`} onClick={()=>restoreBase(s)} style={{fontSize:FS.body,padding:"4px 11px",borderRadius:RAD.lg,background:CT.faint,color:C.sub,border:`1px dashed ${CT.faintB}`,cursor:"pointer",textDecoration:"line-through",fontWeight:FW.normal}}>
                        {s} ↩
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div style={{display:"flex",gap:8,marginBottom:22}}>
                {/* 위 '미션 내용 입력'은 14인데 여기만 15라 같은 창 안에서 크기가 어긋났다 → 14로 통일 */}
                <input value={dailySupInput} onChange={e=>setDailySupInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addSup()} placeholder="준비물 입력" style={{...inp,flex:1,width:"auto",fontSize:FS.cardTitle,padding:"10px 14px"}}/>
                <button onClick={addSup} style={{padding:"0 18px",borderRadius:RAD.sm,border:"none",background:th.grad,color:"#fff",fontWeight:FW.normal,fontSize:FS.body,cursor:"pointer",fontFamily:"inherit"}}>추가</button>
              </div>
              </>);
              })()}
              {/* (뺐음 2026-11-23 사용자 확정) '미션을 추가할 학원을 골라 주세요' 안내 칸 — 학원 선택만 보이게 */}
              {!supplyOnly&&!noAc&&(<>
              {/* [사용자 확정 2026-08-11] '숙제 입력 / 10 / 점 / [숙제]' 줄이 둘로 나뉘어 있어
                  마지막 주황 버튼이 무슨 일을 하는지 한 번 생각해야 했다 →
                  종류를 먼저 고르고, 내용과 보상을 넣고, '＋ 추가'로 끝내는 한 묶음으로 합친다. */}
              {/* [사용자 확정 2026-11-22] 숙제·할 일 구분 없이 한 칸 — 미션 내용 / 보상 N점·코인 N개 [추가] / 반복 설정.
                  학원 창은 숙제(hw)로, 생활 습관 미션 창은 할 일(todo)로 들어간다(저장 형식은 예전 그대로). */}
              {(()=>{
                const val=dailyHwInput, setVal=setDailyHwInput;
                /* [사용자 확정 2026-11-23] 점수는 미션당 10점 고정 — 엄마는 코인만 정한다 */
                const ptN=DEFAULT_HOMEWORK_SCORE;
                const rep=missionRepeat;
                /* 순서: 한 번(기본) · 매일 · 특정 요일 · 특정 날짜 · 학원 가는 날 (사용자 확정 2026-11-22 / 특정 날짜 2026-11-23) */
                /* [사용자 확정 2026-12-05] 등록·수정 창 이름 통일 — 이날만 · 매일 · 매주 요일 선택 · 날짜 선택 · 수업일마다 */
                /* [사용자 요청 2026-12-11] 첫 버튼은 날짜에 맞춰(오늘만 / 12월 10일만), 수업일마다는 두 번째로 */
                const onceLabel=date===TODAY?"오늘만":`${fmtMD(date)}만`;
                const opts=[{k:"once",l:onceLabel},...(isExtra?[]:[{k:"class",l:"수업일마다"}]),{k:"daily",l:"매일"},{k:"days",l:"매주 요일 선택"},{k:"dates",l:"날짜 선택"}];
                /* 특정 날짜 — 고른 날짜마다 그날 미션으로 한 번씩 넣는다(규칙은 만들지 않는다). 오늘 이전은 못 고른다 */
                const pickedDates=[...(rep.dates||[])].sort();
                const dLabel=(d)=>{ const x=new Date(d.replace(/-/g,"/")); return `${x.getMonth()+1}/${x.getDate()}(${"일월화수목금토"[x.getDay()]})`; };
                const coinN=parseMissionCoin(missionCoin,questCoin(ptN));
                const myRules=(missionRules[childId]||[]).filter(r=>String(r.acId)===String(academyId));
                const ruleText=(r)=>r.type==="class"?"학원 가는 날":r.type==="daily"?"매일":r.type==="dates"?"특정 날짜":`${(r.days||[]).join("·")}요일`;
                const addMission=()=>{
                  const v=val.trim(); if(!v){ showToast("미션 내용을 입력해 주세요"); return; }
                  if(coinN==null){ showToast(coinRangeMsg()); return; }
                  if(rep.type==="days"&&!(rep.days||[]).length){ showToast("요일을 골라 주세요"); return; }
                  if(rep.type==="dates"&&!pickedDates.length){ showToast("날짜를 골라 주세요"); return; }
                  /* [사용자 확정 2026-12-04] 같은 미션 중복 금지 — 같은 학원(생활)·같은 내용의 반복 규칙이 있으면 막는다 */
                  const dupRule=rep.type!=="once"&&myRules.find(r=>r.text===v);
                  if(dupRule){ showToast(`이미 같은 반복 미션이 있어요 (${ruleText(dupRule)})`); return; }
                  const curL=isExtra?todos:hw;
                  if(rep.type==="once"){
                    if(curL.some(x=>x.text===v)){ showToast("그날 이미 있는 미션이에요"); return; }
                    /* [사용자 확정 2026-12-04] 그 학원에 안 가는 날엔 넣지 않는다 — 학원 카드에 안 보이는 미션이 된다(준비물과 같은 규칙) */
                    if(!isExtra&&!acGoesOn(childId,academyId,date)){ showToast(`${fmtMD(date)}에는 ${acName||"그 학원"} 수업이 없어요`,2400); return; }
                  }
                  dailyDirtyRef.current=true;
                  const item={id:newId(),text:v,done:false,point:ptN,coin:coinN};
                  if(rep.type==="dates"){
                    /* [사용자 확정 2026-11-24] 특정 날짜도 반복 규칙으로 저장 — 미션 탭 '반복 미션'에 보이고(지난 날짜만 남으면 안 보임),
                       ✎ 로 고치거나 지울 수 있다. 고른 날짜에는 지금 바로 넣는다(그날 이미 같은 미션이 있으면 그날은 건너뜀). */
                    const fresh=pickedDates.filter(d=>{ const e=d===date?entry:getDailyEntry(childId,academyId,d); return !((isExtra?e.todos:e.homeworks)||[]).some(x=>x.text===v); });
                    const rule={id:newId(),acId:academyId,text:v,point:ptN,coin:coinN,type:"dates",days:[],dates:[...pickedDates],start:date};
                    setMissionRules(prev=>({...prev,[childId]:[...(prev[childId]||[]),rule]}));
                    // 같은 미션이 이미 있던 날은 다시 넣지 않도록 그날만 건너뛰기 표시
                    pickedDates.filter(d=>!fresh.includes(d)).forEach(d=>{ const e=d===date?entry:getDailyEntry(childId,academyId,d); const ne={...e,skipRules:[...(e.skipRules||[]),rule.id]}; if(d===date) upd(ne); else setDailyEntry(childId,academyId,d,ne); });
                    materializeRules(childId,fresh,[rule]);
                    showToast(fresh.length?`${fresh.length}일에 미션을 넣었어요 (반복 미션에 저장)`:"이미 그날 미션에 있어요");
                  } else if(rep.type!=="once"){
                    const rule={id:newId(),acId:academyId,text:v,point:ptN,coin:coinN,type:rep.type,days:rep.type==="days"?[...rep.days]:[],start:date};
                    setMissionRules(prev=>({...prev,[childId]:[...(prev[childId]||[]),rule]}));
                    item.ruleId=rule.id;
                    if(ruleHits(childId,rule,date)){
                      /* 그날 이미 같은 미션(한 번짜리)이 있으면 새로 넣지 않고 그것을 이 규칙에 묶는다 */
                      const ex=curL.find(x=>x.text===v);
                      if(!ex) upd(isExtra?{...entry,todos:[...todos,item]}:{...entry,homeworks:[...hw,item]});
                      else if(!ex.ruleId){ const nl=curL.map(x=>x===ex?{...x,ruleId:rule.id}:x); upd(isExtra?{...entry,todos:nl}:{...entry,homeworks:nl}); }
                    }
                    showToast(`반복 미션으로 넣었어요 (${ruleText(rule)})`);
                  } else {
                    upd(isExtra?{...entry,todos:[...todos,item]}:{...entry,homeworks:[...hw,item]});
                    showToast(`${fmtMD(date)}${date===TODAY?"(오늘)":""} 미션에 넣었어요`);
                  }
                  setVal(""); setMissionRepeat({type:"once",days:[],dates:[]}); setMissionCoin(null);
                };
                /* [사용자 요청 2026-12-11] 최근 미션 빠른 불러오기 — 이 아이·이 학원의 지난 기록에서 최근 3개(중복·[테스트] 제외) */
                const recentMissions=(()=>{
                  const pre=`${childId}-${academyId}-`, out=[];
                  const keys=Object.keys(dailyData||{}).filter(k=>k.startsWith(pre)&&/^\d{4}-\d{2}-\d{2}$/.test(k.slice(pre.length))).sort().reverse();
                  for(const k of keys){
                    const e=dailyData[k]||{}; const l=(isExtra?e.todos:e.homeworks)||[];
                    for(let i=l.length-1;i>=0;i--){ const t=String(l[i]?.text||"").trim();
                      if(!t||t.startsWith("[테스트]")||out.includes(t)) continue; out.push(t); if(out.length>=3) return out; }
                  }
                  return out;
                })();
                const chipB=(on)=>({padding:"6px 11px",borderRadius:999,fontFamily:"inherit",fontSize:FS.sub,fontWeight:on?FW.bold:FW.semi,cursor:"pointer",
                  border:`1.5px solid ${on?th.main:"#E5E7EB"}`,background:on?`${th.main}16`:"#fff",color:on?th.main:C.sub});
                return (
                  <div style={{marginBottom:20,background:"#fff",border:"1px solid #E5E7EB",borderRadius:RAD.md,padding:"12px 12px 13px"}}>
                    {/* [사용자 확정 2026-12-05] 미션 내용은 가로 전체 폭 글상자(1~2줄, 길어지면 3줄까지 늘어남),
                        코인은 그 아래 줄에 '보상(코인)' 이름과 함께 — 빠른 선택 버튼은 두지 않는다 */}
                    <textarea value={val} maxLength={MISSION_TEXT_MAX} onChange={e=>setVal(e.target.value)} rows={1}
                      onKeyDown={e=>{ if(e.key==="Enter"&&!e.shiftKey&&!e.nativeEvent.isComposing&&e.keyCode!==229){ e.preventDefault(); addMission(); } }}
                      ref={el=>{ if(!el) return; el.style.height="auto"; const cs=getComputedStyle(el);
                        const lh=parseFloat(cs.lineHeight)||20, extra=parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom)+parseFloat(cs.borderTopWidth)+parseFloat(cs.borderBottomWidth);
                        const min=lh*2+extra, max=lh*3+extra, h=el.scrollHeight+parseFloat(cs.borderTopWidth)+parseFloat(cs.borderBottomWidth);
                        el.style.height=Math.max(min,Math.min(h,max))+"px"; el.style.overflowY=h>max?"auto":"hidden"; }}
                      id="mission-text-input" placeholder="미션 내용 입력" aria-label="미션 내용"
                      style={{...inp,display:"block",width:"100%",boxSizing:"border-box",fontSize:FS.cardTitle,padding:"10px 12px",marginBottom:0,background:"#fff",border:"1px solid #E5E7EB",
                        lineHeight:1.45,resize:"none",fontFamily:"inherit"}}/>
                    {recentMissions.length>0&&(
                      <div style={{marginTop:8,minWidth:0}}>
                        <div style={{fontSize:FS.tag,color:C.sub,marginBottom:4}}>최근 미션</div>
                        <div style={{display:"flex",flexWrap:"wrap",gap:5,minWidth:0}}>
                          {recentMissions.map(t=>(
                            <button key={t} type="button" title={t}
                              onClick={()=>{ setVal(t); setTimeout(()=>{ const el=document.getElementById("mission-text-input"); if(el){ el.focus(); try{ el.setSelectionRange(t.length,t.length); }catch{} } },0); }}
                              style={{flex:"0 1 auto",minWidth:0,maxWidth:"100%",padding:"4px 10px",borderRadius:999,border:"1px solid #E5E7EB",background:"#F9FAFB",
                                color:C.text,fontSize:FS.tag,fontFamily:"inherit",cursor:"pointer",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{t}</button>
                          ))}
                        </div>
                      </div>
                    )}
                    {/* [사용자 요청 2026-12-11] [💎 숫자]  ⭐ 10점 — 미션 탭 수정 창과 같은 모양 (CoinStepper) */}
                    <div style={{marginTop:10}}>
                      <CoinStepper value={missionCoin==null?String(questCoin(ptN)):missionCoin} onChange={setMissionCoin} max={MISSION_COIN_MAX}
                        coinEmoji={TM.coinEmoji} xpEmoji={TM.xpEmoji} xpLabel={`${DEFAULT_HOMEWORK_SCORE}${TM.xpUnit}`} ariaLabel={`보상 ${TM.coin}`}/>
                    </div>
                    {/* 반복 설정 — 고르고 '추가'를 누르면 그 규칙으로 들어간다 */}
                    <p style={{fontSize:FS.sub,fontWeight:FW.bold,color:C.text,margin:"12px 0 6px",display:"flex",alignItems:"center",gap:5}}>
                      <CareIcon name="repeat" size={13}/>반복 설정
                    </p>
                    {/* [사용자 확정 2026-12-05] '특정 날짜'를 누르면 곧바로 휴대폰 달력이 뜬다 (다시 누르면 날짜 하나 더) */}
                    <div data-date-pick="" style={{display:"flex",flexWrap:"wrap",gap:6,position:"relative"}}>
                      {opts.map(o=>(
                        <button key={o.k} onClick={(e)=>{ setMissionRepeat(p=>({type:o.k,days:o.k==="days"?(p.days||[]):[],dates:o.k==="dates"?(p.dates||[]):[]})); if(o.k==="dates") openDatePicker(e.currentTarget); }} aria-pressed={rep.type===o.k} style={chipB(rep.type===o.k)}>{o.l}</button>
                      ))}
                      <input type="date" data-date-pick-input="" min={TODAY} value="" tabIndex={-1} aria-hidden="true"
                        onChange={e=>{ const d=e.target.value; if(!d) return; if(d<TODAY){ showToast("오늘부터 고를 수 있어요"); return; } setMissionRepeat(p=>({...p,type:"dates",dates:(p.dates||[]).includes(d)?p.dates:[...(p.dates||[]),d]})); }}
                        style={HIDDEN_DATE_INPUT}/>
                    </div>
                    {rep.type==="days"&&(
                      <div style={{display:"flex",gap:5,marginTop:8}}>
                        {["월","화","수","목","금","토","일"].map(d=>{ const on=(rep.days||[]).includes(d); return (
                          <button key={d} onClick={()=>setMissionRepeat(p=>({...p,days:on?p.days.filter(x=>x!==d):[...(p.days||[]),d]}))} aria-pressed={on}
                            style={{flex:1,height:32,borderRadius:RAD.sm,fontFamily:"inherit",fontSize:FS.sub,fontWeight:FW.bold,cursor:"pointer",
                              border:`1.5px solid ${on?th.main:"#E5E7EB"}`,background:on?th.main:"#fff",color:on?"#fff":d==="일"?C.red:d==="토"?"#4A7BD8":C.sub}}>{d}</button>
                        ); })}
                      </div>
                    )}
                    {rep.type==="dates"&&(
                      <div style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:6,marginTop:8}}>
                        {pickedDates.map(d=>(
                          <span key={d} style={{display:"inline-flex",alignItems:"center",gap:3,padding:"4px 4px 4px 10px",borderRadius:999,background:th.main,color:"#fff",fontSize:FS.sub,fontWeight:FW.bold}}>
                            {dLabel(d)}
                            <button onClick={()=>setMissionRepeat(p=>({...p,dates:(p.dates||[]).filter(x=>x!==d)}))} aria-label={`${dLabel(d)} 빼기`}
                              style={{border:"none",background:"none",color:"#fff",cursor:"pointer",fontSize:12,padding:"0 5px",fontFamily:"inherit"}}>✕</button>
                          </span>
                        ))}
                        {/* 날짜 고르기 — 휴대폰 달력이 뜬다. 고를 때마다 하나씩 늘어난다 */}
                        <label style={{...chipB(false),position:"relative",display:"inline-flex",alignItems:"center",gap:4,overflow:"hidden"}}>
                          <CareIcon name="calendar" size={13}/>{pickedDates.length?"날짜 추가":"날짜 고르기"}
                          <input type="date" min={TODAY} value="" aria-label={pickedDates.length?"날짜 추가":"날짜 고르기"}
                            onChange={e=>{ const d=e.target.value; if(!d) return; if(d<TODAY){ showToast("오늘부터 고를 수 있어요"); return; } setMissionRepeat(p=>({...p,dates:(p.dates||[]).includes(d)?p.dates:[...(p.dates||[]),d]})); }}
                            style={{position:"absolute",inset:0,opacity:0,cursor:"pointer",width:"100%",height:"100%"}}/>
                        </label>
                      </div>
                    )}
                    {/* 추가 — 반복 설정 아래 오른쪽 끝 (사용자 확정 2026-11-23) */}
                    <div style={{display:"flex",justifyContent:"flex-end",marginTop:12}}>
                      <button onClick={addMission} className="jelly-tap"
                        style={{flexShrink:0,padding:"0 22px",minHeight:CTRL_H,boxSizing:"border-box",borderRadius:RAD.sm,border:"none",background:th.grad,color:"#fff",fontWeight:FW.bold,fontSize:FS.body,cursor:"pointer",fontFamily:"inherit"}}>
                        추가
                      </button>
                    </div>
                    {/* (뺐음 2026-11-23 사용자 확정) '반복 중인 미션' — 미션 탭 '전체 미션'에서 본다 */}
                  </div>
                );
              })()}
              {/* [사용자 확정 2026-08-11] 팝업 안 구역 제목이 창 제목과 같은 17이었다 →
                  다른 화면의 구역 제목(홈 15 · 결석 15.5)에 맞춰 15. */}
              <p className="pm-title" style={{fontSize:FS.title,fontWeight:FW.bold,color:C.text,margin:isParent&&!isParentEdit&&(hw.length>0||todos.length>0)?"0 0 3px":"0 0 10px",display:"flex",alignItems:"center",gap:7}}>
                {/* [사용자 확정 2026-11-23] 입력 칸(추가 버튼까지)이 먼저, 오늘의 미션은 그 아래 */}
                <span style={{color:acColor,display:"flex"}}><CareIcon name="mission" size={15}/></span>오늘의 미션
              </p>
              {/* [사용자 확정 2026-08-11] 홈에서 연 팝업과 미션 탭에서 연 팝업이 똑같이 생겨서
                  '왜 여기선 점수가 안 바뀌지'가 됐다 → 잠긴 쪽에만 어디로 가면 되는지 한 줄 적는다.
                  [사용자 확정 2026-08-16] 미션 탭 자체는 더 이상 잠겨 있지 않다 —
                  삭제·점수 수정을 여는 건 그 안의 '엄마 권한'이므로 안내도 그렇게 바꾼다. */}
              {isParent&&!isParentEdit&&(hw.length>0||todos.length>0)&&(
                <p style={{fontSize:FS.tag,fontWeight:FW.normal,color:C.sub,margin:"0 0 10px"}}>
                  미션 삭제 · {TM.coin} 수정은 {PT.role}권한(비밀번호)을 열면 가능해요
                </p>
              )}
              {hw.length===0&&todos.length===0&&(
                <div style={{background:"#F5F6F8",borderRadius:RAD.md,padding:"14px 14px",marginBottom:12,textAlign:"center"}}>
                  <p style={{fontSize:FS.cardTitle,fontWeight:FW.semi,color:C.text,margin:0}}>등록된 미션이 없어요</p>
                  <p style={{fontSize:FS.sub,fontWeight:FW.normal,color:C.sub,margin:"3px 0 0"}}>위에서 오늘 할 일을 추가할 수 있어요.</p>
                </div>
              )}
              <div style={{display:"flex",flexDirection:"column",gap:7,marginBottom:12}}>
                {hw.map(h=>(
                  <div key={h.id} style={{display:"flex",alignItems:"center",gap:10,padding:"11px 14px",borderRadius:RAD.sm,background:h.done?`${C.green}08`:CT.faint,border:`1.5px solid ${h.done?C.green+"30":CT.faintB}`}}>
                    <button onClick={()=>{ if(canCheck) toggleHomeworkDone(childId,academyId,date,h.id); }} disabled={!canCheck} aria-label={`${h.text} ${h.done?"체크 해제":"체크"}`} style={{width:22,height:22,borderRadius:"50%",border:`2px solid ${h.done?C.green:"#CCC"}`,background:h.done?C.green:"transparent",cursor:canCheck?"pointer":"not-allowed",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:FS.body,color:"#fff",fontWeight:FW.normal,opacity:!canCheck&&!h.done?0.5:1}}>{h.done?"✓":""}</button>
                    {editingDailyItem&&editingDailyItem.kind==="hw"&&editingDailyItem.id===h.id ? (
                      <div style={{flex:1,minWidth:0,display:"flex",flexDirection:"column",gap:6}}>{/* 고치기 — 글자 칸은 한 줄 통째로, 아래에 코인 · 저장/삭제 (사용자 확정 2026-11-23) */}
                        <input value={editingDailyText} autoFocus onChange={e=>setEditingDailyText(e.target.value)} onKeyDown={e=>e.key==="Enter"&&saveEditItem()} style={{...inp,width:"100%",boxSizing:"border-box",fontSize:FS.body,padding:"7px 9px",marginBottom:0}}/>
                        <div style={{display:"flex",alignItems:"flex-start",gap:6}}>
                          {isParentEdit&&(<span style={{display:"flex",alignItems:"center",gap:6}}>
                            <input type="number" value={editingDailyPoint} onChange={e=>setEditingDailyPoint(e.target.value)} onKeyDown={e=>e.key==="Enter"&&saveEditItem()} style={{...inp,width:50,fontSize:FS.body,padding:"6px 4px",textAlign:"center",color:"#2E8FD6",marginBottom:0}} min="0" aria-label={TM.coin}/>
                            <span style={{fontSize:FS.sub,color:C.sub,flexShrink:0}}>{TM.coin}</span>
                          </span>)}
                          <span style={{marginLeft:"auto",display:"flex",flexDirection:"column",gap:5,flexShrink:0}}>
                            <button onClick={saveEditItem} style={{background:th.main,border:"none",color:"#fff",borderRadius:RAD.sm,padding:"6px 14px",fontSize:FS.sub,fontWeight:FW.semi,cursor:"pointer"}}>저장</button>
                            {isParentEdit&&<button onClick={deleteEditItem} style={{background:"#fff",border:`1px solid ${C.red}55`,color:C.red,borderRadius:RAD.sm,padding:"5px 14px",fontSize:FS.sub,fontWeight:FW.semi,cursor:"pointer"}}>삭제</button>}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <>
                        <span style={{flex:1,fontSize:FS.body,color:h.done?C.sub:C.text,textDecoration:h.done?"line-through":"none"}}>{h.ruleId&&<span title="반복 미션" style={{display:"inline-flex",verticalAlign:"-0.12em",marginRight:4,color:th.main}}><CareIcon name="repeat" size={12}/></span>}{h.text}{h.byKid&&<span title="아이가 추가" style={{fontSize:FS.tag,fontWeight:FW.bold,marginLeft:5,color:C.red,background:`${C.red}14`,borderRadius:6,padding:"0 5px",whiteSpace:"nowrap"}}>아이가+</span>}</span>
                        <span style={{display:"flex",flexDirection:"column",alignItems:"stretch",gap:3,flexShrink:0,textAlign:"center"}}>{/* 점수·코인 위아래 (사용자 확정 2026-11-23) */}<span style={{fontSize:11.5,fontWeight:800,padding:"2px 8px",borderRadius:20,background:`${C.orange}14`,color:C.orange}}>+{h.point||DEFAULT_HOMEWORK_SCORE}{TM.xpUnit}</span><span style={{fontSize:11.5,fontWeight:800,padding:"2px 8px",borderRadius:20,background:"#2E8FD614",color:"#2E8FD6"}}>+{itemCoin(h)}{TM.coin}</span></span>
                        <span style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,flexShrink:0}}>{/* ✎ 만 — 삭제는 ✎ 안에서 (사용자 확정 2026-11-23) */}
                        {isParent&&<button onClick={()=>startEditItem("hw",h.id,h.text,h)} aria-label="고치기" style={{background:"none",border:"none",color:C.sub,cursor:"pointer",flexShrink:0,padding:"2px 4px",display:"flex",alignItems:"center"}}><CareIcon name="pencil" size={14}/></button>}</span>
                      </>
                    )}
                  </div>
                ))}
                {todos.map(t=>(
                  <div key={t.id} style={{display:"flex",alignItems:"center",gap:10,padding:"11px 14px",borderRadius:RAD.sm,background:t.done?`${C.green}08`:CT.faint,border:`1.5px solid ${t.done?C.green+"30":CT.faintB}`}}>
                    <button onClick={()=>{ if(canCheck) toggleTodoDone(childId,academyId,date,t.id); }} disabled={!canCheck} aria-label={`${t.text} ${t.done?"체크 해제":"체크"}`} style={{width:22,height:22,borderRadius:"50%",border:`2px solid ${t.done?C.green:"#CCC"}`,background:t.done?C.green:"transparent",cursor:canCheck?"pointer":"not-allowed",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:FS.body,color:"#fff",fontWeight:FW.normal,opacity:!canCheck&&!t.done?0.5:1}}>{t.done?"✓":""}</button>
                    {editingDailyItem&&editingDailyItem.kind==="todo"&&editingDailyItem.id===t.id ? (
                      <div style={{flex:1,minWidth:0,display:"flex",flexDirection:"column",gap:6}}>{/* 고치기 — 글자 칸은 한 줄 통째로, 아래에 코인 · 저장/삭제 (사용자 확정 2026-11-23) */}
                        <input value={editingDailyText} autoFocus onChange={e=>setEditingDailyText(e.target.value)} onKeyDown={e=>e.key==="Enter"&&saveEditItem()} style={{...inp,width:"100%",boxSizing:"border-box",fontSize:FS.body,padding:"7px 9px",marginBottom:0}}/>
                        <div style={{display:"flex",alignItems:"flex-start",gap:6}}>
                          {isParentEdit&&(<span style={{display:"flex",alignItems:"center",gap:6}}>
                            <input type="number" value={editingDailyPoint} onChange={e=>setEditingDailyPoint(e.target.value)} onKeyDown={e=>e.key==="Enter"&&saveEditItem()} style={{...inp,width:50,fontSize:FS.body,padding:"6px 4px",textAlign:"center",color:"#2E8FD6",marginBottom:0}} min="0" aria-label={TM.coin}/>
                            <span style={{fontSize:FS.sub,color:C.sub,flexShrink:0}}>{TM.coin}</span>
                          </span>)}
                          <span style={{marginLeft:"auto",display:"flex",flexDirection:"column",gap:5,flexShrink:0}}>
                            <button onClick={saveEditItem} style={{background:th.main,border:"none",color:"#fff",borderRadius:RAD.sm,padding:"6px 14px",fontSize:FS.sub,fontWeight:FW.semi,cursor:"pointer"}}>저장</button>
                            {isParentEdit&&<button onClick={deleteEditItem} style={{background:"#fff",border:`1px solid ${C.red}55`,color:C.red,borderRadius:RAD.sm,padding:"5px 14px",fontSize:FS.sub,fontWeight:FW.semi,cursor:"pointer"}}>삭제</button>}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <>
                        <span style={{flex:1,fontSize:FS.body,color:t.done?C.sub:C.text,textDecoration:t.done?"line-through":"none"}}>{t.ruleId&&<span title="반복 미션" style={{display:"inline-flex",verticalAlign:"-0.12em",marginRight:4,color:th.main}}><CareIcon name="repeat" size={12}/></span>}{t.text}{t.byKid&&<span title="아이가 추가" style={{fontSize:FS.tag,fontWeight:FW.bold,marginLeft:5,color:C.red,background:`${C.red}14`,borderRadius:6,padding:"0 5px",whiteSpace:"nowrap"}}>아이가+</span>}</span>
                        <span style={{display:"flex",flexDirection:"column",alignItems:"stretch",gap:3,flexShrink:0,textAlign:"center"}}>{/* 점수·코인 위아래 (사용자 확정 2026-11-23) */}<span style={{fontSize:11.5,fontWeight:800,padding:"2px 8px",borderRadius:20,background:`${C.orange}14`,color:C.orange}}>+{t.point||DEFAULT_HOMEWORK_SCORE}{TM.xpUnit}</span><span style={{fontSize:11.5,fontWeight:800,padding:"2px 8px",borderRadius:20,background:"#2E8FD614",color:"#2E8FD6"}}>+{itemCoin(t)}{TM.coin}</span></span>
                        <span style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,flexShrink:0}}>{/* ✎ 만 — 삭제는 ✎ 안에서 (사용자 확정 2026-11-23) */}
                        {isParent&&<button onClick={()=>startEditItem("todo",t.id,t.text,t)} aria-label="고치기" style={{background:"none",border:"none",color:C.sub,cursor:"pointer",flexShrink:0,padding:"2px 4px",display:"flex",alignItems:"center"}}><CareIcon name="pencil" size={14}/></button>}</span>
                      </>
                    )}
                  </div>
                ))}
              </div>
              </>)}
              {/* (뺐음 2026-11-30 사용자 확정) '숙제 즐겨찾기' 목록 — 숙제 즐겨찾기 개념을 앱에서 없앴다 */}
              {/* [사용자 확정 2026-08-11] '＋ 추가'와 '저장하기'가 둘 다 저장처럼 읽혀서
                  버튼 이름을 사실대로 '닫기'로 바꿨다. 그때 같이 붙였던
                  '넣거나 지우면 바로 저장돼요' 안내 줄은 사용자 요청으로 뺀다. */}
              {/* [사용자 확정 2026-11-26] 바꾼 게 없으면 '저장됨'을 띄우지 않는다 */}
              {/* [사용자 요청 2026-12-11] 학원을 고르기 전엔 숨김(✕로 충분), 고른 뒤엔 연한 회색 보조 버튼 */}
              {!(acPick&&noAc)&&<button onClick={()=>{ setShowDailyModal(null); if(dailyDirtyRef.current) showToast(); dailyDirtyRef.current=false; }} className="jelly-tap" style={{width:"100%",padding:15,borderRadius:RAD.md,border:`1px solid ${C.border}`,background:"#F3F4F6",color:C.text,fontSize:FS.cardTitle,fontWeight:FW.bold,cursor:"pointer",fontFamily:"inherit"}}>닫기</button>}
            </div>
          </div>
        );
      })()}

      {/* ── 문자 발송 모달 ── */}
      {showSmsModal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.5)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:300}} onClick={()=>setShowSmsModal(null)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"22px 22px 0 0",padding:"24px 20px 44px",width:"100%",maxWidth:430,maxHeight:"90vh",overflowY:"auto",boxSizing:"border-box"}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:18}}>
              <div style={{width:12,height:12,borderRadius:"50%",background:showSmsModal.color}}/>
              <div style={{flex:1}}>
                <p style={{fontWeight:FW.semi,fontSize:FS.modalTitle,margin:0,color:C.text}}>{showSmsModal.name} 문자 보내기</p>
                {showSmsModal.phone&&<p style={{fontSize:FS.sub,color:C.sub,margin:"2px 0 0"}}>📞 {showSmsModal.phone}</p>}
              </div>
              <button aria-label="닫기" onClick={()=>setShowSmsModal(null)} style={CLOSE_BTN}>✕</button>
            </div>
            {/* [사용자 확정 2026-11-22] 줄 오른쪽 끝에 '템플릿 관리' — 누르면 기타 탭 문자관리와 같은 화면을 팝업으로 */}
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,margin:"0 0 10px"}}>
              <p style={{fontSize:FS.title,color:C.sub,fontWeight:FW.normal,margin:0}}>📋 템플릿 선택</p>
              {/* 알약 대신 학원비 탭 '납부 처리'처럼 밑줄 글자로 (사용자 확정 2026-11-22) */}
              <button onClick={()=>setShowTmplManager(true)}
                style={{flexShrink:0,border:"none",background:"none",padding:"4px 2px",cursor:"pointer",fontFamily:"inherit",fontSize:FS.tag,fontWeight:FW.semi,color:C.sub,textDecoration:"underline",textUnderlineOffset:3}}>
                ⚙️ 문자 관리
              </button>
            </div>
            <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:16}}>
              {templates.map(t=><button key={t.id} onClick={()=>applyTmpl(t,showSmsModal)} style={{padding:"7px 14px",borderRadius:RAD.sm,border:`1px solid ${C.purple}40`,background:C.purpleL,color:C.purple,fontSize:FS.sub,fontWeight:FW.normal,cursor:"pointer"}}>{t.title}</button>)}
            </div>
            {/* [사용자 확정 2026-08-16] 라벨과 입력칸 글씨를 위의 '템플릿 선택'과 같은 크기로.
                lbl·inp 는 학원 추가 등 다른 폼도 함께 쓰는 공용 스타일이라, 여기서만 덮어쓴다. */}
            <label style={{...lbl,fontSize:FS.title}}>✏️ 문자 내용</label>
            <textarea value={smsDraft} onChange={e=>setSmsDraft(e.target.value)} placeholder={"템플릿을 선택하거나\n직접 입력하세요"} style={{...inp,fontSize:FS.title,height:140,resize:"none",marginBottom:16,whiteSpace:"pre-wrap"}}/>
            <div style={{display:"flex",gap:10}}>
              {showSmsModal.phone?(
                <>
                  {/* [2026-12-03 A13] 내용이 비면 빈 문자 앱만 열렸다 → 누르면 안내만 하고 열지 않는다 */}
                  <a href={smsLink(showSmsModal.phone,smsDraft)} aria-disabled={!smsDraft.trim()}
                    onClick={e=>{ if(!smsDraft.trim()){ e.preventDefault(); showToast("문자 내용을 적거나 템플릿을 골라 주세요"); } }}
                    style={{opacity:smsDraft.trim()?1:0.45,flex:2,padding:14,borderRadius:RAD.md,border:"none",background:`linear-gradient(135deg,${C.purple},#9B7FFF)`,color:"#fff",fontSize:FS.cardTitle,fontWeight:FW.normal,textAlign:"center",textDecoration:"none",display:"block",boxShadow:`0 4px 14px ${C.purple}40`}}>📲 문자 앱으로 발송</a>
                  <a href={`tel:${showSmsModal.phone}`} style={{flex:1,padding:14,borderRadius:RAD.md,border:`1.5px solid ${C.green}40`,background:`${C.green}10`,color:C.green,fontSize:FS.cardTitle,fontWeight:FW.normal,textAlign:"center",textDecoration:"none",display:"block"}}>📞 전화</a>
                </>
              ):<p style={{fontSize:FS.body,color:C.red,margin:0}}>⚠️ 연락처가 등록되지 않았어요</p>}
            </div>
          </div>
        </div>
      )}

      {/* ── 템플릿 편집 모달 ── */}
      {showTmplManager&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.5)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:310}} onClick={()=>setShowTmplManager(false)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"22px 22px 0 0",padding:"22px 20px 34px",width:"100%",maxWidth:430,margin:"0 auto",maxHeight:"calc(var(--am-vh, 100vh) * 0.88)",overflowY:"auto",boxSizing:"border-box"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
              <p style={{margin:0,fontSize:FS.modalTitle,fontWeight:FW.bold,color:C.text}}>💬 문자 관리</p>
              <button onClick={()=>setShowTmplManager(false)} aria-label="닫기" style={CLOSE_BTN}>✕</button>
            </div>
            <SmsTemplateList templates={templates} th={th} CT={CT} hideLabel
              onNew={()=>{ setShowTmplEdit("new"); setEditTmpl({title:"",body:""}); }}
              onEdit={(t)=>{ setShowTmplEdit(t.id); setEditTmpl({title:t.title,body:t.body}); }}
              onDelete={(id)=>{ setTemplates(p=>p.filter(t=>t.id!==id)); showToast("삭제됨"); }}/>
          </div>
        </div>
      )}
      {showTmplEdit&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.5)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:320}} onClick={()=>setShowTmplEdit(null)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"22px 22px 0 0",padding:"24px 20px 48px",width:"100%",maxWidth:430,boxSizing:"border-box"}}>
            <h3 style={{margin:"0 0 20px",fontSize:17,fontWeight:800,color:C.text}}>{showTmplEdit==="new"?"새 템플릿 추가":"템플릿 수정"}</h3>
            <label style={lbl}>템플릿 제목</label>
            <input value={editTmpl.title} onChange={e=>setEditTmpl(p=>({...p,title:e.target.value}))} placeholder="예: 결석 안내" style={{...inp,marginBottom:16}}/>
            <label style={lbl}>문자 내용</label>
            <textarea value={editTmpl.body} onChange={e=>setEditTmpl(p=>({...p,body:e.target.value}))} placeholder={"자동 입력 항목: {아이이름}, {학원명}, {날짜}, {시간}"} style={{...inp,height:140,resize:"none",marginBottom:22}}/>
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>setShowTmplEdit(null)} style={{flex:1,padding:14,borderRadius:14,border:`1px solid ${C.border}`,background:CT.faint,color:C.sub,fontSize:17,cursor:"pointer"}}>취소</button>
              <button onClick={saveTmpl} style={{flex:2,padding:14,borderRadius:14,border:"none",background:th.grad,color:"#fff",fontSize:17,fontWeight:700,cursor:"pointer"}}>저장</button>
            </div>
          </div>
        </div>
      )}

      {/* ── 결석 추가 모달 ── */}
      {showAbsModal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(20,20,40,0.5)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:200}} onClick={()=>setShowAbsModal(false)}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#fff",borderRadius:"22px 22px 0 0",padding:"24px 20px 48px",width:"100%",maxWidth:430,boxSizing:"border-box"}}>
            {/* [사용자 확정 2026-08-10] 닫기 ✕ 가 없어 빠져나갈 방법이 안 보였다 */}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,marginBottom:18}}>
              <div style={{minWidth:0}}>
                <h3 style={{margin:0,fontSize:17,fontWeight:900,color:C.text}}>결석·보충 등록</h3>
                <p style={{margin:"3px 0 0",fontSize:12,fontWeight:600,color:C.sub,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{`${curChild?.name}의 결석과 보충 일정을 기록해요`}</p>
              </div>
              <button onClick={()=>setShowAbsModal(false)} aria-label="닫기" className="jelly-tap"
                style={CLOSE_BTN}>✕</button>
            </div>
            {/* [사용자 요청 2026-12-09] 학원이 정해진 채로 열면 선택칸 대신 학원 배지만, 아니면 선택칸 */}
            {absAcLock&&newAbs.academyId?(()=>{
              const ac=curAc.find(a=>String(a.id)===String(newAbs.academyId));
              return ac?(
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,marginBottom:14}}>
                  <span style={{display:"inline-flex",alignItems:"center",gap:6,padding:"5px 11px",borderRadius:999,background:`${ac.color}14`,border:`1px solid ${ac.color}33`,
                    fontSize:FS.body,fontWeight:FW.bold,color:C.text,maxWidth:"100%",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>
                    <span aria-hidden style={{width:8,height:8,borderRadius:"50%",background:ac.color,flexShrink:0}}/>{acKindLabel(ac)}
                  </span>
                  {absCancelBtn()}
                </div>
              ):null;
            })():(<>
              <label style={lbl}>학원 선택</label>
              <select value={newAbs.academyId} onChange={e=>{ setNewAbs(p=>({...p,academyId:e.target.value})); setMakeupLinkId(""); }} style={{...inp,marginBottom:14}}>
                <option value="">학원을 선택하세요</option>
                {curAc.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
              {absCancelBtn()&&<div style={{display:"flex",justifyContent:"flex-end",marginTop:-6,marginBottom:12}}>{absCancelBtn()}</div>}
            </>)}
            {/* [결석 | 보충] 탭 */}
            <div role="tablist" style={{display:"flex",background:CT.faint,borderRadius:12,padding:3,marginBottom:16}}>
              {[{mk:false,l:"결석"},{mk:true,l:"보충"}].map(t=>{ const on=absMakeupMode===t.mk; return (
                <button key={t.l} role="tab" aria-selected={on} onClick={()=>{ if(!on) absSwitchTab(t.mk); }}
                  style={{flex:1,border:"none",cursor:"pointer",borderRadius:10,padding:"8px 0",fontFamily:"inherit",fontSize:FS.body,
                    ...(on?{fontWeight:FW.bold,background:"#fff",color:th.main,boxShadow:"0 1px 4px rgba(90,70,60,0.14)"}:{fontWeight:FW.normal,background:"transparent",color:C.sub})}}>{t.l}</button>
              ); })}
            </div>
            {(()=>{
              const opt0={fontWeight:600,opacity:0.7};
              const pill=(on,txt,go,key)=>(
                <button key={key||txt} onClick={go} aria-pressed={on}
                  style={{padding:"7px 12px",borderRadius:999,cursor:"pointer",fontFamily:"inherit",fontSize:FS.sub,whiteSpace:"nowrap",
                    border:`1.5px solid ${on?th.main:C.border}`,background:on?`${th.main}14`:"#fff",color:on?th.main:C.sub,fontWeight:on?FW.bold:FW.semi}}>{txt}</button>);
              /* 비어 있을 수 있는 날짜 칸 — 날짜 칸은 placeholder 를 못 써서 위에 안내 글자를 얹는다 (2026-11-26 방식) */
              const optDate=(val,set,ph,aria,mb)=>(
                <div style={{position:"relative",marginBottom:mb}}>
                  <input type="date" value={val} onChange={e=>set(e.target.value)} className={val?undefined:"abs-date-empty"} aria-label={aria} style={{...inp,marginBottom:0}}/>
                  {!val&&<span className="abs-date-ph" aria-hidden="true" style={{position:"absolute",left:15,top:"50%",transform:"translateY(-50%)",pointerEvents:"none",color:"#B4BAC6",fontSize:FS.cardTitle,fontFamily:"inherit"}}>{ph}</span>}
                </div>);
              const timeRow=(mb)=>(<>
                <label style={lbl}>보충 시간 <span style={opt0}>(선택)</span></label>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:mb,minWidth:0}}>
                  <input type="time" value={newAbs.makeupStart||""} onChange={e=>setNewAbs(p=>({...p,makeupStart:e.target.value}))} aria-label="보충 시작 시간" style={{...inp,flex:1,width:0,minWidth:0,marginBottom:0}}/>
                  <span style={{flexShrink:0,color:C.sub,fontSize:14,fontWeight:800}}>~</span>
                  <input type="time" value={newAbs.makeupEnd||""} onChange={e=>setNewAbs(p=>({...p,makeupEnd:e.target.value}))} aria-label="보충 종료 시간" style={{...inp,flex:1,width:0,minWidth:0,marginBottom:0}}/>
                </div>
                {OverlapNote({msgs:mkOverlapMsgs(),mb})}
              </>);
              const css=<style>{`.abs-date-empty:not(:focus)::-webkit-datetime-edit{color:transparent}.abs-date-empty:focus+.abs-date-ph{display:none}`}</style>;
              if(!absMakeupMode) return (<>
                {css}
                <label style={lbl}>결석일</label>
                <input type="date" value={newAbs.date} onChange={e=>setNewAbs(p=>({...p,date:e.target.value}))} aria-label="결석일" style={{...inp,marginBottom:14}}/>
                <label style={lbl}>보충일</label>
                <div style={{display:"flex",gap:6,marginBottom:absMkPick==="date"?10:14}}>
                  {pill(absMkPick==="none","미정",()=>{ setAbsMkPick("none"); setNewAbs(p=>({...p,makeupDate:"",makeupStart:"",makeupEnd:""})); })}
                  {pill(absMkPick==="date","날짜 고르기",()=>{
                    setAbsMkPick("date");
                    /* [사용자 요청 2026-12-09] 누르면 바로 달력 — 칸이 그려진 뒤 날짜 고르기 창을 연다 (탭 직후라 브라우저가 허용) */
                    /* [버그 수정 2026-12-12] 아이폰은 탭 직후가 아니면(setTimeout) 달력을 막는다 — 아이폰은 펼쳐진 날짜 칸을 한 번 더 누른다 */
                    if(!IS_IOS) setTimeout(()=>{ const el=document.querySelector('input[aria-label="보충 날짜"]'); if(!el) return;
                      try{ if(el.showPicker){ el.showPicker(); return; } }catch(e){}
                      el.focus(); el.click(); },30);
                  })}
                </div>
                {absMkPick==="date"&&(<>
                  {optDate(newAbs.makeupDate,(v)=>setNewAbs(p=>({...p,makeupDate:v})),"보충 날짜 선택","보충 날짜",newAbs.makeupDate?14:14)}
                  {newAbs.makeupDate&&timeRow(14)}
                </>)}
                <label style={lbl}>결석 사유 <span style={opt0}>(선택)</span></label>
                <input value={newAbs.reason} onChange={e=>setNewAbs(p=>({...p,reason:e.target.value}))} placeholder="예: 감기, 가족 행사" style={{...inp,marginBottom:24}}/>
                <button onClick={saveAbsTab} style={{width:"100%",padding:15,borderRadius:14,border:"none",background:th.grad,color:"#fff",fontSize:17,fontWeight:700,cursor:"pointer"}}>결석 저장</button>
              </>);
              const cand=newAbs.academyId?makeupCand(newAbs.academyId,newAbs.makeupDate):[];
              const linkOn=makeupLinkValid(), manual=makeupLinkId==="__manual";
              const dLbl=(ds)=>{ const d=parseLocal(ds); return `${d.getMonth()+1}/${d.getDate()}(${"일월화수목금토"[d.getDay()]}) 결석분`; };
              return (<>
                {css}
                <label style={lbl}>보충 날짜</label>
                <input type="date" value={newAbs.makeupDate} onChange={e=>setNewAbs(p=>({...p,makeupDate:e.target.value}))} aria-label="보충 날짜" style={{...inp,marginBottom:14}}/>
                {timeRow(14)}
                <label style={lbl}>연결할 결석일 <span style={opt0}>(선택)</span></label>
                {cand.length>0?(<>
                  <div style={{display:"flex",flexWrap:"wrap",gap:6,marginBottom:manual?10:24}}>
                    {pill(!linkOn&&!manual,"없음(단독 보충)",()=>{ setMakeupLinkId(""); setNewAbs(p=>({...p,date:""})); })}
                    {/* [사용자 요청 2026-12-09] 칩이 많아지지 않게 그 과목 최근 결석 2개까지만 (cand 는 최근순) */}
                    {cand.filter((x,i)=>i<2||(linkOn&&String(makeupLinkId)===String(x.id))).map(x=>pill(linkOn&&String(makeupLinkId)===String(x.id),dLbl(x.date),()=>{ setMakeupLinkId(String(x.id)); setNewAbs(p=>({...p,date:""})); },String(x.id)))}
                    {pill(manual,"직접 날짜 입력",()=>setMakeupLinkId("__manual"))}
                  </div>
                  {manual&&optDate(newAbs.date,(v)=>setNewAbs(p=>({...p,date:v})),"결석일 선택","결석일",24)}
                </>):optDate(newAbs.date,(v)=>setNewAbs(p=>({...p,date:v})),"결석일 (선택)","결석일",24)}
                <button onClick={saveAbsTab} style={{width:"100%",padding:15,borderRadius:14,border:"none",background:th.grad,color:"#fff",fontSize:17,fontWeight:700,cursor:"pointer"}}>보충 저장</button>
              </>);
            })()}
          </div>
        </div>
      )}
    </div>
  );
}

