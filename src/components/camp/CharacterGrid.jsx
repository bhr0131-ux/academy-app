import { Fragment, useLayoutEffect, useRef, useState } from "react";
import EmojiIcon, { EmojiText } from "../EmojiIcon.jsx";
import { NotebookFrame, Doodle, Tape, NOTEBOOK_RADIUS } from "./NotebookDoodles.jsx";
import {
  gridSizes, CARD_PANEL, PAPER, INK, INK_SUB, BAR_FILL, BAR_TRACK,
} from "./gridLayout.js";

/* ════════════════════════════════════════════════════════════════════════
   CharacterGrid — 캐릭터 탭 본문 (가방 카드 + 아이콘 2열 격자)
   ────────────────────────────────────────────────────────────────────────
   [사용자 확정 2026-08-08] 캠프 그림(배경+텐트+그루터기+명패)을 걷어내고
   종이 위에 가방 카드 하나와 아이콘 여덟 개를 두 줄씩 놓는 배치로 바꿨다.
   배경 그림은 쓰지 않는다 — 종이색(PAPER)만 깐다.

   여기는 '그리기'만 한다 — 데이터도 동작도 전부 App에 있고, 이 컴포넌트는
   받은 값을 얹고 눌리면 받은 함수를 부를 뿐이다. 저장 키·계산 로직은
   하나도 건드리지 않는다.

   왜 이 배치인가 (캠프 대비)
     · 이름을 명패 원화 '안'에 끼워 넣지 않아도 되니 글자 맞춤 로직이 사라진다.
     · 아이콘 가로세로비를 서로 맞출 필요가 없다 — 정사각 칸에 contain.
     · 아홉 번째 칸을 늘려도 배경을 다시 그릴 필요가 없다.

   크기는 gridLayout.js 의 확정값을 쓴다. 폭은 실제로 재서(ref) 그 폭에
   비례해 뽑으므로 넓은 폰에서도 시안과 같은 모양이 된다.

   가방 카드는 '빈 틀' 원화(assets/camp/bag.webp, 1000×862)이고 안쪽 종이면
   (x 12.2~88.1% · y 22.5~84.8%, 실측)에 값을 앱이 그린다 — 값이 아이마다
   매일 바뀌므로 그림에 넣을 수 없다.

   props
     stations : [{key,img,name,badge,onPress, emoji?, alert?}] — 배열 순서가 화면 순서
     sections 의 칸은 강조 표시도 받는다 (2026-12-07): shake(그림 살랑) · countBadge(주황 숫자) · newBadge('NEW') · dotBadge(빨간 점)
                img 이 없으면 emoji 를 그린다(원화 오기 전 임시). alert 면 뱃지 글자를 주황으로 강조
     level    : {emoji,level,name}
     nextLevel: {emoji,level,name} | null
     progress : {percent,currentXp,needXp,remainXp}
     coin, xp : 숫자
     labels   : {coin,xp,coinEmoji,xpEmoji} 스킨별 표기
     onOpenLevel : 가방을 누르면 열리는 레벨 상세 시트 (LevelSheet)
     event    : {emoji,title,sub,img?} | null   — img이 있으면 emoji 대신 그림으로 그린다
                가방에 잠깐 띄우는 소식 (레벨업·펫 진화·상자·상장·연속 최고기록).
                있으면 레벨 화면 대신 이걸 보여 준다 — 언제 뜨고 언제 사라지는지는
                App이 정한다(1분). 여기는 받은 대로 그릴 뿐이다.
   ════════════════════════════════════════════════════════════════════════ */
/* 보조 글씨(구역 제목·부제)용 일반 고딕 — 메뉴 이름의 써라운드와 대비시켜 위계를 만든다 (2026-12-07) */
const GOTHIC = "'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif";

