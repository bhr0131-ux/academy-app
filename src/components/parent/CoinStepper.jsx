/* ════════════════════════════════════════════════════════════════════════
   CoinStepper — 미션 보상 코인 입력 ( − [💎 숫자] ＋  ⭐ 10점 )
   ────────────────────────────────────────────────────────────────────────
   [사용자 요청 2026-12-11] 미션 추가 팝업(App)과 미션 탭 수정 창(ManageItemModal)을 같은 모양으로.
     · − / ＋ 는 1씩, 0 ~ max 범위에서 멈춘다 (끝에서는 흐리게·누를 수 없음)
     · 가운데 숫자는 직접 눌러 입력할 수도 있다 (검사는 저장할 때 — 부르는 쪽 그대로)
     · 오른쪽 ⭐ 10점 은 완료하면 늘 받는 점수 안내 (바꾸는 칸 아님)

   props
     value(string|number) · onChange(string) · max · disabled
     coinEmoji · xpEmoji · xpLabel · label · ariaLabel
   ════════════════════════════════════════════════════════════════════════ */
import { C, FS, FW, RAD, SUB_LABEL } from "../../data/tokens.js";
import EmojiIcon from "../EmojiIcon.jsx";

export default function CoinStepper({ value, onChange, max = 999, disabled = false, coinEmoji = "💎", xpEmoji = "⭐", xpLabel = "10점",
  label = "보상", ariaLabel = "보상 코인" }) {
  const n = Number(value);
  const cur = Number.isFinite(n) ? n : 0;
  const step = (d) => { const next = Math.max(0, Math.min(max, Math.round(cur) + d)); onChange(String(next)); };
  const btn = (off) => ({ width: 34, height: 34, flexShrink: 0, borderRadius: RAD.sm, border: `1px solid ${C.border}`, background: "#fff",
    color: C.text, fontSize: 18, fontWeight: FW.bold, lineHeight: 1, padding: 0, fontFamily: "inherit",
    cursor: off ? "default" : "pointer", opacity: off ? 0.35 : 1, display: "flex", alignItems: "center", justifyContent: "center" });
  const minOff = disabled || cur <= 0, maxOff = disabled || cur >= max;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", opacity: disabled ? 0.5 : 1 }}>
      {/* 숫자 칸 안의 브라우저 기본 위아래 화살표는 숨긴다 — − / ＋ 가 그 일을 한다 */}
      <style>{".cs-nospin::-webkit-inner-spin-button,.cs-nospin::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.cs-nospin{-moz-appearance:textfield;appearance:textfield}"}</style>
      {label && <span style={{ fontSize: FS.sub, fontWeight: FW.bold, color: C.text, flexShrink: 0, marginRight: 2 }}>{label}</span>}
      <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
        <button type="button" aria-label="1 줄이기" disabled={minOff} onClick={() => step(-1)} style={btn(minOff)}>−</button>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 4, height: 34, padding: "0 8px", borderRadius: RAD.sm,
          border: `1px solid ${C.border}`, background: "#fff", boxSizing: "border-box" }}>
          <EmojiIcon emoji={coinEmoji} size={15} />
          <input type="number" inputMode="numeric" min="0" max={max} value={value} disabled={disabled} aria-label={ariaLabel} className="cs-nospin"
            onChange={e => onChange(e.target.value)}
            style={{ width: 40, border: "none", outline: "none", background: "transparent", padding: 0, textAlign: "center",
              fontSize: FS.body, fontWeight: FW.bold, color: "#2E8FD6", fontFamily: "inherit" }} />
        </span>
        <button type="button" aria-label="1 늘리기" disabled={maxOff} onClick={() => step(1)} style={btn(maxOff)}>＋</button>
      </div>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 3, marginLeft: 4, fontSize: FS.sub, ...SUB_LABEL, whiteSpace: "nowrap" }}>
        <EmojiIcon emoji={xpEmoji} size={13} />{xpLabel}
      </span>
    </div>
  );
}
