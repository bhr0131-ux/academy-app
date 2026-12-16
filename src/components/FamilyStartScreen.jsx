/* ════════════════════════════════════════════════════════════════════════
   FamilyStartScreen — 첫 실행 시작 화면 (사용자 요청 2026-12-16)
   ────────────────────────────────────────────────────────────────────────
   처음 켤 때 · 가족 연결이 없을 때 · 초기화 뒤 온보딩 앞에 뜬다.
     [새 가족 시작하기]      → 기존 온보딩(OnboardingFlow) 그대로
     [가족 코드로 들어가기]  → 6자리 코드 + '나는 누구인가요?' + 닉네임 → 참여 요청 → 승인 대기
   초대 링크(?join=코드)로 열면 코드 입력 화면이 바로 열린다.
   방장이 승인하면 useFamilySync 가 가족 데이터를 내려받고, App 이 온보딩을 끝낸다(역할에 맞는 화면으로).
   저장은 하지 않는다 — 대기 상태는 useFamilySync 의 v6_family_pending 이 맡는다.
   ════════════════════════════════════════════════════════════════════════ */
import { useEffect, useRef, useState } from "react";
import WhoPicker from "./parent/FamilyWhoPicker.jsx";
import { whoLabel } from "../data/familyRoles.js";

const TH = { main: "#3B7ECD", grad: "linear-gradient(135deg,#3B7ECD,#80A9DA)", faint: "#EEF4FB" };
const friendly = (e) => {
  const m = String(e?.message || e || "");
  if (/offline|network|unavailable/i.test(m)) return "인터넷 연결을 확인해 주세요";
  if (/permission/i.test(m)) return "이 코드로 참여할 수 없어요. 코드를 다시 확인해 주세요";
  return "잠시 뒤 다시 해 주세요";
};

