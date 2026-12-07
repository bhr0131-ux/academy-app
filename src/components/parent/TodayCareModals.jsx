/* ════════════════════════════════════════════════════════════════════════
   TodayCareModals — 엄마용 홈 '오늘 챙길 일' 칩을 눌렀을 때 뜨는 확인 팝업
   ────────────────────────────────────────────────────────────────────────
   [사용자 확정 2026-08-07] 칩이 개수만 알려 주고 끝나던 것을 눌러서 내용까지
   볼 수 있게 했다. 준비물과 미션은 팝업으로 열고, 보상승인·결석·보충수업은
   해당 탭으로 보낸다(그쪽에 이미 처리 화면이 있으므로 팝업을 새로 만들지 않는다).

   여기는 '그리기'만 한다 — 데이터 계산과 저장은 전부 App에 남고, 이 파일은
   받은 목록을 늘어놓을 뿐이다. 그래서 저장 키·집계 로직은 건드리지 않는다.

   ── SupplyCheckModal (🎒 준비물) ──
   그날 수업이 있는 학원별로 준비물을 묶어 보여 주고, 아이가 탐험일지에서
   체크했는지(✅/⬜)를 그대로 비춘다. [사용자 확정 2026-08-07] 엄마도 여기서
   눌러 체크할 수 있다 — 아이 탐험일지와 같은 저장을 쓰므로 양쪽이 같이 바뀐다.

   ── MissionCheckModal (🎯 미완료 미션) ──
   숙제와 미션을 한 목록으로 합쳐(사용자 확정: 둘을 나누지 않고 '미션'으로 통일)
   학원별로 묶는다. 위쪽에 남은 것, 가운데 구분선, 아래쪽에 완료된 것.
   실패 처리된 항목은 완료 쪽에 '실패'로 표시한다 — 숫자에서만 빠지고
   목록에서 사라지면 어디 갔는지 알 수 없다.

   props (둘 다 공통)
     dateLabel : string   '오늘' / '8월 7일' 처럼 화면에 쓸 날짜 이름
     groups    : 아래 각 컴포넌트 설명 참고
     tone      : {text,sub,border,faint,green,red,orange,main} 색 토큰
     onClose   : ()=>void
     onToggle  : (acId, key)=>void   준비물만. key는 아이 탐험일지와 같은 규칙
                 (기본 준비물은 이름 그대로, 그날 추가분은 앞에 '+')
   ════════════════════════════════════════════════════════════════════════ */

import { useState } from "react";
import { CLOSE_BTN, mixWhite, RAD, FW, FS } from "../../data/tokens.js";
import CareIcon from "./CareIcons.jsx";
import EmojiIcon from "../EmojiIcon.jsx";

const F = "'Cafe24Ssurround','Apple SD Gothic Neo','Noto Sans KR',sans-serif";

/* [사용자 확정 2026-08-11] 제목의 🎒 🎯, 체크의 ✅ ⬜, 줄머리의 📝 ✖️ 가 전부
   운영체제 이모지라 기기마다 그림체가 달랐다 → 앱의 선 아이콘(CareIcon)으로 맞춘다.
   색은 감싼 쪽 color 하나로 정해지므로 완료/실패 색과 저절로 같아진다.
   ※ 학원 머리의 아이콘(g.icon)은 학원 '종류'를 나타내는 표식이라 그대로 둔다. */

/* 바텀시트 껍데기 — 앱의 다른 엄마용 팝업(지난 미션 보기)과 같은 모양

   [사용자 확정 2026-08-09] 시트 높이는 내용에 따라 달라진다 — 항목이 하나뿐인데
   화면 절반을 차지하면 비어 보인다. 그래서 높이를 따로 정하지 않고(auto) 최대치만
   막아 두고, 아래 여백도 44px → 안전영역 + 26px 으로 줄였다.
   위쪽 짧은 손잡이 막대는 '아래로 내려 닫는 창'이라는 신호다(장식이라 눌리지 않는다). */
