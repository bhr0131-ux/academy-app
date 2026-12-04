import { useEffect, useState } from "react";
import { CLOSE_BTN, C, FS, FW, RAD } from "../../data/tokens.js";
import { NAV_ICONS } from "./ParentNav.jsx";
import { NAV_LABEL, NAV_ICON, NAV_MID_DEFAULT, normalizeNavOrder } from "../../data/navOrder.js";

/* ════════════════════════════════════════════════════════════════════════
   NavOrderSheet — [기타] > '하단 탭 순서 변경' (사용자 확정 2026-11-30)
   홈·기타는 잠금(고정), 가운데 셋만 ▲▼ 로 옮긴다. [기본 순서로 되돌리기] · [저장].
   그리기만 한다 — 저장은 App(onSave).
   props: open, order(가운데 셋), onSave(order), onClose, th

   NavOrderHint — 하단 바 바로 위에 뜨는 가벼운 1회 안내
   props: onGo(), onClose(), th
   ════════════════════════════════════════════════════════════════════════ */
const Lock = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="10.5" width="14" height="9.5" rx="2.2" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
  </svg>
);

export default function NavOrderSheet({ open, order, onSave, onClose, th }) {
  const [mid, setMid] = useState(NAV_MID_DEFAULT);
  useEffect(() => { if (open) setMid(normalizeNavOrder(order)); }, [open, order]);
  if (!open) return null;
  const main = th?.main || "#E8669A";
  const move = (i, d) => setMid(p => { const n = [...p]; [n[i], n[i + d]] = [n[i + d], n[i]]; return n; });
  const arrow = (on) => ({ width: 36, height: 34, borderRadius: 10, border: `1px solid ${on ? main + "55" : C.border}`,
    background: on ? `${main}10` : "#F5F6F9", color: on ? main : "#C9CDD6", fontSize: 13, fontWeight: FW.bold,
    cursor: on ? "pointer" : "default", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center" });
  const Row = ({ k, locked, i }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: RAD.md,
      border: `1px solid ${C.border}`, background: locked ? "#F7F8FB" : "#fff" }}>
      <span style={{ color: locked ? "#A8AEC0" : main, display: "flex" }}>{NAV_ICONS[NAV_ICON[k]]}</span>
      <span style={{ flex: 1, fontSize: FS.title, fontWeight: FW.bold, color: locked ? "#A8AEC0" : C.text }}>{NAV_LABEL[k]}</span>
      {locked ? (
        <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: "#A8AEC0", fontSize: FS.sub, fontWeight: FW.semi }}><Lock />고정</span>
      ) : (<>
        <button aria-label={`${NAV_LABEL[k]} 위로`} disabled={i === 0} onClick={() => move(i, -1)} style={arrow(i > 0)}>▲</button>
        <button aria-label={`${NAV_LABEL[k]} 아래로`} disabled={i === mid.length - 1} onClick={() => move(i, 1)} style={arrow(i < mid.length - 1)}>▼</button>
      </>)}
    </div>
  );
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(20,20,40,0.5)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 320 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: "22px 22px 0 0", padding: "22px 20px calc(26px + env(safe-area-inset-bottom))",
        width: "100%", maxWidth: 430, margin: "0 auto", boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <p style={{ flex: 1, margin: 0, fontSize: FS.modalTitle, fontWeight: FW.bold, color: C.text }}>하단 탭 순서 변경</p>
          <button onClick={onClose} aria-label="닫기" style={CLOSE_BTN}>✕</button>
        </div>
        <p style={{ margin: "0 0 14px", fontSize: FS.sub, color: C.sub }}>위에서부터 하단 탭의 왼쪽 → 오른쪽 순서예요</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          <Row k="home" locked />
          {mid.map((k, i) => <Row key={k} k={k} i={i} />)}
          <Row k="etc" locked />
        </div>
        <div style={{ textAlign: "center", marginTop: 14 }}>
          <button onClick={() => setMid(NAV_MID_DEFAULT)}
            style={{ border: "none", background: "none", color: C.sub, fontSize: FS.sub, fontWeight: FW.bold, textDecoration: "underline", cursor: "pointer", fontFamily: "inherit", padding: 6 }}>
            기본 순서로 되돌리기
          </button>
        </div>
        <button onClick={() => onSave && onSave(mid)}
          style={{ width: "100%", marginTop: 8, padding: 14, borderRadius: RAD.md, border: "none", background: th?.grad || main, color: "#fff",
            fontSize: FS.title, fontWeight: FW.bold, cursor: "pointer", fontFamily: "inherit" }}>저장</button>
      </div>
    </div>
  );
}

export function NavOrderHint({ onGo, onClose, th, bottom }) {
  const main = th?.main || "#E8669A";
  return (
    <div role="status" style={{ position: "fixed", left: 0, right: 0, bottom, zIndex: 899, pointerEvents: "none", padding: "0 12px 8px" }}>
      <div style={{ maxWidth: 406, margin: "0 auto", pointerEvents: "auto", background: "#fff", borderRadius: 14,
        border: `1.5px solid ${main}55`, boxShadow: `0 8px 22px ${main}2E, 0 2px 6px rgba(0,0,0,0.06)`, padding: "10px 12px",
        display: "flex", alignItems: "center", gap: 8, animation: "popInUp .25s ease both" }}>
        <p style={{ flex: 1, minWidth: 0, margin: 0, fontSize: 13, fontWeight: FW.bold, color: C.text, lineHeight: 1.4 }}>자주 쓰는 순서대로 탭 위치를 바꿀 수 있어요!</p>
        <button onClick={onGo} style={{ flexShrink: 0, border: "none", borderRadius: 9, background: main, color: "#fff", fontSize: 12, fontWeight: FW.bold,
          padding: "7px 10px", cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>순서 바꾸기</button>
        <button onClick={onClose} style={{ flexShrink: 0, border: `1px solid ${C.border}`, borderRadius: 9, background: "#fff", color: C.sub, fontSize: 12, fontWeight: FW.bold,
          padding: "6px 9px", cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>닫기</button>
      </div>
    </div>
  );
}
