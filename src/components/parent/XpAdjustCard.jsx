import { useRef } from "react";
import { C, FS, FW, RAD } from "../../data/tokens.js";
import EmojiIcon from "../EmojiIcon.jsx";
import CareIcon from "./CareIcons.jsx";

/* ════════════════════════════════════════════════════════════════════════
   XpAdjustCard — '수동 코인 조정' 칸
   [사용자 확정 2026-11-23] 점수(XP)는 미션당 10점 고정으로 두고, 엄마가 손대는 건 코인만.
   그래서 이 칸도 점수 대신 코인을 더하고 뺀다 (레벨에는 영향 없음). 파일 이름은 그대로 둔다.
   ────────────────────────────────────────────────────────────────────────
   [사용자 확정 2026-08-16] 보상 탭에서 '기타' 탭으로 옮기고 비밀번호로 잠갔다.
   점수를 직접 더하고 빼는 자리라, 잠금 없이 두면 아이가 🎒 버튼으로 엄마 관리에
   넘어와 자기 점수를 올릴 수 있다 (엄마용 진입 자체에는 비밀번호가 없다).
   잠금은 미션·보상과 같은 스위치(rewardUnlocked)를 쓴다 — 한 번 풀면 셋 다 열린다.

   잠긴 동안에는 제목 앞에 자물쇠가 붙고, 눌러도 펼쳐지지 않고 비밀번호부터 묻는다.
   통과하면 그 자리에서 바로 펼쳐진다.

   [사용자 확정 2026-12-05] 설정 탭에서 미션 탭 '보상' 서브탭으로 옮겼다 (alwaysOpen).
   미션 탭은 이미 비밀번호로 들어오므로 접지 않고 늘 펼쳐 두고, 제목 줄에 지금 가진 코인을 보여 준다.
   버튼은 '+ 코인 지급' / '- 코인 차감'. 지급·차감 계산(addChildScore)은 예전 그대로다.
   ════════════════════════════════════════════════════════════════════════ */