function Sheet({ title, icon, desc, tone, onClose, children }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(20,20,40,0.55)",
      display: "flex", alignItems: "flex-end", zIndex: 1000 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: "22px 22px 0 0",
        padding: "10px 18px calc(26px + env(safe-area-inset-bottom))", width: "100%", maxWidth: 430,
        boxSizing: "border-box", maxHeight: "74vh", overflowY: "auto", fontFamily: F }}>
        {/* 드래그 손잡이 (장식) */}
        <div aria-hidden="true" style={{ width: 38, height: 4, borderRadius: RAD.pill,
          background: tone.border, margin: "0 auto 12px" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <h3 style={{ margin: 0, fontSize: FS.modalTitle, fontWeight: FW.bold, color: tone.text,
            display: "flex", alignItems: "center", gap: 7 }}>
            {icon && <span style={{ color: tone.main, display: "flex" }}><CareIcon name={icon} size={17} /></span>}
            {title}
          </h3>
          <button onClick={onClose} aria-label="닫기" className="jelly-tap"
            style={CLOSE_BTN}>✕</button>
        </div>
        {desc && <p style={{ fontSize: FS.sub, color: tone.sub, fontWeight: FW.normal, margin: "0 0 13px", lineHeight: 1.45 }}>{desc}</p>}
        {children}
      </div>
    </div>
  );
}

/* 학원 한 칸의 머리 — 이모지 + 학원명 + 오른쪽 요약
   오른쪽 요약(개수)은 아래 미션 줄의 종류 꼬리표와 '같은 폭의 오른쪽 칸'을 쓴다.
   (사용자 지적: 1개 / 숙제 가 서로 다른 기준선에 걸려 보였다 — TAIL_W 로 맞춘다) */
const TAIL_W = 30;

function AcHead({ icon, name, color, right, tone, nameColor }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 5 }}>
      <span style={{ fontSize: FS.title, flexShrink: 0, display: "flex", alignItems: "center", color: tone.sub }}>
        {icon ? <EmojiIcon emoji={icon} size={FS.title}/> : <CareIcon name="school" size={15} />}
      </span>
      <p style={{ margin: 0, fontSize: FS.body, fontWeight: FW.bold, color: nameColor || tone.text, minWidth: 0, flex: 1,
        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{name}</p>
      {right && <span style={{ flexShrink: 0, minWidth: TAIL_W, textAlign: "right", fontSize: FS.tag,
        fontWeight: FW.bold, color: color || tone.sub }}>{right}</span>}
    </div>
  );
}

function Empty({ icon, title, sub, tone }) {
  return (
    <div style={{ textAlign: "center", padding: "22px 10px 10px", color: tone.sub }}>
      {/* 이모지 32px 한 글자 대신, 연한 동그라미 안에 선 아이콘 —
          미션 탭·지난 미션 팝업의 빈 상태와 같은 모양이다 (사용자 확정 2026-08-11) */}
      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center",
        width: 52, height: 52, borderRadius: "50%", background: tone.faint, color: tone.sub }}>
        <CareIcon name={icon} size={26} />
      </span>
      <p style={{ fontSize: FS.cardTitle, fontWeight: FW.semi, margin: "8px 0 0", color: tone.text }}>{title}</p>
      {sub && <p style={{ fontSize: FS.sub, margin: "4px 0 0" }}>{sub}</p>}
    </div>
  );
}

/* ── 🎒 준비물 ────────────────────────────────────────────────────────────
   groups : [{ acId, name, icon, color, items:[{ key, toggleKey, label, checked, extra }] }]
            extra=true 면 그날만 추가한 준비물(기본 준비물과 구분해 '+' 표시)     */
