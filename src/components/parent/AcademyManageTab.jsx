import { useState } from "react";
import { C, FS, FW, RAD, SHADOW, SHADOW_PM, SUB_LABEL } from "../../data/tokens.js";
import RegisteredAcademyList from "./RegisteredAcademyList.jsx";
import SectionHead from "./SectionHead.jsx";

/* ════════════════════════════════════════════════════════════════════════
   AcademyManageTab — 엄마용 하단 [학원 관리] 탭 (사용자 확정 2026-11-30, 1단계)
   ────────────────────────────────────────────────────────────────────────
   홈 '전체 학원'에 있던 것을 그대로 옮겨 순서만 바꿨다:
     ① 학원비 (월 선택 · 총 학원비 · 낼 곳 · 납부 완료) — 맨 위
     ② 전체 학원 목록 (아코디언)
     ③ [+ 학원 추가] [학원 복사]
   (홈의 '전체 학원' 토글은 1단계에선 그대로 둔다 — 지우는 건 다음 단계)
   그리기만 한다. 학원비 칸(FeeTab)과 저장·동작은 App 이 준다.

   props
     th, CT, curAc, acKindLabel, getAcademyTheme, kidSkin
     feePanel          : 학원비 칸 (App 의 FeeTab embedded — 홈과 같은 것)
     todayAcIds        : 오늘 가는 학원 id 집합 (목록에 '오늘' 표)
     onAddAcademy · onCopyAcademy · canCopy · onEditAcademy · onSms · onCopyAccount · onOpenMap
   ════════════════════════════════════════════════════════════════════════ */
export default function AcademyManageTab({ th, CT, curAc = [], acKindLabel, getAcademyTheme, kidSkin, feePanel, todayAcIds,
  onAddAcademy, onCopyAcademy, canCopy = false, onEditAcademy, onSms, onCopyAccount, onOpenMap }) {
  const [open, setOpen] = useState({});
  /* [사용자 확정 2026-12-05] 학원 목록 / 학원비 2단 탭 — 처음엔 학원 목록 */
  const [view, setView] = useState("list");
  return (
    <div>
      {/* 2단 탭 바 */}
      <div role="tablist" aria-label="학원 관리 보기" style={{ display: "flex", gap: 4, padding: 4, marginBottom: 18, background: C.faint, borderRadius: RAD.md }}>
        {[["list", "학원 목록"], ["fee", "학원비"]].map(([k, lb]) => {
          const on = view === k;
          return (
            <button key={k} role="tab" aria-selected={on} onClick={() => setView(k)} className="jelly-tap"
              style={{ flex: 1, padding: "9px 0", border: "none", borderRadius: RAD.sm, cursor: "pointer", fontFamily: "inherit",
                fontSize: FS.body, fontWeight: on ? FW.bold : FW.semi, background: on ? "#fff" : "transparent",
                color: on ? th.main : "#8A90A8", boxShadow: on ? SHADOW_PM.sm : "none" }}>{lb}</button>
          );
        })}
      </div>

      {view === "fee" && (curAc.length === 0 ? (
        <div style={{ textAlign: "center", padding: "22px 16px", background: "#fff", borderRadius: RAD.lg, border: `1.5px dashed ${th.main}40`,
          fontSize: FS.cardTitle, ...SUB_LABEL }}>등록된 학원이 없어요</div>
      ) : feePanel && (
        <div style={{ background: "#FFFFFF", border: `1px solid ${C.border}`, borderRadius: RAD.lg, padding: "14px 12px 4px", boxShadow: SHADOW_PM.sm }}>
          {feePanel}
        </div>
      ))}

      {view === "list" && (<>
      {/* ② 전체 학원 */}
      <SectionHead icon="school" label="전체 학원" th={th} note={curAc.length > 0 ? `${curAc.length}곳` : null} />
      {curAc.length === 0 ? (
        <div style={{ textAlign: "center", padding: "22px 16px", background: "#fff", borderRadius: RAD.lg, border: `1.5px dashed ${th.main}40`,
          fontSize: FS.cardTitle, ...SUB_LABEL }}>등록된 학원이 없어요</div>
      ) : (
        <RegisteredAcademyList
          th={th} CT={CT} curAc={curAc} acKindLabel={acKindLabel}
          todayAcIds={todayAcIds} todayTag="오늘"
          getAcademyTheme={getAcademyTheme} kidSkin={kidSkin}
          open={open} setOpen={setOpen}
          onEdit={onEditAcademy} onSms={onSms}
          onCopyAccount={onCopyAccount} onOpenMap={onOpenMap} />
      )}

      {/* ③ 학원 추가 · 복사 — 홈과 같은 치수 */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, marginTop: 12 }}>
        <button onClick={onAddAcademy} className="jelly-tap"
          style={{ flexShrink: 0, fontSize: FS.sub, padding: "7px 12px", borderRadius: RAD.sm, border: "none",
            background: th.grad, color: "#fff", fontWeight: FW.bold, cursor: "pointer", fontFamily: "inherit" }}>
          ＋ 학원 추가
        </button>
        {canCopy && (
          <button onClick={() => onCopyAcademy && onCopyAcademy()} className="jelly-tap"
            style={{ flexShrink: 0, fontSize: FS.sub, padding: "7px 12px", borderRadius: RAD.sm,
              border: `1px solid ${C.border}`, background: "#fff", color: "#5F678C", fontWeight: FW.semi,
              cursor: "pointer", fontFamily: "inherit" }}>
            학원 복사
          </button>
        )}
      </div>
      </>)}
    </div>
  );
}
