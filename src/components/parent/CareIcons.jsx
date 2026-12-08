/* ════════════════════════════════════════════════════════════════════════
   CareIcons — 엄마용 화면의 작은 선 아이콘 (셔틀·준비물·미션·메모·결석·보충·지난·반복 …)
   ────────────────────────────────────────────────────────────────────────
   [사용자 확정 2026-08-09] 🚌 🎒 📝 같은 운영체제 이모지는 기기마다 모양이
   달라지고, 앱의 수채화 그림체와도 어울리지 않는다. 하단 메뉴(ParentNav)와
   같은 결의 선 아이콘으로 맞춘다.

   currentColor 를 쓰므로 색은 감싼 쪽의 color 하나로 정해진다.
   ════════════════════════════════════════════════════════════════════════ */

const S = (size) => ({ width: size, height: size, display: "block", flexShrink: 0 });
const P = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" };

export default function CareIcon({ name, size = 14 }) {
  const common = { viewBox: "0 0 24 24", style: S(size), "aria-hidden": "true" };
  switch (name) {
    case "shuttle":  // 셔틀 버스
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="11" rx="2.5" {...P} />
          <path d="M3 11h18M8 5v6M16 5v6" {...P} />
          <circle cx="7.5" cy="18.5" r="1.6" {...P} />
          <circle cx="16.5" cy="18.5" r="1.6" {...P} />
        </svg>
      );
    case "bag":      // 준비물 가방 (책가방)
      /* [사용자 확정 2026-08-11] 예전 모양은 몸통 위에 반원 손잡이 하나뿐이라
         13~15px 로 줄이면 자물쇠 고리처럼 읽혔다 → 구분되는 특징을 아래로 옮긴다.
         둥근 어깨 + 아래 앞주머니 = 자물쇠에는 없는 실루엣. */
      return (
        <svg {...common}>
          <path d="M5.4 11a6.6 6.6 0 0 1 13.2 0v8a2 2 0 0 1-2 2H7.4a2 2 0 0 1-2-2v-8Z" {...P} />
          <path d="M9 21v-4.4a3 3 0 0 1 6 0V21" {...P} />
          <path d="M10.2 5.9V5a1.8 1.8 0 0 1 3.6 0v.9" {...P} />
        </svg>
      );
    case "clock":    // 지난 미션 — 지나간 시각
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.4" {...P} />
          <path d="M12 7.4V12l3.2 2" {...P} />
        </svg>
      );
    case "repeat":   // 반복 숙제 — 갈 때마다 되풀이
      return (
        <svg {...common}>
          <path d="M4.5 10.5A5.5 5.5 0 0 1 10 5h9" {...P} />
          <path d="M16.4 2.4 19.6 5l-3.2 2.6" {...P} />
          <path d="M19.5 13.5A5.5 5.5 0 0 1 14 19H5" {...P} />
          <path d="M7.6 21.6 4.4 19l3.2-2.6" {...P} />
        </svg>
      );
    case "check":    // 완료 — 동그라미 안 체크 (✅ 자리)
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.4" {...P} />
          <path d="m8.4 12.2 2.5 2.5 4.7-5" {...P} />
        </svg>
      );
    case "checkEmpty": // 아직 안 함 — 빈 동그라미 (⬜ 자리)
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.4" {...P} />
        </svg>
      );
    case "school":   // 학원 — 하단 메뉴의 '학원'과 같은 학사모
      return (
        <svg {...common}>
          <path d="M12 3.8 20.6 8 12 12.2 3.4 8 12 3.8Z" {...P} />
          <path d="M6.9 9.9v4.6c0 1.5 2.3 2.8 5.1 2.8s5.1-1.3 5.1-2.8V9.9" {...P} />
          <path d="M19.9 8.6v4.8" {...P} />
        </svg>
      );
    case "mission":  // 미션 과녁
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" {...P} />
          <circle cx="12" cy="12" r="3.4" {...P} />
        </svg>
      );
    case "memo":     // 메모
      return (
        <svg {...common}>
          <path d="M5 4h9l5 5v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" {...P} />
          <path d="M14 4v5h5M8 13h8M8 17h5" {...P} />
        </svg>
      );
    case "absent":   // 결석
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.2" {...P} />
          <path d="M9 9l6 6M15 9l-6 6" {...P} />
        </svg>
      );
    case "makeup":   // 보충 수업 — ↻ 한 바퀴 다시 (2026-12-08: 책 모양이 '학원 미션'(guide)과 겹쳐 바꿈. 두 화살표인 repeat 과도 다르다)
      return (
        <svg {...common}>
          <path d="M20 12a8 8 0 1 1-8-8c2.24 0 4.38.89 5.99 2.44L20 8.5" {...P} />
          <path d="M20 3.5v5h-5" {...P} />
        </svg>
      );
    case "reward":   // 보상 (선물)
      return (
        <svg {...common}>
          <rect x="3.5" y="9" width="17" height="11.5" rx="1.8" {...P} />
          <path d="M2.5 6h19v3h-19zM12 6v14.5" {...P} />
          <path d="M12 6C10.5 3.6 8.9 3 7.9 3.6 6.8 4.3 7.3 6 9 6ZM12 6c1.5-2.4 3.1-3 4.1-2.4 1.1.7.6 2.4-1.1 2.4Z" {...P} />
        </svg>
      );
    case "box":      // 보물상자 — 일반 등급 / 기록의 '상자 오픈'
      return (
        <svg {...common}>
          <path d="M3.2 8.4 12 4.6l8.8 3.8-8.8 3.8-8.8-3.8Z" {...P} />
          <path d="M3.2 8.4v8.2L12 20.4l8.8-3.8V8.4M12 12.2v8.2" {...P} />
        </svg>
      );
    case "cart":     // 보상 구매 (코인 사용)
      return (
        <svg {...common}>
          <path d="M2.8 4.4h2.6l2.4 10.2h9.4l2-7.2H6.4" {...P} />
          <circle cx="9.4" cy="19" r="1.5" {...P} />
          <circle cx="16.8" cy="19" r="1.5" {...P} />
        </svg>
      );
    case "star":     // 레벨업 보너스
      return (
        <svg {...common}>
          <path d="m12 3.6 2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.9l6-.8L12 3.6Z" {...P} />
        </svg>
      );
    case "trophy":   // 업적·상장 보상
      return (
        <svg {...common}>
          <path d="M7.4 3.8h9.2v5.4a4.6 4.6 0 0 1-9.2 0V3.8Z" {...P} />
          <path d="M7.4 5.4H4.6v1.4a3 3 0 0 0 3 3M16.6 5.4h2.8v1.4a3 3 0 0 1-3 3" {...P} />
          <path d="M12 13.8v3.4M8.4 20.4h7.2" {...P} />
        </svg>
      );
    case "vacation": // 방학·휴원 (파라솔)
      return (
        <svg {...common}>
          <path d="M12 4c4.4 0 8 3.2 8 7H4c0-3.8 3.6-7 8-7Z" {...P} />
          <path d="M12 11v9M12 20a2 2 0 0 0 3 0" {...P} />
        </svg>
      );
    case "pencil":   // 수정
      return (
        <svg {...common}>
          <path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17v3Z" {...P} />
          <path d="M14.5 6.5l3 3" {...P} />
        </svg>
      );
    case "lock":     // 잠금 (비밀번호를 묻는 자리)
      return (
        <svg {...common}>
          <rect x="4.8" y="10.6" width="14.4" height="9.6" rx="2.4" {...P} />
          <path d="M8.6 10.6V7.9a3.4 3.4 0 0 1 6.8 0v2.7" {...P} />
        </svg>
      );
    case "unlock":   // 잠금 풀림
      /* [사용자 지적 2026-08-16] 예전 모양은 lock 에서 오른쪽 다리만 뺀 것이라
         14px 에서는 닫힌 자물쇠와 구별이 안 됐다 → 고리를 오른쪽으로 젖혀
         몸통에서 벗어나 보이게 한다. 한눈에 '열렸다'가 읽힌다. */
      return (
        <svg {...common}>
          <rect x="4.8" y="10.6" width="14.4" height="9.6" rx="2.4" {...P} />
          <path d="M12.4 10.6V7.9a3.4 3.4 0 0 1 6.8 0v1.5" {...P} />
        </svg>
      );
    case "trash":    // 지우기
      return (
        <svg {...common}>
          <path d="M4.4 6.6h15.2M9.6 6.6V4.8a1 1 0 0 1 1-1h2.8a1 1 0 0 1 1 1v1.8" {...P} />
          <path d="M6.4 6.6 7.3 20a1 1 0 0 0 1 .9h7.4a1 1 0 0 0 1-.9l.9-13.4" {...P} />
          <path d="M10.4 10.4v6.6M13.6 10.4v6.6" {...P} />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" {...P} />
        </svg>
      );
    /* ── 기타 탭용 (사용자 확정 2026-08-18) — 이 탭만 제목이 이모지로 남아 있었다 ── */
    case "guide":    // 사용 가이드 — 펼친 책
      return (
        <svg {...common}>
          <path d="M12 6.6C10.4 5.4 8.4 4.9 5.5 5.1a1 1 0 0 0-.9 1v11a1 1 0 0 0 1.1 1c2.5-.2 4.5.2 6.3 1.4 1.8-1.2 3.8-1.6 6.3-1.4a1 1 0 0 0 1.1-1v-11a1 1 0 0 0-.9-1c-2.9-.2-4.9.3-6.5 1.5Z" {...P} />
          <path d="M12 6.6v12.9" {...P} />
        </svg>
      );
    case "save":     // 데이터 관리 — 저장(플로피)
      return (
        <svg {...common}>
          <path d="M5 4.6h11.2L19.4 7.8V18a1.4 1.4 0 0 1-1.4 1.4H5A1.4 1.4 0 0 1 3.6 18V6a1.4 1.4 0 0 1 1.4-1.4Z" {...P} />
          <path d="M7.8 4.6v4.2h7V4.6M7.4 19.4v-5.2h9.2v5.2" {...P} />
        </svg>
      );
    case "bug":      // 버그 신고
      return (
        <svg {...common}>
          <rect x="8" y="8.4" width="8" height="10.6" rx="4" {...P} />
          <path d="M9.6 8.4a2.4 2.4 0 0 1 4.8 0" {...P} />
          <path d="M8 11.6H4.6M8 15.6H5M16 11.6h3.4M16 15.6h3M9.4 6.2 8.2 4.6M14.6 6.2l1.2-1.6" {...P} />
        </svg>
      );
    case "sound":    // 효과음 켜짐 — 스피커 + 소리 물결 (사용자 확정 2026-11-26)
      return (
        <svg {...common}>
          <path d="M4 9.6h3.4L12 5.6v12.8l-4.6-4H4z" {...P} />
          <path d="M15.4 9.2a4 4 0 0 1 0 5.6M18 6.8a7.4 7.4 0 0 1 0 10.4" {...P} />
        </svg>
      );
    case "mute":     // 효과음 꺼짐 — 스피커 + X
      return (
        <svg {...common}>
          <path d="M4 9.6h3.4L12 5.6v12.8l-4.6-4H4z" {...P} />
          <path d="M15.6 9.6l4.8 4.8M20.4 9.6l-4.8 4.8" {...P} />
        </svg>
      );
    case "share":    // 공유 — 점 세 개를 잇는 모양 (일정 이미지 공유, 2026-11-26)
      return (
        <svg {...common}>
          <circle cx="17.5" cy="5.5" r="2.5" {...P} />
          <circle cx="6.5" cy="12" r="2.5" {...P} />
          <circle cx="17.5" cy="18.5" r="2.5" {...P} />
          <path d="M8.7 10.7l6.6-3.9M8.7 13.3l6.6 3.9" {...P} />
        </svg>
      );
    case "warn":     // 위험 구역 — 느낌표 삼각형
      return (
        <svg {...common}>
          <path d="M12 4.4 21 19.6H3L12 4.4Z" {...P} />
          <path d="M12 10v3.6" {...P} />
          <circle cx="12" cy="16.6" r=".9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "setting":  // 설정 톱니바퀴 — 하단 메뉴 '설정'과 같은 그림 (2026-12-05)
      return (
        <svg {...common}>
          <path d="M10.3 3.6h3.4l.5 2.3 1.6.9 2.2-.8 1.7 2.9-1.8 1.6v1.9l1.8 1.6-1.7 2.9-2.2-.8-1.6.9-.5 2.3h-3.4l-.5-2.3-1.6-.9-2.2.8-1.7-2.9 1.8-1.6v-1.9L4.3 8.9 6 6l2.2.8 1.6-.9z" {...P} />
          <circle cx="12" cy="12" r="2.8" {...P} />
        </svg>
      );
    case "info":     // 앱 정보
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.4" {...P} />
          <path d="M12 11v5.2" {...P} />
          <circle cx="12" cy="8" r=".9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "sms":
      return (
        <svg {...common}>
          <path d="M4 5.5h16v10.5H9.5L5.5 19v-3H4Z" {...P} />
        </svg>
      );
    case "fee":      // 학원비 (지폐)
      return (
        <svg {...common}>
          <rect x="3" y="6.5" width="18" height="11" rx="2" {...P} />
          <circle cx="12" cy="12" r="2.6" {...P} />
        </svg>
      );
    case "calendar": // 납부일
      return (
        <svg {...common}>
          <rect x="3.5" y="5" width="17" height="15" rx="2.4" {...P} />
          <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" {...P} />
        </svg>
      );
    case "bank":     // 입금 계좌
      return (
        <svg {...common}>
          <path d="M3.5 9.5 12 4.5l8.5 5M5 9.5v8M9.5 9.5v8M14.5 9.5v8M19 9.5v8M3 20h18" {...P} />
        </svg>
      );
    case "teacher":  // 선생님
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="3.6" {...P} />
          <path d="M4.5 20a7.5 7.5 0 0 1 15 0" {...P} />
        </svg>
      );
    case "clipboard": // 학원 정보 (연락처·주소·셔틀) 묶음
      return (
        <svg {...common}>
          <rect x="4.8" y="5" width="14.4" height="15.5" rx="2.2" {...P} />
          <rect x="9" y="2.8" width="6" height="3.6" rx="1.2" {...P} />
          <path d="M8.6 11h6.8M8.6 15h4.4" {...P} />
        </svg>
      );
    case "contacts": // 주소록 불러오기 (옆에 색인 탭이 달린 수첩)
      return (
        <svg {...common}>
          <path d="M7 3.6h10.5a1.6 1.6 0 0 1 1.6 1.6v13.6a1.6 1.6 0 0 1-1.6 1.6H7Z" {...P} />
          <path d="M7 3.6v16.8M4.6 7.6h2.4M4.6 12h2.4M4.6 16.4h2.4" {...P} />
        </svg>
      );
    case "search":   // 지도검색 (돋보기 — 접힌 지도는 14px 에서 칸이 뭉갠다)
      return (
        <svg {...common}>
          <circle cx="10.9" cy="10.9" r="6.3" {...P} />
          <path d="m15.6 15.6 4.4 4.4" {...P} />
        </svg>
      );
    case "pin":      // 주소
      return (
        <svg {...common}>
          <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" {...P} />
          <circle cx="12" cy="10" r="2.6" {...P} />
        </svg>
      );
    default:
      return null;
  }
}
