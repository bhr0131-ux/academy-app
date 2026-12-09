/* ════════════════════════════════════════════════════════════════════════
   HomeMemoPopup — 홈 '오늘 챙길 일'의 [메모] 줄을 누르면 뜨는 메모 관리 창
   ────────────────────────────────────────────────────────────────────────
   [사용자 확정 2026-12-03] 준비물·미션·보상 승인 줄은 홈 화면 위에 팝업만 뜨는데,
   메모 줄만 캘린더 탭으로 넘어갔다 → 메모도 홈에 그대로 있으면서 팝업만 띄운다.

   캘린더 탭의 [메모 관리] 와 같은 창(MemoManageSheet)·같은 메모 창(MemoSheet)을 쓴다.
   목록에서 메모를 누르면 수정 창, 저장·닫기하면 다시 목록으로 돌아온다 (캘린더와 같은 흐름).
   저장은 App 의 saveMemo / deleteMemo 그대로 — 새 저장 키 없음.

   props
     open, onClose        : 창 열림 / 닫기
     date                 : 홈에서 보고 있는 날짜 (YYYY-MM-DD) — 새 메모는 이 날짜에 추가
     th, CT               : 아이 테마색 / 박스색 세트
     getAllMemos()        : 이 아이의 모든 메모 (캘린더 메모 관리와 같은 목록)
     onSaveMemo(date, memo, value), onDeleteMemo(date, memo, scope)
   ════════════════════════════════════════════════════════════════════════ */

import { useEffect, useState } from "react";
import { parseLocal } from "../../utils/dates.js";
import MemoSheet, { memoAcPrefix } from "./MemoSheet.jsx";
import { MemoManageSheet } from "./CalendarDaySummary.jsx";

const DN = ["일", "월", "화", "수", "목", "금", "토"];

export default function HomeMemoPopup({ open, onClose, date, th, CT, getAllMemos, onSaveMemo, onDeleteMemo,
  academies = [], acKindLabel, defaultAcademyId = "" }) {
  const [memoSheet, setMemoSheet] = useState(null);   // {memo: 고칠 메모 | null(새로), direct: 학원 카드에서 바로 연 새 메모}
  /* [2026-12-09] 학원 카드 [메모 추가]로 열면 목록 없이 그 학원이 골라진 새 메모 창부터 — 저장·닫기하면 팝업을 닫는다 */
  useEffect(() => { setMemoSheet(open && defaultAcademyId ? { memo: null, direct: true } : null); }, [open, defaultAcademyId]);
  if (!open || !date) return null;

  const dn = DN[parseLocal(date).getDay()];
  return (
    <>
      <MemoManageSheet open={!memoSheet && !defaultAcademyId} date={date} dn={dn} th={th}
        prefixOf={(m) => memoAcPrefix(m, academies, acKindLabel)}
        memos={getAllMemos ? getAllMemos() : []}
        onAdd={() => setMemoSheet({ memo: null })} onEdit={(mm) => setMemoSheet({ memo: mm })} onClose={onClose} />
      {memoSheet && (() => {
        /* 목록에서 고른 메모는 그 메모의 날짜로 연다 (한 번 메모·옛 메모) — 반복 메모는 보고 있는 날 기준 (캘린더와 같다) */
        const mm = memoSheet.memo, one = mm && (mm.legacy || !mm.repeat || mm.repeat === "none");
        const ds = one && mm.date ? mm.date : date;
        const done = () => { if (memoSheet.direct) onClose && onClose(); else setMemoSheet(null); };
        return (
          <MemoSheet dateStr={ds} dn={DN[parseLocal(ds).getDay()]} memo={mm} th={th} CT={CT}
            academies={academies} acKindLabel={acKindLabel} defaultAcademyId={memoSheet.direct ? defaultAcademyId : ""}
            onClose={done}
            onSave={(v) => { onSaveMemo && onSaveMemo(ds, mm, v); done(); }}
            onDelete={(scope) => { onDeleteMemo && onDeleteMemo(ds, mm, scope); done(); }} />
        );
      })()}
    </>
  );
}
