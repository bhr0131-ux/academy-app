import { useState, useEffect, useRef } from "react";
import { C, CAMP_SHEET } from "../data/tokens.js";
import AvatarViewer from "./AvatarViewer.jsx";
import useDragScroll from "./useDragScroll.js";
import EmojiIcon, { EmojiText } from "./EmojiIcon.jsx";
import {
  AVATAR_RARITY, SHOP_TABS, getItemsByTab, getSlot, itemLabel, itemEmoji, getAvatarItem,
  isGrowthGear, getGrowthGearLevel,
  dressUpEmoji,
} from "../data/avatarEquipment.js";

/* 탭 목록·순서는 데이터(SHOP_TABS)에서만 관리한다 — 배경·효과는 거기서 이미 빠져
   있고, '옷'처럼 여러 슬롯을 한 탭으로 묶는 것도 거기서 정한다. */

/* 상점 강조색 — 헤더를 아이템 상점과 같은 초록으로 맞춘 뒤(2026-09-26) 안쪽만 보라로
   남아 있어서 한 화면에 두 계열이 섞였다. 상점 전체를 초록 한 계열로 쓴다. */
const G = {
  deep:  "#4C9450",
  main:  "linear-gradient(135deg, #7CB86A, #4C9450)",
  text:  "#3D7A42",
  soft:  "#EAF4E6",
  line:  "#CFE4C8",
};

/* 카드 그림 — item.thumb 이 있으면 그림, 없거나 로드 실패면 기존 이모지로 폴백.
   [2026-10-04 사용자 확정] 모든 그림을 같은 상자(BOX_W×BOX) 안에 비율대로 맞춘다 — 전에는 높이만
   고정해서 가로로 넓은 모자 그림이 칸을 밀어내 모자 목록만 칸 크기가 달랐다. */
/* [2026-08-20] 남녀 그림이 다른 아이템(사파리 옷)이 생겨서 thumbGirl 을 본다 —
   남아에게 여아 블라우스 그림을 보여 주면 무슨 옷인지 헷갈린다. */
