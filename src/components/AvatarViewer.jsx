import { useState, useEffect } from "react";
import {
  getAvatarLayers, DEFAULT_AVATAR_BG, AVATAR_BASE_IMG, AVATAR_BASE_IMG_GIRL, AVATAR_BASE_EMOJI, AVATAR_BASE_Z,
  AVATAR_BASE_BODY_IMG, AVATAR_BASE_HEAD_IMG, AVATAR_BASE_BODY_IMG_GIRL, AVATAR_BASE_HEAD_IMG_GIRL,
  itemHidesHead, itemBodySrc, itemLabel, itemEmoji,
} from "../data/avatarEquipment.js";

/* ════════════════════════════════════════════════════════════════════════
   AvatarViewer — 꾸미기 아바타 레이어 뷰어 (1024 캔버스 겹치기 방식)
   ────────────────────────────────────────────────────────────────────────
   모든 캐릭터·장비 이미지는 동일한 1024×1024 캔버스에 제자리에 그려져
   있으므로, 여기서는 전 레이어를 inset:0 / 100% 크기로 그대로 겹치기만
   한다. 슬롯별 위치 보정 코드는 존재하지 않는다. (CHARACTER_SPEC 준수)

   폴백 체인
     · 장비: imgGirl(여아 전용, 있을 때) → img → 슬롯별 emojiPos 위치에 대표 이모지
     · 베이스: 몸통+머리 2장 → (로드 실패 시) 합본 1장 → baseCharImg(성장 3단계) → 이모지

   속옷 가리기 [사용자 지적 2026-08-26: "아바타 속옷만 입는 모습 안보이게"]
     베이스 몸통(v7)은 속옷 차림이고 옷은 그 위에 얹는 별개 레이어다. 그런데 몸통과
     옷을 각각 독립 <img>로 그려서, 캐시가 없는 첫 진입에선 몸통이 먼저 뜨고 옷이
     한 박자 늦게 붙었다 — 그 사이 속옷 차림이 그대로 보였다(실측 0.35초 지점).
     그래서 몸을 가리는 옷(상의·하의)이 '실제로 로드된 뒤에' 캐릭터를 한꺼번에
     그린다. 로드 실패도 완료로 쳐서(onerror) 그림이 없는 아이템 때문에 캐릭터가
     영영 안 나오는 일은 없다. 배경은 기다리지 않고 먼저 깔린다.
     ※ 벗기로 속옷이 되는 길은 이미 막혀 있다 — 기본 지급 옷(starter)은 벗을 수 없고
       (computeAvatarEquipToggle), 슬롯이 비면 normalizeEquipped 가 다시 채운다.

   머리 숨김
     hidesHead가 붙은 장비(모자 등)를 착용하면 베이스의 '머리' 장을 아예 안 그린다.
     그 장비 그림이 모자와 얼굴을 함께 담고 있어 머리를 대신하기 때문. 예전처럼 베이스
     머리 위에 덮어 씌우면 크기가 조금만 어긋나도 턱선·귀선이 겹쳐 보였다.
     [중요] 머리는 그 모자 그림이 '실제로 로드된 뒤에만' 숨긴다. 바로 숨기면 처음
     구매·장착하는 순간(이미지가 아직 안 받아진 상태) 머리 없는 아이가 잠깐 보인다.
     [2026-10-02] 남아는 몸통 장이 민머리를 머리째 담고 있다 — 머리 장(머리카락)을 숨기면
     민머리 위에 모자 그림이 얹혀, 모자 밖으로 머리카락이 삐져나오지 않는다.

   props
     equipped    : { [slot]: itemId | null }
     size        : number  한 변 px (기본 200)
     showFrame   : boolean 프레임 배경 표시 (기본 true)
     showBg      : boolean 아바타 배경(기본 배경+배경 슬롯 장비) 표시 (기본 true)
                   → 탐험/베이커리 홈 무대처럼 이미 씬 배경이 깔린 곳에서는
                     false로 넘겨 이중 배경 겹침을 방지한다.
     baseCharImg : string|null  베이스 아트 미제작 시 폴백용 성장 캐릭터
   ════════════════════════════════════════════════════════════════════════ */

/* 장비 레이어 1장 — 이미지 우선, 실패 시 슬롯 지정 위치에 이모지
   imgGirl이 있으면 여아일 때 그 그림을 쓴다 (모자처럼 얼굴째 덮는 장비는
   성별 얼굴이 따로 필요하다). 로드 실패 시 공용 img → 이모지 순으로 내려간다. */
/* 장비 그림 경로 — 여아면 imgGirl 우선. 뷰어와 레이어가 같은 규칙을 써야 하므로 함수로 뺀다. */
export const equipSrc = (item, gender) =>
  (gender === "girl" && item?.imgGirl) ? item.imgGirl : item?.img;

