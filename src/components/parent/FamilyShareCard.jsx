/* ════════════════════════════════════════════════════════════════════════
   FamilyShareCard — 설정 탭 '가족 공유' 카드 (사용자 확정 2026-12-08)
   ────────────────────────────────────────────────────────────────────────
   회원가입 없이 6자리 가족 코드 + 닉네임으로 엄마·아빠·아이 기기를 잇는다.
     연결 전  [가족 공유 시작하기]  [가족 코드로 연결하기]
     [2026-12-08] 방장 넘기기(칩 누르기·나갈 때 고르기) · 비상 이어받기(방장이 목록에 없을 때 버튼)
     연결 후  가족 코드 크게 + [코드 복사] + '실시간 동기화 중' · 연결된 가족(닉네임 칩) · [가족 공유 연결 끊기]
   [사용자 확정 2026-12-08] 방장 승인 — 코드로 연결하면 참여 요청만 보내고 '승인 대기'. 방장 카드 맨 위에 요청이 떠서 수락·거절한다.
   저장·동기화는 utils/useFamilySync.js 가 맡고, 여기는 그리기와 입력만 한다.
   ════════════════════════════════════════════════════════════════════════ */
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { C, FS, FW, RAD, SUB_LABEL, CLOSE_BTN } from "../../data/tokens.js";
import CareIcon from "./CareIcons.jsx";
import FamilyApproveSheet from "./FamilyApproveSheet.jsx";
import WhoPicker from "./FamilyWhoPicker.jsx";
import { whoLabel, roleLabel, normRole } from "../../data/familyRoles.js";

/* 초대 링크는 항상 공개 웹 주소로 — 앱(설치판) 안의 주소는 localhost 라 받는 쪽에서 열리지 않음 */
const INVITE_BASE_URL = "https://academy-app-253.pages.dev";

const GREEN = "#1F9D55";

