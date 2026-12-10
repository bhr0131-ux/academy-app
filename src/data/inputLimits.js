/* 입력 글자 수 제한 (사용자 확정 2026-12-10, QA ⑤)
   화면은 긴 글에도 깨지지 않지만 카드가 지나치게 길어져서 입력 단계에서 막는다.
   이미 저장된 긴 글은 그대로 보이고, 더 늘리지만 못한다. */
export const CHILD_NAME_MAX    = 10;
export const ACADEMY_NAME_MAX  = 20;
export const MISSION_TEXT_MAX  = 40;
export const REWARD_TITLE_MAX  = 20;
export const MEMO_TEXT_MAX     = 100;
