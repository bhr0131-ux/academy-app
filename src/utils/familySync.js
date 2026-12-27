/* ════════════════════════════════════════════════════════════════════════
   가족 실시간 공유 — Firestore 읽기·쓰기 (사용자 확정 2026-12-08)
   ────────────────────────────────────────────────────────────────────────
   큰 JSON 하나로 덮어쓰지 않고 성격별 문서로 나눠, 엄마·아빠·아이가 동시에 고쳐도
   서로 다른 영역이면 덮어쓰지 않게 한다.

     families/{familyId}                 code · createdAt · updatedAt
     families/{familyId}/members/{uid}   uid · nickname · joinedAt · lastActiveAt
     families/{familyId}/sync/meta        아이 목록·비밀번호·보호자 설정 …
     families/{familyId}/sync/academies   학원·결석·학원비·메모·반복 미션 …
     families/{familyId}/sync/rewards     보상 목록·구매 요청
     families/{familyId}/sync/kidProgress 점수·코인·펫·상장·꾸미기 …
     families/{familyId}/daily/{YYYY-MM-DD}  그날의 미션·준비물 (날짜마다 한 문서)
     familyCodes/{code}                  familyId · createdAt   (6자리 코드 → 가족 찾기)
     families/{familyId}/joinRequests/{uid}  uid · nickname · status(pending|approved|rejected) · requestedAt

   [사용자 확정 2026-12-08] 방장 승인 — 가족을 만든 사람(ownerUid, members role:"owner")만 구성원을 들일 수 있다.
   코드를 아는 기기는 참여 요청(joinRequests)만 남길 수 있고, 방장이 수락해 members 에 넣어 줘야 데이터를 읽는다.

   · 값은 항목마다 JSON 문자열 한 칸으로 넣는다 — Firestore 가 못 받는 값(배열 속 배열,
     undefined, 빈 키)이 섞여도 그대로 오가고, 항목 하나만 바뀌면 그 칸만 merge 로 올린다.
   · 기기 개인 화면 설정(효과음·하단 탭 순서·마지막 본 탭/날짜)은 올리지 않는다.
   ════════════════════════════════════════════════════════════════════════ */
import { db, ensureAnonAuth } from "./firebase.js";
import { normDays } from "../data/familyRoles.js";
import {
  doc, collection, getDoc, getDocs, setDoc, deleteDoc, updateDoc, writeBatch, onSnapshot, serverTimestamp, query, where,
} from "firebase/firestore";

/* 영역별로 올리는 항목 — 이름은 App 의 상태 이름과 같다 */
export const SYNC_GROUPS = {
  meta: ["children", "parentPin", "recoveryQuestion", "recoveryAnswer", "parentGender", "rewardAgeByChild", "templates", "childResetOn"],
  /* paidStatus(학원비 납부)·dayMemos(날짜 메모)도 학원 영역에 함께 둔다 — 빼면 한쪽에서 낸 학원비가 다른 기기에 미납으로 남는다 */
  academies: ["academies", "vacations", "absences", "payInfo", "paidStatus", "dayMemos", "memoList", "eventList", "repeatMissions", "missionRules", "supplyRules"],
  rewards: ["rewardData", "rewardRequests"],
  /* growthGranted·growthRefund(성장 장비 지급 표식)·petShopSeen 도 함께 — 빼면 다른 기기에서 장비를 한 번 더 지급한다 */
  kidProgress: ["scoreData", "bankData", "petData", "bestStreakData", "streakShield", "treasureData", "unlockedBadgeIds",
    "lastLevelByChild", "selectedTitles", "seenTitles", "earnedTitleIds", "specialTitles", "ownedDecor", "equippedDecor",
    "decorPrices", "avatarOwned", "avatarEquipped", "charDisplayMode", "skinByChild", "discoveryData", "baseSeededKeys",
    "growthGranted", "growthRefund", "petShopSeen", "dayMood"],
};
export const GROUP_OF = Object.fromEntries(Object.entries(SYNC_GROUPS).flatMap(([g, ks]) => ks.map((k) => [k, g])));

/* 기기에 남겨 두는 연결 정보 (save/load 키 — 새 키) */
export const FAMILY_ID_KEY = "v6_family_id";
export const FAMILY_CODE_KEY = "v6_family_code";
export const FAMILY_NICK_KEY = "v6_family_nick";
export const FAMILY_PENDING_KEY = "v6_family_pending";   // 승인 대기 중인 요청 {familyId, code, nickname} — 앱을 껐다 켜도 계속 기다린다

