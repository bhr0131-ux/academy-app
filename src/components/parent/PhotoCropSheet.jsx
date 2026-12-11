/* ════════════════════════════════════════════════════════════════════════
   프로필 사진 자르기 화면 (사용자 확정 2026-12-10)
   ────────────────────────────────────────────────────────────────────────
   [사진 고르기] → 이 화면에서 동그라미 틀에 얼굴을 맞춘 뒤 [이대로 쓰기].
   · 한 손가락으로 끌면 위치 이동, 두 손가락으로 벌리면 확대 (슬라이더·마우스 휠도 가능)
   · 사진보다 작게는 줄어들지 않는다 — 틀 안에 빈 곳이 생기지 않게 위치도 가장자리에서 멈춘다
   · 보이는 동그라미 그대로 128×128 JPEG 로 저장 (utils/photo.js cropToDataURL)
   props: file (고른 파일) · onDone(dataURL) · onCancel() · onError(메시지) · th
   ════════════════════════════════════════════════════════════════════════ */
import { useEffect, useRef, useState } from "react";
import { C, FS, FW, RAD } from "../../data/tokens.js";
import { loadPhotoSource, cropToDataURL } from "../../utils/photo.js";

const V = 260;          // 화면 속 자르기 칸 크기(px)
const ZMAX = 4;         // 최대 확대

export default function PhotoCropSheet({ file, onDone, onCancel, onError, th, zIndex = 1300 }) {
  const main = th?.main || "#E8669A";
  const cvRef = useRef(null);
  const boxRef = useRef(null);
  const srcRef = useRef(null);                       // { src, w, h }
  const [ready, setReady] = useState(false);
  const [view, setView] = useState({ z: 1, x: 0, y: 0 });   // 확대 배율 · 가운데에서 옮긴 거리(px)
  const viewRef = useRef(view); viewRef.current = view;
  const ptrs = useRef(new Map());
  const pinch = useRef(null);

  /* 파일 읽기 */
  useEffect(() => {
    let alive = true;
    loadPhotoSource(file).then((s) => { if (!alive) return; srcRef.current = s; setView({ z: 1, x: 0, y: 0 }); setReady(true); })
      .catch((e) => { if (alive) onError && onError(e?.message || "사진을 불러오지 못했어요"); });
    return () => { alive = false; const s = srcRef.current; if (s?.src?.close) s.src.close(); };
  }, [file]);

  /* 배율·위치를 틀 안으로 맞춘다 */
  const clamp = (z, x, y) => {
    const s = srcRef.current; if (!s) return { z, x, y };
    z = Math.min(ZMAX, Math.max(1, z));
    const k = (V / Math.min(s.w, s.h)) * z;
    const mx = Math.max(0, (s.w * k - V) / 2), my = Math.max(0, (s.h * k - V) / 2);
    return { z, x: Math.min(mx, Math.max(-mx, x)), y: Math.min(my, Math.max(-my, y)) };
  };
  const geom = (v) => {
    const s = srcRef.current; const k = (V / Math.min(s.w, s.h)) * v.z;
    return { k, left: V / 2 - (s.w * k) / 2 + v.x, top: V / 2 - (s.h * k) / 2 + v.y };
  };

  /* 미리 보기 그리기 */
  useEffect(() => {
    const cv = cvRef.current, s = srcRef.current; if (!cv || !s) return;
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    if (cv.width !== V * dpr) { cv.width = V * dpr; cv.height = V * dpr; }
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, V, V);
    const { k, left, top } = geom(view);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(s.src, left, top, s.w * k, s.h * k);
  }, [view, ready]);

  /* 손가락·마우스 */
  const onDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.current.size === 2) {
      const [a, b] = [...ptrs.current.values()];
      pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y), z: viewRef.current.z };
    }
  };
  const onMove = (e) => {
    const prev = ptrs.current.get(e.pointerId); if (!prev) return;
    const cur = { x: e.clientX, y: e.clientY };
    ptrs.current.set(e.pointerId, cur);
    const v = viewRef.current;
    if (ptrs.current.size >= 2 && pinch.current) {
      const [a, b] = [...ptrs.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinch.current.d > 0) setView(clamp(pinch.current.z * (d / pinch.current.d), v.x, v.y));
    } else if (ptrs.current.size === 1) {
      setView(clamp(v.z, v.x + (cur.x - prev.x), v.y + (cur.y - prev.y)));
    }
  };
  const onUp = (e) => { ptrs.current.delete(e.pointerId); if (ptrs.current.size < 2) pinch.current = null; };
  const onWheel = (e) => { const v = viewRef.current; setView(clamp(v.z * (e.deltaY < 0 ? 1.1 : 1 / 1.1), v.x, v.y)); };

  const done = () => {
    const s = srcRef.current; if (!s) return;
    const { k, left, top } = geom(viewRef.current);
    try { onDone(cropToDataURL(s.src, -left / k, -top / k, V / k)); }
    catch (e) { onError && onError("사진을 저장하지 못했어요"); }
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex, background: "rgba(20,20,40,0.6)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
      onClick={onCancel}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: "#fff", borderRadius: 20, padding: "20px 18px 18px", width: "100%", maxWidth: 340, boxSizing: "border-box" }}>
        <h3 style={{ margin: "0 0 4px", fontSize: FS.modalTitle, fontWeight: FW.bold, color: C.text, textAlign: "center" }}>사진 위치 맞추기</h3>
        <p style={{ margin: "0 0 14px", fontSize: FS.sub, color: C.sub, textAlign: "center", wordBreak: "keep-all" }}>끌어서 옮기고, 두 손가락으로 벌려 확대해요</p>

        <div ref={boxRef} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onWheel={onWheel}
          aria-label="사진 자르기 칸"
          style={{ position: "relative", width: V, height: V, margin: "0 auto", borderRadius: 14, overflow: "hidden", background: "#F1F3F6",
            touchAction: "none", cursor: "grab", userSelect: "none" }}>
          <canvas ref={cvRef} style={{ width: V, height: V, display: "block" }} />
          {/* 동그라미 바깥은 어둡게 — 보이는 동그라미 그대로 저장된다 */}
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, borderRadius: "50%", pointerEvents: "none",
            boxShadow: "0 0 0 400px rgba(0,0,0,0.45)", border: "2px solid rgba(255,255,255,0.95)" }} />
          {!ready && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: C.sub, fontSize: FS.sub }}>불러오는 중…</div>}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "16px 4px 18px" }}>
          <span style={{ fontSize: FS.sub, color: C.sub, flexShrink: 0 }}>－</span>
          <input type="range" min="1" max={ZMAX} step="0.01" value={view.z} aria-label="확대"
            onChange={(e) => setView(clamp(Number(e.target.value), view.x, view.y))}
            style={{ flex: 1, accentColor: main }} disabled={!ready} />
          <span style={{ fontSize: FS.sub, color: C.sub, flexShrink: 0 }}>＋</span>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={onCancel} style={{ flex: "0 0 auto", padding: "12px 18px", borderRadius: RAD.md, border: `1px solid ${C.border}`, background: "#fff",
            color: C.sub, fontSize: FS.body, fontWeight: FW.bold, fontFamily: "inherit", cursor: "pointer" }}>취소</button>
          <button onClick={done} disabled={!ready} style={{ flex: 1, padding: 12, borderRadius: RAD.md, border: "none", background: main, color: "#fff",
            fontSize: FS.body, fontWeight: FW.bold, fontFamily: "inherit", cursor: "pointer", opacity: ready ? 1 : 0.5 }}>이대로 쓰기</button>
        </div>
      </div>
    </div>
  );
}
