/* ════════════════════════════════════════════════════════════════════════
   FamilyApproveSheet — 가족 공유 '승인 설정' 창 + 미리보기 (사용자 요청 2026-12-16)
   ────────────────────────────────────────────────────────────────────────
   방장이 참여 요청을 받을 때(또는 승인한 가족의 권한을 고칠 때) 쓴다.
     ① 역할 — 엄마·아빠(전체) / 아이(아이 화면만) / 할머니·할아버지 등(허용한 곳만)
     ② 허용할 아이 — 아이·제한 보호자 모두. 1명 이상
     ③ 허용할 화면 — 제한 보호자만. 기본은 홈 + 캘린더, 캘린더 관리(메모·방학·결석·보충 목록)는 빼 둔다
   [미리보기] → "승인하면 상대방 화면에는 이렇게 보여요" → [이대로 승인하기] 를 눌러야 끝난다.
   저장은 하지 않는다 — 고른 값을 onConfirm(access) 으로 올려 보낸다 (FamilyShareCard → useFamilySync).

   props
     mode        "approve" | "edit"
     person      { nickname, who }         요청한 사람 / 고칠 구성원
     initial     { role, allowedChildIds, permissions } | null
     children    등록된 아이 목록 [{id, name, ...}]
     th, onConfirm(access) → Promise, onClose
   ════════════════════════════════════════════════════════════════════════ */
import { useState } from "react";
import { createPortal } from "react-dom";
import { C, FS, FW, RAD, SUB_LABEL, CLOSE_BTN } from "../../data/tokens.js";
import { ROLE_OPTS, GUEST_TABS, DEFAULT_GUEST_PERMS, JOIN_WHO, whoLabel, normRole, DAY_LIMIT_WHO, WEEK_DAYS_KO, normDays } from "../../data/familyRoles.js";
import { NAV_ICONS } from "./ParentNav.jsx";
import ChildFace from "./ChildFace.jsx";