export const enc = (v) => JSON.stringify(v === undefined ? null : v);
export const dec = (s) => { try { return typeof s === "string" ? JSON.parse(s) : null; } catch (e) { return null; } };

/* dailyData 의 키는 `${아이}-${학원}-${YYYY-MM-DD}` — 끝 10자리가 날짜 */
export const dateOfDailyKey = (k) => { const d = String(k).slice(-10); return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : null; };
export const splitDailyByDate = (daily) => {
  const out = {};
  for (const [k, v] of Object.entries(daily || {})) {
    const d = dateOfDailyKey(k); if (!d) continue;
    (out[d] || (out[d] = {}))[k] = v;
  }
  return out;
};

const famRef = (fid) => doc(db, "families", fid);
const syncRef = (fid, g) => doc(db, "families", fid, "sync", g);
const dailyRef = (fid, d) => doc(db, "families", fid, "daily", d);
const memberRef = (fid, uid) => doc(db, "families", fid, "members", uid);
const codeRef = (code) => doc(db, "familyCodes", code);
const reqRef = (fid, uid) => doc(db, "families", fid, "joinRequests", uid);

/* 6자리 숫자 코드 — 이미 쓰는 코드면 다시 뽑는다 */
const newCode = async () => {
  for (let i = 0; i < 12; i++) {
    const c = String(Math.floor(100000 + Math.random() * 900000));
    const s = await getDoc(codeRef(c));
    if (!s.exists()) return c;
  }
  throw new Error("가족 코드를 만들지 못했어요. 잠시 뒤 다시 해 주세요.");
};

/* 여러 문서를 나눠 쓰기 — 한 번에 400개씩 (Firestore 한 묶음 한도 500) */
const writeMany = async (items) => {
  for (let i = 0; i < items.length; i += 400) {
    const b = writeBatch(db);
    items.slice(i, i + 400).forEach(([ref, data, opt]) => b.set(ref, data, opt || {}));
    await b.commit();
  }
};

const groupPayload = (g, values, uid) => {
  const p = { updatedAt: serverTimestamp(), updatedBy: uid };
  for (const k of SYNC_GROUPS[g]) p[k] = enc(values[k]);
  return p;
};

/* ── 가족 만들기: 지금 기기 데이터를 통째로 올린다 ── */
export const createFamily = async ({ nickname, values, dailyData }) => {
  const uid = await ensureAnonAuth();
  const code = await newCode();
  const fid = doc(collection(db, "families")).id;
  /* 가족 문서·코드·영역·날짜·구성원을 한 번에(400개씩 묶어) 쓴다 — 왕복을 줄여 빨리 끝나게 */
  /* 구성원 문서를 맨 앞에 — 보안 규칙이 '같은 묶음에 내가 구성원으로 들어가는가'를 보고 나머지 쓰기를 허락한다 */
  const items = [
    [memberRef(fid, uid), { uid, nickname, role: "owner", joinedAt: serverTimestamp(), lastActiveAt: serverTimestamp() }],
    [famRef(fid), { code, ownerUid: uid, createdAt: serverTimestamp(), updatedAt: serverTimestamp(), createdBy: uid }],
    [codeRef(code), { familyId: fid, createdAt: serverTimestamp() }],
  ];
  for (const g of Object.keys(SYNC_GROUPS)) items.push([syncRef(fid, g), groupPayload(g, values, uid)]);
  for (const [d, entries] of Object.entries(splitDailyByDate(dailyData))) {
    items.push([dailyRef(fid, d), { json: enc(entries), updatedAt: serverTimestamp(), updatedBy: uid }]);
  }
  await writeMany(items);
  return { familyId: fid, code, uid };
};

