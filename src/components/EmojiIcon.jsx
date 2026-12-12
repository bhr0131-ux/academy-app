/* ════════════════════════════════════════════════════════════════════════
   EmojiIcon — 이모지 자리에 앱이 들고 있는 그림(Twemoji SVG)을 그린다
   ────────────────────────────────────────────────────────────────────────
   [사용자 확정 2026-08-17] 보상 목록의 이모지는 선 아이콘 말고 지금 이모지와
   최대한 비슷하게 — 그래서 그림을 앱이 직접 들고 간다 (src/data/rewardEmoji.js).
   [사용자 확정 2026-09-27] 같은 방식을 보상 밖(학원 종류·재화·상자)으로 넓혔다.
   화면에서 이모지를 그릴 일이 생기면 글자 대신 이걸 쓴다 — 그래야 엄마 폰과
   아이 폰에서 같은 그림이 나온다.

   못 찾으면 예전 그대로 운영체제 이모지를 쓴다. 두 경우 모두 같은 자리·같은
   크기를 차지하도록 감싸는 span 하나로 맞춘다 — 폴백이 섞여도 줄이 안 흔들린다.
     · 그림이 있는 경우  : <img> (onError 로 한 번 더 폴백 — 파일이 빠져도 안전)
     · 그림이 없는 경우  : 글자 그대로

   size 는 '이모지 글자 크기'를 뜻한다. 숫자(px)도 되고 "clamp(20px,7vw,32px)"
   같은 CSS 길이 문자열도 된다. 그림은 그보다 살짝 크게(115%) 그려야 운영체제
   이모지와 눈으로 비슷해 보인다 — 이모지 글리프는 글자칸 안에 여백을 두고
   그려지는데 SVG 는 꽉 차기 때문이다.

   글 사이에 끼워 넣을 때는 style 로 세로 위치를 잡아 준다
   (예: style={{ verticalAlign:"-0.18em", marginRight:4 }}).
   ════════════════════════════════════════════════════════════════════════ */

import { useState } from "react";
import { emojiFileName, hasEmojiArt, customEmojiArt } from "../data/rewardEmoji.js";

export default function EmojiIcon({ emoji, size = 24, style }) {
  /* [버그 수정 2026-12-12] '그림 실패'는 그 그림(주소)에만 붙인다 — 같은 칸에 다른 그림이 오면 다시 시도 */
  const [failedKey, setFailedKey] = useState(null);
  const failed = failedKey === emoji;
  const setFailed = () => setFailedKey(emoji);
  const len = typeof size === "number" ? `${size}px` : size;
  const box = { width: len, height: len, flexShrink: 0, display: "inline-flex",
    alignItems: "center", justifyContent: "center", lineHeight: 1, ...style };

  if (!emoji) return <span style={box} />;
  if (failed || !hasEmojiArt(emoji)) {
    return <span style={{ ...box, fontSize: len }}>{emoji}</span>;
  }
  /* 유니코드에 없는 앱 그림(보물상자 등) — 같은 그림체 SVG 라 크기 규칙도 같다 (2026-12-06) */
  const custom = customEmojiArt(emoji);
  return (
    <span style={box}>
      <img src={custom || `assets/emoji/${emojiFileName(emoji)}.svg`} alt={emoji} draggable={false}
        onError={() => setFailed(true)}
        style={{ width: "115%", height: "115%", display: "block" }} />
    </span>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   EmojiText — 글 속에 섞인 이모지만 골라 그림으로 바꿔 준다
   ────────────────────────────────────────────────────────────────────────
   [사용자 확정 2026-09-27] 토스트·모달 문구는 `${TM.coinEmoji} 코인이 부족해요`
   처럼 문자열 한 덩어리라 이모지 자리에 컴포넌트를 끼울 수가 없었다. 그래서
   문자열을 받아 이모지만 잘라 내고 그 자리에 EmojiIcon 을 넣는다 —
   부르는 쪽 문구는 그대로 두고 감싸기만 하면 된다.

     <EmojiText>{toast}</EmojiText>

   크기는 기본 1em — 감싼 글자 크기를 그대로 따라가므로 어디에 써도 맞는다.
   그림이 없는 이모지는 손대지 않고 글자 그대로 흘려보낸다 (EmojiIcon 과 같은 규칙).
   문자열이 아닌 것(이미 JSX)은 그대로 돌려준다.
   ════════════════════════════════════════════════════════════════════════ */

/* 이모지 한 덩어리 — 국기(지역표시 2개) · 기본 이모지 + 변이선택자/키캡 · ZWJ 로 이은 것 */
const EMOJI_RE = /(?:[\u{1F1E6}-\u{1F1FF}]{2}|[\u{1F000}-\u{1FAFF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{2600}-\u{26FF}][\u{FE0F}\u{20E3}]?(?:\u{200D}[\u{1F000}-\u{1FAFF}\u{2300}-\u{27BF}][\u{FE0F}]?)*)/gu;

export function EmojiText({ children, size = "1em", style }) {
  if (typeof children !== "string" || !children) return children ?? null;
  const out = [];
  let last = 0, i = 0;
  for (const m of children.matchAll(EMOJI_RE)) {
    if (!hasEmojiArt(m[0])) continue;
    if (m.index > last) out.push(children.slice(last, m.index));
    out.push(
      <EmojiIcon key={`e${i++}`} emoji={m[0]} size={size}
        style={{ verticalAlign: "-0.18em", ...style }} />
    );
    last = m.index + m[0].length;
  }
  if (!out.length) return children;
  if (last < children.length) out.push(children.slice(last));
  return <>{out}</>;
}