export default function CharacterGrid({
  stations = [],
  level = { emoji: "🌱", level: 1, name: "새싹 탐험가" }, nextLevel = null,
  progress = { percent: 0, currentXp: 0, needXp: 0, remainXp: 0 },
  coin = 0, xp = 0, sections = null,
  labels = { coin: "코인", xp: "점수", xpUnit: "점", coinEmoji: "💎", xpEmoji: "⭐" },
  onOpenLevel, event = null,
}) {
  const wrapRef = useRef(null);
  const [w, setW] = useState(0);

  /* 탭 안쪽 폭을 재서 거기에 맞춰 크기를 뽑는다 (폰 폭이 달라도 같은 비율) */
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const read = () => setW(el.clientWidth);
    read();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const S = gridSizes(w || 360);
  const pct = Math.max(0, Math.min(100, progress.percent || 0));
  const barH = Math.max(9, Math.round(S.cardH * 0.045));
  /* 발자국·깃발 바깥 여백과 이모지↔막대 사이 간격 (사용자 확정: 양옆을 띄우고 막대를 줄인다) */
  const barPad = Math.max(6, Math.round(S.cardW * 0.030));
  const barGap = Math.max(7, Math.round(S.cardW * 0.026));

  /* 코인·XP 줄은 자릿수에 따라 글자를 줄인다. 레벨이 오르면 여섯 자리가 되는데
     (예: 💎 168,000 | ⭐ 900,000) 고정 크기로 두면 양쪽이 "168,…" 처럼 잘린다.
     칸 폭을 재서 맞추는 대신 자릿수로 정한다 — 숫자 폭은 글꼴에서 일정하다.
     [2026-08-09] 가방을 가로로 넓히면서 종이면이 216px → 288px 이 됐다.
     예전 단계를 그대로 두면 넓은 판에서 숫자만 작아 보여 한 칸씩 위로 올렸다. */
  const moneyLen = `${coin.toLocaleString()}${xp.toLocaleString()}`.length;
  const moneyF = Math.round(S.labelF * (moneyLen >= 14 ? 0.80 : moneyLen >= 11 ? 0.90 : 1.02));

  return (
    <div ref={wrapRef} style={{ width: "100%", background: PAPER }}>

      {/* ── 가방 카드 ── 빈 틀 원화 위에 값만 얹는다. 누르면 레벨 상세 시트가 열린다.
          (카드가 커서 아이콘과 같은 0.9 배로 줄이면 화면이 출렁여 보이므로 살짝만 눌린다) ── */}
      <button type="button" onClick={onOpenLevel} className="card-tap"
        aria-label={`내 레벨 Lv.${level.level} ${level.name} 자세히 보기`}
        style={{ display: "block", width: S.cardW, height: S.cardH,
          margin: `${S.cardTop}px auto ${S.cardBottom}px`, position: "relative",
          border: "none", background: "none", padding: 0, cursor: "pointer", fontFamily: "inherit" }}>
        <img src="assets/camp/bag.webp" alt="" draggable={false}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} />

        <div style={{ position: "absolute",
          left: `${CARD_PANEL.l}%`, right: `${100 - CARD_PANEL.r}%`,
          top: `${CARD_PANEL.t}%`, bottom: `${100 - CARD_PANEL.b}%`,
          display: "flex", flexDirection: "column", alignItems: "center",
          justifyContent: "center", gap: Math.round(S.cardH * 0.028), pointerEvents: "none" }}>

          {event ? (
            /* ── 소식 화면 — 1분 뒤 App이 event를 비우면 아래 레벨 화면으로 돌아온다 ── */
            <div key={`${event.title}|${event.sub}`} style={{ width: "100%", textAlign: "center",
              animation: "bagNewsIn .45s cubic-bezier(.34,1.56,.64,1) both" }}>
              {event.img ? (
                <img src={event.img} alt="" draggable={false} style={{ display: "block",
                  height: Math.round(S.cardH * 0.20), width: "auto", margin: "0 auto",
                  animation: "bagNewsBob 2.2s ease-in-out infinite" }}/>
              ) : (
                <p style={{ margin: 0, fontSize: Math.round(S.cardH * 0.20), lineHeight: 1,
                  animation: "bagNewsBob 2.2s ease-in-out infinite" }}><EmojiIcon emoji={event.emoji} size={Math.round(S.cardH * 0.20)}/></p>
              )}
              <p style={{ margin: `${Math.round(S.cardH * 0.045)}px 0 0`, fontSize: Math.round(S.labelF * 1.06),
                fontWeight: 900, color: INK, lineHeight: 1.2, wordBreak: "keep-all" }}><EmojiText>{event.title}</EmojiText></p>
              {event.sub && (
                <p style={{ margin: "3px 0 0", fontSize: Math.round(S.labelF * 0.84), fontWeight: 800,
                  color: INK_SUB, lineHeight: 1.3, wordBreak: "keep-all", overflow: "hidden",
                  textOverflow: "ellipsis", whiteSpace: "nowrap" }}><EmojiText>{event.sub}</EmojiText></p>
              )}
            </div>
          ) : (<>

          {/* 레벨 — 가방 안에서 가장 큰 글자.
              등급 이름이 길면(예: "전설의 대탐험가") 한 줄에 안 들어가므로 두 줄까지 허용한다.
              nowrap + ellipsis 로 두면 이름이 통째로 잘려 무슨 등급인지 알 수 없다. */}
          <p style={{ margin: 0, fontSize: Math.round(S.labelF * 1.12), fontWeight: 900, color: INK,
            lineHeight: 1.18, textAlign: "center", wordBreak: "keep-all", maxWidth: "100%",
            display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            <EmojiIcon emoji={level.emoji} size={Math.round(S.labelF * 1.12)} style={{verticalAlign:"-0.18em",marginRight:5}}/>Lv.{level.level} {level.name}
          </p>

          {/* 다음 등급까지 — 다음 레벨이 없으면 최고 레벨 문구
              [사용자 확정 2026-11-21] "다음 등급까지 49%" 대신 남은 양과 받을 것을 바로 말한다
              ("⭐ 20점 더 모으면 Lv.15!") — 아이가 퍼센트보다 '몇 점 더'를 더 쉽게 이해한다 */}
          <p style={{ margin: 0, fontSize: Math.round(S.labelF * 0.8), fontWeight: 800, color: INK_SUB,
            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" }}>
            <EmojiText>{nextLevel ? `${labels.xpEmoji || "⭐"} ${Math.max(0, Number(progress.remainXp) || 0).toLocaleString()}${labels.xpUnit || "점"} 더 모으면 Lv.${nextLevel.level}!` : "🏆 최고 레벨 달성!"}</EmojiText>
          </p>

          {/* 진행 막대 — 왼쪽 발자국에서 오른쪽 깃발까지 (시안대로).
              [사용자 확정 2026-08-09] 발자국·깃발이 종이면 끝에 바짝 붙어 답답해 보여서
              양옆에 여백(barPad)을 주고 그만큼 막대를 줄였다. */}
          <div style={{ width: "100%", display: "flex", alignItems: "center", gap: barGap,
            paddingLeft: barPad, paddingRight: barPad, boxSizing: "border-box" }}>
            <span style={{ fontSize: Math.round(barH * 1.25), lineHeight: 1, flexShrink: 0 }}>👣</span>
            <div style={{ flex: 1, height: barH, borderRadius: barH / 2, background: BAR_TRACK, overflow: "hidden" }}>
              <div style={{ width: `${pct}%`, height: "100%", borderRadius: barH / 2,
                background: BAR_FILL, transition: "width .5s ease" }} />
            </div>
            <span style={{ fontSize: Math.round(barH * 1.25), lineHeight: 1, flexShrink: 0 }}>🚩</span>
          </div>

          {/* 보유 코인 · 누적 XP — 자릿수가 늘면 한 줄에 안 들어가므로 폭을 반씩 나눠 갖는다
              (한 덩어리로 두면 XP 쪽만 잘려 "90,0…" 처럼 보인다) */}
          <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center",
            gap: 5, fontSize: moneyF, fontWeight: 900, color: INK }}>
            <span style={{ flex: "0 1 auto", minWidth: 0, whiteSpace: "nowrap",
              overflow: "hidden", textOverflow: "ellipsis" }}>
              <EmojiIcon emoji={labels.coinEmoji} size={moneyF} style={{verticalAlign:"-0.18em",marginRight:3}}/> {coin.toLocaleString()}
            </span>
            <span style={{ color: INK_SUB, fontWeight: 700, flexShrink: 0 }}>|</span>
            <span style={{ flex: "0 1 auto", minWidth: 0, whiteSpace: "nowrap",
              overflow: "hidden", textOverflow: "ellipsis" }}>
              <EmojiIcon emoji={labels.xpEmoji} size={moneyF} style={{verticalAlign:"-0.18em",marginRight:3}}/> {xp.toLocaleString()}
            </span>
          </div>

          </>)}
        </div>
      </button>

      {/* ── [사용자 확정 2026-11-30] 보상 탭 — 3섹션 격자 (2026-12-07: 2 / 2 / 3개) ──
          sections 가 오면 섹션 제목 아래 3열 카드로, 없으면 예전 2열 격자(stations)로 그린다.
          좁은 폰(360~390px)에서도 제목·부제가 두 줄로 꺾이지 않게 글자를 12.5/10.5px 로 두고
          칸 안쪽 여백을 없앴다(keep-all · 넘치면 말줄임). */}
      {sections ? (() => {
        /* [사용자 요청 2026-12-07] 탐험 수첩에 붙인 스티커 — 크림색 점무늬 수첩 바탕(PAD 안쪽) 위에
           [사용자 확정 2026-12-07] 네모 카드 대신 그림·글자 모양 그대로 오려 낸 '다이컷' 스티커 (흰 윤곽 + 그림자).
           카드가 2개인 구역은 2열 가운데 균형, 3개인 구역은 3열 한 줄(탐험 일지가 아래로 안 떨어지게). */
        const PAD = 10;                                  // 수첩 바탕 좌우 안쪽 여백
        const W = S.cw - PAD * 2;                        // 카드가 놓일 폭
        const gap = Math.max(8, Math.round(W * 0.03));
        const cell = Math.floor((W - gap * 2) / 3);      // 3열 한 칸 폭
        const CARD_PX = 12;                              // 스티커 흰 판이 번지는 자리 (필터 부풀림 반경 + 여유)
        // 2열: 칸 폭 = cell + gap (예전과 같은 비율), 그림은 카드 안쪽에 맞춘다
        const colW2 = cell + gap;
        const icon2 = Math.min(Math.round(cell * 0.96), colW2 - CARD_PX * 2);
        // 3열: 한 칸 = cell, 그림은 카드 안쪽 폭에 맞춘다
        const icon3 = cell - CARD_PX * 2;
        const tF = S.cw >= 400 ? 14.5 : 14, sF = S.cw >= 400 ? 11 : 10.5;
        // 스티커 기울기 — 구역을 넘어 순서대로 돌려 쓴다 (딱딱한 격자 느낌을 없앤다)
        const TILTS = [-1.5, 1.5, -1, 1, -1.2, 0.8, 1.2];
        /* [사용자 확정 2026-12-07] 그림·글자를 '하나로 묶은' 넉넉한 스티커 — 아래 SVG 필터(cg-sticker)가
           그림·글자 윤곽을 크게 부풀려(dilate) 한 덩어리 흰 판으로 잇고, 모서리를 둥글게 다듬은 뒤 그림자를 깐다 */
        const STICKER_FILTER = "url(#cg-sticker)";
        let tiltIdx = 0;
        /* [사용자 요청 2026-12-07] 일러스트 메뉴판 꾸밈 — 테이프는 몇 장에만 (숫자 배지가 붙는 보물창고는 피한다) */
        const TAPE_AT = { 0: { rotate: -7 }, 3: { rotate: 5 }, 5: { rotate: -4 } };
        // 2열 구역의 좌우 빈 자리 폭 — 낙서는 여기에만 둔다 (스티커·글씨와 안 겹치게)
        const sideM = Math.floor((W - colW2 * 2 - (gap * 2 + 10)) / 2);
        const SIDE_DOODLES = [
          [{ kind: "sparkle", top: "30%", side: "left", size: 16, rotate: 8 }, { kind: "leaf", top: "62%", side: "right", size: 20, rotate: -14 }],
          [{ kind: "trail", top: "26%", side: "left", size: 24, rotate: -6 }, { kind: "star", top: "58%", side: "right", size: 18, rotate: 10 }],
        ];
        return (
          <div style={{ paddingBottom: 8 }}>
            {/* 받을 보상이 있는 칸의 그림 흔들림 — 3.5초 중 앞쪽 잠깐만 살랑, 나머지는 쉰다. 움직임 줄이기 설정이면 멈춘다 */}
            <style>{`
              @keyframes cgShake{0%,100%{transform:rotate(0)}3%{transform:rotate(-7deg)}6%{transform:rotate(6deg)}9%{transform:rotate(-5deg)}12%{transform:rotate(3deg)}15%{transform:rotate(-1deg)}18%{transform:rotate(0)}}
              .cg-shake{animation:cgShake 3.5s ease-in-out 0.6s infinite;transform-origin:50% 85%}
              @media (prefers-reduced-motion: reduce){.cg-shake{animation:none}}
            `}</style>
            {/* 스티커 필터 — 윤곽을 10px 부풀리고(dilate) 흐림→문턱으로 모서리를 둥글린 흰 판 + 아래 그림자 */}
            <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
              <filter id="cg-sticker" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
                <feMorphology in="SourceAlpha" operator="dilate" radius="10" result="fat" />
                <feGaussianBlur in="fat" stdDeviation="4" result="fatBlur" />
                <feComponentTransfer in="fatBlur" result="blob">
                  <feFuncA type="table" tableValues="0 0 0 1 1 1 1" />
                </feComponentTransfer>
                <feFlood floodColor="#FFFDF9" result="paper" />
                <feComposite in="paper" in2="blob" operator="in" result="sticker" />
                <feGaussianBlur in="blob" stdDeviation="3" result="sb" />
                <feOffset in="sb" dy="3" result="so" />
                <feFlood floodColor="rgba(120,90,50,0.22)" result="sc" />
                <feComposite in="sc" in2="so" operator="in" result="shadow" />
                <feMerge>
                  <feMergeNode in="shadow" />
                  <feMergeNode in="sticker" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </svg>
            {/* 수첩 바탕 — 아주 연한 크림 + 은은한 점무늬 */}
            <div style={{ position: "relative", background: "#FBF7EE", backgroundImage: "radial-gradient(rgba(155,114,74,0.12) 1px, transparent 1px)",
              backgroundSize: "16px 16px", borderRadius: NOTEBOOK_RADIUS, padding: `10px ${PAD}px 28px`, marginTop: 6 }}>
            {/* 손그림 이중 테두리 + 모서리 낙서 (바닥 층) */}
            <NotebookFrame />
            <Doodle kind="sparkle" size={14} rotate={-10} opacity={0.32} style={{ top: 12, right: 14 }} />
            <Doodle kind="paws" size={22} rotate={-18} opacity={0.26} style={{ bottom: 6, right: 16 }} />
            {sections.map((sec, si) => (
              <div key={sec.title} style={{ position: "relative", marginTop: si ? 24 : 10 }}>
                {/* 2열 구역의 좌우 여백 낙서 — 빈 자리가 충분할 때만 */}
                {sec.items.length !== 3 && sideM >= 22 && (SIDE_DOODLES[si] || []).map((d, di) => (
                  <Doodle key={di} kind={d.kind} size={d.size} rotate={d.rotate} opacity={0.3}
                    style={{ top: d.top, [d.side]: Math.max(0, Math.round((sideM - d.size) / 2)) }} />
                ))}
                {/* [사용자 확정 2026-12-04] 구역 제목 + 오른쪽으로 이어지는 얇은 선 하나로만 구역을 나눈다 */}
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  {/* [사용자 확정 2026-12-07] 글씨 위계 — 구역 제목은 일반 고딕으로 힘을 빼고, 메뉴 이름(써라운드)이 주인공 */}
                  <span style={{ fontFamily: GOTHIC, fontSize: 12, fontWeight: 600, color: "rgba(93, 70, 51, 0.65)", letterSpacing: -0.2, whiteSpace: "nowrap" }}>{sec.title}</span>
                  {/* [사용자 요청 2026-12-07] 딱딱한 직선 대신 연한 점선 */}
                  <span aria-hidden="true" style={{ flex: 1, height: 0, borderTop: "1.5px dashed rgba(155, 114, 74, 0.25)" }} />
                </div>
                {(() => {
                  const three = sec.items.length === 3;
                  const icon = three ? icon3 : icon2;
                  return (
                <div style={{ position: "relative", zIndex: 1, display: "grid", alignItems: "stretch",
                  ...(three
                    /* [사용자 요청 2026-12-07] 스티커 좌우 간격을 약간 벌린다 (3열 +6px · 2열 +10px) */
                    ? { gridTemplateColumns: "repeat(3, minmax(0, 1fr))", columnGap: gap + 6 }
                    : { gridTemplateColumns: `repeat(2, ${colW2}px)`, justifyContent: "center", columnGap: gap * 2 + 10 }),
                  rowGap: 14 }}>
                  {sec.items.map(st => { const ti = tiltIdx++; return (
                    /* 기울기는 바깥 래퍼에만 — 안쪽 그림의 흔들림(cg-shake)·버튼 눌림 효과와 transform 이 겹치지 않게 */
                    <div key={st.key} style={{ position: "relative", minWidth: 0, display: "flex", overflow: "visible",
                      transform: `rotate(${TILTS[ti % TILTS.length]}deg)` }}>
                    {TAPE_AT[ti] && <Tape rotate={TAPE_AT[ti].rotate} top={4} />}
                    <button type="button" onClick={st.onPress} className="icon-tap" aria-label={`${st.name} 열기`}
                      style={{ width: "100%", minWidth: 0, boxSizing: "border-box", cursor: "pointer", overflow: "visible",
                        background: "none", border: "none",
                        /* 3열은 칸이 좁아 좌우 여백을 줄여 글자 자리를 준다 — 흰 판은 필터로 칸 밖까지 번지므로 모양은 같다
                           (360px 폰에서 '상장 보관함'이 '상장 보…'로 잘렸다) */
                        padding: three ? `${CARD_PX}px 2px ${CARD_PX - 2}px` : `${CARD_PX}px ${CARD_PX}px ${CARD_PX - 2}px`,
                        /* 다이컷 스티커 — 그림·글자 둘레를 따라 흰 윤곽(상하좌우로 번지게)을 두르고, 그 아래 옅은 그림자.
                           그림·배지·글자를 한 덩어리로 감싸 모양 그대로 오려 낸 것처럼 보인다 */
                        filter: STICKER_FILTER,
                        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", fontFamily: "inherit" }}>
                      <span style={{ width: "100%", height: icon, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {/* [사용자 확정 2026-12-07] 강조 표시 — 그림 칸(relative) 우상단에 배지 하나, shake 면 그림만 가끔 살랑.
                            배지 우선순위: 숫자 > NEW > 빨간 점 (한 칸에 하나만) */}
                        <span style={{ position: "relative", width: icon, height: icon, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <span className={st.shake ? "cg-shake" : undefined}
                            style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%" }}>
                            {st.img ? (
                              <img src={`assets/camp/${st.img}`} alt="" draggable={false}
                                style={{ width: icon, height: icon, display: "block", objectFit: "contain", objectPosition: "center" }} />
                            ) : <EmojiIcon emoji={st.emoji} size={Math.round(icon * 0.6)} />}
                          </span>
                          {st.countBadge > 0 ? (
                            <span aria-label={`${st.countBadge}개`} style={{ position: "absolute", top: Math.round(icon * 0.04), right: Math.round(icon * 0.04),
                              minWidth: 22, height: 22, padding: "0 6px", boxSizing: "border-box", borderRadius: 999,
                              background: "#F07A2E", color: "#fff", border: "2px solid #FFFDF8", boxShadow: "0 2px 5px rgba(208,102,43,0.35)",
                              fontFamily: GOTHIC, fontSize: 12, fontWeight: 900, lineHeight: "18px", textAlign: "center", pointerEvents: "none" }}>
                              {st.countBadge > 99 ? "99+" : st.countBadge}</span>
                          ) : st.newBadge ? (
                            <span className="km-keep" aria-label="새로 받음" style={{ position: "absolute", top: Math.round(icon * 0.05), right: Math.round(icon * 0.02),
                              padding: "2px 5px", borderRadius: 999, background: "#F07A2E", color: "#fff", border: "1.5px solid #FFFDF8",
                              boxShadow: "0 2px 5px rgba(208,102,43,0.35)", fontFamily: GOTHIC, fontSize: 9.5, fontWeight: 900,
                              lineHeight: 1.1, letterSpacing: 0.2, pointerEvents: "none" }}>NEW</span>
                          ) : st.dotBadge ? (
                            <span aria-label="확인할 것 있음" style={{ position: "absolute", top: Math.round(icon * 0.08), right: Math.round(icon * 0.08),
                              width: 8, height: 8, borderRadius: "50%", background: "#E5484D", boxShadow: "0 0 0 2px #FFFDF8",
                              pointerEvents: "none" }} />
                          ) : null}
                        </span>
                      </span>
                      <span style={{ marginTop: 6, fontSize: tF, fontWeight: 900, color: INK, letterSpacing: -0.4, lineHeight: 1.2,
                        whiteSpace: "nowrap", wordBreak: "keep-all", maxWidth: "100%", overflow: "hidden", textOverflow: "ellipsis" }}>{st.name}</span>
                      {/* [사용자 요청 2026-12-07] 부제는 자르지 않는다 — 칸보다 길면 낱말 단위로 줄을 바꿔 다 보여 준다
                          (예: '연속 0일 · 진화 +7일'이 좁은 폰·큰 글씨 설정에서 '…'로 잘렸다) */}
                      {st.badge && (
                        <span style={{ marginTop: 2, fontFamily: GOTHIC, fontSize: st.alert ? sF : sF + 0.5, fontWeight: st.alert ? 700 : 500,
                          color: st.alert ? "#D0662B" : "rgba(93, 70, 51, 0.68)",
                          letterSpacing: -0.3, lineHeight: 1.25, whiteSpace: "normal", wordBreak: "keep-all", maxWidth: "100%", textAlign: "center" }}>
                          {/* '\n'은 줄바꿈 자리(예: 나의 펫 '최고기록 N일' / '진화 M일').
                              ' · ' 앞뒤 덩어리는 안 쪼갠다 — 좁으면 점에서 줄이 바뀐다 */}
                          {String(st.badge).split("\n").map((line, li) => (
                            <span key={li} style={{ display: "block" }}>
                              {line.split(" · ").map((part, i, arr) => (
                                <Fragment key={i}><span style={{ display: "inline-block", whiteSpace: "nowrap" }}>{part}{i < arr.length - 1 ? "\u00A0·" : ""}</span>{i < arr.length - 1 ? " " : ""}</Fragment>
                              ))}
                            </span>
                          ))}
                        </span>
                      )}
                    </button>
                    </div>
                  ); })}
                </div>
                ); })()}
              </div>
            ))}
            </div>
          </div>
        );
      })() : (
            <div style={{ display: "grid", gridTemplateColumns: `repeat(2, ${S.cellW}px)`,
        justifyContent: "space-between", rowGap: S.rowGap, columnGap: S.colGap, paddingBottom: 6 }}>
        {stations.map(st => (
          <button key={st.key} type="button" onClick={st.onPress} className="icon-tap"
            aria-label={`${st.name} 열기`}
            style={{ width: S.cellW, border: "none", background: "none", padding: 0, cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center",
              fontFamily: "inherit" }}>
            {/* 그림 원화가 아직 없는 칸(은행 — 2026-11-20)은 이모지로 같은 자리를 채운다 */}
            {st.img ? (
              <img src={`assets/camp/${st.img}`} alt="" draggable={false}
                style={{ width: S.iconW, height: S.iconH, display: "block",
                  objectFit: "contain", objectPosition: "center bottom" }} />
            ) : (
              <span style={{ width: S.iconW, height: S.iconH, display: "flex",
                alignItems: "center", justifyContent: "center" }}>
                <EmojiIcon emoji={st.emoji} size={Math.round(S.iconW * 0.62)} />
              </span>
            )}
            <span style={{ marginTop: S.labelGap, fontSize: S.labelF, fontWeight: 900, color: INK,
              letterSpacing: -0.2, whiteSpace: "nowrap" }}>{st.name}</span>
            {st.badge && (
              <span style={{ marginTop: 2, fontSize: Math.round(S.labelF * 0.72), fontWeight: st.alert ? 900 : 800,
                color: st.alert ? "#D0662B" : INK_SUB, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                maxWidth: "100%" }}>{st.badge}</span>
            )}
          </button>
        ))}
      </div>
      )}
    </div>
  );
}
