import { useState } from "react";
import { C, FS, FW, RAD } from "../../data/tokens.js";
import CareIcon from "./CareIcons.jsx";

/* ════════════════════════════════════════════════════════════════════════
   MissionSupplyManage — [미션·준비물 관리] 탭 아래 '등록된 미션·준비물 관리' (사용자 확정 2026-11-30)
   ────────────────────────────────────────────────────────────────────────
   [미션 전체 보기] | [준비물 전체 보기] 토글
     미션   : 반복 미션 · 생활 미션(날짜별) · 학원 미션(날짜별)
     준비물 : 반복 준비물 · 등록된 준비물 전체(날짜별)
   줄 = [학원명 | 이름 | 반복 주기·날짜] + [수정]. 날짜별 목록은 3개까지 보이고 [▽ 더보기].
   그리기만 한다 — 줄 데이터와 [수정] 동작은 App.

   props
     missions : { repeat:[row], life:[row], acad:[row] }
     supplies : { repeat:[row], dated:[row] }
     row      : { key, acName, acColor, text, when, done }
     onEdit(row) · th
   ════════════════════════════════════════════════════════════════════════ */
const SHOW = 3;

function Rows({ title, icon, rows, onEdit, th, more = false }) {
  const [open, setOpen] = useState(false);
  const main = th?.main || "#E8669A";
  const shown = more && !open ? rows.slice(0, SHOW) : rows;
  return (
    <div style={{ marginTop: 16 }}>
      <p style={{ margin: "0 0 8px", display: "flex", alignItems: "center", gap: 6, fontSize: FS.cardTitle, fontWeight: FW.bold, color: C.text }}>
        <span style={{ color: main, display: "flex" }}><CareIcon name={icon} size={14} /></span>{title}
        <span style={{ fontSize: FS.sub, fontWeight: FW.normal, color: C.sub }}>{rows.length}개</span>
      </p>
      {rows.length === 0 && <p style={{ margin: 0, padding: "10px 12px", borderRadius: RAD.md, background: "#F7F8FB", fontSize: FS.sub, color: C.sub }}>없어요</p>}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {shown.map(r => (
          <div key={r.key} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", gap: 7, padding: "9px 11px", borderRadius: 11,
              background: "#fff", border: `1px solid ${C.border}`, fontSize: FS.sub }}>
              <span style={{ flexShrink: 0, display: "inline-flex", alignItems: "center", gap: 4, fontWeight: FW.bold, color: "#5F678C", maxWidth: "32%", overflow: "hidden" }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: r.acColor || main, flexShrink: 0 }} />
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.acName}</span>
              </span>
              <span style={{ color: "#D0D4DE" }}>|</span>
              <span style={{ flex: 1, minWidth: 0, fontWeight: FW.semi, color: r.done ? C.sub : C.text, textDecoration: r.done ? "line-through" : "none",
                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.text}</span>
              <span style={{ color: "#D0D4DE" }}>|</span>
              <span style={{ flexShrink: 0, maxWidth: "34%", color: C.sub, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.when}</span>
            </div>
            <button onClick={() => onEdit && onEdit(r)} className="jelly-tap"
              style={{ flexShrink: 0, height: 36, padding: "0 12px", borderRadius: 10, border: "none", background: main, color: "#fff",
                fontSize: FS.sub, fontWeight: FW.bold, cursor: "pointer", fontFamily: "inherit" }}>수정</button>
          </div>
        ))}
      </div>
      {more && rows.length > SHOW && (
        <button onClick={() => setOpen(v => !v)} style={{ width: "100%", marginTop: 6, padding: "8px", borderRadius: 10, border: `1px solid ${C.border}`,
          background: "#F7F8FB", color: C.sub, fontSize: FS.sub, fontWeight: FW.bold, cursor: "pointer", fontFamily: "inherit" }}>
          {open ? "△ 접기" : `▽ 더보기 (${rows.length - SHOW}개 더)`}
        </button>
      )}
    </div>
  );
}

export default function MissionSupplyManage({ missions = {}, supplies = {}, onEdit, th }) {
  const [view, setView] = useState("mission");
  const main = th?.main || "#E8669A";
  const seg = (on) => ({ flex: 1, padding: "9px 6px", borderRadius: 10, border: "none", cursor: "pointer", fontFamily: "inherit",
    fontSize: FS.body, fontWeight: FW.bold, whiteSpace: "nowrap",
    background: on ? main : "transparent", color: on ? "#fff" : "#A8AEC0", boxShadow: on ? `0 3px 10px ${main}3A` : "none" });
  return (
    <div style={{ marginTop: 30 }}>
      <p style={{ margin: "0 0 10px", fontSize: FS.title, fontWeight: FW.bold, color: C.text }}>등록된 미션·준비물 관리</p>
      <div style={{ display: "flex", gap: 4, padding: 3, borderRadius: 13, background: `${main}12` }}>
        <button onClick={() => setView("mission")} aria-pressed={view === "mission"} style={seg(view === "mission")}>미션 전체 보기</button>
        <button onClick={() => setView("supply")} aria-pressed={view === "supply"} style={seg(view === "supply")}>준비물 전체 보기</button>
      </div>
      {view === "mission" ? (<>
        <Rows title="반복 미션" icon="repeat" rows={missions.repeat || []} onEdit={onEdit} th={th} />
        <Rows title="생활 미션" icon="mission" rows={missions.life || []} onEdit={onEdit} th={th} more />
        <Rows title="학원 미션" icon="mission" rows={missions.acad || []} onEdit={onEdit} th={th} more />
      </>) : (<>
        <Rows title="반복 준비물" icon="repeat" rows={supplies.repeat || []} onEdit={onEdit} th={th} />
        <Rows title="등록된 준비물 전체" icon="bag" rows={supplies.dated || []} onEdit={onEdit} th={th} more />
      </>)}
    </div>
  );
}