/* ── 코드로 가족 찾기 → 데이터 내려받기 (적용은 App 이 한다) ── */
export const findFamilyByCode = async (code) => {
  await ensureAnonAuth();
  const s = await getDoc(codeRef(String(code).trim()));
  return s.exists() ? (s.data().familyId || null) : null;
};
export const downloadFamily = async (fid) => {
  await ensureAnonAuth();
  const values = {};
  const groups = Object.keys(SYNC_GROUPS);
  /* 네 영역과 날짜 목록을 한꺼번에 읽는다 */
  const [snaps, ds] = await Promise.all([
    Promise.all(groups.map((g) => getDoc(syncRef(fid, g)))),
    getDocs(collection(db, "families", fid, "daily")),
  ]);
  groups.forEach((g, i) => {
    const data = snaps[i].exists() ? snaps[i].data() : {};
    for (const k of SYNC_GROUPS[g]) if (typeof data[k] === "string") values[k] = dec(data[k]);
  });
  const dailyData = {};
  ds.forEach((d) => { Object.assign(dailyData, dec(d.data().json) || {}); });
  return { values, dailyData };
};
/* 방장 uid — 구성원만 읽을 수 있다 */
export const getOwnerUid = async (fid) => {
  const s = await getDoc(famRef(fid));
  return s.exists() ? (s.data().ownerUid || s.data().createdBy || "") : "";
};
/* 방장 uid 실시간 — 방장을 넘기거나 이어받으면 모든 기기에 바로 반영 */
export const subscribeOwner = (fid, cb, onError) =>
  onSnapshot(famRef(fid), (s) => cb(s.exists() ? (s.data().ownerUid || s.data().createdBy || "") : ""), onError);

/* ── 방장 바꾸기 (사용자 확정 2026-12-08 — 아이 폰으로 자동 이양되지 않게 사람이 직접 고른다) ──
   넘기기: 지금 방장이 다른 구성원에게. 가족 문서의 ownerUid 와 두 사람의 role 을 한 묶음으로 바꾼다 */
export const transferOwner = async (fid, myUid, targetUid) => {
  if (!targetUid || targetUid === myUid) throw new Error("넘길 가족을 골라 주세요");
  const t = await getDoc(memberRef(fid, targetUid));
  if (!t.exists()) throw new Error("그 가족은 이미 연결을 끊었어요");
  const b = writeBatch(db);
  b.update(famRef(fid), { ownerUid: targetUid, updatedAt: serverTimestamp() });
  /* [2026-12-16] 넘긴 사람은 엄마·아빠(전체) 역할로, 받은 사람은 제한을 모두 푼다 */
  b.update(memberRef(fid, myUid), { role: "parent", allowedChildIds: null, permissions: null });
  b.update(memberRef(fid, targetUid), { role: "owner", allowedChildIds: null, permissions: null });
  await b.commit();
};
/* 이어받기: 방장이 구성원 목록에 없을 때(나갔거나 앱을 지움)만, 남은 구성원이 직접 방장이 된다 */
export const claimOwner = async (fid, myUid) => {
  const f = await getDoc(famRef(fid));
  const cur = f.exists() ? (f.data().ownerUid || "") : "";
  if (cur === myUid) return;
  if (cur && (await getDoc(memberRef(fid, cur))).exists()) throw new Error("이미 방장이 있어요");
  const b = writeBatch(db);
  b.update(famRef(fid), { ownerUid: myUid, updatedAt: serverTimestamp() });
  b.update(memberRef(fid, myUid), { role: "owner" });
  await b.commit();
};

/* 내가 이 가족의 구성원인가 (방장이 넣어 줬는가)
   true · false(확실히 아님: 문서 없음 또는 읽기 거부) · null(모름: 오프라인 등 — 연결을 풀면 안 된다) */
export const isMemberOf = async (fid, uid) => {
  try { return (await getDoc(memberRef(fid, uid))).exists(); }
  catch (e) { return e && e.code === "permission-denied" ? false : null; }
};

/* 내 구성원 문서 (없으면 null) — 승인 직후 권한을 먼저 읽어 둔다 */
export const getMember = async (fid, uid) => { const s = await getDoc(memberRef(fid, uid)); return s.exists() ? s.data() : null; };

/* ── 참여 요청 (요청하는 기기) ── */
export const requestJoin = async ({ familyId, nickname, who = "" }) => {
  const uid = await ensureAnonAuth();
  /* who — '나는 누구인가요?' (엄마·아빠·아이·할머니할아버지·기타). 방장 승인 화면의 추천 역할로만 쓴다 */
  await setDoc(reqRef(familyId, uid), { uid, nickname, who, status: "pending", requestedAt: serverTimestamp() });
  return uid;
};
/* cb(요청 문서 | null, 기기 캐시에서 온 것인가) — 오프라인일 때 캐시의 '없음'은 진짜 없음이 아닐 수 있다 */
export const watchJoinRequest = (fid, uid, cb, onError) =>
  onSnapshot(reqRef(fid, uid), (s) => cb(s.exists() ? s.data() : null, s.metadata.fromCache), onError);
