import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/* ════════════════════════════════════════════════════════════════════════
   엄마 화면 첫 사용 가이드 — [사용자 확정 2026-12-07]
   ────────────────────────────────────────────────────────────────────────
   두 장짜리 설명 팝업(CoachmarkOverlay) 대신, 실제 화면의 버튼을 하나씩 짚는다.
   · 짚을 자리는 data-guide="..." 가 달린 요소 — getBoundingClientRect() 로 위치를 잡는다.
   · 그 자리만 밝게 뚫고(스포트라이트) 나머지는 어둡게 덮는다. 뚫린 자리만 눌린다.
   · 말풍선은 대상이 화면 아래쪽이면 위에, 위쪽이면 아래에 뜬다.
   · 어느 단계로 넘어갈지는 App.jsx 가 실제 행동(학원 저장·미션 저장·탭 이동)을 보고 정한다.
     이 컴포넌트는 '지금 어디를 짚을지(target)·무슨 말을 할지(text)'만 받아 그린다.
   [2026-12-08 아이 화면 안내(KidTour)도 같이 쓴다]
     · onNext·nextLabel — 말풍선 안 [다음] 버튼 (설명만 하는 단계)
     · target 이 없으면(center) 화면 가운데 말풍선 — dim=false 면 어둡게 덮지 않는다(띠링 연출이 보이게)
     · extra — 설명과 [다음] 사이에 넣을 그림 · centerArrow — 가운데 말풍선 위 꼭지
     · skipLabel — '건너뛰기' 글자 바꾸기 · holeClick=false — 짚은 자리도 눌리지 않게(설명만)
   ════════════════════════════════════════════════════════════════════════ */

const PAD = 6;          // 대상 둘레 여백
const GAP = 14;         // 대상과 말풍선 사이
const DIM = "rgba(15,16,30,0.62)";

function readRect(target) {
  if (!target) return null;
  const el = document.querySelector(`[data-guide="${target}"]`);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (r.width === 0 && r.height === 0) return null;
  return { top: r.top, left: r.left, width: r.width, height: r.height, el };
}

