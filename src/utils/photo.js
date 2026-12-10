/* ════════════════════════════════════════════════════════════════════════
   아이 프로필 사진 압축 (사용자 요청 2026-12-10)
   고른 사진을 가운데 정사각형으로 잘라 128×128 JPEG(품질 0.78) Data URL로 줄인다.
   → 10KB 안팎이라 localStorage(v6_children)와 가족 공유(Firebase) 동기화에 부담이 없다.
   createImageBitmap 의 imageOrientation:"from-image" 로 폰 사진의 EXIF 회전을 바로잡는다.
   ════════════════════════════════════════════════════════════════════════ */
const OUT = 128, QUALITY = 0.78;

const loadViaImage = (file) => new Promise((resolve, reject) => {
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
  img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("이미지를 읽지 못했어요")); };
  img.src = url;   // 최신 브라우저는 <img> 도 EXIF 방향을 자동 반영한다
});

/* 고른 파일을 그림으로 읽는다 (EXIF 회전 반영) — 자르기 화면(PhotoCropSheet)이 미리 보기에 쓴다 */
export async function loadPhotoSource(file) {
  if (!file || !/^image\//.test(file.type || "image/")) throw new Error("사진 파일이 아니에요");
  let src;
  try { src = await createImageBitmap(file, { imageOrientation: "from-image" }); }
  catch { src = await loadViaImage(file); }
  return { src, w: src.width || src.naturalWidth, h: src.height || src.naturalHeight };
}

/* 원본에서 (sx, sy)부터 한 변 side 인 정사각형을 128×128 JPEG 로 (사용자 확정 2026-12-10 — 앱 안 자르기 화면) */
export function cropToDataURL(src, sx, sy, side) {
  const cv = document.createElement("canvas");
  cv.width = OUT; cv.height = OUT;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, OUT, OUT);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(src, sx, sy, side, side, 0, 0, OUT, OUT);
  return cv.toDataURL("image/jpeg", QUALITY);
}

export async function compressChildPhoto(file) {
  const { src, w, h } = await loadPhotoSource(file);
  const side = Math.min(w, h);
  const sx = (w - side) / 2, sy = (h - side) / 2;
  const cv = document.createElement("canvas");
  cv.width = OUT; cv.height = OUT;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, OUT, OUT);   // 투명 PNG도 흰 바탕으로
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(src, sx, sy, side, side, 0, 0, OUT, OUT);
  if (src.close) src.close();
  return cv.toDataURL("image/jpeg", QUALITY);
}