export default function FamilyApproveSheet({ mode = "approve", person = {}, initial = null, children = [], th, onConfirm, onClose }) {
  const wish = (JOIN_WHO.find((w) => w.k === person.who) || {}).wish;
  const [role, setRole] = useState(() => {
    const r = initial ? normRole(initial.role) : (wish || "parent");
    return r === "owner" ? "parent" : r;
  });
  const allIds = children.map((c) => String(c.id));
  const [kids, setKids] = useState(() => {
    const ids = initial && Array.isArray(initial.allowedChildIds) && initial.allowedChildIds.length ? initial.allowedChildIds.map(String) : allIds;
    const ok = ids.filter((x) => allIds.includes(x));
    return ok.length ? ok : allIds;
  });
  const p0 = initial && initial.permissions ? initial.permissions : DEFAULT_GUEST_PERMS;
  const [tabs, setTabs] = useState(() => {
    const t = Array.isArray(p0.tabs) ? p0.tabs.filter((k) => GUEST_TABS.some((g) => g.k === k)) : DEFAULT_GUEST_PERMS.tabs;
    return t.includes("home") ? t : ["home", ...t];
  });
  const [calManage, setCalManage] = useState(!!p0.calendarManage);
  /* [사용자 요청 2026-12-27] 이모·삼촌·돌봄선생님·기타는 보여줄 요일도 고른다 — 기본은 모든 요일 */
  const [days, setDays] = useState(() => normDays(p0.days) || WEEK_DAYS_KO);
  const dayPick = DAY_LIMIT_WHO.includes(person.who) || !!normDays(p0.days);
  const toggleDay = (k) => setDays((v) => v.includes(k) ? v.filter((x) => x !== k) : WEEK_DAYS_KO.filter((d) => d === k || v.includes(d)));
  const [step, setStep] = useState("set");   // set | preview
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const limited = role === "child" || role === "guest";
  const access = {
    role,
    allowedChildIds: limited ? (kids.length === allIds.length ? null : kids) : null,
    permissions: role === "guest" ? { tabs: GUEST_TABS.map((g) => g.k).filter((k) => tabs.includes(k)), calendarManage: tabs.includes("calendar") && calManage,
      days: dayPick ? normDays(days) : null } : null,
  };
  const shownKids = limited ? children.filter((c) => kids.includes(String(c.id))) : children;
  const toggleKid = (id) => setKids((v) => v.includes(id) ? v.filter((x) => x !== id) : [...v, id]);
  const toggleTab = (k) => { if (k === "home") return; setTabs((v) => v.includes(k) ? v.filter((x) => x !== k) : [...v, k]); };
  const goPreview = () => {
    if (limited && kids.length === 0) { setErr("보여줄 아이를 1명 이상 골라 주세요"); return; }
    if (role === "guest" && dayPick && days.length === 0) { setErr("보여줄 요일을 1개 이상 골라 주세요"); return; }
    setErr(""); setStep("preview");
  };
  const confirm = async () => {
    setBusy(true); setErr("");
    try { await onConfirm(access); }
    catch (e) { setErr(e?.message || "잠시 뒤 다시 해 주세요"); setBusy(false); }
  };

  const name = person.nickname || "가족";
  const sec = { margin: "0 0 8px", fontSize: FS.sub, fontWeight: FW.bold, color: C.text };
  const btnMain = { width: "100%", padding: 12, borderRadius: RAD.md, fontSize: FS.body, fontWeight: FW.bold, cursor: "pointer",
    fontFamily: "inherit", boxSizing: "border-box" };
  const box = (on) => ({ width: 20, height: 20, borderRadius: 6, flexShrink: 0, boxSizing: "border-box", display: "flex", alignItems: "center",
    justifyContent: "center", fontSize: 12, fontWeight: 900, color: "#fff", background: on ? th.main : "#fff", border: on ? "none" : `1.5px solid ${C.border}` });
  const row = (on) => ({ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 12px", borderRadius: RAD.md, cursor: "pointer",
    border: `1.5px solid ${on ? th.main + "88" : C.border}`, background: on ? `${th.main}0D` : "#fff", fontFamily: "inherit", textAlign: "left",
    fontSize: FS.body, fontWeight: FW.semi, color: C.text, boxSizing: "border-box" });

  return createPortal(
    <div onClick={() => !busy && onClose()} style={{ position: "fixed", inset: 0, background: "rgba(20,20,40,0.55)", display: "flex",
      alignItems: "center", justifyContent: "center", zIndex: 3100, padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} className="pm-type" style={{ background: "#fff", borderRadius: RAD.lg, padding: 20, width: "100%",
        maxWidth: 380, boxSizing: "border-box", maxHeight: "88vh", overflowY: "auto" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 10, marginBottom: 12 }}>
          <div style={{ minWidth: 0 }}>
            <h3 style={{ margin: 0, fontSize: FS.modalTitle, fontWeight: FW.bold, color: C.text }}>
              {step === "preview" ? "미리보기" : mode === "edit" ? `${name} 님 권한 설정` : "승인 설정"}
            </h3>
            <p style={{ margin: "3px 0 0", fontSize: FS.sub, ...SUB_LABEL }}>
              {step === "preview" ? `${mode === "edit" ? "저장" : "승인"}하면 ${name} 님 화면에는 이렇게 보여요`
                : `${name} 님${person.who ? ` · ${whoLabel(person.who)}` : ""}`}
            </p>
          </div>
          <button onClick={() => !busy && onClose()} aria-label="닫기" style={CLOSE_BTN}>✕</button>
        </div>

        {step === "set" && (<>
          <p style={sec}>① 역할</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 7, marginBottom: 16 }} role="radiogroup" aria-label="역할">
            {ROLE_OPTS.map((o) => {
              const on = role === o.k;
              return (
                <button key={o.k} role="radio" aria-checked={on} onClick={() => setRole(o.k)} className="jelly-tap" style={row(on)}>
                  <span style={{ width: 18, height: 18, borderRadius: "50%", flexShrink: 0, boxSizing: "border-box",
                    border: `2px solid ${on ? th.main : C.border}`, background: on ? `radial-gradient(${th.main} 45%, #fff 50%)` : "#fff" }} />
                  <span style={{ flex: 1, minWidth: 0 }}>{o.label}</span>
                  <span style={{ fontSize: FS.tag, ...SUB_LABEL, whiteSpace: "nowrap" }}>{o.sub}</span>
                </button>
              );
            })}
          </div>

          {limited && (<>
            <p style={sec}>② 이 기기에 보여줄 아이</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 7, marginBottom: 16 }}>
              {children.map((c) => {
                const on = kids.includes(String(c.id));
                return (
                  <button key={c.id} role="checkbox" aria-checked={on} onClick={() => toggleKid(String(c.id))} className="jelly-tap" style={row(on)}>
                    <span style={box(on)}>{on ? "✓" : ""}</span>
                    <ChildFace child={c} size={24} />
                    <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.name}</span>
                  </button>
                );
              })}
              {children.length === 0 && <span style={{ fontSize: FS.sub, ...SUB_LABEL }}>등록된 아이가 없어요</span>}
            </div>
          </>)}

          {role === "guest" && (<>
            <p style={sec}>③ 허용할 화면</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 7, marginBottom: 6 }}>
              {GUEST_TABS.map((g) => {
                const on = tabs.includes(g.k), fixed = g.k === "home";
                return (
                  <div key={g.k}>
                    <button role="checkbox" aria-checked={on} aria-disabled={fixed} onClick={() => toggleTab(g.k)} className="jelly-tap"
                      style={{ ...row(on), cursor: fixed ? "default" : "pointer" }}>
                      <span style={{ ...box(on), opacity: fixed ? 0.55 : 1 }}>{on ? "✓" : ""}</span>
                      <span style={{ flex: 1 }}>{g.label}</span>
                      {fixed && <span style={{ fontSize: FS.tag, ...SUB_LABEL }}>기본</span>}
                    </button>
                    {g.k === "calendar" && on && (
                      <button role="checkbox" aria-checked={calManage} onClick={() => setCalManage((v) => !v)} className="jelly-tap"
                        style={{ display: "flex", alignItems: "flex-start", gap: 8, margin: "6px 0 0 30px", padding: "4px 0", border: "none",
                          background: "none", cursor: "pointer", fontFamily: "inherit", textAlign: "left", fontSize: FS.sub, color: C.text }}>
                        <span style={{ ...box(calManage), width: 17, height: 17, fontSize: 11, marginTop: 1 }}>{calManage ? "✓" : ""}</span>
                        <span style={{ lineHeight: 1.45 }}>메모 관리 · 방학 기간 관리 · 결석·보충 관리 목록도 보여주기</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
            {dayPick && (<>
              <p style={{ ...sec, marginTop: 16 }}>④ 보여줄 요일</p>
              <div role="group" aria-label="보여줄 요일" style={{ display: "flex", gap: 5, marginBottom: 6 }}>
                {WEEK_DAYS_KO.map((k) => {
                  const on = days.includes(k);
                  return (
                    <button key={k} role="checkbox" aria-checked={on} aria-label={`${k}요일`} onClick={() => toggleDay(k)} className="jelly-tap"
                      style={{ flex: 1, minWidth: 0, height: 36, borderRadius: 10, cursor: "pointer", fontFamily: "inherit", fontSize: FS.body, fontWeight: FW.semi,
                        border: `1.5px solid ${on ? th.main : C.border}`, background: on ? th.main : "#fff",
                        color: on ? "#fff" : k === "일" ? C.red : k === "토" ? "#3498DB" : C.sub }}>{k}</button>
                  );
                })}
              </div>
              <p style={{ margin: "0 0 4px", fontSize: FS.tag, ...SUB_LABEL, lineHeight: 1.5 }}>
                {days.length === 7 ? "모든 요일을 보여줘요. 해당 없는 요일을 눌러 끄면 그 요일 일정은 보이지 않아요." : `${days.join("·")}요일만 보여줘요. 다른 요일 일정은 상대 화면에 아예 나타나지 않아요.`}
              </p>
            </>)}
          </>)}

          {role === "parent" && (
            <p style={{ margin: "0 0 6px", fontSize: FS.sub, ...SUB_LABEL, lineHeight: 1.5, wordBreak: "keep-all" }}>
              모든 아이와 모든 화면을 볼 수 있고, 기록도 함께 고칠 수 있어요.
            </p>
          )}
        </>)}

        {step === "preview" && <Preview role={role} kids={shownKids} tabs={access.permissions?.tabs || []}
          calManage={!!access.permissions?.calendarManage} days={access.permissions?.days || null} th={th} name={name} />}

        {err && <p style={{ margin: "10px 0 0", fontSize: FS.sub, color: C.red, fontWeight: FW.semi }}>{err}</p>}

        <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
          {step === "set" ? (<>
            <button onClick={onClose} style={{ ...btnMain, width: "auto", padding: "12px 18px", border: `1px solid ${C.border}`, background: "#fff", color: C.sub }}>취소</button>
            <button onClick={goPreview} className="jelly-tap" style={{ ...btnMain, flex: 1, border: "none", background: th.main, color: "#fff" }}>미리보기</button>
          </>) : (<>
            <button onClick={() => setStep("set")} disabled={busy} style={{ ...btnMain, width: "auto", padding: "12px 18px", border: `1px solid ${C.border}`, background: "#fff", color: C.sub }}>다시 설정</button>
            <button onClick={confirm} disabled={busy} className="jelly-tap"
              style={{ ...btnMain, flex: 1, border: "none", background: th.main, color: "#fff", opacity: busy ? 0.6 : 1 }}>
              {busy ? "잠시만요…" : mode === "edit" ? "이대로 저장하기" : "이대로 승인하기"}</button>
          </>)}
        </div>
      </div>
    </div>, document.body);
}

