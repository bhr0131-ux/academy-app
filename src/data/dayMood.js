/* ── 오늘 하루 감정·난이도 스티커 (사용자 확정 2026-12-12, 브랜딩·리포트 개편 1단계) ──────────
   아이가 그날 미션을 모두 끝낸 순간, 하루에 한 번 "오늘 하루 어땠어?"를 묻는다.
   주간 성실도 리포트에서 쓸 기록이다.

   저장: 새 키 v6_day_mood = { [아이id]: { "YYYY-MM-DD": "easy"|"reluctant"|"hard"|"skip" } }
   · 기존 dailyData(`${아이}-${학원}-${날짜}` 키)에 섞으면 학원 칸으로 읽는 코드들이 오해할 수 있어
     CLAUDE.md 규칙 9 에 따라 새 키로 둔다. 가족 공유(kidProgress 영역)·백업에도 함께 실린다.
   · "skip" = 건너뛰기를 눌렀다 — 그날은 다시 묻지 않는다(리포트에서는 기록 없음으로 본다). */
export const DAY_MOOD_KEY = "v6_day_mood";

export const DAY_MOODS = [
  { key: "easy",      emoji: "😆", label: "식은 죽 먹기였어!",          cheer: "실력이 쑥쑥 자랐나 봐! 멋지다!" },
  { key: "reluctant", emoji: "😅", label: "조금 귀찮았지만 해냈어!",     cheer: "귀찮은 마음을 이겨낸 게 진짜 대단한 거야!" },
  { key: "hard",      emoji: "🤯", label: "어려웠는데 끝까지 버텼어!",   cheer: "포기하지 않고 끝까지 버틴 끈기 대장!" },
];
export const DAY_MOOD_SKIP = "skip";
export const DAY_MOOD_QUESTION = "오늘 미션 다 끝냈네! 오늘 하루 어땠어?";
/* 축하 팝업(레벨업·상자·상장)이 모두 닫힌 뒤 이만큼 기다렸다가 띄운다 — 늦게 들어오는 팝업이 끼어들 틈 */
export const DAY_MOOD_DELAY_MS = 900;
/* 고른 뒤 칭찬 문구를 보여 주는 시간 */
export const DAY_MOOD_CHEER_MS = 1800;