function AvatarLayer({ item, emojiPos, size, gender = "boy", noEmoji = false }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [girlFailed, setGirlFailed] = useState(false);
  const useGirl = gender === "girl" && item.imgGirl && !girlFailed;
  const src = useGirl ? item.imgGirl : item.img;
  const showImg = src && !imgFailed;
  const isBackground = item.slot === "background";

  /* 배경은 이미지 없으면 아무것도 안 그림 (뒤의 기본 배경이 보이게) */
  if (isBackground && !showImg) return null;

  if (showImg) {
    return (
      <img
        key={src}
        src={"/" + src.replace(/^\/+/, "")}
        alt={itemLabel(item, gender)}
        onError={() => (useGirl ? setGirlFailed(true) : setImgFailed(true))}
        draggable={false}
        style={{
          position: "absolute", inset: 0, width: "100%", height: "100%",
          objectFit: isBackground ? "cover" : "contain",
          borderRadius: isBackground ? "inherit" : 0,
          pointerEvents: "none",
        }}
      />
    );
  }

  if (noEmoji) return null;
  /* 이모지 폴백 — emojiPos {x,y,s} 는 0~1 비율 좌표 */
  const p = emojiPos || { x: 0.5, y: 0.5, s: 0.4 };
  return (
    <span
      style={{
        position: "absolute",
        left: `${p.x * 100}%`, top: `${p.y * 100}%`,
        transform: "translate(-50%, -50%)",
        fontSize: Math.round(size * p.s), lineHeight: 1,
        filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.18))",
        userSelect: "none", pointerEvents: "none",
      }}
    >
      {itemEmoji(item, gender)}
    </span>
  );
}

/* 베이스 캐릭터 — 몸통+머리 2장 → 합본 1장 → 성장 캐릭터 → 이모지 폴백 */
function BaseCharacter({ baseCharImg, size, gender = "boy", hideHead = false, bodyOverride = null }) {
  const girl = gender === "girl";
  /* [버그 수정 2026-12-12] '그림 실패'는 그 그림(주소)에만 붙인다 — 같은 칸에 다른 그림이 오면 다시 시도 */
  const fk = `${gender}|${bodyOverride || ""}`;
  const [failMap, setFailMap] = useState({});
  const baseFailed = failMap.base === fk, splitFailed = failMap.split === fk;
  const setBaseFailed = () => setFailMap(m => ({ ...m, base: fk }));
  const setSplitFailed = () => setFailMap(m => ({ ...m, split: fk }));
  const baseSrc = girl ? AVATAR_BASE_IMG_GIRL : AVATAR_BASE_IMG;
  const bodySrc = bodyOverride || (girl ? AVATAR_BASE_BODY_IMG_GIRL : AVATAR_BASE_BODY_IMG);
  const headSrc = girl ? AVATAR_BASE_HEAD_IMG_GIRL : AVATAR_BASE_HEAD_IMG;
  const imgStyle = { position: "absolute", inset: 0, width: "100%", height: "100%",
    objectFit: "contain", pointerEvents: "none" };
  // 그림자는 두 장을 감싼 div에 한 번만 — 장마다 걸면 머리 그림자가 몸통 위에 진다
  const shadow = { position: "absolute", inset: 0, filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.20))" };

  if (!baseFailed && !splitFailed) {
    return (
      <div style={shadow}>
        <img src={"/" + bodySrc.replace(/^\/+/, "")} alt="아바타"
          onError={() => setSplitFailed(true)} draggable={false} style={imgStyle} />
        {!hideHead && (
          <img src={"/" + headSrc.replace(/^\/+/, "")} alt=""
            onError={() => setSplitFailed(true)} draggable={false} style={imgStyle} />
        )}
      </div>
    );
  }
  if (!baseFailed) {
    return (
      <img
        src={"/" + baseSrc.replace(/^\/+/, "")}
        alt="아바타"
        onError={() => setBaseFailed(true)}
        draggable={false}
        style={{ ...imgStyle, filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.20))" }}
      />
    );
  }
  if (baseCharImg) {
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img
          src={baseCharImg}
          alt="캐릭터"
          draggable={false}
          style={{ height: "88%", width: "auto", maxWidth: "92%", objectFit: "contain",
                   filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.22))", pointerEvents: "none" }}
        />
      </div>
    );
  }
  return (
    <span style={{
      position: "absolute", left: "50%", top: "52%", transform: "translate(-50%,-50%)",
      fontSize: Math.round(size * 0.5), lineHeight: 1, userSelect: "none",
    }}>
      {AVATAR_BASE_EMOJI}
    </span>
  );
}