/* 상대방 화면 미리보기 — 아이 목록 · 하단 탭 · 캘린더 관리 메뉴 (아이 역할이면 아이 화면만) */
function Preview({ role, kids, tabs, calManage, days, th, name }) {
  const frame = { border: `1.5px solid ${C.border}`, borderRadius: 18, overflow: "hidden", background: "#F7F8FA" };
  const kidRow = (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: "10px 12px", background: `${th.main}14` }}>
      {kids.map((c) => (
        <span key={c.id} style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 9px 3px 3px", borderRadius: 999,
          background: "#fff", fontSize: FS.sub, fontWeight: FW.semi, color: C.text }}><ChildFace child={c} size={22} />{c.name}</span>
      ))}
      {kids.length > 1 && <span style={{ fontSize: FS.tag, ...SUB_LABEL, alignSelf: "center" }}>이 아이들만 골라 볼 수 있어요</span>}
      {kids.length === 1 && <span style={{ fontSize: FS.tag, ...SUB_LABEL, alignSelf: "center" }}>아이 바꾸기 없음</span>}
    </div>
  );
  const note = (t, ok) => (
    <li style={{ display: "flex", gap: 6, fontSize: FS.sub, color: C.text, lineHeight: 1.5 }}>
      <span style={{ color: ok ? "#10B981" : C.red, fontWeight: 900, flexShrink: 0 }}>{ok ? "✓" : "✕"}</span><span>{t}</span>
    </li>
  );
  if (role === "parent") return (
    <div style={frame}>
      <div style={{ padding: "16px 14px", fontSize: FS.body, color: C.text, lineHeight: 1.6, background: "#fff" }}>
        <b>{name}</b> 님은 지금 내 화면과 똑같이 <b>모든 아이·모든 화면</b>을 보고 고칠 수 있어요.
      </div>
    </div>
  );
  if (role === "child") return (<>
    <div style={frame}>
      {kidRow}
      <div style={{ padding: "18px 14px", textAlign: "center", background: "linear-gradient(180deg,#FFF6E8,#F3E7DA)" }}>
        <div style={{ fontSize: 34 }} aria-hidden="true">🧭</div>
        <p style={{ margin: "6px 0 0", fontSize: FS.body, fontWeight: FW.bold, color: "#5B4632" }}>아이 탐험 화면만 열려요</p>
      </div>
    </div>
    <ul style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "flex", flexDirection: "column", gap: 4 }}>
      {note("미션 체크 · 보상 · 꾸미기 (아이 화면)", true)}
      {note("엄마 화면 들어가기 · 설정", false)}
    </ul>
  </>);
  return (<>
    <div style={frame}>
      {kidRow}
      <div style={{ padding: "12px", minHeight: 52, background: "#fff", fontSize: FS.sub, ...SUB_LABEL }}>
        {tabs.includes("calendar") ? (calManage ? "캘린더 · 메모·방학·결석 관리까지" : "캘린더는 보기만 (관리 메뉴 숨김)") : "홈에서 오늘 일정 확인"}
      </div>
      <div style={{ display: "flex", borderTop: `1px solid ${C.border}`, background: "#fff" }}>
        {GUEST_TABS.filter((g) => tabs.includes(g.k)).map((g, i) => (
          <span key={g.k} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "8px 0 7px",
            color: i === 0 ? th.main : "#8A93A0", fontSize: 11, fontWeight: FW.semi }}>
            <span style={{ width: 20, height: 20, display: "flex" }}>{NAV_ICONS[g.icon]}</span>{g.label}
          </span>
        ))}
      </div>
    </div>
    <ul style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "flex", flexDirection: "column", gap: 4 }}>
      {GUEST_TABS.map((g) => <li key={g.k} style={{ listStyle: "none" }}>{note(g.label, tabs.includes(g.k))}</li>)}
      {tabs.includes("calendar") && note("메모 관리 · 방학 기간 관리 · 결석·보충 관리 목록", calManage)}
      {days && note(`${days.join("·")}요일 일정만 (다른 요일은 없는 것처럼 안 보여요)`, true)}
      {note("아이 화면 들어가기", false)}
    </ul>
  </>);
}
