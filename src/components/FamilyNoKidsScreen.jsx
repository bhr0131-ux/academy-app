/* ════════════════════════════════════════════════════════════════════════
   FamilyNoKidsScreen — 가족 공유로 볼 수 있는 아이가 없을 때 (사용자 요청 2026-12-16)
   ────────────────────────────────────────────────────────────────────────
   아이·제한 보호자 기기에서 방장이 허용해 둔 아이를 모두 지우면 다른 아이를 보여 주지 않고 여기서 막는다.
   방장이 권한을 다시 설정하면 실시간으로 풀린다. 연결을 끊고 이 기기만 따로 쓸 수도 있다 (기록은 그대로).
   저장하지 않는다.
   ════════════════════════════════════════════════════════════════════════ */
import { useState } from "react";


export default function FamilyNoKidsScreen({ family }) {
  const f = family || {};
  const [ask, setAsk] = useState(false);
  const [busy, setBusy] = useState(false);
  const leave = async () => { setBusy(true); try { await f.leave(); } catch (e) { /* 오프라인이어도 이 기기 연결은 끊긴다 */ } setBusy(false); setAsk(false); };
  const btn = { width: "100%", padding: 15, borderRadius: 14, fontSize: 15, fontWeight: 800, cursor: "pointer", fontFamily: "inherit", boxSizing: "border-box" };
  return (
    <div style={{ position: "fixed", inset: 0, background: "#fff", display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", padding: 28, boxSizing: "border-box", textAlign: "center", wordBreak: "keep-all" }}>
      <div style={{ fontSize: 54, marginBottom: 14 }} aria-hidden="true">🔒</div>
      <h2 style={{ fontSize: 21, fontWeight: 900, color: "#1A1A35", margin: "0 0 10px", lineHeight: 1.4 }}>볼 수 있는 아이가 없어요</h2>
      <p style={{ fontSize: 14, fontWeight: 600, color: "#8890B0", margin: "0 0 24px", lineHeight: 1.6 }}>
        방장 휴대폰의 설정 › 가족 공유에서<br />이 기기 이름{f.nickname ? ` ‘${f.nickname}’` : ""}을 눌러 권한을 다시 설정해 주세요.<br />설정하면 바로 열려요.
      </p>
      <div style={{ width: "100%", maxWidth: 340 }}>
        {!ask ? (
          <button onClick={() => setAsk(true)} style={{ ...btn, border: "1.5px solid #E3E8F0", background: "#fff", color: "#8890B0" }}>가족 공유 연결 끊기</button>
        ) : (<>
          <p style={{ fontSize: 13.5, fontWeight: 700, color: "#3A4A66", margin: "0 0 10px", lineHeight: 1.55 }}>
            연결을 끊으면 이 기기는 따로 쓰게 돼요.<br />이 기기에 있는 기록은 지워지지 않아요.
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setAsk(false)} disabled={busy} style={{ ...btn, flex: 1, border: "1.5px solid #E3E8F0", background: "#fff", color: "#8890B0" }}>취소</button>
            <button onClick={leave} disabled={busy} style={{ ...btn, flex: 1, border: "none", background: "#E5484D", color: "#fff", opacity: busy ? 0.6 : 1 }}>
              {busy ? "잠시만요…" : "연결 끊기"}</button>
          </div>
        </>)}
        <p style={{ fontSize: 12, fontWeight: 600, color: "#A0A6C0", margin: "14px 0 0" }}>
          <span style={{ display: "inline-block", width: 7, height: 7, borderRadius: "50%", marginRight: 5,
            background: f.status === "live" ? "#1F9D55" : "#A0A6B4" }} />
          {f.status === "live" ? "가족과 실시간 연결 중" : "연결하는 중…"}
        </p>
      </div>
    </div>
  );
}
