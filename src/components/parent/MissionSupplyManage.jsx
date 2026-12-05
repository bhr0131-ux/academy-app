import { useState } from "react";
import HitArea from "./HitArea.jsx";
import { C, FS, FW, RAD, SUB_LABEL, SOFT_BTN } from "../../data/tokens.js";
import SectionHead from "./SectionHead.jsx";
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
     missions : { lifeRepeat:[row], life:[row], acadRepeat:[row], acad:[row] }  (2026-12-03 — 반복은 각 섹션 앞에)
     supplies : { repeat:[row], dated:[row] }
     row      : { key, acName, acColor, text, when, done, isRepeat?, isLife? }
     onEdit(row) · th
   ════════════════════════════════════════════════════════════════════════ */
const SHOW = 3;

function Rows({ title, icon, rows, onEdit, th, more = false }) {
  const [open, setOpen] = useState(false);
  const main = th?.main || "#E8669A";
  const shown = more && !open ? rows.slice(0, SHOW) : rows;
  return (
    <div style={{ marginTop: 16 }}>
      {/* [사용자 확정 2026-12-03] 하위 소제목은 아이콘 없이 글자+개수만 — 위 SectionHead(아이콘·선)보다 한 단계 낮게 */}
      <p style={{ margin: "0 0 8px", display: "flex", alignItems: "center", gap: 6, fontSize: FS.cardTitle, fontWeight: FW.bold, color: C.text }}>
        {title}
        <span style={{ fontSize: FS.sub, ...SUB_LABEL }}>{rows.length}개</span>
      </p>
      {rows.length === 0 && <p style={{ margin: 0, padding: "10px 12px", borderRadius: RAD.md, background: "#F7F8FB", fontSize: FS.sub, ...SUB_LABEL }}>없어요</p>}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {/* [사용자 확정 2026-11-30] 2줄 카드 — 윗줄: 학원 점·이름 + 날짜/반복 배지 / 아랫줄: 본문. 오른쪽 [수정]은 SOFT_BTN */}
        {shown.map(r => (
          <div key={r.key} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 10px 9px 12px", borderRadius: 11,
            background: "#fff", border: `1px solid ${C.border}` }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: r.acColor || main, flexShrink: 0 }} />
                <span style={{ minWidth: 0, fontSize: FS.sub, ...SUB_LABEL, color: "#5F678C", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.acName}</span>
                {/* 반복 항목은 배지 안에 반복 아이콘 — 날짜 항목(12월 3일)과 한눈에 구분 (사용자 확정 2026-12-03) */}
                <span style={{ flexShrink: 0, maxWidth: "60%", display: "inline-flex", alignItems: "center", gap: 3, fontSize: FS.tag, ...SUB_LABEL, background: "#F3F4F6", borderRadius: 999, padding: "1px 8px",
                  overflow: "hidden", whiteSpace: "nowrap" }}>
                  {r.isRepeat && <span style={{ display: "flex", flexShrink: 0, color: main }}><CareIcon name="repeat" size={11} /></span>}
                  <span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{r.when}</span>
                </span>
              </div>
              <p style={{ margin: "4px 0 0", fontSize: FS.body, fontWeight: FW.semi, color: r.done ? "#9CA3AF" : C.text, textDecoration: r.done ? "line-through" : "none",
                overflowWrap: "anywhere", lineHeight: 1.4 }}>{r.text}</p>
            </div>
            {/* [2026-12-05] 누르는 자리 40px 이상 — 보이는 버튼(30px)은 그대로 */}
            <button onClick={() => onEdit && onEdit(r)} className="jelly-tap" style={{ ...SOFT_BTN, height: 30, position: "relative" }}>수정<HitArea/></button>
          </div>
        ))}
      </div>
      {more && rows.length > SHOW && (
        <button onClick={() => setOpen(v => !v)} style={{ width: "100%", marginTop: 6, padding: "8px", borderRadius: 10, border: `1px solid ${C.border}`,
          background: "#F7F8FB", fontSize: FS.sub, ...SUB_LABEL, cursor: "pointer" }}>
          {open ? "△ 접기" : `▽ 더보기 (${rows.length - SHOW}개 더)`}
        </button>
      )}
    </div>
  );
}

export default function MissionSupplyManage({ missions = {}, supplies = {}, onEdit, th, view: viewProp }) {
  /* [사용자 확정 2026-12-05] 미션 탭이 [미션 | 준비물 | 보상] 서브탭으로 나뉘면서 view 를 밖에서 정한다 —
     view 를 넘기면 위 [미션 전체 보기 | 준비물 전체 보기] 전환 버튼은 그리지 않는다 */
  const [viewSelf, setView] = useState("mission");
  const view = viewProp || viewSelf;
  const main = th?.main || "#E8669A";
  const seg = (on) => ({ flex: 1, padding: "9px 6px", borderRadius: 10, border: "none", cursor: "pointer", fontFamily: "inherit",
    fontSize: FS.body, fontWeight: FW.bold, whiteSpace: "nowrap",
    background: on ? main : "transparent", color: on ? "#fff" : "#A8AEC0", boxShadow: on ? `0 3px 10px ${main}3A` : "none" });
  return (
    <div style={{ marginTop: viewProp ? 26 : 30 }}>
      <SectionHead icon={view === "supply" ? "bag" : "mission"} label={viewProp ? (view === "supply" ? "등록된 준비물" : "등록된 미션") : "등록된 미션·준비물 관리"} th={th} />
      {!viewProp && (
      <div style={{ display: "flex", gap: 4, padding: 3, borderRadius: 13, background: `${main}12` }}>
        <button onClick={() => setView("mission")} aria-pressed={view === "mission"} style={seg(view === "mission")}>미션 전체 보기</button>
        <button onClick={() => setView("supply")} aria-pressed={view === "supply"} style={seg(view === "supply")}>준비물 전체 보기</button>
      </div>
      )}
      {/* [사용자 확정 2026-12-03] 반복을 따로 떼지 않는다 — 섹션마다 [반복 → 날짜별] 한 목록, 개수는 합계 */}
      {view === "mission" ? (<>
        <Rows title="생활 미션" icon="mission" rows={[...(missions.lifeRepeat || []), ...(missions.life || [])]} onEdit={onEdit} th={th} more />
        <Rows title="학원 미션" icon="mission" rows={[...(missions.acadRepeat || []), ...(missions.acad || [])]} onEdit={onEdit} th={th} more />
      </>) : (<>
        <Rows title="등록된 준비물 전체" icon="bag" rows={[...(supplies.repeat || []), ...(supplies.dated || [])]} onEdit={onEdit} th={th} more />
      </>)}
    </div>
  );
}