export default function XpAdjustCard({ D }) {
  const {
    TM, th, card, secTitle, secSub, secArrow,
    open, setOpen, locked, unlock,
    childId, addChildScore, showToast, getChildCoin, coinMax = 1000,
    sign, setSign, label, setLabel, input, setInput,
    alwaysOpen = false,
  } = D;
  const isOpen = alwaysOpen ? !locked : open;
  const balance = getChildCoin ? Math.max(0, Number(getChildCoin(childId)) || 0) : null;

  /* [버그 수정 2026-12-04] 연타하면 여러 번 지급되던 것을 막는다 (한 번 처리 후 잠깐 잠금) */
  const busyRef = useRef(false);
  const submit = () => {
    if (busyRef.current) return;
    const raw = String(input ?? "").trim();
    if (!raw) { showToast(`${TM.coin} 개수를 입력해 주세요`); return; }
    if (!/^\d+$/.test(raw)) { showToast(`${TM.coin}은 1 이상의 정수로 입력해 주세요`); return; }
    const n = Number(raw);
    if (n < 1) { showToast(`${TM.coin}은 1 이상의 정수로 입력해 주세요`); return; }
    if (n > coinMax) { showToast(`한 번에 ${coinMax.toLocaleString()}${TM.coin}까지 조정할 수 있어요`); return; }
    let amt = n;
    if (sign === "-") {
      /* [사용자 확정 2026-12-04] 잔액보다 많이 빼면 0까지만 — 실제로 빠진 만큼만 기록·안내 */
      const cur = Math.max(0, Number(getChildCoin ? getChildCoin(childId) : n) || 0);
      if (cur <= 0) { showToast(`차감할 ${TM.coin}이 없어요`); return; }
      amt = Math.min(n, cur);
    }
    busyRef.current = true;
    /* 점수 0 · 코인만 ± (addChildScore 의 coinPoint) — 레벨은 그대로 */
    addChildScore(childId, 0, label || "수동 조정", "manual", sign === "+" ? amt : -amt);
    setInput(""); setLabel("");
    showToast(sign === "+" ? `${amt.toLocaleString()}${TM.coin}을 지급했어요`
      : amt < n ? `잔액이 ${amt.toLocaleString()}${TM.coin}이라 ${amt.toLocaleString()}${TM.coin}만 차감했어요`
      : `${amt.toLocaleString()}${TM.coin}을 차감했어요`);
    setTimeout(() => { busyRef.current = false; }, 600);
  };

  const onHead = () => {
    if (locked) { unlock(() => setOpen(true)); return; }   // 통과 후 바로 펼친다
    setOpen(!open);
  };

  return (
    <div style={card}>
      {alwaysOpen ? (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p className="pm-title" style={{ ...secTitle, display: "flex", alignItems: "center", gap: 6 }}>
              {locked && <span style={{ color: th.main, display: "flex" }}><CareIcon name="lock" size={14} /></span>}
              수동 {TM.coin} 조정
            </p>
            <p style={secSub}>{`보너스 ${TM.coin}을 지급하거나 차감해요.`}</p>
          </div>
          {balance != null && (
            <div style={{ flexShrink: 0, textAlign: "right" }}>
              <p style={{ margin: 0, fontSize: FS.tag, color: C.sub }}>지금 가진 {TM.coin}</p>
              <p style={{ margin: "1px 0 0", fontSize: FS.title, fontWeight: FW.bold, color: C.text, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 4 }}>
                {TM.coinEmoji && <EmojiIcon emoji={TM.coinEmoji} size={15} />}{balance.toLocaleString()}
              </p>
            </div>
          )}
        </div>
      ) : (
      <button onClick={onHead}
        style={{ width: "100%", border: "none", background: "transparent", padding: 0, display: "flex",
          alignItems: "center", justifyContent: "space-between", cursor: "pointer", fontFamily: "inherit" }}>
        <div style={{ textAlign: "left", minWidth: 0 }}>
          <p style={{ ...secTitle, display: "flex", alignItems: "center", gap: 6 }}>
            {locked && <span style={{ color: th.main, display: "flex" }}><CareIcon name="lock" size={14} /></span>}
            수동 {TM.coin} 조정
          </p>
          <p style={secSub}>{`여기서 보너스 ${TM.coin}을 지급/차감할 수 있어요.`}</p>
        </div>
        {/* 잠겨 있어도 펼칠 수 있는 칸이라는 걸 알 수 있게 화살표는 늘 보인다 (사용자 확정 2026-11-25) */}
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" style={{ flexShrink: 0, color: C.sub, marginLeft: 8, transition: "transform .2s", transform: !locked && open ? "rotate(180deg)" : "none" }}>
          <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      )}

      {alwaysOpen && locked && (
        <button onClick={() => unlock && unlock()} style={{ marginTop: 10, width: "100%", padding: "9px 12px", borderRadius: RAD.md, border: `1px solid ${th.main}33`,
          background: `${th.main}0E`, color: th.main, fontSize: FS.sub, fontWeight: FW.semi, cursor: "pointer", fontFamily: "inherit" }}>잠금 풀고 조정하기</button>
      )}

      {!locked && isOpen && (
        <div style={{ marginTop: 12 }}>
          <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
            <button onClick={() => setSign("+")}
              style={{ flex: 1, padding: "8px 0", borderRadius: 10, border: `1.5px solid ${sign === "+" ? C.green : C.border}`,
                background: sign === "+" ? `${C.green}15` : "#fff", color: sign === "+" ? C.green : C.sub,
                fontSize: 13, fontWeight: 900, cursor: "pointer" }}>
              {alwaysOpen ? `+ ${TM.coin} 지급` : "+ 지급"}
            </button>
            <button onClick={() => setSign("-")}
              style={{ flex: 1, padding: "8px 0", borderRadius: 10, border: `1.5px solid ${sign === "-" ? C.red : C.border}`,
                background: sign === "-" ? `${C.red}10` : "#fff", color: sign === "-" ? C.red : C.sub,
                fontSize: 13, fontWeight: 900, cursor: "pointer" }}>
              {alwaysOpen ? `- ${TM.coin} 차감` : "- 차감"}
            </button>
          </div>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <input value={label} onChange={e => setLabel(e.target.value)} placeholder="사유"
              style={{ flex: 1, padding: "9px 10px", borderRadius: 10, border: `1px solid ${C.border}`,
                fontSize: 13, outline: "none", background: "#fff", minWidth: 0 }} />
            <input type="number" inputMode="numeric" min={1} max={coinMax} step={1} value={input} onChange={e => setInput(e.target.value)} placeholder={TM.coin}
              style={{ width: 58, padding: "9px 6px", borderRadius: 10, border: `1px solid ${C.border}`,
                fontSize: 13, outline: "none", background: "#fff", textAlign: "center", flexShrink: 0 }} />
            <button onClick={submit} style={{ padding: "9px 14px", borderRadius: 10, border: "none",
              background: sign === "+" ? C.green : C.red, color: "#fff",
              fontSize: 13, fontWeight: 900, cursor: "pointer", flexShrink: 0 }}>
              {sign === "+" ? "지급" : "차감"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