/* ── 접지 그림자 ──────────────────────────────────────────────────────
   캐릭터가 바닥에 닿아 보이게 발밑에 깔아 주는 타원 그림자.

   비율은 전부 '1024 캔버스 안에서 실측한 값' 기준이다 (뷰어 상자 = 캔버스 1024).
     · 바닥선 : 맨발 y934(남)·936(여). 신발을 신으면 그 신발의 밑창(soleY/soleYGirl)을 따라간다
                — 신발마다 밑창 높이가 달라 고정값을 쓰면 신발만 그림자 밖으로 나간다.
     · 발 폭  : 맨발 205~211px, 부츠 220~230px (캔버스의 20~22.5%)
   그림자 폭은 부츠 발 폭보다 살짝 넓게 잡아 발 바깥으로 조금 번지게 한다.
   퍼센트는 상자 한 변(size) 대비. */
const SHADOW = { w: 0.235, h: 0.055, blur: 0.010 };
const BARE_SOLE = 938;   // 맨발 바닥 — 베이스 v6 남녀 공통 발끝 (2026-08-14)

function GroundShadow({ size, soleY = BARE_SOLE, shiftX = 0 }) {
  const w = Math.round(size * SHADOW.w);
  const h = Math.max(4, Math.round(size * SHADOW.h));
  const cy = (soleY + 2) / 1024;   // 밑창보다 2px 아래를 그림자 중심으로
  return (
    <div
      aria-hidden
      style={{
        position: "absolute", left: "50%",
        bottom: Math.round((1 - cy) * size - h / 2),
        transform: shiftX ? `translateX(calc(-50% + ${shiftX}px))` : "translateX(-50%)",
        width: w, height: h, borderRadius: "50%",
        /* 가운데를 넓게 유지하다 바깥에서 빠르게 사라진다 — 중심만 진한 그라디언트는
           블러를 먹이면 거의 안 보인다(실측). 기존 성장 캐릭터 그림자가 '단색'인 것과 같은 이유. */
        background: "radial-gradient(ellipse at center," +
          " rgba(60,45,25,0.42) 0%, rgba(60,45,25,0.38) 42%," +
          " rgba(60,45,25,0.20) 66%, transparent 82%)",
        filter: `blur(${Math.max(2, Math.round(size * SHADOW.blur))}px)`,
        zIndex: AVATAR_BASE_Z - 2,   // 베이스 캐릭터 뒤
        pointerEvents: "none",
      }}
    />
  );
}

