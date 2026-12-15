/* ════════════════════════════════════════════════════════════════════════
   ResetAllConfirmModal — 설정 탭 '전체 데이터 초기화' 전에 백업부터 권하는 확인 창
   ────────────────────────────────────────────────────────────────────────
   [사용자 요청 2026-12-15]
     · 백업 먼저 하기        → 창을 닫고 기존 백업(onBackup) 실행
     · 백업 없이 바로 초기화 → 창을 닫고 기존 비밀번호 확인(onReset → askPin) 으로
     · 취소 / ✕               → 닫기만
   개발자 도구의 '💣 앱 전체 초기화'는 이 창을 거치지 않는다.
   ════════════════════════════════════════════════════════════════════════ */
import { C, FS, FW, RAD, CLOSE_BTN } from "../../data/tokens.js";
import CareIcon from "./CareIcons.jsx";

export default function ResetAllConfirmModal({ th, familyConnected = false, onBackup, onReset, onClose }) {
  const main = th?.main || "#3B7ECD";
  return (
    <div role="dialog" aria-label="전체 데이터 초기화 확인" onClick={onClose}
      style={{ position: "fixed", inset: 0, background: "rgba(20,20,40,0.55)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 20 }}>
      <div onClick={e => e.stopPropagation()}
        style={{ position: "relative", background: "#fff", borderRadius: RAD.lg, padding: "24px 20px 18px", width: "100%", maxWidth: 350, boxSizing: "border-box", animation: "popInUp .22s ease both" }}>
        <button aria-label="닫기" onClick={onClose} style={{ ...CLOSE_BTN, position: "absolute", top: 14, right: 14 }}>✕</button>

        <div aria-hidden="true" style={{ width: 52, height: 52, borderRadius: "50%", margin: "4px auto 12px", background: `${C.red}14`, color: C.red,
          display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CareIcon name="warn" size={26} />
        </div>
        <h3 style={{ margin: "0 0 10px", textAlign: "center", fontSize: FS.modalTitle, fontWeight: FW.bold, color: C.text }}>전체 데이터를 초기화할까요?</h3>
        <p style={{ margin: "0 0 18px", textAlign: "center", fontSize: FS.body, fontWeight: FW.normal, color: C.sub, lineHeight: 1.6, wordBreak: "keep-all", whiteSpace: "pre-line" }}>
          {"등록한 모든 아이, 학원, 미션, 상장과 도감까지 전부 삭제되며 되돌릴 수 없어요.\n초기화하기 전에 데이터를 백업해 두시겠어요?"}
          {familyConnected && <span style={{ display: "block", marginTop: 8, fontSize: FS.sub, color: main }}>가족 공유 연결은 그대로 남고, 다시 열면 가족 데이터를 받아와요.</span>}
        </p>

        <button onClick={onBackup} className="jelly-tap"
          style={{ width: "100%", padding: 14, borderRadius: RAD.md, border: "none", background: main, color: "#fff", fontSize: FS.title, fontWeight: FW.bold, cursor: "pointer", fontFamily: "inherit", marginBottom: 8 }}>
          백업 먼저 하기
        </button>
        <button onClick={onReset} className="jelly-tap"
          style={{ width: "100%", padding: 13, borderRadius: RAD.md, border: `1.5px solid ${C.red}45`, background: `${C.red}0D`, color: C.red, fontSize: FS.cardTitle, fontWeight: FW.bold, cursor: "pointer", fontFamily: "inherit", marginBottom: 8 }}>
          백업 없이 바로 초기화
        </button>
        <button onClick={onClose} className="jelly-tap"
          style={{ width: "100%", padding: 12, borderRadius: RAD.md, border: `1px solid ${C.border}`, background: "#F3F4F6", color: C.sub, fontSize: FS.cardTitle, fontWeight: FW.normal, cursor: "pointer", fontFamily: "inherit" }}>
          취소
        </button>
      </div>
    </div>
  );
}
