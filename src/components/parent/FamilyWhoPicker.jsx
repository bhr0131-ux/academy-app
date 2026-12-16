/* '나는 누구인가요?' 고르기 — 가족 코드로 참여할 때 (사용자 요청 2026-12-16)
   목록은 data/familyRoles.js 의 JOIN_WHO. 방장 승인 창이 이 값을 보고 역할을 추천한다 */
import { C, FS, FW } from "../../data/tokens.js";
import { JOIN_WHO } from "../../data/familyRoles.js";

export default function WhoPicker({ value, onChange, th }) {
  return (
    <div role="radiogroup" aria-label="나는 누구인가요?" style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      {JOIN_WHO.map((w) => {
        const on = value === w.k;
        return (
          <button key={w.k} type="button" role="radio" aria-checked={on} onClick={() => onChange(w.k)} className="jelly-tap"
            style={{ padding: "8px 13px", borderRadius: 999, cursor: "pointer", fontFamily: "inherit", fontSize: FS.sub,
              fontWeight: on ? FW.bold : FW.semi, border: `1.5px solid ${on ? th.main : C.border}`,
              background: on ? `${th.main}14` : "#fff", color: on ? th.main : C.text }}>{w.label}</button>
        );
      })}
    </div>
  );
}