export default function AvatarViewer({ equipped = {}, size = 200, showFrame = true, showBg = true, baseCharImg = null, gender = "boy", showShadow = true }) {
  /* showBg=false면 배경 슬롯 장비도 함께 생략 — 홈 무대 씬 위에 사각 배경이 겹치는 것 방지 */
  const layers = getAvatarLayers(equipped, gender).filter(
    (layer) => showBg || layer.item?.slot !== "background"
  );
  /* 얼굴째 덮는 장비(모자 등)를 쓰면 베이스 머리를 그리지 않는다.
     단, 그 그림이 '로드 완료된 뒤에만' 숨긴다 — 처음 장착하는 순간 이미지가 아직
     안 받아진 상태에서 머리부터 지우면 머리 없는 아이가 한 박자 보인다. */
  /* 접지 그림자 높이 — 신발을 신었으면 그 신발의 밑창, 맨발이면 기본 바닥선 */
  const shoeItem = layers.find((l) => l.slot === "shoes")?.item || null;
  const soleY = (gender === "girl" ? shoeItem?.soleYGirl : shoeItem?.soleY)
    ?? shoeItem?.soleY ?? BARE_SOLE;

  const hidesHeadItem = layers.find((l) => itemHidesHead(l.item, gender))?.item || null;
  const hidesHeadSrc = hidesHeadItem ? equipSrc(hidesHeadItem, gender) : null;
  const [readySrc, setReadySrc] = useState(null);
  useEffect(() => {
    if (!hidesHeadSrc) { setReadySrc(null); return; }
    let alive = true;
    const img = new Image();
    img.onload = () => { if (alive) setReadySrc(hidesHeadSrc); };
    img.onerror = () => { if (alive) setReadySrc(null); };   // 실패하면 머리를 유지한다
    img.src = "/" + hidesHeadSrc.replace(/^\/+/, "");
    if (img.complete && img.naturalWidth > 0) setReadySrc(hidesHeadSrc); // 캐시된 경우 즉시
    return () => { alive = false; };
  }, [hidesHeadSrc]);
  const hideHead = !!hidesHeadSrc && readySrc === hidesHeadSrc;
  const bodyOverride = layers.map((l) => itemBodySrc(l.item, gender)).find(Boolean) || null;
  /* 옆에 세워 두는 장비(킥보드 등, 데이터의 stageShiftX = 상자 폭 대비 비율)를 들면
     그 장비는 제자리에 두고 캐릭터(몸·옷·다른 장비·그림자)만 오른쪽으로 민다
     — 홈에서 장비와 오른쪽 펫 사이 가운데에 서도록(2026-10-14 사용자 요청). */
  const shiftX = Math.round(size * Math.max(0, ...layers.map((l) => l.item?.stageShiftX || 0)));
  const shiftStyle = shiftX ? { transform: `translateX(${shiftX}px)` } : null;

  /* ── 속옷 가림: 상의·하의 그림이 다 준비될 때까지 캐릭터를 감춘다 ──
     베이스 몸통이 속옷 차림이라, 옷보다 몸통이 먼저 그려지면 그 사이가 보인다.
     (한 벌 옷을 입으면 하의 장이 아예 없으므로 기다릴 대상에서도 자동으로 빠진다) */
  const coverSrcs = layers
    .filter((l) => l.slot === "top" || l.slot === "bottom")
    .map((l) => equipSrc(l.item, gender))
    .filter(Boolean);
  const coverKey = coverSrcs.join("|");
  const [coveredKey, setCoveredKey] = useState("");
  useEffect(() => {
    if (!coverKey) { setCoveredKey(""); return; }   // 기다릴 옷이 없으면 그냥 그린다
    let alive = true, left = coverSrcs.length;
    const done = () => { if (alive && --left <= 0) setCoveredKey(coverKey); };
    for (const src of coverSrcs) {
      const im = new Image();
      let fired = false;
      const once = () => { if (!fired) { fired = true; done(); } };
      im.onload = once;
      im.onerror = once;   // 실패해도 완료로 친다 — 그림 없는 옷 때문에 영영 안 나오면 안 된다
      im.src = "/" + src.replace(/^\/+/, "");
      if (im.complete && im.naturalWidth > 0) once();   // 캐시된 경우 즉시
    }
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coverKey]);
  /* 옷이 준비되기 전에는 캐릭터·그림자·장비를 통째로 숨긴다 (배경은 그대로 둔다).
     display가 아니라 visibility라 자리·z 순서는 그대로여서 나타날 때 흔들림이 없다. */
  const charVis = { visibility: coveredKey === coverKey ? "visible" : "hidden" };

  return (
    <div
      style={{
        position: "relative", width: size, height: size, margin: "0 auto",
        borderRadius: showFrame || showBg ? 28 : 0,
        overflow: showFrame || showBg ? "hidden" : "visible",
        background: showFrame
          ? "linear-gradient(160deg, #F1F5FF 0%, #FDF2FF 100%)"
          : "transparent",
        boxShadow: showFrame ? "inset 0 0 0 2px rgba(139,92,246,0.14)" : "none",
      }}
    >
      {/* 기본 배경 — 항상 맨 뒤. 배경 아이템 이미지가 준비된 경우에만 위를 덮는다 (showBg=false면 생략) */}
      {showBg && (
        <img
          src={"/" + DEFAULT_AVATAR_BG.replace(/^\/+/, "")}
          alt=""
          draggable={false}
          style={{ position: "absolute", inset: 0, zIndex: 5, width: "100%", height: "100%",
                   objectFit: "cover", objectPosition: "center 72%", pointerEvents: "none" }}
        />
      )}
      {/* 접지 그림자 — 배경 위, 베이스 캐릭터 아래 */}
      {showShadow && <div style={charVis}><GroundShadow size={size} soleY={soleY} shiftX={shiftX} /></div>}
      {/* 뒤쪽 레이어(배경·등 장비) → 베이스 캐릭터 → 앞쪽 레이어 순서로 z 배치 */}
      {layers.map((layer) => (
        /* 배경 슬롯은 몸을 가리는 것과 무관하므로 기다리지 않고 먼저 깔린다 */
        <div key={layer.key || layer.slot} style={{ position: "absolute", inset: 0, zIndex: layer.zIndex,
          ...(layer.slot === "background" ? null : { ...charVis, ...(layer.item?.stageShiftX ? null : shiftStyle) }) }}>
          {/* [버그 수정 2026-12-12] 장비마다 새로 그린다(key=장비 id) — 같은 칸(slot)이면 예전엔 한 번 그림 로드에 실패한
              '실패' 표시가 다음 옷에도 남아, 그림이 멀쩡한 옷까지 이모지(🍓·🌈)로 보였다 */}
          <AvatarLayer key={layer.item?.id || layer.slot} item={layer.item} emojiPos={layer.emojiPos} size={size} gender={gender} noEmoji={!!layer.front} />
        </div>
      ))}
      <div style={{ position: "absolute", inset: 0, zIndex: AVATAR_BASE_Z, ...charVis, ...shiftStyle }}>
        <BaseCharacter baseCharImg={baseCharImg} size={size} gender={gender} hideHead={hideHead} bodyOverride={bodyOverride} />
      </div>
    </div>
  );
}