function ItemThumb({ item, gender }) {
  /* [버그 수정 2026-12-12] '그림 실패'는 그 그림(주소)에만 붙인다 — 같은 칸에 다른 그림이 오면 다시 시도 */
  const [failedSrc, setFailedSrc] = useState(null);
  const BOX = 52;
  const BOX_W = 72;
  const thumbSrc = (gender === "girl" && item.thumbGirl) || item.thumb;
  const failed = !!thumbSrc && failedSrc === thumbSrc;
  const setFailed = () => setFailedSrc(thumbSrc);
  if (thumbSrc && !failed) {
    return (
      <div style={{ width: BOX_W, maxWidth: "100%", height: BOX, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img
          src={"/" + thumbSrc.replace(/^\/+/, "")}
          alt={itemLabel(item, gender)}
          onError={() => setFailed(true)}
          draggable={false}
          style={{ width: "100%", height: "100%", objectFit: "contain", pointerEvents: "none" }}
        />
      </div>
    );
  }
  return <div style={{ height: BOX, fontSize: 32, lineHeight: `${BOX}px` }}>{itemEmoji(item, gender)}</div>;
}

/* ── 무대 크기 ─────────────────────────────────────────────────────────
   남는 자리를 재서 그만큼 채우되 **위아래로 묶어 둔다** (사용자 확정 2026-09-26).
   처음엔 안 묶었더니 탭마다 아바타가 230 ↔ 386 으로 널뛰어서, 옷 탭에서는
   무늬를 못 알아볼 만큼 작고 모자 탭에서는 배경만 커졌다. 탭을 바꿀 때마다
   그 아래 목록 위치도 크게 흔들렸다.

     MIN = BASE        옷 탭(상품이 많은 쪽)에서도 이 아래로는 안 내려간다.
     MAX = BASE × 1.25 상품이 없다시피 해도 기본보다 25%까지만 커진다.

   BASE 는 화면 크기에서만 정한다 — **상품 개수와 무관해야** 탭을 옮겨도
   기준이 안 흔들린다. */
const STAGE_MAX_RATIO = 1.25;
const stageBounds = () => {
  if (typeof window === "undefined") return { min: 200, max: 250 };
  const modalW = Math.min(460, window.innerWidth - 20);   // 모달 실제 폭
  const base = Math.round(Math.max(170, Math.min(modalW - 44, window.innerHeight * 0.29, 268)));
  return { min: base, max: Math.round(base * STAGE_MAX_RATIO) };
};

/* active — 모달이 닫혀 있는 동안은 트리 자체가 없어서(open=false → null) 잴 게 없다.
   열릴 때 다시 재도록 의존성에 넣는다. 안 그러면 처음 재기에 실패한 기본값이
   그대로 굳어 무대가 안 커진다. */
const useStageSize = (active) => {
  const ref = useRef(null);
  const [bounds, setBounds] = useState(stageBounds);
  const [box, setBox] = useState(0);
  useEffect(() => {
    const onResize = () => setBounds(stageBounds());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      setBox(Math.floor(r.height));
    };
    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [active]);
  /* [사용자 확정 2026-11-18] 탭(모자·옷·신발…)마다 미리보기 크기가 min~max 사이에서 달라 보였다
     → 화면 크기로 정한 한 값(max)으로 고정한다. 탭을 바꿔도 아바타 크기·목록 시작 위치가 그대로다.
     (box 측정은 남겨 둔다 — 다시 '남는 만큼'으로 돌릴 때 이 줄만 되돌리면 된다) */
  /* [버그 수정 2026-11-21] 키가 작은 화면(주소창이 보이는 폰 등)에서 무대를 max 로 박아 두니
     목록(최소 150)·하단 바가 모달 밖으로 밀려 구매 버튼이 잘렸다(사용자 지적).
     무대 칸은 이제 모자라면 줄어들고(flex-shrink), 그림은 '재 본 칸 높이'와 max 중 작은 쪽.
     칸 높이는 탭과 무관하게(목록 최소·하단 바 높이가 늘 같다) 정해지므로 탭을 옮겨도 크기가 그대로다. */
  const size = box > 0 ? Math.max(120, Math.min(bounds.max, box - 8)) : bounds.max;
  return [ref, size, bounds];
};

/* ════════════════════════════════════════════════════════════════════════
   EquipmentShop — 꾸미기 아바타 상점 모달
   ────────────────────────────────────────────────────────────────────────
   [사용자 확정 2026-09-26 전면 개편]
   예전엔 카드마다 '👀 입어보기' 버튼이 있고, 입어본 뒤 그 카드의 버튼이 '구매'로
   바뀌는 구조였다. 카드가 높아져 한 화면에 몇 개 안 들어오고, 살지 말지를 손가락
   아래 작은 버튼에서 정해야 했다. 그래서 **고르는 곳과 정하는 곳을 나눴다.**

     · 카드      = 고르는 곳. 카드 전체가 버튼이고, 누르면 위 무대에서 입어만 본다.
                   안에는 그림·이름·가격(또는 보유 표시)만 남겨 높이를 줄였다.
     · 하단 바   = 정하는 곳. 고른 것 하나의 행동만 나온다
                   ("이 옷 입기" / "💎 350에 구매" / "벗기").
                   코인이 모자란 안내도 여기 한 곳에서만 한다.

   무대(아바타)와 카테고리는 위에 고정하고 목록만 스크롤한다 — 입어본 모습을
   보면서 다음 옷을 고를 수 있어야 한다.

   화면 코드에는 아이템 수치를 하드코딩하지 않는다 — 전부 avatarEquipment.js
   카탈로그에서 map 으로 그린다. (CLAUDE.md 7번 준수)

   props
     open      : boolean
     onClose   : () => void
     coins     : number                   보유 코인
     owned     : string[]                 보유 아이템 id
     equipped  : { [slot]: itemId|null }  장착 상태
     onBuy     : (itemId) => void         구매 요청 (App이 코인검증·저장 처리)
     onToggle  : (itemId) => void         장착/벗기 요청
     onBuyMany : (itemIds) => boolean     입어본 것 한번에 구매 (안 가진 것만 사고 가진 건 입힌다, 2026-11-21)
     coinEmoji : string                   스킨별 코인 그림 (탐험 💎 / 베이커리 🍪)
   ════════════════════════════════════════════════════════════════════════ */

export default function EquipmentShop({
  open, onClose, coins = 0, owned = [], equipped = {}, onBuy, onBuyMany, onToggle, baseCharImg = null, gender = "boy", level = 1,
  /* 코인 이름·그림은 스킨마다 다르다(탐험 💎 코인 / 베이커리 🍪 쿠키) — 여기서 하드코딩하면
     같은 화면에서 카드는 🪙, 안내는 💎 로 갈린다. App 이 TERMS 값을 내려 준다. */
  coinEmoji = "🪙",
  /* [사용자 확정 2026-12-13] 아직 안 본 새 아이템 id — 칸 우측 상단 NEW, 누르면 onSeeItem(id) 로 '봄' 기록 */
  newIds = [], onSeeItem,
}) {
  const newSet = new Set(newIds);
  /* [버그 수정 2026-09-26] 첫 탭을 고정(모자)으로 두었더니 **남아가 상점을 열면 빈 탭**이었다 —
     모자는 지금 여아 전용 3종뿐이라 남아에게는 아무것도 안 보인다.
     성별에 맞는 아이템이 있는 첫 탭에서 시작한다(남아는 상의, 여아는 모자). */
  const firstFilledTab = (g) =>
    (SHOP_TABS.find((t) => getItemsByTab(t.key, g).length > 0) || SHOP_TABS[0]).key;
  const tabsRef = useDragScroll();   // PC 마우스로도 카테고리 줄을 옆으로 넘긴다
  const [activeTab, setActiveTab] = useState(() => firstFilledTab(gender));

  /* 고른 파츠 하나 — 하단 바가 이것 하나의 행동만 보여 준다. */
  const [selectedId, setSelectedId] = useState("");

  /* 입어보기 — 아직 결정하지 않은 상태. { [slot]: itemId }
     슬롯당 하나씩이라 여러 슬롯을 동시에 걸쳐 볼 수 있다(모자+옷 같이 보기).
     실제 장착 상태(equipped)는 건드리지 않고, 무대에만 얹는다. */
  const [preview, setPreview] = useState({});
  const previewEquipped = { ...equipped, ...preview };

  /* 코인이 모자란 채로 구매를 누르면 하단 버튼이 흔들리고 코인 뱃지가 반짝인다 —
     "눌러도 아무 일이 없다"로 보이지 않게. 얼마나 모자란지는 App 의 onBuy 가 띄운다. */
  const [shake, setShake] = useState(0);
  const [coinFlash, setCoinFlash] = useState(0);
  const bumpShort = () => {
    setShake((n) => n + 1); setCoinFlash((n) => n + 1);
  };

  const [stageRef, stage, stageLimit] = useStageSize(open);

  /* 열 때마다 탭을 다시 잡는다 — 아이를 바꾸면 성별이 달라지고, 비어 있는 탭에
     멈춰 있으면 "상점에 아무것도 없다"로 보인다. */
  useEffect(() => {
    if (!open) return;
    setActiveTab((cur) => (getItemsByTab(cur, gender).length > 0 ? cur : firstFilledTab(gender)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, gender]);

  /* 상점을 닫으면 입어보던 것·고른 것을 비운다 — 다음에 열었을 때 남아 있으면 헷갈린다 */
  useEffect(() => { if (!open) { setPreview({}); setSelectedId(""); } }, [open]);

  /* 산 파츠는 App이 바로 장착시키므로 입어보기에서 뺀다 (중복 표시 방지).
     고른 것(selectedId)은 그대로 둔다 — 산 직후 하단 바가 '벗기'로 이어진다. */
  useEffect(() => {
    setPreview((prev) => {
      const next = {};
      let changed = false;
      for (const [slot, id] of Object.entries(prev)) {
        if (owned.includes(id)) { changed = true; continue; }
        next[slot] = id;
      }
      return changed ? next : prev;
    });
  }, [owned]);

  /* 상점을 열면 취급 아이템 그림을 미리 받아 둔다.
     구매 직후 장착할 때 그림이 아직 없어 한 박자 늦게 나타나는 걸 막는다
     (특히 모자는 베이스 머리를 대신하는 그림이라 지연이 그대로 티가 난다). */
  useEffect(() => {
    if (!open) return;
    const seen = new Set();
    for (const t of SHOP_TABS) for (const it of getItemsByTab(t.key, gender)) {
      for (const p of [it.img, it.imgGirl, it.imgFront, it.imgFrontGirl, it.thumb, it.thumbGirl, ...Object.values(it.topVariant || {}).flatMap(v => [v.img, v.imgFront])]) {
        if (!p || seen.has(p)) continue;
        seen.add(p);
        const img = new Image();
        img.src = "/" + p.replace(/^\/+/, "");
      }
    }
  }, [open, gender]);

  if (!open) return null;

  /* 여아 전용·남아 전용 아이템은 그 성별에게만 보인다(데이터의 forGender). */
  const items = getItemsByTab(activeTab, gender);
  /* 슬롯 정보는 **고른 아이템 기준**으로 본다 — '옷' 탭처럼 한 탭이 여러 슬롯을
     담으면 탭에서 슬롯을 끌어오면 안 된다(상의를 골랐는데 하의 규칙을 볼 수 있다). */

  /* 고른 것 — [버그 수정 2026-09-26] 탭을 옮길 때마다 고른 걸 지웠더니,
     옷을 입어보고 → 모자 탭에 갔다가 → 다시 옷 탭으로 오면 **무대에는 그 옷을
     입고 있는데 카드는 아무것도 안 골라져 있고** 하단은 "골라보세요"였다.
     이제 지우지 않고, 고른 게 이 탭에 없으면 **이 탭에서 입어보는 중인 것**을
     따라간다 — 화면에 입고 있는 것과 하단 바가 늘 같은 걸 가리킨다.
     ('옷'처럼 한 탭이 두 슬롯을 담으면 목록에 먼저 오는 슬롯을 따른다) */
  const sel = (selectedId && items.find((it) => it.id === selectedId))
           || items.find((it) => preview[it.slot] === it.id)
           || null;
  const selOwned = !!sel && owned.includes(sel.id);
  const selEquipped = !!sel && equipped[sel.slot] === sel.id;
  const selAfford = !!sel && coins >= sel.price;
  const selNeed = sel ? Math.max(0, sel.price - coins) : 0;
  /* [사용자 확정 2026-11-27] 레벨 성장 장비 — 코인으로 안 팔고 그 레벨에 오르면 선물로 받는다.
     아직 못 받은 것도 입어 보기는 된다(무대에서 미리 보기만). */
  const selGrowthLv = sel && isGrowthGear(sel.id, gender) ? getGrowthGearLevel(sel.id, gender) : null;

  /* 카드를 누르면 = 입어만 본다. 사거나 입는 건 하단 바에서 한 번 더 누른다.
     [사용자 확정 2026-10-01] 미리보기로 입은 카드를 한 번 더 누르면 벗는다 —
     안 사고 '되돌리기'까지 누르러 가지 않아도 그 자리에서 바로 벗을 수 있어야 한다.
     [버그 수정 2026-10-02] 실제로 입은 카드는 다시 눌러도 선택만 돼서, 입어보기처럼
     한 번 더 눌러 벗으려던 아이에게 고장으로 보였다(사용자 지적). 이미 고른 상태에서
     한 번 더 누르면 벗는다 — 처음 누를 때는 선택만 해서 실수로 벗겨지지 않게 한다. */
  const pick = (item) => {
    if (equipped[item.slot] === item.id) {
      if (sel && sel.id === item.id && !item.starter && getSlot(item.slot)?.removable) {
        onToggle && onToggle(item.id);
        return;
      }
      setSelectedId(item.id);
      setPreview((p) => { if (!(item.slot in p)) return p; const n = { ...p }; delete n[item.slot]; return n; });
      return;
    }
    /* 이미 이 아이템을 미리보기로 입은 채라면 — 다시 누른 건 벗겨 달라는 뜻 */
    if (preview[item.slot] === item.id) {
      setPreview((p) => { const n = { ...p }; delete n[item.slot]; return n; });
      setSelectedId((cur) => (cur === item.id ? "" : cur));
      return;
    }
    setSelectedId(item.id);
    setPreview((p) => ({ ...p, [item.slot]: item.id }));
  };

  /* [사용자 확정 2026-11-21] 한번에 구매 — 입어보는 중인 것 중 아직 안 가진 것이 2개 이상이면 나온다.
     이미 가진 건 값을 치르지 않는다(입기만). 코인이 모자라면 꺼 두고 얼마나 모자란지 알려 준다. */
  const tryIds = Object.values(preview).filter(Boolean);
  const bulkItems = tryIds.map(getAvatarItem).filter((it) => it && !owned.includes(it.id) && !isGrowthGear(it.id, gender));
  const bulkTotal = bulkItems.reduce((sum, it) => sum + (it.price || 0), 0);
  const showBulk = bulkItems.length >= 2;
  const bulkAfford = coins >= bulkTotal;
  const doBulk = () => {
    if (!bulkAfford) { bumpShort(); return; }
    if (onBuyMany && onBuyMany(tryIds)) { setPreview({}); setSelectedId(""); }
  };

  /* 하단 바 — 고른 것 하나의 행동. 없으면 비활성 안내. */
  const wearText = sel
    ? `이 ${getSlot(sel.slot)?.wearNoun || getSlot(sel.slot)?.label || "파츠"} ${getSlot(sel.slot)?.wearVerb || "착용"}`
    : "";
  let bar;
  if (!sel) {
    bar = { label: "마음에 드는 걸 골라보세요", tone: "mute", onPress: null };
  } else if (!selOwned && selGrowthLv) {
    bar = { label: `🔒 Lv.${selGrowthLv} 달성 선물`, tone: "mute", onPress: null,
            note: `🎁 Lv.${selGrowthLv} 달성하면 자동으로 받아요 (지금 Lv.${level})` };
  } else if (!selOwned) {
    /* [사용자 확정 2026-12-07] 살 수 있으면 사고 난 뒤 남는 코인을 초록 글씨로 미리 알려 준다 (noteTone "ok").
       버튼도 '…에 구매' → '…코인으로 구매' 로 자연스럽게 */
    bar = selAfford
      ? { label: `${coinEmoji} ${sel.price}코인으로 구매`, tone: "go", onPress: () => onBuy && onBuy(sel.id),
          note: `구매하면 ${(coins - sel.price).toLocaleString()}코인이 남아요`, noteTone: "ok" }
      : { label: `🔒 ${coinEmoji} ${sel.price}코인으로 구매`, tone: "lock",
          note: `${coinEmoji} ${selNeed}개 더 모으면 살 수 있어요`,
          onPress: () => { bumpShort(); onBuy && onBuy(sel.id); } };
  } else if (!selEquipped) {
    bar = { label: wearText, tone: "go",
            onPress: () => {
              /* [버그 수정 2026-08-12] 입어보기가 실제 장착을 덮어쓰는 구조라
                 (previewEquipped = {...equipped, ...preview}), 입어보던 중에 장착하면
                 화면이 안 바뀌어 고장난 것처럼 보였다. 그 슬롯의 입어보기를 먼저 걷는다. */
              setPreview((p) => { if (!(sel.slot in p)) return p; const n = { ...p }; delete n[sel.slot]; return n; });
              onToggle && onToggle(sel.id);
            } };
  } else if (sel.starter || !getSlot(sel.slot)?.removable) {
    /* 기본 지급 옷(starter)은 벗으면 속옷만 남아서 벗기를 막는다 */
    bar = { label: "✓ 지금 입는 중", tone: "mute", onPress: null };
  } else {
    bar = { label: `${itemLabel(sel, gender)} 벗기`, tone: "off", onPress: () => onToggle && onToggle(sel.id) };
  }

  const barStyle = {
    mute: { background: "#EFEFF3", color: "#9598A8", cursor: "default" },
    go:   { background: G.main,    color: "#fff",    cursor: "pointer" },
    lock: { background: "#E5E5EA", color: "#9598A8", cursor: "pointer" },
    off:  { background: "#FEE9E9", color: "#D14343", cursor: "pointer" },
  }[bar.tone];

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 4000,
        background: "rgba(20,16,32,0.55)", backdropFilter: "blur(3px)", WebkitBackdropFilter: "blur(3px)",
        display: "flex", alignItems: "center", justifyContent: "center", padding: 10,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          /* [2026-11-18] 높이를 94vh → '주소창이 보일 때의 화면 높이(--am-vh, index.html)'의 94%로.
             휴대폰 브라우저의 vh 는 주소창이 접힌 높이라, 주소창이 보이면 창 아래(구매 버튼·목록 끝)가
             화면 밖으로 밀려 목록이 끝까지 안 내려가는 것처럼 보일 수 있었다. 다른 바텀시트도 같은 식으로 맞췄다. */
          width: "100%", maxWidth: 460, height: "calc(var(--am-vh, 100vh) * 0.94)", maxHeight: 880, overflow: "hidden",
          background: C.card, borderRadius: 24, display: "flex", flexDirection: "column",
          boxShadow: "0 24px 60px rgba(0,0,0,0.3)",
        }}
      >
        {/* 이 모달에서만 쓰는 것들 — 앱 전역 keyframes 는 아이 화면 안쪽에 있어서
            상점(별도 컴포넌트)에서 확실히 쓰려고 여기 둔다.
            esTabs: 카테고리 줄의 스크롤바를 숨긴다. 스크롤바가 줄 높이를 먹어
            탭 글자·아이콘 아래가 잘려 보였다 (사용자 지적 2026-09-26). */}
        <style>{`
          @keyframes esShake{0%,100%{transform:translateX(0)}15%{transform:translateX(-5px)}
            30%{transform:translateX(5px)}45%{transform:translateX(-4px)}
            60%{transform:translateX(4px)}80%{transform:translateX(-2px)}}
          @keyframes esCoinFlash{0%{transform:scale(1)}35%{transform:scale(1.18);
            background:rgba(255,255,255,0.55)}100%{transform:scale(1)}}
          .esTabs{scrollbar-width:none;-ms-overflow-style:none}
          .esTabs::-webkit-scrollbar{display:none}
        `}</style>

        {/* ── 맨 윗줄 — 이름 · 코인 · 닫기만. 설명 문구는 뺐다(사용자 확정):
               무대를 최대한 넓게 쓰려고 머리를 한 줄로 줄였다. ── */}
        <div style={{
          flexShrink: 0, padding: "8px 8px 8px 16px", display: "flex", alignItems: "center", gap: 8,
          background: CAMP_SHEET.headerBg, color: CAMP_SHEET.headerText,
        }}>
          <p style={{ margin: 0, fontSize: 16, fontWeight: 900, flex: 1, minWidth: 0 }}>
            <EmojiIcon emoji={dressUpEmoji(gender)} size={18} style={{ verticalAlign: "-0.15em", marginRight: 6 }}/>꾸미기 상점</p>
          <div key={coinFlash} style={{
            display: "flex", alignItems: "center", gap: 5, background: "rgba(255,255,255,0.2)",
            padding: "6px 12px", borderRadius: 999, fontWeight: 900, fontSize: 14, flexShrink: 0,
            animation: coinFlash ? "esCoinFlash .55s ease-out" : undefined,
          }}>
            <EmojiIcon emoji={coinEmoji} size={14}/> {coins.toLocaleString()}
          </div>
          {/* 닫기 — 그림은 작아도 누르는 자리는 48×48 로 남긴다 (안드로이드 권장) */}
          <button
            onClick={onClose}
            aria-label="닫기"
            style={{
              flexShrink: 0, width: 48, height: 48, border: "none", background: "transparent",
              color: CAMP_SHEET.headerText, fontSize: 22, fontWeight: 900, cursor: "pointer",
              lineHeight: 1, padding: 0,
            }}
          >
            ✕
          </button>
        </div>

        {/* ── 무대 — 입어본 모습. 목록을 스크롤해도 여기는 안 움직인다.
               자리를 남는 만큼 가져가되 min~max 안에서만 움직인다(stageBounds).
               캐릭터 주변 여백을 줄이려고 위아래 패딩은 4px 만 둔다 — 그림 안쪽의
               배경 여백은 배경 원화라 여기서 줄일 수 없다. ── */}
        <div ref={stageRef} style={{
          /* 먼저 최대치(max)를 차지하고, 목록이 자리를 더 달라고 할 때만 min 까지 줄어든다.
             둘 다 grow 로 두면 남는 자리를 반씩 나눠 가져 무대가 최대치에 못 닿는다. */
          flex: "0 1 auto", height: stageLimit.max + 8, minHeight: 128,   // 자리가 모자랄 때만 줄어든다 (2026-11-21)
          position: "relative", padding: "4px 0",
          display: "flex", alignItems: "center", justifyContent: "center", background: G.soft,
        }}>
          {/* (삭제됨) '🔍 크게 보기' — 아바타를 눌러 크게 여는 기능. 무대를
              MAX 까지 키워 두니 굳이 따로 열 일이 없었다 (사용자 확정 2026-09-26). */}
          <AvatarViewer equipped={previewEquipped} size={stage} baseCharImg={baseCharImg} gender={gender} />
          {/* 입어보던 걸 한 번에 되돌리는 길 — 안 사고 빠져나올 수 있어야 한다 */}
          {Object.keys(preview).length > 0 && (
            <button
              onClick={() => { setPreview({}); setSelectedId(""); }}
              style={{
                position: "absolute", zIndex: 90, right: 12, top: 12, border: `1px solid ${G.line}`,
                background: "rgba(255,255,255,0.92)", color: G.text, borderRadius: 999,
                padding: "6px 12px", fontSize: 11.5, fontWeight: 900, cursor: "pointer",
              }}
            >
              ↩ 되돌리기
            </button>
          )}
        </div>

        {/* ── 카테고리 — 글자가 잘리지 않게 줄 높이를 넉넉히 잡고 스크롤바는 숨긴다 ── */}
        <div className="esTabs" ref={tabsRef} style={{
          flexShrink: 0, display: "flex", alignItems: "center", gap: 6,
          overflowX: "auto", padding: "10px 14px", background: "#fff",
          borderBottom: `1px solid ${C.line || "#EEE"}`,
        }}>
          {SHOP_TABS.map((s) => {
            const active = s.key === activeTab;
            return (
              <button
                key={s.key}
                /* 탭을 옮겨도 고른 건 안 지운다 — 위 sel 계산 참고 */
                onClick={() => setActiveTab(s.key)}
                style={{
                  flexShrink: 0, border: "none", cursor: "pointer", minHeight: 38,
                  padding: "0 14px", borderRadius: 999, fontWeight: 800, fontSize: 13.5,
                  lineHeight: 1, whiteSpace: "nowrap",
                  background: active ? G.deep : G.soft,
                  color: active ? "#fff" : G.text,
                  transition: "background 0.15s, color 0.15s",
                }}
              >
                <EmojiIcon emoji={s.emojiBoy && gender === "boy" ? s.emojiBoy : s.emoji} size={16}
                  style={{ verticalAlign: "-0.2em", marginRight: 5 }}/>{s.label}
                {/* 이 탭에 안 본 새 아이템이 있으면 작은 빨간 점 */}
                {getItemsByTab(s.key, gender).some((it) => newSet.has(it.id)) && (
                  <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "#FF5A5F",
                    marginLeft: 4, verticalAlign: "0.45em" }}/>
                )}
              </button>
            );
          })}
        </div>

        {/* (삭제됨) 목록 위 '마음에 드는 옷을 골라보세요' 한 줄 — 아무것도 안 고른
            상태의 하단 버튼 문구와 똑같은 말이라 한 화면에 두 번 나왔다
            (사용자 확정 2026-09-26). 안내는 하단 버튼 한 곳에서만 한다. */}

        {/* ── 목록 — 이 화면에서 스크롤되는 곳은 여기뿐이다 ── */}
        {/* 무대가 최대치에서 멈춘 뒤 남는 자리는 여기가 먹는다(flex:1) — 안 그러면
            갈 곳 없는 여백이 모달 맨 아래, 하단 바 밑에 하얗게 떴다. */}
        <div style={{
          /* minHeight — 목록이 뭉개지지 않을 만큼은 지킨다. 여기가 버티면
             좁은 화면에서 무대가 대신 min 까지 줄어든다. */
          /* basis 0 — 목록 길이(탭마다 다름)가 무대 크기에 끼어들지 않게. 자리가 모자라면 목록은 150에서 멈추고 무대가 줄어든다 */
          flex: "1 1 0px", minHeight: 150, overflowY: "auto",
          padding: "14px 16px 16px", background: "#fff",
          display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 9, alignContent: "start",
        }}>
          {items.length === 0 && (
            <div style={{
              gridColumn: "1 / -1", textAlign: "center", padding: "34px 10px",
              color: "#A0A0B0", fontSize: 13, fontWeight: 700,
            }}>
              🎨 새로운 아이템을 준비하고 있어요!
            </div>
          )}
          {items.map((item) => {
            const isOwned = owned.includes(item.id);
            const isEquipped = equipped[item.slot] === item.id;
            const isSel = !!sel && sel.id === item.id;
            const isPreview = preview[item.slot] === item.id;
            const canAfford = coins >= item.price;
            const growthLv = isGrowthGear(item.id, gender) ? getGrowthGearLevel(item.id, gender) : null;
            const rar = AVATAR_RARITY[item.rarity] || AVATAR_RARITY.common;

            /* 상태 한 줄 — '보유 중'(가지고만 있음)과 '입는 중'(지금 입고 있음)을 나눈다.
               둘을 같은 말로 묶어 두면 왜 어떤 건 눌러도 안 바뀌는지 알 수 없다. */
            const status = isEquipped
              ? { text: "✓ 입는 중", color: G.deep }
              : isOwned
                ? { text: "보유 중", color: C.sub }
                : growthLv
                  ? { text: `🔒 Lv.${growthLv} 선물`, color: "#9A8FB8" }
                  : { text: `${coinEmoji} ${item.price}`, color: canAfford ? C.text : "#B9BCCB" };

            return (
              <button
                key={item.id}
                onClick={() => { pick(item); if (newSet.has(item.id) && onSeeItem) onSeeItem(item.id); }}
                style={{
                  /* [사용자 확정 2026-12-07] 테두리 우선순위 — 미리 입어보는 중·고른 것(금색) > 실제 입는 중(초록) > 등급색.
                     예전엔 고른 칸만 초록이라 '지금 입은 옷'과 '입어보는 옷'이 구분되지 않았다 */
                  border: isPreview || isSel ? "2.5px solid #E69B28"
                    : isEquipped ? `2px solid ${G.deep}` : `2px solid ${rar.color}44`,
                  borderRadius: 14, padding: "9px 6px 8px", textAlign: "center", cursor: "pointer",
                  background: isPreview || isSel ? "#FFF9EC" : isEquipped ? G.soft : "#fff",
                  boxShadow: isPreview || isSel ? "0 4px 12px rgba(230,155,40,0.22)" : "none",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
                  position: "relative",
                }}
              >
                {/* (삭제됨) '세트' 뱃지 — 위아래 한 벌이라는 뜻으로 붙였는데,
                    세트라면 모자·신발까지 갖춰야 세트다 (사용자 확정 2026-09-26). */}

                {/* 파츠 그림 — thumb 우선, 없거나 로드 실패면 이모지 */}
                {newSet.has(item.id) && (
                  <span style={{ position: "absolute", top: 4, right: 4, background: "#FF5A5F", color: "#fff",
                    fontSize: 8.5, fontWeight: 900, lineHeight: 1, padding: "2px 4px", borderRadius: 999, letterSpacing: 0.3 }}>NEW</span>
                )}
                <ItemThumb item={item} gender={gender} />

                <span style={{ fontSize: 11.5, fontWeight: 800, color: C.text, lineHeight: 1.25 }}>
                  {itemLabel(item, gender)}
                </span>
                {item.note && <span style={{ fontSize: 9.5, fontWeight: 800, color: "#E5484D", lineHeight: 1.2 }}>{item.note}</span>}
                <span style={{ fontSize: 11.5, fontWeight: 900, color: status.color, lineHeight: 1.1 }}>
                  <EmojiText>{status.text}</EmojiText>
                </span>
              </button>
            );
          })}
        </div>

        {/* ── 하단 — 고른 것 하나의 행동만. 코인이 모자란 안내도 여기 한 곳에서만 한다 ── */}
        <div style={{
          flexShrink: 0, padding: "10px 16px calc(12px + env(safe-area-inset-bottom, 0px))",
          borderTop: `1px solid ${C.line || "#EEE"}`, background: "#fff",
        }}>
          {/* 안내 줄은 늘 자리를 잡아 둔다 — 떴다 사라질 때마다 하단 바 높이가 바뀌면 위 무대 크기가 흔들린다 */}
          {(() => {
            /* 모자람 안내(주황)가 남는 코인 안내(초록)보다 먼저 — 한번에 구매가 모자라면 그 안내를 띄운다 */
            const bulkShort = showBulk && !bulkAfford
              ? `${coinEmoji} ${bulkTotal - coins}개 더 모으면 한번에 살 수 있어요` : "";
            const okNote = bar.noteTone === "ok";
            const note = (!okNote && bar.note) || bulkShort || bar.note || "";
            const noteColor = okNote && note === bar.note ? G.text : C.orange;
            return (
              <p style={{ margin: "0 0 7px", minHeight: 16, lineHeight: "16px", textAlign: "center", fontSize: 12, fontWeight: 900, color: noteColor,
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {note ? <EmojiText>{note}</EmojiText> : null}
              </p>
            );
          })()}
          <div style={{ display: "flex", gap: 8 }}>
            <button
              key={shake}
              onClick={bar.onPress || undefined}
              disabled={!bar.onPress}
              style={{
                flex: 1, minWidth: 0, border: "none", borderRadius: 14, padding: showBulk ? "14px 6px" : "14px",
                fontWeight: 900, fontSize: showBulk ? 14 : 15.5, ...barStyle,
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                animation: shake ? "esShake .5s ease-out" : undefined,
              }}
            >
              <EmojiText>{bar.label}</EmojiText>
            </button>
            {/* 한번에 구매 — 입어본 것 중 안 가진 게 2개 이상일 때만 옆에 나온다 */}
            {showBulk && (
              <button
                key={"bulk" + shake}
                onClick={doBulk}
                aria-disabled={!bulkAfford}
                style={{
                  flex: 1, minWidth: 0, border: "none", borderRadius: 14, padding: "14px 6px",
                  fontWeight: 900, fontSize: 14, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                  ...(bulkAfford ? { background: "#E0912F", color: "#fff", cursor: "pointer" }
                                 : { background: "#E5E5EA", color: "#9598A8", cursor: "pointer" }),
                  animation: shake && !bulkAfford ? "esShake .5s ease-out" : undefined,
                }}
              >
                <EmojiText>{`${bulkAfford ? "" : "🔒 "}${bulkItems.length}개 한번에 ${coinEmoji} ${bulkTotal}`}</EmojiText>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
