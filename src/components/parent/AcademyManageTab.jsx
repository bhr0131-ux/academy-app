import { useState } from "react";
import { C, FS, FW, RAD, SHADOW, SHADOW_PM, SUB_LABEL } from "../../data/tokens.js";
import RegisteredAcademyList from "./RegisteredAcademyList.jsx";
import SectionHead from "./SectionHead.jsx";
import SegmentTabs from "./SegmentTabs.jsx";
import Chevron from "./Chevron.jsx";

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
  onAddAcademy, onCopyAcademy, canCopy = false, onEditAcademy, readOnly = false, onSms, onCopyAccount, onOpenMap, onCancelNext, today }) {
  const [open, setOpen] = useState({});
  /* [사용자 확정 2026-12-05] 학원 목록 / 학원비 2단 탭 — 처음엔 학원 목록 */
  const [view, setView] = useState("list");
  return (
    <div>
      {/* 2단 탭 바 */}
      {/* [사용자 요청 2026-12-25] 상단 탭을 홈의 [일일 | 주간 | 월간]과 같은 밑줄 탭으로 */}
      <SegmentTabs variant="underline" style={{ margin: "11px -3px 26px" }} label="학원 관리 보기" th={th} value={view} onChange={setView}
        items={[{ key: "list", label: "학원 목록" }, { key: "fee", label: "학원비" }]} />

      {view === "fee" && (curAc.length === 0 ? (
        <div style={{ textAlign: "center", padding: "22px 16px", background: "#fff", borderRadius: RAD.lg, border: `1.5px dashed ${th.main}40`,
          fontSize: FS.cardTitle, ...SUB_LABEL }}>등록된 학원이 없어요</div>
      ) : feePanel && (
        <div style={{ background: "#FFFFFF", border:"none", borderRadius:16, padding: "14px 12px 4px", boxShadow: SHADOW_PM.sm }}>
          {feePanel}
        </div>
      ))}

      {view === "list" && (<>
      {/* ② 전체 학원 */}
      {(() => {
        /* [사용자 요청 2026-12-15] 제목줄 오른쪽 끝 화살표 — 학원 카드를 한꺼번에 펼치기/접기.
           하나라도 접혀 있으면 '모두 펼치기', 모두 펼쳐져 있으면 '모두 접기' */
        const allOpen = curAc.length > 0 && curAc.every(a => open[a.id]);
        const toggleAll = () => setOpen(allOpen ? {} : Object.fromEntries(curAc.map(a => [a.id, true])));
        return (
          <SectionHead icon="school" label="전체 학원" th={th} note={(() => { const n = curAc.filter(a => !(a.endDate && today && a.endDate < today)).length; return n > 0 ? `${n}곳` : null; })()}
            right={curAc.length > 0 ? (
              <button type="button" onClick={toggleAll} className="jelly-tap" aria-expanded={allOpen}
                aria-label={allOpen ? "학원 모두 접기" : "학원 모두 펼치기"}
                style={{ width: 32, height: 28, marginRight: 4, border: "none", background: "transparent", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", padding: 0, fontFamily: "inherit",
                  color: "#9A93A8" }}>
                <Chevron open={allOpen} size={14}/>
              </button>
            ) : null} />
        );
      })()}
      {curAc.length === 0 ? (
        <div style={{ textAlign: "center", padding: "22px 16px", background: "#fff", borderRadius: RAD.lg, border: `1.5px dashed ${th.main}40`,
          fontSize: FS.cardTitle, ...SUB_LABEL }}>등록된 학원이 없어요</div>
      ) : (
        <RegisteredAcademyList
          th={th} CT={CT} curAc={curAc} acKindLabel={acKindLabel}
          todayAcIds={todayAcIds} todayTag="오늘"
          getAcademyTheme={getAcademyTheme} kidSkin={kidSkin}
          open={open} setOpen={setOpen}
          onEdit={onEditAcademy} onSms={onSms} onCancelNext={onCancelNext} today={today}
          onCopyAccount={onCopyAccount} onOpenMap={onOpenMap} />
      )}

      {/* ③ 학원 추가 · 복사 — 홈과 같은 치수 */}
      {/* [2026-12-27] 요일 제한 보호자(readOnly)는 보기만 — 추가·복사 버튼 없음 */}
      {!readOnly && <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8, marginTop: 12 }}>
        <button data-guide="academy-add" onClick={onAddAcademy} className="jelly-tap"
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
      </div>}
      </>)}
    </div>
  );
}
