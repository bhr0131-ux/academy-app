import { CAMP_SHEET } from "../data/tokens.js";
import { ExButton } from "./KidGameModals.jsx";

/* ── 📊 이번 주 나의 성실도 리포트 & 나만의 강점 배지 (브랜딩 3단계 2026-12-13) ──
   일요일 저녁 자동으로 한 번, 그리고 탐험 기록 시트의 버튼으로 언제든 연다.
   report: data/weeklyReport.js computeWeeklyReport 결과.
   다른 아이와의 비교는 없다 — 이번 주의 나만 보여 준다. */
const GREEN = "#4C9450", GREEN_SOFT = "#CFE6C4";

export default function WeeklyReportModal({ open, report, onClose }) {
  if (!open || !report) return null;
  const { days, story, badges } = report;
  const max = Math.max(1, ...days.map((d) => d.done));
  const BAR_H = 92;
  return (
    <div role="dialog" aria-modal="true" aria-label="이번 주 나의 성실도 리포트" onClick={onClose}
      style={{ position: "fixed", inset: 0, zIndex: 10000, background: "rgba(40,30,15,0.55)",
        display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()}
        style={{ width: "100%", maxWidth: 380, maxHeight: "calc(var(--am-vh, 100vh) - 32px)", display: "flex", flexDirection: "column",
          borderRadius: 22, overflow: "hidden", background: CAMP_SHEET.bodyBg,
          boxShadow: "0 18px 50px rgba(40,30,15,0.35)", animation: "popInUp .28s ease-out" }}>
        <div style={{ position: "relative", padding: "15px 48px 13px 20px", background: CAMP_SHEET.headerBg, color: CAMP_SHEET.headerText, flexShrink: 0 }}>
          <div style={{ fontSize: 18, fontWeight: 900 }}>📊 이번 주 나의 성실도 리포트</div>
          <button type="button" aria-label="닫기" onClick={onClose}
            style={{ position: "absolute", top: 8, right: 8, width: 40, height: 40, border: "none", background: "transparent",
              color: CAMP_SHEET.headerText, fontSize: 20, fontWeight: 900, cursor: "pointer" }}>✕</button>
        </div>

        <div style={{ padding: "14px 16px 16px", overflowY: "auto" }}>
          {/* 요일별 완료 막대 */}
          <div style={{ background: "#FFF9EC", border: "1.5px solid rgba(180,150,90,0.3)", borderRadius: 16, padding: "12px 10px 8px" }}>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 6, height: BAR_H + 20 }}>
              {days.map((d) => (
                <div key={d.date} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%" }}>
                  <div style={{ fontSize: 13, fontWeight: 900, color: d.done ? GREEN : "#C2B396", marginBottom: 3 }}>{d.future ? "" : d.done}</div>
                  <div style={{ width: "72%", maxWidth: 28, borderRadius: "8px 8px 3px 3px",
                    height: d.future ? 4 : Math.max(4, Math.round((d.done / max) * BAR_H)),
                    background: d.future ? "rgba(180,150,90,0.18)" : d.done ? `linear-gradient(180deg, #8CCB74, ${GREEN})` : GREEN_SOFT }} />
                </div>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 6, marginTop: 6 }}>
              {days.map((d) => (
                <div key={d.date} style={{ flex: 1, textAlign: "center", fontSize: 13, fontWeight: 800,
                  color: d.label === "일" ? "#D9534F" : d.label === "토" ? "#3B82C4" : CAMP_SHEET.textSub }}>{d.label}</div>
              ))}
            </div>
          </div>

          {/* 나의 한 주 이야기 */}
          <div style={{ marginTop: 14, fontSize: 14.5, fontWeight: 900, color: CAMP_SHEET.text }}>📖 나의 한 주 이야기</div>
          <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 7 }}>
            {story.map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 8, fontSize: 14.5, fontWeight: 700, color: CAMP_SHEET.text, lineHeight: 1.5, wordBreak: "keep-all" }}>
                <span style={{ color: GREEN, flexShrink: 0 }}>●</span><span>{t}</span>
              </div>
            ))}
          </div>

          {/* 나만의 강점 배지 */}
          <div style={{ marginTop: 16, fontSize: 14.5, fontWeight: 900, color: CAMP_SHEET.text }}>🏅 나는 이런 탐험가!</div>
          <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 8 }}>
            {badges.map((b) => (
              <div key={b.key} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 16,
                background: "linear-gradient(135deg, #FFF6D8, #FFEBB5)", border: "1.5px solid #E8C368", boxShadow: "0 2px 0 rgba(200,160,60,0.3)" }}>
                <span style={{ fontSize: 34, lineHeight: 1 }}>{b.emoji}</span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 15.5, fontWeight: 900, color: "#6B4400", wordBreak: "keep-all" }}>{b.name}</div>
                  <div style={{ marginTop: 2, fontSize: 13, fontWeight: 700, color: "#8A6A2A", wordBreak: "keep-all" }}>{b.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16 }}>
            <ExButton tone="main" onClick={onClose} style={{ width: "100%" }}>멋져요!</ExButton>
          </div>
        </div>
      </div>
    </div>
  );
}