export const cancelJoinRequest = (fid, uid) => deleteDoc(reqRef(fid, uid));

/* ── 참여 요청 (방장) ── */
export const subscribeJoinRequests = (fid, cb, onError) =>
  onSnapshot(query(collection(db, "families", fid, "joinRequests"), where("status", "==", "pending")), (qs) => {
    const list = [];
    qs.forEach((d) => list.push(d.data()));
    list.sort((a, b) => (a.requestedAt?.toMillis?.() || 0) - (b.requestedAt?.toMillis?.() || 0));
    cb(list);
  }, onError);
/* 수락 — 구성원 문서를 만들고 요청을 approved 로 (한 묶음) */
/* [2026-12-16] 방장이 고른 역할·허용 아이·허용 화면을 구성원 문서에 함께 넣는다 */
const accessFields = (a = {}) => ({
  role: a.role === "child" || a.role === "guest" ? a.role : "parent",
  allowedChildIds: (a.role === "child" || a.role === "guest") && Array.isArray(a.allowedChildIds) && a.allowedChildIds.length ? a.allowedChildIds.map(String) : null,
  permissions: a.role === "guest" ? { tabs: Array.isArray(a.permissions?.tabs) ? a.permissions.tabs : ["home", "calendar"], calendarManage: !!a.permissions?.calendarManage, days: normDays(a.permissions?.days) } : null,
});
export const approveJoin = async (fid, req, ownerUid, access) => {
  const b = writeBatch(db);
  b.set(memberRef(fid, req.uid), { uid: req.uid, nickname: req.nickname || "가족", who: req.who || "", ...accessFields(access),
    joinedAt: serverTimestamp(), lastActiveAt: serverTimestamp(), approvedBy: ownerUid });
  b.update(reqRef(fid, req.uid), { status: "approved", decidedAt: serverTimestamp() });
  await b.commit();
};
/* 방장 — 승인한 뒤에도 역할·허용 아이·허용 화면을 고친다 (상대 기기에 실시간 반영) */
export const updateMemberAccess = (fid, uid, access) => updateDoc(memberRef(fid, uid), accessFields(access));
export const rejectJoin = (fid, reqUid) => updateDoc(reqRef(fid, reqUid), { status: "rejected", decidedAt: serverTimestamp() });

/* 승인된 뒤 — 구성원 문서는 방장이 만들었으니 내 닉네임·활동 시각만 고친다 */
export const joinFamily = async ({ familyId, nickname }) => {
  const uid = await ensureAnonAuth();
  await updateDoc(memberRef(familyId, uid), { nickname, lastActiveAt: serverTimestamp() });
  return uid;
};

/* ── 바뀐 항목만 올리기 ── */
export const uploadFields = async (fid, changed, uid) => {
  const byGroup = {};
  for (const [k, v] of Object.entries(changed)) {
    const g = GROUP_OF[k]; if (!g) continue;
    (byGroup[g] || (byGroup[g] = {}))[k] = enc(v);
  }
  const items = Object.entries(byGroup).map(([g, p]) => [syncRef(fid, g), { ...p, updatedAt: serverTimestamp(), updatedBy: uid }, { merge: true }]);
  if (items.length) {
    items.push([famRef(fid), { updatedAt: serverTimestamp() }, { merge: true }]);
    await writeMany(items);
  }
};
/* 날짜별 미션 — 그날 문서를 통째로 바꾼다(그날 안에서 지운 것도 전해지게). 빈 날은 빈 문서로 둔다 */
export const uploadDailyDates = async (fid, byDate, uid) => {
  const items = Object.entries(byDate).map(([d, entries]) => [dailyRef(fid, d), { json: enc(entries || {}), updatedAt: serverTimestamp(), updatedBy: uid }]);
  if (items.length) await writeMany(items);
};

/* ── 실시간 구독 ──
   onField(key, value, rawJson) — sync 문서의 항목이 바뀌었을 때 (내 기기가 쓴 것도 오지만 App 이 JSON 비교로 거른다)
   onDaily(date, entries, rawJson) — daily 문서가 바뀌었을 때 */
