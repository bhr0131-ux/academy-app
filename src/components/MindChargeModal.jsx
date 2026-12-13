import { CAMP_SHEET } from "../data/tokens.js";
import { MIND_CHARGE_TITLE, MIND_CHARGE_BUTTON } from "../data/weeklyReport.js";
import { ExButton } from "./KidGameModals.jsx";

/* ── 🌱 마음 충전소 (브랜딩 3단계 2026-12-13) ──────────────────────────────
   어제 미션을 하나도 못 한 다음 날, 아이 화면에 처음 들어올 때 하루 한 번.
   빨간 '실패' 표시 대신 따뜻한 복귀 응원 — 버튼 하나로 오늘 미션으로 보낸다.
   line: 보여 줄 문구 (data/weeklyReport.js pickMindLine) */
export default function MindChargeModal({ open, line, onStart }) {
  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label="마음 충전 완료"
      style={{ position: "fixed", inset: 0, zIndex: 10000, background: "rgba(40,30,15,0.55)",
        display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ width: "100%", maxWidth: 360, borderRadius: 22, overflow: "hidden", background: CAMP_SHEET.bodyBg,
        boxShadow: "0 18px 50px rgba(40,30,15,0.35)", animation: "popInUp .28s ease-out" }}>
        <div style={{ padding: "16px 20px 14px", background: CAMP_SHEET.headerBg, color: CAMP_SHEET.headerText }}>
          <div style={{ fontSize: 18, fontWeight: 900, lineHeight: 1.35 }}>{MIND_CHARGE_TITLE}</div>
        </div>
        <div style={{ padding: "24px 22px 20px", textAlign: "center" }}>
          <div style={{ fontSize: 58, lineHeight: 1, animation: "popInUp .4s ease-out" }}>🔋</div>
          <div style={{ marginTop: 14, fontSize: 18, fontWeight: 900, color: CAMP_SHEET.text, lineHeight: 1.5, wordBreak: "keep-all" }}>
            {line}
          </div>
          <div style={{ marginTop: 18 }}>
            <ExButton tone="main" onClick={onStart} style={{ width: "100%" }}>{MIND_CHARGE_BUTTON}</ExButton>
          </div>
        </div>
      </div>
    </div>
  );
}