export default function FamilyShareCard({ family, th, card, title, defaultNick = "엄마", onCopy, showToast = () => {},
  initialJoinCode = "", onClearJoinCode = () => {}, onModalChange = () => {}, askPin, kids = [] }) {
  const [modal, setModal] = useState(null);      // start | join | joinConfirm | waiting | rename | leave | member | transfer | kick | leaveTransfer | deleteRoom
  const [target, setTarget] = useState(null);    // 방장을 넘길 구성원 {uid, nickname}
  const [nick, setNick] = useState("");
  const [code, setCode] = useState("");
  const [foundId, setFoundId] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [who, setWho] = useState("");             // 참여할 때 '나는 누구인가요?' (familyRoles JOIN_WHO)
  const [sheet, setSheet] = useState(null);       // 승인 설정 창 {mode:"approve", req} | {mode:"edit", member}
  const [qr, setQr] = useState("");               // 초대 링크 QR (data URL)

  const f = family || {};
  const live = f.status === "live";
  /* 승인 대기 창은 대기가 끝나면(수락·거절·취소) 저절로 닫는다 */
  useEffect(() => { if (modal === "waiting" && !f.pending) setModal(null); }, [f.pending, modal]);
  const [deciding, setDeciding] = useState("");   // 수락·거절 누르는 중인 요청 uid
  /* [사용자 요청 2026-12-16] 수락은 바로 하지 않고 '승인 설정' 창 → 미리보기 → [이대로 승인하기] 에서 끝난다 */
  const confirmSheet = async (acc) => {
    if (sheet.mode === "approve") {
      await f.approve(sheet.req, acc);
      showToast(`${sheet.req.nickname || "가족"} 님을 가족으로 받았어요 ✓`);
    } else {
      await f.setMemberAccess(sheet.member.uid, acc);
      showToast(`${sheet.member.nickname || "가족"} 님 권한을 바꿨어요 ✓`);
    }
    setSheet(null);
  };
  const decide = async (req, ok) => {
    setDeciding(req.uid);
    try { await (ok ? f.approve(req) : f.reject(req)); showToast(ok ? `${req.nickname || "가족"} 님을 가족으로 받았어요 ✓` : "참여 요청을 거절했어요"); }
    catch (e) { showToast(friendly(e)); }
    setDeciding("");
  };
  const open = (m) => { setErr(""); setBusy(false); setModal(m); };
  /* 창이 떠 있는 동안 App 의 첫 사용 가이드를 잠시 숨긴다 (가이드가 창 위를 덮지 않게, 2026-12-08) */
  useEffect(() => { onModalChange(!!modal); }, [modal]);   // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => onModalChange(false), []);          // eslint-disable-line react-hooks/exhaustive-deps

  /* [사용자 요청 2026-12-08] 초대 링크(?join=코드)로 들어왔을 때 — 기기의 연결 정보를 다 읽은 뒤(f.ready) 한 번만 처리 */
  useEffect(() => {
    if (!/^\d{6}$/.test(initialJoinCode || "") || f.ready === false) return;
    if (!f.connected && !f.pending) { setCode(initialJoinCode); setNick(""); open("join"); }
    else showToast("이미 가족 공유에 연결돼 있어요");
    onClearJoinCode();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialJoinCode, f.ready]);

  /* [사용자 요청 2026-12-08] 초대하기 — 링크(?join=코드)와 코드를 함께 보낸다. 공유 창이 없으면 문구 전체를 복사 */
  const inviteUrl = f.code ? `${INVITE_BASE_URL}/?join=${f.code}` : "";
  useEffect(() => {
    if (!inviteUrl || !f.isOwner) { setQr(""); return; }
    let dead = false;
    import("qrcode").then((m) => (m.default || m).toDataURL(inviteUrl, { margin: 1, width: 240, errorCorrectionLevel: "M" }))
      .then((u) => { if (!dead) setQr(u); }).catch(() => {});
    return () => { dead = true; };
  }, [inviteUrl, f.isOwner]);
  const invite = async () => {
    const inviteUrl = `${INVITE_BASE_URL}/?join=${f.code}`;
    const shareText = `미션팡 가족 공유에 초대해요!\n아래 링크를 누르면 바로 연결할 수 있어요.\n${inviteUrl}\n(직접 입력할 땐 코드: ${f.code})`;
    if (navigator.share) {
      try { await navigator.share({ title: "미션팡 가족 공유", text: shareText }); }
      catch (e) { if (e && e.name !== "AbortError") showToast("공유하지 못했어요. 코드를 복사해 보내 주세요"); }
      return;
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(shareText);
      else if (onCopy) { onCopy(shareText); return; }
      showToast("초대 문구를 복사했어요 ✓");
    } catch (e) {
      if (onCopy) onCopy(shareText); else showToast("복사하지 못했어요. 코드를 직접 알려 주세요");
    }
  };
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
    if (!who) { setErr("‘나는 누구인가요?’를 골라 주세요"); return; }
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
    try { await f.requestToJoin(code.trim(), foundId, nick.trim(), who); setBusy(false); setModal("waiting"); return; }
    catch (e) { setErr(friendly(e)); }
    setBusy(false);
  };
  const doCancelRequest = async () => {
    setBusy(true);
    try { await f.cancelRequest(); showToast("참여 요청을 취소했어요"); } catch (e) { /* 무시 */ }
    setBusy(false); setModal(null);
  };
  const doRename = async () => {
    if (!nickOk) { setErr("닉네임을 1~10자로 적어 주세요"); return; }
    setBusy(true); setErr("");
    try { await f.rename(nick.trim()); setModal(null); showToast("닉네임을 바꿨어요 ✓"); }
    catch (e) { setErr(friendly(e)); }
    setBusy(false);
  };
  /* 방장 넘기기 — 다른 구성원 칩을 눌러서 */
  const others = (f.members || []).filter((m) => m.uid !== f.uid);
  const heirs = others.filter((m) => normRole(m.role) === "parent");   // 방장을 받을 수 있는 가족 (엄마·아빠 역할)
  const askMember = (m) => { setTarget(m); open("member"); };   // 방장: 다른 가족 칩 → [방장 넘기기] / [내보내기]
  const doKick = async () => {
    if (!target) return;
    setBusy(true); setErr("");
    try { await f.removeMember(target.uid); setModal(null); showToast(`${target.nickname || "가족"} 님을 가족 공유에서 내보냈어요`); }
    catch (e) { setErr(e?.code === "permission-denied" ? "권한이 없어요 (방장만 내보낼 수 있어요)" : "내보내지 못했어요. 잠시 뒤 다시 해 주세요"); }
    setBusy(false);
  };
  /* [사용자 요청 2026-12-16] 방장을 넘길 때는 보호자 비밀번호를 한 번 더 확인한다.
     비밀번호 창(App)이 이 창보다 아래 층이라, 먼저 이 창을 닫고 비밀번호가 맞으면 넘긴다 */
  const withPin = (run) => {
    if (!askPin) return false;
    setModal(null);
    askPin(async () => { try { await run(); } catch (e) { showToast(friendly(e)); } }, "👑 방장 넘기기");
    return true;
  };
  const doTransfer = async () => {
    if (!target) return;
    const t = target;
    if (withPin(async () => { await f.transferOwner(t.uid); showToast(`${t.nickname || "가족"} 님이 이제 방장이에요 ✓`); })) return;
    setBusy(true); setErr("");
    try { await f.transferOwner(target.uid); setModal(null); showToast(`${target.nickname || "가족"} 님이 이제 방장이에요 ✓`); }
    catch (e) { setErr(friendly(e)); }
    setBusy(false);
  };
  /* 연결 끊기 — 방장이고 다른 가족이 남아 있으면 먼저 넘길 사람을 고르게 한다 */
  const askLeave = () => {
    if (f.isOwner && heirs.length > 0) { setTarget(null); open("leaveTransfer"); }
    else open("leave");
  };
  const doLeaveTransfer = async () => {
    if (!target) { setErr("방장을 넘길 가족을 골라 주세요"); return; }
    const t = target;
    if (withPin(async () => { await f.transferOwner(t.uid); await f.leave(); showToast(`${t.nickname || "가족"} 님에게 방장을 넘기고 연결을 끊었어요`); })) return;
    setBusy(true); setErr("");
    try {
      await f.transferOwner(target.uid);
      await f.leave();
      setModal(null); showToast(`${target.nickname || "가족"} 님에게 방장을 넘기고 연결을 끊었어요`);
    } catch (e) { setErr(friendly(e)); }
    setBusy(false);
  };
  /* 비상 이어받기 — 방장이 구성원 목록에 없을 때 */
  const [claiming, setClaiming] = useState(false);
  const doClaim = async () => {
    setClaiming(true);
    try { await f.claimOwner(); showToast("이제 내가 방장이에요 ✓ 새 참여 요청을 수락할 수 있어요"); }
    catch (e) { showToast(friendly(e)); }
    setClaiming(false);
  };
  /* [사용자 확정 2026-12-10] 방장 전용 — 서버의 가족 방 데이터를 완전히 지운다 (각 기기 기록은 그대로) */
  const doDeleteRoom = async () => {
    setBusy(true); setErr("");
    try { await f.deleteRoom(); setModal(null); showToast("가족 방을 삭제했어요. 이 기기의 기록은 그대로예요"); }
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
    <div data-family-card style={{ ...card, scrollMarginTop: 12 }}>
      <p className="pm-title" style={{ ...title, margin: "0 0 4px" }}>
        <span style={{ color: th.main, display: "flex", flexShrink: 0 }}><CareIcon name="teacher" size={15} /></span>가족 공유
      </p>

      {!f.connected && f.pending ? (
        /* 요청한 기기 — 방장 승인 대기 */
        <div style={{ margin: "8px 0 0", padding: "14px", borderRadius: RAD.md, background: `${th.main}0F`, border: `1.5px dashed ${th.main}66` }}>
          <p style={{ margin: "0 0 4px", fontSize: FS.body, fontWeight: FW.bold, color: C.text }}>방장(가족)의 승인을 기다리고 있어요…</p>
          <p style={{ margin: "0 0 12px", fontSize: FS.sub, ...SUB_LABEL, lineHeight: 1.5 }}>
            가족 코드 {f.pending.code} · 내 닉네임 {f.pending.nickname}<br />방장이 수락하면 이 기기의 데이터가 가족 데이터로 바뀌고 바로 연결돼요.
          </p>
          <button onClick={() => open("waiting")} className="jelly-tap"
            style={{ ...btnMain, border: `1px solid ${C.border}`, background: "#fff", color: C.sub }}>참여 요청 취소</button>
        </div>
      ) : !f.connected ? (<>
        <p style={{ fontSize: 13, ...SUB_LABEL, margin: "0 0 12px", lineHeight: 1.5 }}>
          엄마·아빠·아이 휴대폰을 6자리 가족 코드로 이어, 미션·학원·점수를 실시간으로 함께 봐요.
        </p>
        <button onClick={() => { setNick(defaultNick); open("start"); }} className="jelly-tap"
          style={{ ...btnMain, border: "none", background: th.main, color: "#fff", marginBottom: 9 }}>가족 공유 시작하기</button>
        <button onClick={() => { setNick(""); setCode(""); setWho(""); open("join"); }} className="jelly-tap"
          style={{ ...btnMain, border: `1.5px solid ${th.main}35`, background: "#fff", color: th.main }}>가족 코드로 연결하기</button>
      </>) : (<>
        {/* 비상 — 방장이 구성원 목록에 없을 때 (방장이 나갔거나 앱을 지움). 자동으로 넘기지 않고 사람이 직접 이어받는다 */}
        {f.ownerMissing && !(f.access && f.access.limited) && (
          <div style={{ margin: "8px 0 10px", padding: "12px 14px", borderRadius: RAD.md, background: "#FFF1F0", border: `1.5px solid ${C.red}55` }}>
            <p style={{ margin: "0 0 10px", fontSize: FS.sub, fontWeight: FW.semi, color: C.text, lineHeight: 1.5, wordBreak: "keep-all" }}>
              현재 방장이 없어 새 참여 요청을 수락할 수 없어요
            </p>
            <button onClick={doClaim} disabled={claiming} className="jelly-tap"
              style={{ ...btnMain, padding: 10, border: "none", background: C.red, color: "#fff", opacity: claiming ? 0.6 : 1 }}>
              {claiming ? "잠시만요…" : "내가 방장 이어받기"}</button>
          </div>
        )}
        {/* 방장 — 대기 중인 참여 요청 (맨 위 강조) */}
        {f.isOwner && (f.requests || []).map((req) => (
          <div key={req.uid} style={{ margin: "8px 0 10px", padding: "12px 14px", borderRadius: RAD.md, background: "#FFF6E5",
            border: "1.5px solid #FFB547" }}>
            <p style={{ margin: "0 0 10px", fontSize: FS.body, fontWeight: FW.bold, color: C.text, wordBreak: "keep-all" }}>
              🔔 <b>{req.nickname || "가족"}</b> 님{req.who ? `(${whoLabel(req.who)})` : ""}이 가족 공유를 요청했어요
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              <button disabled={deciding === req.uid} onClick={() => decide(req, false)} className="jelly-tap"
                style={{ ...btnMain, flex: 1, width: "auto", padding: 10, border: `1px solid ${C.border}`, background: "#fff", color: C.sub }}>거절</button>
              <button disabled={deciding === req.uid} onClick={() => setSheet({ mode: "approve", req })} className="jelly-tap"
                style={{ ...btnMain, flex: 2, width: "auto", padding: 10, border: "none", background: th.main, color: "#fff",
                  opacity: deciding === req.uid ? 0.6 : 1 }}>{deciding === req.uid ? "잠시만요…" : "승인 설정"}</button>
            </div>
          </div>
        ))}
        {/* 가족 코드 + 복사 + 상태 */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "8px 0 12px", padding: "12px 14px", borderRadius: RAD.md,
          background: th.light || `${th.main}12` }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <span style={{ display: "block", fontSize: FS.tag, ...SUB_LABEL }}>우리 가족 코드</span>
            <span style={{ display: "block", fontSize: 28, fontWeight: FW.bold, letterSpacing: 4, color: C.text, lineHeight: 1.2 }}>{f.code || "------"}</span>
          </div>
          {/* [사용자 요청 2026-12-08] 초대하기(채움·주) + 코드 복사(흰·보조) — 세로로 나란히, 같은 너비 */}
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: 6, width: 88 }}>
            <button onClick={invite} disabled={!f.code} className="jelly-tap"
              style={{ padding: "8px 0", borderRadius: RAD.sm, border: "none", background: th.main,
                color: "#fff", fontSize: FS.sub, fontWeight: FW.bold, cursor: "pointer", fontFamily: "inherit" }}>초대하기</button>
            <button onClick={() => onCopy && onCopy(f.code)} className="jelly-tap"
              style={{ padding: "7px 0", borderRadius: RAD.sm, border: `1px solid ${th.main}55`, background: "#fff",
                color: th.main, fontSize: FS.sub, fontWeight: FW.bold, cursor: "pointer", fontFamily: "inherit" }}>코드 복사</button>
          </div>
        </div>
        {/* 방장 — 다른 기기 연결 방법 한 줄 안내 */}
        {f.isOwner && (
          <p style={{ fontSize: FS.tag, ...SUB_LABEL, lineHeight: 1.45, margin: "0 0 10px", wordBreak: "keep-all" }}>
            다른 폰의 설정 → 가족 공유 → '가족 코드로 연결하기'에 코드를 넣은 뒤, 여기서 승인해 주세요.
          </p>
        )}
        {/* [사용자 요청 2026-12-16] 초대 링크 QR — 다른 폰 카메라로 찍으면 참여 화면이 바로 열린다 */}
        {f.isOwner && qr && (
          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "0 0 12px", padding: "10px 12px", borderRadius: RAD.md,
            border: `1px solid ${C.border}`, background: "#fff" }}>
            <img src={qr} alt="가족 초대 QR 코드" width={96} height={96} style={{ display: "block", flexShrink: 0, imageRendering: "pixelated" }} />
            <span style={{ fontSize: FS.sub, ...SUB_LABEL, lineHeight: 1.5, wordBreak: "keep-all" }}>
              다른 폰 카메라로 찍으면<br />바로 참여 화면이 열려요</span>
          </div>
        )}
        {/* 연결된 가족 */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, margin: "0 0 8px" }}>
          <p style={{ margin: 0, fontSize: FS.sub, fontWeight: FW.semi, color: C.text, whiteSpace: "nowrap" }}>
            연결된 가족 <span style={{ color: C.sub, fontWeight: FW.normal }}>({(f.members || []).length}명)</span>
          </p>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "4px 10px", borderRadius: 999,
            background: live ? `${GREEN}18` : f.status === "error" ? `${C.red}14` : "#F1F3F6",
            color: live ? GREEN : f.status === "error" ? C.red : C.sub, fontSize: FS.tag, fontWeight: FW.bold, minWidth: 0, textAlign: "right" }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: live ? GREEN : f.status === "error" ? C.red : "#A0A6B4" }} />
            {live ? "실시간 동기화 중" : f.status === "error" ? "연결 문제 — 잠시 뒤 다시 이어져요" : "연결하는 중…"}
          </span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 14 }}>
          {(f.members || []).map((m) => {
            const me = m.uid === f.uid;
            const isOwnerChip = f.ownerUid ? m.uid === f.ownerUid : m.role === "owner";
            /* 내가 방장이면 다른 가족 칩을 눌러 방장을 넘길 수 있다 */
            const canGive = f.isOwner && !me;
            const Tag = canGive ? "button" : "span";
            return (
              <Tag key={m.uid} {...(canGive ? { onClick: () => askMember(m), className: "jelly-tap", "aria-label": `${m.nickname || "가족"} 님 관리` } : {})}
                style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 10px", borderRadius: 999,
                border: `1px solid ${me ? th.main + "66" : C.border}`, background: me ? `${th.main}10` : "#fff",
                fontSize: FS.sub, fontWeight: FW.semi, color: C.text, fontFamily: "inherit", cursor: canGive ? "pointer" : "default" }}>
                {isOwnerChip && <span aria-label="방장" title="방장">👑</span>}
                {m.nickname || "가족"}{me && <span style={{ color: th.main, fontWeight: FW.bold }}>(나)</span>}
                {!isOwnerChip && normRole(m.role) !== "parent" && (
                  <span style={{ fontSize: FS.tag, fontWeight: FW.semi, color: C.sub }}>· {roleLabel(m.role)}</span>
                )}
                {me && (
                  <button onClick={() => { setNick(f.nickname || m.nickname || ""); open("rename"); }} aria-label="내 닉네임 수정"
                    style={{ border: "none", background: "#fff", color: C.sub, fontSize: FS.tag, fontWeight: FW.semi, padding: "2px 7px",
                      borderRadius: 999, cursor: "pointer", fontFamily: "inherit", boxShadow: `inset 0 0 0 1px ${C.border}` }}>수정</button>
                )}
              </Tag>
            );
          })}
          {(f.members || []).length === 0 && <span style={{ fontSize: FS.sub, ...SUB_LABEL }}>불러오는 중…</span>}
        </div>

        {f.isOwner && others.length > 0 && (
          <p style={{ margin: "-6px 0 12px", fontSize: FS.tag, ...SUB_LABEL, lineHeight: 1.45, wordBreak: "keep-all" }}>
            다른 가족 이름을 누르면 권한을 바꾸거나 방장을 넘기거나 내보낼 수 있어요.
          </p>
        )}
        <button onClick={askLeave} className="jelly-tap"
          style={{ ...btnMain, border: `1px solid ${C.red}44`, background: "#fff", color: C.red }}>가족 공유 연결 끊기</button>
        {f.isOwner && (
          <button onClick={() => open("deleteRoom")} className="jelly-tap"
            style={{ display: "block", margin: "8px 0 0 auto", padding: "4px 0", border: "none", background: "transparent",
              fontFamily: "inherit", fontSize: FS.tag, ...SUB_LABEL, lineHeight: 1.45, cursor: "pointer" }}>
            가족 방 완전히 삭제하기
          </button>
        )}
      </>)}

      {sheet && (
        <FamilyApproveSheet mode={sheet.mode} th={th} children={kids}
          person={sheet.mode === "approve" ? sheet.req : sheet.member}
          initial={sheet.mode === "edit" ? sheet.member : null}
          onConfirm={async (acc) => { try { await confirmSheet(acc); } catch (e) { throw new Error(friendly(e)); } }}
          onClose={() => setSheet(null)} />
      )}
      {modal && createPortal(
        <div onClick={close} style={{ position: "fixed", inset: 0, background: "rgba(20,20,40,0.55)", display: "flex", alignItems: "center",
          justifyContent: "center", zIndex: 3000, padding: 20 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: RAD.lg, padding: 22, width: "100%", maxWidth: 360, boxSizing: "border-box" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 14 }}>
              <h3 style={{ margin: 0, fontSize: FS.modalTitle, fontWeight: FW.bold, color: C.text }}>
                {{ start: "가족 공유 시작하기", join: "가족 코드로 연결하기", joinConfirm: "참여 요청을 보낼까요?", waiting: "승인을 기다리고 있어요",
                  rename: "내 닉네임 수정", leave: "가족 공유 연결을 끊을까요?",
                  transfer: "방장 넘기기", leaveTransfer: "누구에게 방장을 넘기고 나갈까요?", deleteRoom: "가족 방을 완전히 삭제할까요?",
                  member: `${target?.nickname || "가족"} 님 관리`, kick: "가족 공유에서 내보낼까요?" }[modal]}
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
              <label style={lbl}>나는 누구인가요?</label>
              <WhoPicker value={who} onChange={setWho} th={th} />
              <label style={{ ...lbl, marginTop: 12 }}>내 닉네임</label>
              <input value={nick} onChange={(e) => setNick(e.target.value)} maxLength={10} placeholder="예: 아빠, 지우" style={inp} />
            </>)}
            {modal === "joinConfirm" && (
              <p style={{ fontSize: FS.body, color: C.text, margin: 0, lineHeight: 1.6, wordBreak: "keep-all" }}>
                가족 코드 <b>{code}</b>의 방장에게 참여 요청을 보내요.<br />
                방장이 수락하면 가족의 기록으로 <b style={{ color: C.red }}>이 기기에 있던 데이터를 바꿔요.</b><br />
                이 기기에만 있는 기록이 있다면 먼저 '데이터 백업하기'로 백업해 두세요.
              </p>
            )}
            {modal === "waiting" && (
              <div style={{ textAlign: "center", padding: "6px 0 2px" }}>
                <div style={{ fontSize: 34, marginBottom: 8 }} aria-hidden="true">⏳</div>
                <p style={{ margin: "0 0 6px", fontSize: FS.body, fontWeight: FW.bold, color: C.text }}>방장(가족)의 승인을 기다리고 있어요…</p>
                <p style={{ margin: 0, fontSize: FS.sub, ...SUB_LABEL, lineHeight: 1.55, wordBreak: "keep-all" }}>
                  방장 휴대폰의 설정 › 가족 공유에서 [수락]을 누르면 바로 연결돼요. 이 창을 닫아도 계속 기다려요.
                </p>
              </div>
            )}
            {modal === "rename" && (<>
              <label style={lbl}>내 닉네임</label>
              <input value={nick} onChange={(e) => setNick(e.target.value)} maxLength={10} placeholder="예: 엄마" style={inp} />
            </>)}
            {modal === "leave" && (
              <p style={{ fontSize: FS.body, color: C.text, margin: 0, lineHeight: 1.6, wordBreak: "keep-all" }}>
                이 기기만 가족 공유에서 빠져요. 지금 기기에 있는 기록은 그대로 남고, 다른 가족의 기기는 계속 연결돼 있어요.
                {f.isOwner && <><br /><b style={{ color: C.red }}>방장이 빠지면 새 참여 요청을 수락할 사람이 없어져요.</b></>}
              </p>
            )}

            {modal === "deleteRoom" && (
              <p style={{ fontSize: FS.body, color: C.text, margin: 0, lineHeight: 1.6, wordBreak: "keep-all" }}>
                모든 가족 기기의 실시간 공유가 끊기고 <b style={{ color: C.red }}>서버에 저장된 가족 방 데이터가 완전히 삭제돼요.</b>
                <br />각 기기에 남아 있는 기록은 지워지지 않아요.
              </p>
            )}

            {modal === "transfer" && target && (
              <p style={{ fontSize: FS.body, color: C.text, margin: 0, lineHeight: 1.6, wordBreak: "keep-all" }}>
                ‘<b>{target.nickname || "가족"}</b>’ 님에게 방장을 넘길까요?<br />
                <span style={{ fontSize: FS.sub, ...SUB_LABEL }}>넘기면 참여 요청 수락·거절은 그 가족 기기에서 하게 돼요. 나는 일반 구성원으로 계속 연결돼요.</span>
              </p>
            )}
            {modal === "member" && target && (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <button onClick={() => { const m = target; setModal(null); setSheet({ mode: "edit", member: m }); }} className="jelly-tap"
                  style={{ ...btnMain, border: `1.5px solid ${th.main}35`, background: th.light, color: th.main }}>🔐 권한 설정 (볼 아이·화면)</button>
                {normRole(target.role) === "parent" ? (
                  <button onClick={() => open("transfer")} className="jelly-tap"
                    style={{ ...btnMain, border: `1.5px solid ${th.main}35`, background: "#fff", color: th.main }}>👑 방장 넘기기</button>
                ) : (
                  <span style={{ fontSize: FS.tag, ...SUB_LABEL, textAlign: "center" }}>방장은 ‘엄마·아빠’ 역할에게만 넘길 수 있어요</span>
                )}
                <button onClick={() => open("kick")} className="jelly-tap"
                  style={{ ...btnMain, border: `1px solid ${C.red}44`, background: "#fff", color: C.red }}>가족 공유에서 내보내기</button>
              </div>
            )}
            {modal === "kick" && target && (
              <p style={{ fontSize: FS.body, color: C.text, margin: 0, lineHeight: 1.6, wordBreak: "keep-all" }}>
                ‘<b>{target.nickname || "가족"}</b>’ 님을 가족 공유에서 내보낼까요?<br />
                <span style={{ fontSize: FS.sub, ...SUB_LABEL }}>그 기기는 실시간 공유가 끊기지만, 그 기기에 있는 기록은 지워지지 않아요. 다시 들어오려면 참여 요청을 보내고 승인을 받아야 해요.</span>
              </p>
            )}
            {modal === "leaveTransfer" && (<>
              <p style={{ fontSize: FS.sub, ...SUB_LABEL, margin: "0 0 12px", lineHeight: 1.55, wordBreak: "keep-all" }}>
                내가 나가도 가족 공유가 이어지도록 남은 가족 중 한 명에게 방장을 넘겨요. 이 기기에 있는 기록은 그대로 남아요.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                {heirs.map((m) => {
                  const on = target && target.uid === m.uid;
                  return (
                    <button key={m.uid} onClick={() => { setTarget(m); setErr(""); }} className="jelly-tap"
                      style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 14px", borderRadius: RAD.md, cursor: "pointer",
                        border: `1.5px solid ${on ? th.main : C.border}`, background: on ? `${th.main}10` : "#fff",
                        fontSize: FS.body, fontWeight: FW.semi, color: C.text, fontFamily: "inherit", textAlign: "left" }}>
                      <span style={{ width: 18, height: 18, borderRadius: "50%", flexShrink: 0, boxSizing: "border-box",
                        border: `2px solid ${on ? th.main : C.border}`, background: on ? `radial-gradient(${th.main} 45%, #fff 50%)` : "#fff" }} />
                      {m.nickname || "가족"}
                    </button>
                  );
                })}
              </div>
            </>)}

            {err && <p style={{ margin: "10px 0 0", fontSize: FS.sub, color: C.red, fontWeight: FW.semi }}>{err}</p>}

            {modal === "member" ? null : modal === "waiting" ? (
              <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
                <button onClick={doCancelRequest} disabled={busy} style={{ ...btnMain, flex: 1, border: `1px solid ${C.red}44`, background: "#fff", color: C.red }}>
                  {busy ? "잠시만요…" : "요청 취소"}</button>
                <button onClick={close} disabled={busy} style={{ ...btnMain, flex: 1, border: "none", background: th.main, color: "#fff" }}>닫고 기다리기</button>
              </div>
            ) : (
            <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
              <button onClick={close} disabled={busy} style={{ ...btnMain, width: "auto", flex: "0 0 auto", padding: "12px 18px",
                border: `1px solid ${C.border}`, background: "#fff", color: C.sub }}>취소</button>
              <button disabled={busy}
                onClick={{ start: doStart, join: doLookup, joinConfirm: doJoin, rename: doRename, leave: doLeave,
                  transfer: doTransfer, leaveTransfer: doLeaveTransfer, deleteRoom: doDeleteRoom, kick: doKick }[modal]}
                style={{ ...btnMain, flex: 1, border: "none", opacity: busy ? 0.6 : 1,
                  background: modal === "leave" || modal === "leaveTransfer" || modal === "deleteRoom" || modal === "kick" ? C.red : th.main, color: "#fff" }}>
                {busy ? "잠시만요…" : { start: "시작하기", join: "다음", joinConfirm: "참여 요청 보내기", rename: "저장", leave: "연결 끊기",
                  transfer: "방장 넘기기", leaveTransfer: "넘기고 연결 끊기", deleteRoom: "완전히 삭제", kick: "내보내기" }[modal]}
              </button>
            </div>
            )}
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
