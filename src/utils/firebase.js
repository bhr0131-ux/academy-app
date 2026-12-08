/* ════════════════════════════════════════════════════════════════════════
   Firebase 초기화 — 가족 실시간 공유 (사용자 확정 2026-12-08)
   ────────────────────────────────────────────────────────────────────────
   · 회원가입 없이 익명 로그인(ensureAnonAuth) → uid 로 가족 구성원을 구분한다.
   · Firestore 는 기기 안 캐시(IndexedDB)를 켜 둔다 — 잠깐 끊겨도 쓴 내용이 줄을 서 있다가
     다시 연결되면 올라간다. 캐시를 못 쓰는 환경(사생활 모드 등)이면 메모리 캐시로 시작한다.
   · 아래 설정값은 웹 앱용 공개 설정이다(비밀키 아님). 실제 접근 제어는 Firestore 보안 규칙이 맡는다.
   ════════════════════════════════════════════════════════════════════════ */
import { initializeApp, getApps } from "firebase/app";
import { getAuth, signInAnonymously, onAuthStateChanged } from "firebase/auth";
import { initializeFirestore, getFirestore, persistentLocalCache, persistentMultipleTabManager } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBQkMYHsUpenL29f-ycHKE8IXXDxTCSfDs",
  authDomain: "missionpang-a4a3f.firebaseapp.com",
  projectId: "missionpang-a4a3f",
  storageBucket: "missionpang-a4a3f.firebasestorage.app",
  messagingSenderId: "303467571399",
  appId: "1:303467571399:web:4d3bbef428173f6253f6e2",
  measurementId: "G-VTM93XN6QT",
};

export const app = getApps()[0] || initializeApp(firebaseConfig);

let _db;
try {
  _db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
} catch (e) {
  _db = getFirestore(app);   // 이미 초기화됐거나 IndexedDB 를 못 쓰면 기본(메모리) 캐시
}
export const db = _db;
export const auth = getAuth(app);

/* 익명 로그인 보장 — 이미 로그인돼 있으면 그 uid, 아니면 익명으로 들어가 uid 를 돌려준다 */
export const ensureAnonAuth = async () => {
  if (auth.currentUser) return auth.currentUser.uid;
  /* 앱을 막 켰을 때는 저장된 로그인 정보를 되살리는 중일 수 있다 — 한 번 기다려 본다 */
  const restored = await new Promise((resolve) => {
    const off = onAuthStateChanged(auth, (u) => { off(); resolve(u); });
  });
  if (restored) return restored.uid;
  const cred = await signInAnonymously(auth);
  return cred.user.uid;
};