export default function FamilyStartScreen({ family, initialCode = "", onClearCode = () => {}, onNew }) {
  const f = family || {};
  const [step, setStep] = useState(initialCode ? "join" : "pick");   // pick | join | confirm
  const [code, setCode] = useState(initialCode || "");
  const [who, setWho] = useState("");
  const [nick, setNick] = useState("");
  const [foundId, setFoundId] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  useEffect(() => { if (initialCode) onClearCode(); }, []);   // eslint-disable-line react-hooks/exhaustive-deps
  /* 대기가 저절로 풀리면(방장이 거절·요청 삭제) 알려 준다 — 이 화면에선 앱의 알림(토스트)이 안 보인다 */
  const wasPending = useRef(!!f.pending), cancelling = useRef(false);
  useEffect(() => {
    if (wasPending.current && !f.pending && !f.connected && !cancelling.current) {
      setStep("join"); setErr("참여 요청이 거절됐어요. 코드를 확인하고 다시 보내 주세요");
    }
    wasPending.current = !!f.pending; cancelling.current = false;
  }, [f.pending, f.connected]);

  const lookup = async () => {
    if (!/^\d{6}$/.test(code.trim())) { setErr("6자리 숫자 코드를 적어 주세요"); return; }
    if (!who) { setErr("‘나는 누구인가요?’를 골라 주세요"); return; }
    if (!nick.trim() || nick.trim().length > 10) { setErr("닉네임을 1~10자로 적어 주세요"); return; }
    setBusy(true); setErr("");
    try {
      const id = await f.lookup(code.trim());
      if (!id) { setErr("이 코드로 연결된 가족을 찾지 못했어요"); setBusy(false); return; }
      setFoundId(id); setStep("confirm");
    } catch (e) { setErr(friendly(e)); }
    setBusy(false);
  };
  const send = async () => {
    setBusy(true); setErr("");
    try { await f.requestToJoin(code.trim(), foundId, nick.trim(), who); }
    catch (e) { setErr(friendly(e)); }
    setBusy(false);
  };
  const cancel = async () => { cancelling.current = true; setBusy(true); setErr(""); try { await f.cancelRequest(); } catch (e) { /* 대기는 풀린다 */ } setBusy(false); setStep("join"); };

  const wrap = { position: "fixed", inset: 0, zIndex: 9999, background: "#fff", display: "flex", flexDirection: "column", wordBreak: "keep-all" };
  const body = { flex: 1, overflowY: "auto", padding: "28px 24px 12px", boxSizing: "border-box", width: "100%", maxWidth: 480, margin: "0 auto" };
  const h = { fontSize: 22, fontWeight: 900, color: "#1A1A35", margin: "0 0 8px", lineHeight: 1.35 };
  const sub = { fontSize: 14, color: "#8890B0", margin: "0 0 20px", fontWeight: 600, lineHeight: 1.55 };
  const lbl = { display: "block", fontSize: 15, fontWeight: 900, color: "#1A1A35", margin: "18px 0 8px" };
  const inp = { width: "100%", padding: "14px 16px", borderRadius: 14, border: "1.5px solid #E3E8F0", fontSize: 17, boxSizing: "border-box",
    outline: "none", fontWeight: 600, fontFamily: "inherit" };
  const btn = (main) => ({ flex: main ? 2 : 1, padding: 16, borderRadius: 14, fontSize: 16, fontWeight: main ? 900 : 800, cursor: "pointer",
    fontFamily: "inherit", border: main ? "none" : "1.5px solid #E3E8F0", background: main ? TH.grad : "#fff", color: main ? "#fff" : "#8890B0",
    opacity: busy ? 0.6 : 1 });
  const foot = { padding: "14px 24px 28px", display: "flex", gap: 10, width: "100%", maxWidth: 480, margin: "0 auto", boxSizing: "border-box" };
  const errP = err && <p role="alert" style={{ margin: "14px 0 0", fontSize: 14, fontWeight: 700, color: "#E5484D" }}>{err}</p>;

  /* 승인 대기 — 앱을 껐다 켜도 이어진다 */
  if (f.pending) return (
    <div style={wrap}>
      <div style={{ ...body, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
        <div style={{ fontSize: 54, marginBottom: 14, animation: "pulse 1.6s ease-in-out infinite" }} aria-hidden="true">⏳</div>
        <h2 style={h}>방장의 승인을 기다리고 있어요</h2>
        <p style={{ ...sub, margin: "0 0 18px" }}>
          방장 휴대폰의 설정 › 가족 공유에서<br />[승인 설정]을 마치면 바로 연결돼요.
        </p>
        <div style={{ padding: "12px 18px", borderRadius: 14, background: TH.faint, fontSize: 14, fontWeight: 700, color: "#3A4A66", lineHeight: 1.7 }}>
          가족 코드 <b>{f.pending.code}</b><br />
          {f.pending.who ? `${whoLabel(f.pending.who)} · ` : ""}{f.pending.nickname}
        </div>
        {errP}
      </div>
      <div style={foot}>
        <button onClick={cancel} disabled={busy} style={btn(false)}>{busy ? "잠시만요…" : "요청 취소"}</button>
      </div>
    </div>
  );

  if (step === "pick") return (
    <div style={wrap}>
      <div style={{ ...body, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <div style={{ fontSize: 58, lineHeight: 1 }} aria-hidden="true">🎒</div>
          <h1 style={{ ...h, fontSize: 25, margin: "14px 0 8px" }}>미션팡에 오신 걸 환영해요</h1>
          <p style={{ ...sub, margin: 0 }}>어떻게 시작할까요?</p>
        </div>
        <button onClick={onNew} className="jelly-tap" style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px", borderRadius: 18,
          border: "none", background: TH.grad, color: "#fff", cursor: "pointer", fontFamily: "inherit", textAlign: "left", marginBottom: 12,
          boxShadow: "0 8px 20px rgba(59,126,205,0.28)" }}>
          <span style={{ fontSize: 32 }} aria-hidden="true">🏡</span>
          <span style={{ flex: 1 }}>
            <span style={{ display: "block", fontSize: 18, fontWeight: 900 }}>새 가족 시작하기</span>
            <span style={{ display: "block", fontSize: 13, fontWeight: 600, opacity: 0.9, marginTop: 3 }}>처음 쓰는 집이에요. 아이 등록부터 할게요</span>
          </span>
        </button>
        <button onClick={() => { setErr(""); setStep("join"); }} className="jelly-tap" style={{ display: "flex", alignItems: "center", gap: 14,
          padding: "18px", borderRadius: 18, border: `2px solid ${TH.main}40`, background: "#fff", color: "#1A1A35", cursor: "pointer",
          fontFamily: "inherit", textAlign: "left" }}>
          <span style={{ fontSize: 32 }} aria-hidden="true">🔑</span>
          <span style={{ flex: 1 }}>
            <span style={{ display: "block", fontSize: 18, fontWeight: 900, color: TH.main }}>가족 코드로 들어가기</span>
            <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#8890B0", marginTop: 3 }}>가족이 먼저 쓰고 있어요. 6자리 코드를 받았어요</span>
          </span>
        </button>
      </div>
    </div>
  );

  if (step === "confirm") return (
    <div style={wrap}>
      <div style={body}>
        <h2 style={h}>참여 요청을 보낼까요?</h2>
        <p style={sub}>가족 코드 <b style={{ color: "#1A1A35" }}>{code}</b>의 방장에게 요청을 보내요.<br />
          방장이 승인하면 가족의 기록이 이 휴대폰에 그대로 보여요.</p>
        <div style={{ padding: "14px 16px", borderRadius: 14, background: TH.faint, fontSize: 15, fontWeight: 700, color: "#3A4A66", lineHeight: 1.8 }}>
          나는 <b>{whoLabel(who)}</b><br />닉네임 <b>{nick.trim()}</b>
        </div>
        {errP}
      </div>
      <div style={foot}>
        <button onClick={() => setStep("join")} disabled={busy} style={btn(false)}>← 뒤로</button>
        <button onClick={send} disabled={busy} style={btn(true)}>{busy ? "보내는 중…" : "참여 요청 보내기"}</button>
      </div>
    </div>
  );

  return (
    <div style={wrap}>
      <div style={body}>
        <h2 style={h}>가족 코드로 들어가기</h2>
        <p style={{ ...sub, margin: 0 }}>가족에게 받은 6자리 코드를 넣어 주세요.<br />방장이 승인하면 바로 함께 볼 수 있어요.</p>
        <label style={lbl} htmlFor="fs-code">가족 코드 (6자리)</label>
        <input id="fs-code" value={code} onChange={(e) => setCode(e.target.value.replace(/[^0-9]/g, "").slice(0, 6))} inputMode="numeric"
          placeholder="예: 123456" style={{ ...inp, letterSpacing: 5, fontSize: 20 }} />
        <span style={lbl}>나는 누구인가요?</span>
        <WhoPicker value={who} onChange={setWho} th={TH} />
        <label style={lbl} htmlFor="fs-nick">내 닉네임</label>
        <input id="fs-nick" value={nick} onChange={(e) => setNick(e.target.value)} maxLength={10} placeholder="예: 아빠, 할머니, 도윤" style={inp} />
        {errP}
      </div>
      <div style={foot}>
        <button onClick={() => { setErr(""); setStep("pick"); }} disabled={busy} style={btn(false)}>← 뒤로</button>
        <button onClick={lookup} disabled={busy} style={btn(true)}>{busy ? "찾는 중…" : "다음"}</button>
      </div>
    </div>
  );
}
