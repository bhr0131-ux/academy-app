import { useState } from "react";
import HitArea from "./HitArea.jsx";
import { C, FS, FW, RAD, SUB_LABEL, SOFT_BTN, SHADOW_PM } from "../../data/tokens.js";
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

function Rows({ title, icon, rows, onEdit, th, more = false, hideAc = false }) {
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
        {/* [사용자 요청 2026-12-11] 2줄 카드 — 윗줄: 본문(크고 진하게) / 아랫줄: 학원 점·이름 · 반복/날짜(차분하게).
            생활 미션은 섹션 제목이 이미 '생활 미션'이라 아랫줄에 학원 자리를 빼고 반복·날짜만(hideAc). 오른쪽 [수정]은 SOFT_BTN */}
        {shown.map(r => (
          <div key={r.key} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 10px 9px 12px", borderRadius: 12,
            background: "#fff", border: "none", boxShadow: SHADOW_PM.sm }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ margin: 0, fontSize: FS.body, fontWeight: FW.bold, color: r.done ? "#9CA3AF" : C.text, textDecoration: r.done ? "line-through" : "none",
                overflowWrap: "anywhere", lineHeight: 1.4 }}>{r.text}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 5, minWidth: 0, marginTop: 3, fontSize: FS.sub, ...SUB_LABEL, color: "#7A8199" }}>
                {!hideAc && (<>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: r.acColor || main, flexShrink: 0 }} />
                  <span style={{ minWidth: 0, maxWidth: "50%", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.acName}</span>
                  <span aria-hidden="true" style={{ flexShrink: 0, color: "#C4C9D4" }}>·</span>
                </>)}
                {/* 반복 항목은 반복 아이콘 — 날짜 항목(12월 3일)과 한눈에 구분 */}
                <span style={{ minWidth: 0, display: "inline-flex", alignItems: "center", gap: 3, overflow: "hidden", whiteSpace: "nowrap" }}>
                  {r.isRepeat && <span style={{ display: "flex", flexShrink: 0, color: main }}><CareIcon name="repeat" size={11} /></span>}
                  <span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{r.when}</span>
                </span>
                {/* [사용자 요청 2026-12-11] 오늘 이미 한 반복 미션 — 제목은 그대로, 초록 배지로만 */}
                {r.isRepeat && r.doneToday && <span style={{ flexShrink: 0, background: "#DCFCE7", color: "#15803D", fontSize: FS.tag, fontWeight: FW.bold, borderRadius: 999, padding: "1px 7px", whiteSpace: "nowrap" }}>오늘 완료</span>}
              </div>
            </div>
            {/* [2026-12-05] 누르는 자리 40px 이상 — 보이는 버튼(30px)은 그대로 */}
            {onEdit && <button onClick={() => onEdit(r)} className="jelly-tap" style={{ ...SOFT_BTN, height: 30, position: "relative" }}>수정<HitArea/></button>}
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

export default function MissionSupplyManage({ missions = {}, supplies = {}, onEdit, th, view: viewProp, pastCount = 0, onOpenPast }) {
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
      {/* [사용자 요청 2026-12-11] '지난 미션' 버튼 — 미션 보기일 때 제목 줄 오른쪽. 확인할 것이 있으면 주황 포인트 + 개수 */}
      <SectionHead icon={view === "supply" ? "bag" : "mission"} label={viewProp ? (view === "supply" ? "등록된 준비물" : "등록된 미션") : "등록된 미션·준비물 관리"} th={th}
        right={view === "mission" && onOpenPast ? (
          <button onClick={onOpenPast} className="jelly-tap" aria-label={pastCount > 0 ? `확인이 필요한 지난 미션 ${pastCount}개` : "지난 미션 관리"}
            style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 4, whiteSpace: "nowrap", cursor: "pointer", fontFamily: "inherit",
              padding: "5px 9px", borderRadius: 999, fontSize: FS.tag, fontWeight: FW.bold,
              ...(pastCount > 0
                ? { background: "#FFF7ED", border: "1px solid #FDBA74", color: "#EA580C" }
                : { background: "#F7F8FB", border: `1px solid ${C.border}`, color: C.sub }) }}>
            <span style={{ display: "flex" }}><CareIcon name="calendar" size={12} /></span>
            {pastCount > 0 ? `지난 미션 (${pastCount})` : "지난 미션"}<span aria-hidden="true" style={{ marginLeft: 1 }}>›</span>
            <HitArea/>
          </button>
        ) : null} />
      {!viewProp && (
      <div style={{ display: "flex", gap: 4, padding: 3, borderRadius: 13, background: `${main}12` }}>
        <button onClick={() => setView("mission")} aria-pressed={view === "mission"} style={seg(view === "mission")}>미션 전체 보기</button>
        <button onClick={() => setView("supply")} aria-pressed={view === "supply"} style={seg(view === "supply")}>준비물 전체 보기</button>
      </div>
      )}
      {/* [사용자 확정 2026-12-03] 반복을 따로 떼지 않는다 — 섹션마다 [반복 → 날짜별] 한 목록, 개수는 합계 */}
      {view === "mission" ? (<>
        <Rows title="생활 미션" icon="mission" rows={[...(missions.lifeRepeat || []), ...(missions.life || [])]} onEdit={onEdit} th={th} more hideAc />
        <Rows title="학원 미션" icon="mission" rows={[...(missions.acadRepeat || []), ...(missions.acad || [])]} onEdit={onEdit} th={th} more />
      </>) : (<>
        <Rows title="등록된 준비물 전체" icon="bag" rows={[...(supplies.repeat || []), ...(supplies.dated || [])]} onEdit={onEdit} th={th} more />
      </>)}
    </div>
  );
}