export function SupplyCheckModal({ dateLabel = "오늘", groups = [], tone, onClose, onToggle }) {
  const all = groups.reduce((n, g) => n + g.items.length, 0);
  const got = groups.reduce((n, g) => n + g.items.filter(i => i.checked).length, 0);
  return (
    /* [사용자 확정 2026-08-12] desc 앞머리 '오늘 준비물 N개 중 M개 챙겼어요'는 뺐다 —
       바로 아래 목록이 학원별로 몇 개 챙겼는지 그대로 보여서 같은 말이 두 번이었다. */
    /* [사용자 확정 2026-12-03 · B15] 저녁의 '내일 준비물'도 이 창을 쓴다 — 오늘이 아니면 제목에 날짜를 붙여 구분한다 */
    <Sheet title={dateLabel === "오늘" ? "준비물 확인" : `${dateLabel} 준비물 확인`} icon="bag" tone={tone} onClose={onClose}
      desc={all === 0 ? undefined : "눌러서 체크할 수 있고, 아이 탐험일지에도 똑같이 반영됩니다."}>
      {all === 0 ? (
        <Empty icon="bag" title="챙길 준비물이 없어요" sub="학원에 기본 준비물을 등록하면 여기에 보여요" tone={tone} />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {groups.map(g => {
            const gGot = g.items.filter(i => i.checked).length;
            const done = gGot === g.items.length;
            return (
              <div key={g.acId} style={{ padding: "10px 12px", borderRadius: RAD.md,
                border: `1.5px solid ${done ? tone.green + "55" : tone.border}`,
                background: done ? tone.green + "0C" : tone.faint }}>
                <AcHead icon={g.icon} name={g.name} tone={tone}
                  color={done ? tone.green : tone.sub} right={`${gGot} / ${g.items.length}`} />
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {g.items.map(it => (
                    <button key={it.key} onClick={() => onToggle && onToggle(g.acId, it.toggleKey)}
                      className="jelly-tap"
                      aria-label={`${it.label} ${it.checked ? "체크 해제" : "체크"}`}
                      style={{ fontFamily: F, fontSize: FS.sub, fontWeight: FW.semi, padding: "6px 11px", borderRadius: RAD.pill,
                        whiteSpace: "nowrap", cursor: onToggle ? "pointer" : "default",
                        background: it.checked ? tone.green + "1F" : "#fff",
                        border: `1px solid ${it.checked ? tone.green + "88" : tone.border}`,
                        color: it.checked ? tone.green : tone.sub,
                        display: "inline-flex", alignItems: "center", gap: 6 }}>
                      <CareIcon name={it.checked ? "check" : "checkEmpty"} size={14} />
                      {it.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Sheet>
  );
}

/* ── 🎯 미완료 미션 ───────────────────────────────────────────────────────
   groups : { remain:[학원묶음], done:[학원묶음], all:[학원묶음 — 실패 뺀 전체, 넣은 순서] }
            학원묶음 = { acId, name, icon, color, items:[{ key, label, kind, failed }] }
            kind: "homework" | "todo"  (표시만 다르고 취급은 같다)
            onToggle(item) : 주면 줄을 눌러 체크 (App 의 toggleHomeworkDone / toggleTodoDone)  */
export function MissionCheckModal({ dateLabel = "오늘", groups = { remain: [], done: [] }, tone, onClose, onToggle }) {
  const cnt = (list) => list.reduce((n, g) => n + g.items.length, 0);
  const nRemain = cnt(groups.remain), nDone = cnt(groups.done);
  /* [사용자 요청 2026-12-07] 준비물 확인처럼 눌러서 체크 — 완료 처리·보상(XP·코인)은 홈 체크와 같다(App 의 toggle).
     이 창을 연 뒤 체크한 미션은 바로 사라지지 않고 체크된 채 남는다 — 잘못 눌렀을 때 다시 눌러 풀 수 있게.
     (창을 다시 열면 남은 미션만 보인다) */
  const [touched, setTouched] = useState(() => new Set());
  const merged = (groups.all || [])
    .map(g => ({ ...g, items: g.items.filter(it => !it.done || touched.has(it.key)) }))
    .filter(g => g.items.length > 0);
  const press = (it) => { if (!onToggle) return; setTouched(prev => new Set(prev).add(it.key)); onToggle(it); };

  /* 체크할 수 있는 줄 — 준비물 확인 칩과 같은 체크 아이콘·초록 */
  const CheckRow = ({ it }) => (
    <button type="button" onClick={() => press(it)} className="jelly-tap"
      aria-label={`${it.label} ${it.done ? "체크 해제" : "체크"}`}
      style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", width: "100%", border: "none", background: "transparent",
        cursor: onToggle ? "pointer" : "default", textAlign: "left", fontFamily: F }}>
      <span style={{ flexShrink: 0, display: "flex", color: it.done ? tone.green : tone.sub }}>
        <CareIcon name={it.done ? "check" : "checkEmpty"} size={18} />
      </span>
      <span style={{ margin: 0, fontSize: FS.body, fontWeight: FW.semi, minWidth: 0, flex: 1,
        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: it.done ? tone.green : tone.text }}>{it.label}</span>
    </button>
  );

  const Row = ({ it, faded }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0" }}>
      <span style={{ flexShrink: 0, display: "flex", opacity: faded ? 0.75 : 1,
        color: it.failed ? tone.red : faded ? tone.green : tone.sub }}>
        <CareIcon name={it.failed ? "absent" : faded ? "check" : it.kind === "homework" ? "memo" : "mission"} size={14} />
      </span>
      <p style={{ margin: 0, fontSize: FS.body, fontWeight: FW.semi, minWidth: 0, flex: 1,
        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        color: it.failed ? tone.red : faded ? tone.sub : tone.text,
        /* [사용자 확정 2026-08-10] 흐린 글자 + 취소선이 겹쳐 읽기 어려웠다.
           앞의 체크 표시가 이미 완료를 뜻하므로 취소선은 뺀다 (실패만 남긴다). */
        textDecoration: it.failed ? "line-through" : "none" }}>{it.label}</p>
      {/* [사용자 확정 2026-08-16] 끝에 붙던 '숙제/미션' 꼬리표를 뺐다 — 줄마다 같은 말이
          반복돼 정작 미션 이름을 읽는 데 방해가 됐다. 앞의 아이콘이 이미 종류를 말해 준다.
          '실패'만 남긴다 — 이건 줄마다 다른, 꼭 봐야 하는 상태다. */}
      {it.failed && (
        <span style={{ flexShrink: 0, minWidth: TAIL_W, textAlign: "right", fontSize: FS.tag,
          fontWeight: FW.normal, color: tone.red, opacity: 0.9 }}>실패</span>
      )}
    </div>
  );

  const Section = ({ list, faded }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
      {list.map(g => (
        <div key={g.acId} style={{ padding: "9px 12px 8px", borderRadius: RAD.md,
          border: `1px solid ${tone.border}`, background: faded ? "#fff" : tone.faint,
          opacity: faded ? 0.95 : 1 }}>
          {/* [사용자 확정 2026-08-16] 학원 이름은 한 톤 낮춘 진회색으로 —
              미션 이름과 같은 검정이라 어느 쪽이 묶음 제목인지 한눈에 안 잡혔다. */}
          <AcHead icon={g.icon} name={g.name} tone={tone} color={g.color}
            nameColor={mixWhite(tone.text, 0.34)}
            right={onToggle ? `${g.items.filter(i => i.done).length} / ${g.items.length}` : `${g.items.length}개`} />
          {/* 아래 미션들은 들여써서 학원에 딸린 것으로 읽히게 한다 (사용자 확정 2026-08-16) */}
          <div style={{ borderTop: `1px solid ${tone.border}`, paddingTop: 1, paddingLeft: 14 }}>
            {g.items.map(it => onToggle ? <CheckRow key={it.key} it={it} /> : <Row key={it.key} it={it} faded={faded} />)}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <Sheet title="미션 확인" icon="mission" tone={tone} onClose={onClose}
      desc={onToggle ? "눌러서 체크할 수 있고, 아이 탐험일지에도 똑같이 반영됩니다." : `${dateLabel} 남은 미션을 확인해 주세요.`}>
      {nRemain + nDone === 0 ? (
        <Empty icon="memo" title="이 날은 미션이 없어요" sub="학원별로 숙제나 미션을 넣으면 여기에 보여요" tone={tone} />
      ) : (
        <>
          {/* 위 — 남은 것.
              [사용자 확정 2026-08-09] 줄 전체를 주황으로 칠하면 경고처럼 보인다 —
              글은 본문 색으로 두고 숫자만 강조한다. */}
          <p style={{ margin: "0 0 8px", fontSize: FS.sub, fontWeight: FW.semi,
            color: nRemain ? tone.text : tone.green }}>
            {nRemain
              ? <>아직 남은 미션 <b style={{ fontWeight: FW.bold, color: tone.orange }}>{nRemain}개</b></>
              : "남은 미션 없음 — 다 끝냈어요!"}
          </p>
          {merged.length > 0 && <Section list={merged} faded={false} />}

          {/* [삭제 2026-08-16] 아래에 붙던 '끝낸 미션 N개' 구역을 뺐다 (사용자 확정) —
              이 팝업은 '아직 남은 것'을 확인하러 여는 자리다. 끝낸 것은 미션 탭에서 본다.
              nDone 은 위의 '다 끝냈어요' 문구를 가르는 데 계속 쓴다. */}
        </>
      )}
    </Sheet>
  );
}

/* ── 🎁 보상 승인 ─────────────────────────────────────────────────────────
   [사용자 확정 2026-11-24] 홈 '오늘 챙길 일'의 '보상 승인' 줄을 누르면 여기서 바로 승인한다
   (예전엔 보상 탭으로 보냈다 — 보상 탭이 미션 탭 아래로 들어가면서 바꿨다).
   준비물·미션 확인 창과 같은 바텀시트·같은 칸 모양. 거절은 코인을 돌려주고 되돌릴 수 없어
   App 이 한 번 더 묻는다(onReject).
   requests : [{ id, title, emoji, point }]   대기 중인 요청만
   onApprove(id) / onReject(req)                                          */
export function RewardApproveModal({ requests = [], coinLabel = "코인", whoLabel = "", tone, onClose, onApprove, onReject }) {
  return (
    <Sheet title="보상 승인" icon="reward" tone={tone} onClose={onClose}
      desc={requests.length ? `${whoLabel ? whoLabel + "의 " : ""}보상 구매 요청이에요. 승인하면 바로 쓸 수 있어요.` : undefined}>
      {requests.length === 0 ? (
        <Empty icon="reward" title="승인할 보상이 없어요" tone={tone} />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {requests.map(r => (
            <div key={r.id} style={{ padding: "10px 12px 12px", borderRadius: RAD.md, border: `1.5px solid ${tone.border}`, background: tone.faint }}>
              <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 10 }}>
                <span style={{ flexShrink: 0, display: "flex" }}><EmojiIcon emoji={r.emoji || "🎁"} size={26} /></span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontSize: FS.cardTitle, fontWeight: FW.bold, color: tone.text,
                    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.title}</p>
                  <p style={{ margin: "2px 0 0", fontSize: FS.sub, fontWeight: FW.semi, color: tone.sub }}>{Number(r.point||0).toLocaleString()}{coinLabel} 사용</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => onApprove && onApprove(r.id)} className="jelly-tap"
                  style={{ flex: 2, padding: "10px 0", borderRadius: RAD.sm, border: "none", background: tone.green, color: "#fff",
                    fontFamily: F, fontSize: FS.body, fontWeight: FW.bold, cursor: "pointer" }}>승인</button>
                <button onClick={() => onReject && onReject(r)} className="jelly-tap"
                  style={{ flex: 1, padding: "10px 0", borderRadius: RAD.sm, border: `1px solid ${tone.border}`, background: "#fff", color: tone.sub,
                    fontFamily: F, fontSize: FS.body, fontWeight: FW.semi, cursor: "pointer" }}>거절</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Sheet>
  );
}
