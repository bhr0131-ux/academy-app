/* ════════════════════════════════════════════════════════════════════════
   FamilyShareCard — 설정 탭 '가족 공유' 카드 (사용자 확정 2026-12-08)
   ────────────────────────────────────────────────────────────────────────
   회원가입 없이 6자리 가족 코드 + 닉네임으로 엄마·아빠·아이 기기를 잇는다.
     연결 전  [가족 공유 시작하기]  [가족 코드로 연결하기]
     연결 후  가족 코드 크게 + [코드 복사] + '실시간 동기화 중' · 연결된 가족(닉네임 칩) · [가족 공유 연결 끊기]
   저장·동기화는 utils/useFamilySync.js 가 맡고, 여기는 그리기와 입력만 한다.
   ════════════════════════════════════════════════════════════════════════ */
import { useState } from "react";
import { createPortal } from "react-dom";
import { C, FS, FW, RAD, SUB_LABEL, CLOSE_BTN } from "../../data/tokens.js";
import CareIcon from "./CareIcons.jsx";

const GREEN = "#1F9D55";

export default function FamilyShareCard({ family, th, card, title, defaultNick = "엄마", onCopy, showToast = () => {} }) {
  const [modal, setModal] = useState(null);      // start | join | joinConfirm | rename | leave
  const [nick, setNick] = useState("");
  const [code, setCode] = useState("");
  const [foundId, setFoundId] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const f = family || {};
  const live = f.status === "live";
  const open = (m) => { setErr(""); setBusy(false); setModal(m); };
  const close = () => { if (!busy) setModal(null); };
  const nickOk = nick.trim().length > 0 && nick.trim().length <= 10;

  const doStart = async () => {
    if (!nickOk) { setErr("닉네임을 1~10자로 적어 주세요"); return; }
    setBusy(true); setErr("");
    try { await f.start(nick.trim()); setModal(null); showToast("가족 공유를 시작했어요 ✓"); }
    catch (e) { setErr(friendly(e)); }
    setBusy(false);
  };
  const doLookup = async () => {
    if (!/^\d{6}$/.test(code.trim())) { setErr("6자리 숫자 코드를 적어 주세요"); return; }
    if (!nickOk) { setErr("닉네임을 1~10자로 적어 주세요"); return; }
    setBusy(true); setErr("");
    try {
      const id = await f.lookup(code.trim());
      if (!id) { setErr("이 코드로 연결된 가족을 찾지 못했어요"); setBusy(false); return; }
      setFoundId(id); setBusy(false); setModal("joinConfirm");
    } catch (e) { setErr(friendly(e)); setBusy(false); }
  };
  const doJoin = async () => {
    setBusy(true); setErr("");
    try { await f.join(code.trim(), foundId, nick.trim()); setModal(null); showToast("가족과 연결됐어요 ✓"); }
    catch (e) { setErr(friendly(e)); }
    setBusy(false);
  };
  const doRename = async () => {
    if (!nickOk) { setErr("닉네임을 1~10자로 적어 주세요"); return; }
    setBusy(true); setErr("");
    try { await f.rename(nick.trim()); setModal(null); showToast("닉네임을 바꿨어요 ✓"); }
    catch (e) { setErr(friendly(e)); }
    setBusy(false);
  };
  const doLeave = async () => {
    setBusy(true);
    try { await f.leave(); setModal(null); showToast("가족 공유 연결을 끊었어요"); }
    catch (e) { setErr(friendly(e)); }
    setBusy(false);
  };

  const btnMain = { width: "100%", padding: 12, borderRadius: RAD.md, fontSize: FS.body, fontWeight: FW.bold, cursor: "pointer",
    fontFamily: "inherit", boxSizing: "border-box" };
  const inp = { width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: RAD.md, border: `1px solid ${C.border}`,
    fontSize: FS.title, fontFamily: "inherit", outline: "none", background: "#fff", color: C.text };
  const lbl = { display: "block", fontSize: FS.sub, fontWeight: FW.semi, color: C.sub, margin: "0 0 6px" };

  return (
    <div style={card}>
      <p className="pm-title" style={{ ...title, margin: "0 0 4px" }}>
        <span style={{ color: th.main, display: "flex", flexShrink: 0 }}><CareIcon name="teacher" size={15} /></span>가족 공유
      </p>

      {!f.connected ? (<>
        <p style={{ fontSize: 13, ...SUB_LABEL, margin: "0 0 12px", lineHeight: 1.5 }}>
          엄마·아빠·아이 휴대폰을 6자리 가족 코드로 이어, 미션·학원·점수를 실시간으로 함께 봐요.
        </p>
        <button onClick={() => { setNick(defaultNick); open("start"); }} className="jelly-tap"
          style={{ ...btnMain, border: "none", background: th.main, color: "#fff", marginBottom: 9 }}>가족 공유 시작하기</button>
        <button onClick={() => { setNick(""); setCode(""); open("join"); }} className="jelly-tap"
          style={{ ...btnMain, border: `1.5px solid ${th.main}35`, background: "#fff", color: th.main }}>가족 코드로 연결하기</button>
      </>) : (<>
        {/* 가족 코드 + 복사 + 상태 */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "8px 0 12px", padding: "12px 14px", borderRadius: RAD.md,
          background: th.light || `${th.main}12` }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <span style={{ display: "block", fontSize: FS.tag, ...SUB_LABEL }}>우리 가족 코드</span>
            <span style={{ display: "block", fontSize: 28, fontWeight: FW.bold, letterSpacing: 4, color: C.text, lineHeight: 1.2 }}>{f.code || "------"}</span>
          </div>
          <button onClick={() => onCopy && onCopy(f.code)} className="jelly-tap"
            style={{ flexShrink: 0, padding: "8px 12px", borderRadius: RAD.sm, border: `1px solid ${th.main}55`, background: "#fff",
              color: th.main, fontSize: FS.sub, fontWeight: FW.bold, cursor: "pointer", fontFamily: "inherit" }}>코드 복사</button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "4px 10px", borderRadius: 999,
            background: live ? `${GREEN}18` : f.status === "error" ? `${C.red}14` : "#F1F3F6",
            color: live ? GREEN : f.status === "error" ? C.red : C.sub, fontSize: FS.tag, fontWeight: FW.bold }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: live ? GREEN : f.status === "error" ? C.red : "#A0A6B4" }} />
            {live ? "실시간 동기화 중" : f.status === "error" ? "연결 문제 — 잠시 뒤 다시 이어져요" : "연결하는 중…"}
          </span>
        </div>

        {/* 연결된 가족 */}
        <p style={{ margin: "0 0 8px", fontSize: FS.sub, fontWeight: FW.semi, color: C.text }}>
          연결된 가족 <span style={{ color: C.sub, fontWeight: FW.normal }}>({(f.members || []).length}명)</span>
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 14 }}>
          {(f.members || []).map((m) => {
            const me = m.uid === f.uid;
            return (
              <span key={m.uid} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 10px", borderRadius: 999,
                border: `1px solid ${me ? th.main + "66" : C.border}`, background: me ? `${th.main}10` : "#fff",
                fontSize: FS.sub, fontWeight: FW.semi, color: C.text }}>
                {m.nickname || "가족"}{me && <span style={{ color: th.main, fontWeight: FW.bold }}>(나)</span>}
                {me && (
                  <button onClick={() => { setNick(f.nickname || m.nickname || ""); open("rename"); }} aria-label="내 닉네임 수정"
                    style={{ border: "none", background: "#fff", color: C.sub, fontSize: FS.tag, fontWeight: FW.semi, padding: "2px 7px",
                      borderRadius: 999, cursor: "pointer", fontFamily: "inherit", boxShadow: `inset 0 0 0 1px ${C.border}` }}>수정</button>
                )}
              </span>
            );
          })}
          {(f.members || []).length === 0 && <span style={{ fontSize: FS.sub, ...SUB_LABEL }}>불러오는 중…</span>}
        </div>

        <button onClick={() => open("leave")} className="jelly-tap"
          style={{ ...btnMain, border: `1px solid ${C.red}44`, background: "#fff", color: C.red }}>가족 공유 연결 끊기</button>
      </>)}

      {modal && createPortal(
        <div onClick={close} style={{ position: "fixed", inset: 0, background: "rgba(20,20,40,0.55)", display: "flex", alignItems: "center",
          justifyContent: "center", zIndex: 3000, padding: 20 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: RAD.lg, padding: 22, width: "100%", maxWidth: 360, boxSizing: "border-box" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: FS.modalTitle, fontWeight: FW.bold, color: C.text }}>
                {{ start: "가족 공유 시작하기", join: "가족 코드로 연결하기", joinConfirm: "이 기기 데이터를 바꿀까요?",
                  rename: "내 닉네임 수정", leave: "가족 공유 연결을 끊을까요?" }[modal]}
              </h3>
              <button onClick={close} aria-label="닫기" style={CLOSE_BTN}>✕</button>
            </div>

            {modal === "start" && (<>
              <p style={{ fontSize: FS.sub, ...SUB_LABEL, margin: "0 0 14px", lineHeight: 1.55 }}>
                지금 이 기기의 기록을 가족 공간에 올리고 6자리 가족 코드를 만들어요. 다른 가족은 그 코드로 연결하면 돼요.
              </p>
              <label style={lbl}>내 닉네임</label>
              <input value={nick} onChange={(e) => setNick(e.target.value)} maxLength={10} placeholder="예: 엄마, 아빠" style={inp} />
            </>)}
            {modal === "join" && (<>
              <label style={lbl}>가족 코드 (6자리)</label>
              <input value={code} onChange={(e) => setCode(e.target.value.replace(/[^0-9]/g, "").slice(0, 6))} inputMode="numeric"
                placeholder="예: 123456" style={{ ...inp, letterSpacing: 4, marginBottom: 12 }} />
              <label style={lbl}>내 닉네임</label>
              <input value={nick} onChange={(e) => setNick(e.target.value)} maxLength={10} placeholder="예: 아빠, 지우" style={inp} />
            </>)}
            {modal === "joinConfirm" && (
              <p style={{ fontSize: FS.body, color: C.text, margin: 0, lineHeight: 1.6, wordBreak: "keep-all" }}>
                가족 코드 <b>{code}</b>의 기록으로 <b style={{ color: C.red }}>이 기기에 있던 데이터를 바꿔요.</b><br />
                이 기기에만 있는 기록이 있다면 먼저 '데이터 백업하기'로 백업해 두세요.
              </p>
            )}
            {modal === "rename" && (<>
              <label style={lbl}>내 닉네임</label>
              <input value={nick} onChange={(e) => setNick(e.target.value)} maxLength={10} placeholder="예: 엄마" style={inp} />
            </>)}
            {modal === "leave" && (
              <p style={{ fontSize: FS.body, color: C.text, margin: 0, lineHeight: 1.6, wordBreak: "keep-all" }}>
                이 기기만 가족 공유에서 빠져요. 지금 기기에 있는 기록은 그대로 남고, 다른 가족의 기기는 계속 연결돼 있어요.
              </p>
            )}

            {err && <p style={{ margin: "10px 0 0", fontSize: FS.sub, color: C.red, fontWeight: FW.semi }}>{err}</p>}

            <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
              <button onClick={close} disabled={busy} style={{ ...btnMain, width: "auto", flex: "0 0 auto", padding: "12px 18px",
                border: `1px solid ${C.border}`, background: "#fff", color: C.sub }}>취소</button>
              <button disabled={busy}
                onClick={{ start: doStart, join: doLookup, joinConfirm: doJoin, rename: doRename, leave: doLeave }[modal]}
                style={{ ...btnMain, flex: 1, border: "none", opacity: busy ? 0.6 : 1,
                  background: modal === "leave" || modal === "joinConfirm" ? C.red : th.main, color: "#fff" }}>
                {busy ? "잠시만요…" : { start: "시작하기", join: "다음", joinConfirm: "네, 바꾸고 연결할게요", rename: "저장", leave: "연결 끊기" }[modal]}
              </button>
            </div>
          </div>
        </div>, document.body)}
    </div>
  );
}

/* 사용자에게 보여 줄 오류 문구 */
function friendly(e) {
  const m = String(e?.code || e?.message || e || "");
  if (/permission|PERMISSION_DENIED/i.test(m)) return "가족 공유 서버 권한 설정이 필요해요 (관리자 확인)";
  if (/unavailable|network|offline/i.test(m)) return "인터넷 연결을 확인해 주세요";
  if (/admin-restricted|operation-not-allowed/i.test(m)) return "익명 로그인이 꺼져 있어요 (관리자 확인)";
  return e?.message || "잠시 뒤 다시 해 주세요";
}