export default function ParentGuide({ target, text, sub, stepNo, total = 3, hidden, onSkip, accent = "#3B7ECD",
  onNext, nextLabel = "다음", skipLabel = "건너뛰기", dim = true, centerTop = null, holeClick = true, extra = null, centerArrow = false }) {
  const [rect, setRect] = useState(null);
  const scrolledFor = useRef("");

  /* 위치 추적 — 스크롤·화면 회전·탭 전환·목록 펼침으로 대상이 움직여도 따라간다 */
  useLayoutEffect(() => {
    if (hidden) { setRect(null); return undefined; }
    let raf = 0;
    const update = () => {
      const r = readRect(target);
      setRect(prev => {
        if (!r) return null;
        if (prev && Math.abs(prev.top - r.top) < 0.5 && Math.abs(prev.left - r.left) < 0.5
          && Math.abs(prev.width - r.width) < 0.5 && Math.abs(prev.height - r.height) < 0.5) return prev;
        return { top: r.top, left: r.left, width: r.width, height: r.height };
      });
      /* 대상이 화면 밖이면 한 번만 가운데로 끌어온다 (하단 고정 메뉴처럼 늘 보이는 건 그대로) */
      if (r && scrolledFor.current !== target) {
        scrolledFor.current = target;
        const vh = window.innerHeight;
        if (r.top < 60 || r.top + r.height > vh - 90) r.el.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    };
    const onMove = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    const iv = setInterval(update, 250);
    window.addEventListener("resize", onMove);
    window.addEventListener("scroll", onMove, true);
    return () => {
      clearInterval(iv); cancelAnimationFrame(raf);
      window.removeEventListener("resize", onMove);
      window.removeEventListener("scroll", onMove, true);
    };
  }, [target, hidden]);

  /* 단계가 바뀌면 말풍선이 살짝 튀어나오게 — key 로 다시 그린다 */
  const [bump, setBump] = useState(0);
  useEffect(() => { setBump(b => b + 1); }, [target]);

  if (hidden) return null;
  const vw = window.innerWidth, vh = window.innerHeight;
  const swallow = (e) => { e.preventDefault(); e.stopPropagation(); };

  /* 말풍선 머리(단계 점·건너뛰기)와 본문 — 짚는 단계와 가운데 단계가 같이 쓴다 */
  const bubbleBody = (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, position: "relative" }}>
        <span style={{ fontSize: 12, fontWeight: 900, color: "#fff", background: accent, borderRadius: 99, padding: "2px 9px" }}>
          {stepNo} / {total}
        </span>
        <span style={{ display: "flex", gap: 4 }}>
          {Array.from({ length: total }, (_, i) => (
            <span key={i} style={{ width: i + 1 === stepNo ? 16 : 6, height: 6, borderRadius: 99, background: i + 1 <= stepNo ? accent : "#D9DEE8" }} />
          ))}
        </span>
        {onSkip && (
          <button type="button" onClick={onSkip}
            style={{ marginLeft: "auto", border: "none", background: "none", color: "#8890B0", fontSize: 13, fontWeight: 800,
              cursor: "pointer", padding: "10px 4px", margin: "-10px -4px -10px auto" }}>
            {skipLabel}
          </button>
        )}
      </div>
      <p style={{ margin: 0, fontSize: 15.5, fontWeight: 900, color: "#1A1A35", lineHeight: 1.45, whiteSpace: "pre-line", position: "relative" }}>
        {text}
      </p>
      {sub && (
        <p style={{ margin: "8px 0 0", padding: "8px 10px", borderRadius: 10, background: `${accent}12`, fontSize: 13, fontWeight: 700,
          color: "#3A4058", lineHeight: 1.5, whiteSpace: "pre-line", position: "relative" }}>
          {sub}
        </p>
      )}
      {extra && <div style={{ marginTop: 10, position: "relative" }}>{extra}</div>}
      {onNext && (
        <button type="button" onClick={onNext} className="jelly-tap"
          style={{ display: "block", width: "100%", marginTop: 12, padding: "11px 0", borderRadius: 12, border: "none", background: accent,
            color: "#fff", fontSize: 15, fontWeight: 900, cursor: "pointer", fontFamily: "inherit", position: "relative" }}>
          {nextLabel}
        </button>
      )}
    </>
  );
  const keyframes = (
    <style>{`
      @keyframes pgPulse { 0%,100% { opacity: .95; transform: scale(1); } 50% { opacity: .35; transform: scale(1.04); } }
      @keyframes pgRingIn { from { opacity: 0; transform: scale(1.12); } to { opacity: 1; transform: scale(1); } }
      @keyframes pgPop { from { opacity: 0; transform: scale(.85); } to { opacity: 1; transform: scale(1); } }
    `}</style>
  );

  /* 짚을 대상이 없는 단계 — 화면 가운데(또는 centerTop) 말풍선. 뒤는 눌리지 않는다 */
  if (!target) {
    const BWc = Math.min(330, vw - 32);
    return createPortal(
      <div className="pm-type" aria-live="polite">
        <div onClick={swallow} style={{ position: "fixed", inset: 0, zIndex: 9990, background: dim ? DIM : "transparent", touchAction: "none" }} />
        <div key={bump} role="dialog" aria-label="사용 안내"
          style={{ position: "fixed", zIndex: 9992, left: (vw - BWc) / 2, width: BWc, boxSizing: "border-box",
            ...(centerTop != null ? { top: centerTop } : { top: "50%", transform: "translateY(-50%)" }),
            background: "#fff", borderRadius: 18, padding: "14px 16px 14px", boxShadow: "0 14px 40px rgba(0,0,0,0.28)", wordBreak: "keep-all" }}>
          {/* 위쪽 연출(띠링 등)과 이어지게 — 말풍선 위 가운데 꼭지 */}
          {centerArrow && <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: -7, width: 16, height: 16, marginLeft: -8,
            background: "#fff", transform: "rotate(45deg)", borderRadius: 3 }} />}
          <div style={{ animation: "pgPop .28s cubic-bezier(.2,1.4,.4,1) both" }}>{bubbleBody}</div>
        </div>
        {keyframes}
      </div>,
      document.body
    );
  }
  if (!rect) return null;

  const hole = {
    top: Math.max(0, rect.top - PAD),
    left: Math.max(0, rect.left - PAD),
    width: Math.min(vw, rect.width + PAD * 2),
    height: rect.height + PAD * 2,
  };
  const holeBottom = hole.top + hole.height, holeRight = hole.left + hole.width;
  const cx = rect.left + rect.width / 2;
  const below = rect.top + rect.height / 2 < vh / 2;     // 대상이 위쪽이면 말풍선은 아래
  const BW = Math.min(320, vw - 24);
  const bLeft = Math.min(Math.max(12, cx - BW / 2), vw - BW - 12);
  const arrowX = Math.min(Math.max(18, cx - bLeft), BW - 18);

  /* 뚫린 자리 바깥 네 조각 — 투명하지만 눌림을 막는다 (어두운 색은 스포트라이트 그림자가 칠한다) */
  const block = { position: "fixed", zIndex: 9990, background: "transparent", touchAction: "none" };

  /* body 로 바로 띄운다 — 화면 안쪽 칸에 두면 하단 고정 메뉴(zIndex 900)보다 아래 층에 갇혀 메뉴가 어두워지지 않았다 */
  return createPortal(
    <div className="pm-type" aria-live="polite">
      <div style={{ ...block, top: 0, left: 0, right: 0, height: hole.top }} onClick={swallow} />
      <div style={{ ...block, top: holeBottom, left: 0, right: 0, bottom: 0 }} onClick={swallow} />
      <div style={{ ...block, top: hole.top, left: 0, width: hole.left, height: hole.height }} onClick={swallow} />
      <div style={{ ...block, top: hole.top, left: holeRight, right: 0, height: hole.height }} onClick={swallow} />
      {/* 설명만 하는 단계 — 짚은 자리도 눌리지 않게 (holeClick=false) */}
      {!holeClick && <div style={{ ...block, top: hole.top, left: hole.left, width: hole.width, height: hole.height }} onClick={swallow} />}

      {/* 스포트라이트 — 큰 그림자로 바깥을 어둡게, 자신은 눌림을 그대로 통과시킨다.
          단계가 바뀌면 이전 자리에서 미끄러져 오지 않고 새 자리에 바로 나타난다 (key=target) */}
      <div key={target || ""} style={{
        position: "fixed", zIndex: 9991, pointerEvents: "none",
        top: hole.top, left: hole.left, width: hole.width, height: hole.height,
        borderRadius: 14, boxShadow: `0 0 0 9999px ${DIM}`,
      }}>
        <div style={{ position: "absolute", inset: -3, animation: "pgRingIn .25s ease-out both" }}>
          <div style={{
            position: "absolute", inset: 0, borderRadius: 16, border: "2.5px solid #fff",
            animation: "pgPulse 1.4s ease-in-out infinite",
          }} />
        </div>
      </div>

      {/* 말풍선 */}
      <div key={bump} role="dialog" aria-label="사용 안내"
        style={{
          position: "fixed", zIndex: 9992, left: bLeft, width: BW, boxSizing: "border-box",
          ...(below ? { top: holeBottom + GAP } : { bottom: vh - hole.top + GAP }),
          background: "#fff", borderRadius: 18, padding: "14px 16px 12px",
          boxShadow: "0 14px 40px rgba(0,0,0,0.28)", wordBreak: "keep-all",
          animation: "pgPop .28s cubic-bezier(.2,1.4,.4,1) both",
          transformOrigin: `${arrowX}px ${below ? "0%" : "100%"}`,
        }}>
        <span aria-hidden="true" style={{
          position: "absolute", left: arrowX - 8, width: 16, height: 16, background: "#fff",
          transform: "rotate(45deg)", borderRadius: 3,
          ...(below ? { top: -7 } : { bottom: -7 }),
        }} />
        {bubbleBody}
      </div>

      {keyframes}
    </div>,
    document.body
  );
}
