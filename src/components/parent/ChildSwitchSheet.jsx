/* ════════════════════════════════════════════════════════════════════════
   ChildSwitchSheet — 엄마 모드 맨 위 아이 이름을 누르면 뜨는 '아이 선택' 시트
   ────────────────────────────────────────────────────────────────────────
   [사용자 요청 2026-12-11] 인스타그램 계정 전환처럼 —
     · 아이 줄을 누르면 그 아이로 바뀌고 닫힌다 (지금 아이는 ✓)
     · 줄 오른쪽 [수정] 은 그 아이 정보 수정 창
     · 맨 아래 [＋ 아이 추가]
   ════════════════════════════════════════════════════════════════════════ */
import { C, FS, FW, RAD, CLOSE_BTN, mixWhite } from "../../data/tokens.js";
import ChildFace from "./ChildFace.jsx";

export default function ChildSwitchSheet({ children = [], currentId, getTheme, onPick, onEdit, onAdd, onClose }) {
  return (
    <div role="dialog" aria-label="아이 선택" onClick={onClose}
      style={{ position: "fixed", inset: 0, background: "rgba(20,20,40,0.45)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 950 }}>
      <div onClick={e => e.stopPropagation()}
        style={{ background: "#fff", borderRadius: "22px 22px 0 0", padding: "10px 18px calc(22px + env(safe-area-inset-bottom))", width: "100%", maxWidth: 430,
          maxHeight: "80vh", overflowY: "auto", boxSizing: "border-box", animation: "popInUp .22s ease both" }}>
        <div aria-hidden="true" style={{ width: 38, height: 4, borderRadius: 2, background: "#E5E7EB", margin: "0 auto 12px" }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
          <h3 style={{ margin: 0, fontSize: FS.title, fontWeight: FW.bold, color: C.text }}>아이 선택</h3>
          <button aria-label="닫기" onClick={onClose} style={CLOSE_BTN}>✕</button>
        </div>

        {children.map(c => {
          const sel = String(c.id) === String(currentId);
          const main = getTheme(c).main;
          return (
            <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: `1px solid ${C.border}` }}>
              <button data-guide={c.sample ? "child-sample" : undefined} onClick={() => onPick(c.id)} aria-pressed={sel} className="jelly-tap"
                style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", padding: "2px 0", cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}>
                <span style={{ width: 46, height: 46, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden",
                  background: mixWhite(main, 0.82), boxShadow: sel ? `0 0 0 2px #fff, 0 0 0 4px ${main}` : "none" }}>
                  <ChildFace child={c} size={c.photo ? 46 : 36} />
                </span>
                <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 16, fontWeight: sel ? 900 : 700, color: C.text }}>{c.name}</span>
                {sel && <span aria-hidden="true" style={{ flexShrink: 0, width: 22, height: 22, borderRadius: "50%", background: main, color: "#fff", fontSize: 13, fontWeight: 900,
                  display: "flex", alignItems: "center", justifyContent: "center" }}>✓</span>}
              </button>
              {onEdit && <button onClick={() => onEdit(c)} className="jelly-tap" aria-label={`${c.name} 정보 수정`}
                style={{ flexShrink: 0, padding: "6px 12px", borderRadius: RAD.sm, border: `1px solid ${C.border}`, background: "#fff", color: C.sub, fontSize: FS.sub, fontWeight: 800, cursor: "pointer", fontFamily: "inherit" }}>수정</button>}
            </div>
          );
        })}

        {/* 가족 공유 제한 기기(할머니 등)는 수정·추가 없이 고르기만 (onEdit·onAdd 를 안 넘긴다) */}
        {onAdd && <button onClick={onAdd} className="jelly-tap"
          style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", padding: "12px 0 4px", cursor: "pointer", fontFamily: "inherit", textAlign: "left" }}>
          <span aria-hidden="true" style={{ width: 46, height: 46, borderRadius: "50%", flexShrink: 0, border: `1.5px dashed ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 24, color: C.sub, lineHeight: 1 }}>＋</span>
          <span style={{ fontSize: 16, fontWeight: 800, color: C.text }}>아이 추가</span>
        </button>}
      </div>
    </div>
  );
}