export const subscribeFamily = (fid, { onField, onDaily, onError }) => {
  const offs = [];
  for (const g of Object.keys(SYNC_GROUPS)) {
    offs.push(onSnapshot(syncRef(fid, g), (s) => {
      if (!s.exists()) return;
      const data = s.data();
      for (const k of SYNC_GROUPS[g]) if (typeof data[k] === "string") onField(k, dec(data[k]), data[k]);
    }, onError));
  }
  offs.push(onSnapshot(collection(db, "families", fid, "daily"), (qs) => {
    qs.docChanges().forEach((ch) => {
      /* [2026-12-10] 날짜 문서는 평소 지우지 않는다(빈 날도 빈 문서) — 사라졌다면 가족 방 삭제 중이다.
         그걸 '그날 기록 없음'으로 받으면 이 기기 기록이 지워지므로 무시한다 */
      if (ch.type === "removed") return;
      const raw = ch.doc.data().json || enc({});
      onDaily(ch.doc.id, dec(raw) || {}, raw);
    });
  }, onError));
  return () => offs.forEach((f) => f());
};
export const subscribeMembers = (fid, cb, onError) =>
  onSnapshot(collection(db, "families", fid, "members"), (qs) => {
    const list = [];
    qs.forEach((d) => list.push(d.data()));
    list.sort((a, b) => (a.joinedAt?.toMillis?.() || 0) - (b.joinedAt?.toMillis?.() || 0));
    cb(list, qs.metadata.fromCache);
  }, onError);

export const touchMember = (fid, uid) => updateDoc(memberRef(fid, uid), { lastActiveAt: serverTimestamp() }).catch(() => {});
/* 구성원 문서는 고치기만 — 없는 문서를 새로 만들면 승인 절차를 건너뛰게 된다 */
export const setMemberNickname = (fid, uid, nickname) =>
  updateDoc(memberRef(fid, uid), { nickname, lastActiveAt: serverTimestamp() });
export const leaveFamily = (fid, uid) => deleteDoc(memberRef(fid, uid));

/* ── 가족 방 완전히 삭제 (방장 전용, 사용자 확정 2026-12-10) ──
   서버의 가족 방 데이터를 모두 지운다. 각 기기에 남은 기록은 건드리지 않는다.
   순서가 중요하다:
     ① 다른 구성원 문서 먼저 — 그 기기들은 곧바로 읽기 권한을 잃어, 뒤이은 sync·daily 삭제를
        '빈 데이터'로 받아 자기 기기 기록을 지우는 일이 없다 (구독 쪽에서도 삭제 알림은 무시한다)
     ② sync · daily · joinRequests   (방장은 아직 구성원이라 지울 수 있다)
     ③ 내 구성원 문서 → familyCodes/{code} → 마지막에 families/{fid}
        (가족 문서가 남아 있어야 규칙이 '방장인가'를 확인할 수 있다) */
const deleteMany = async (refs) => {
  for (let i = 0; i < refs.length; i += 400) {
    const b = writeBatch(db);
    refs.slice(i, i + 400).forEach((r) => b.delete(r));
    await b.commit();
  }
};
const refsOf = async (fid, sub) => (await getDocs(collection(db, "families", fid, sub))).docs.map((d) => d.ref);
export const deleteFamilyRoom = async (fid, code, myUid) => {
  if (!fid || !myUid) throw new Error("가족 정보를 찾지 못했어요");
  const owner = await getOwnerUid(fid);
  if (owner !== myUid) throw new Error("방장만 가족 방을 삭제할 수 있어요");
  const members = await refsOf(fid, "members");
  await deleteMany(members.filter((r) => r.id !== myUid));                  // ①
  await deleteMany(await refsOf(fid, "sync"));                               // ②
  await deleteMany(await refsOf(fid, "daily"));
  await deleteMany(await refsOf(fid, "joinRequests"));
  await deleteDoc(memberRef(fid, myUid));                                    // ③
  if (code) {
    const c = await getDoc(codeRef(code)).catch(() => null);
    if (c && c.exists() && c.data().familyId === fid) await deleteDoc(codeRef(code));
  }
  await deleteDoc(famRef(fid));
};
