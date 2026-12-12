/* ════════════════════════════════════════════════════════════════════════
   DiscoveryIcon — 발견(도감) 그림 한 장 [사용자 확정 2026-12-07]
   ────────────────────────────────────────────────────────────────────────
   도감 관련 그림은 전부 이것으로 그린다 — 발견 도감 칸·발견 기록·분류 제목,
   탐험 지도의 '발견!' 칩, 무대의 발견 한 줄, 탐험일지 '오늘의 발견' 메모.
   그림은 Fluent 3D(public/assets/discovery/<id>.webp, 거미만 사용자 원화)라
   어느 기기에서나 같다. 파일이 없거나 못 읽으면 예전처럼 EmojiIcon(Twemoji/글자)으로.

   props
     d     : 발견 { id, emoji } — getDiscovery(id) 결과를 그대로 넘기면 된다
     size  : 숫자(px) 또는 CSS 길이("1em") — EmojiIcon 과 같은 뜻(글자 크기)
     style : 감싸는 칸 스타일 (글 속에 끼울 땐 verticalAlign 등)
   ════════════════════════════════════════════════════════════════════════ */

import { useState } from "react";
import EmojiIcon from "./EmojiIcon.jsx";
import { discoveryArt } from "../data/discoveries.js";

export default function DiscoveryIcon({ d, size = 24, style }) {
  /* [버그 수정 2026-12-12] '그림 실패'는 그 그림(주소)에만 붙인다 — 같은 칸에 다른 그림이 오면 다시 시도 */
  const [badSrc, setBadSrc] = useState(null);
  if (!d) return null;
  const src = discoveryArt(d);
  const bad = !!src && badSrc === src;
  const setBad = () => setBadSrc(src);
  if (!src || bad) return <EmojiIcon emoji={d.emoji} size={size} style={style} />;
  const len = typeof size === "number" ? `${size}px` : size;
  return (
    <span style={{ width: len, height: len, flexShrink: 0, display: "inline-flex", alignItems: "center",
      justifyContent: "center", lineHeight: 1, ...style }}>
      {/* EmojiIcon 과 같은 규칙 — 그림은 글자칸보다 살짝 크게(110%) 그려야 이모지와 눈 크기가 맞는다 */}
      <img src={src} alt={d.emoji || ""} draggable={false} onError={() => setBad(true)}
        style={{ width: "110%", height: "110%", display: "block", objectFit: "contain" }} />
    </span>
  );
}
