/* HitArea — 보이는 크기는 그대로 두고 '누르는 자리'만 넓힌다 (사용자 확정 2026-12-05)
   작은 버튼 안에 넣는 투명 칸. 버튼 가운데를 기준으로 최소 40×40px 을 덮는다.
   부모 버튼은 position: relative 여야 한다.
   칸은 버튼의 자식이라 눌러도 그 버튼이 눌린 것으로 처리된다. */
export const HIT_MIN = 40;

export default function HitArea({ min = HIT_MIN }) {
  return (
    <span aria-hidden="true" style={{
      position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
      width: "100%", height: "100%", minWidth: min, minHeight: min, background: "transparent",
    }} />
  );
}
