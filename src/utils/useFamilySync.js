/* ════════════════════════════════════════════════════════════════════════
   useFamilySync — 가족 실시간 공유를 App 상태와 잇는 훅 (사용자 확정 2026-12-08)
   ────────────────────────────────────────────────────────────────────────
   App 은 ① 올릴 값 묶음(values)과 dailyData, ② 받은 값을 상태에 넣는 함수(applyField·applyDaily)만 넘긴다.
   여기서 하는 일
     · 켜질 때 저장된 가족 연결(v6_family_id)이 있으면 내려받아 맞춘 뒤 실시간 구독
     · 내 기기에서 바뀐 항목만 골라 0.7초 모아서 올리기
     · [2026-12-08] 방장 승인 — 코드로 연결하면 참여 요청만 남기고 기다린다. 방장이 수락하면 그때 내려받아 바꾸고 구독.
       방장 기기는 대기 중인 요청을 구독해 수락·거절한다.
     · 받은 값을 다시 올리지 않기 — 항목마다 '마지막으로 주고받은 JSON'을 기억해 두고 같으면 건너뛴다.
       받는 동안은 isRemoteSyncRef 를 세워 그 사이 올리기를 미룬다.
   기기 저장(v6_*)은 App 의 기존 저장 그대로 — 받은 값도 상태에 들어가면 기존 저장이 기기에 남긴다(오프라인·백업용).
   ════════════════════════════════════════════════════════════════════════ */
import { useCallback, useEffect, useRef, useState } from "react";
import { save, load } from "./dates.js";
import {
  SYNC_GROUPS, FAMILY_ID_KEY, FAMILY_CODE_KEY, FAMILY_NICK_KEY, FAMILY_PENDING_KEY, enc, splitDailyByDate,
  createFamily, findFamilyByCode, downloadFamily, joinFamily, uploadFields, uploadDailyDates,
  subscribeFamily, subscribeMembers, touchMember, setMemberNickname, leaveFamily, deleteFamilyRoom,
  isMemberOf, subscribeOwner, updateMemberAccess, getMember, transferOwner as fsTransferOwner, claimOwner as fsClaimOwner, requestJoin, watchJoinRequest, cancelJoinRequest, subscribeJoinRequests, approveJoin, rejectJoin,
} from "./familySync.js";
import { ensureAnonAuth } from "./firebase.js";
import { accessOf, FULL_ACCESS } from "../data/familyRoles.js";

/* [2026-12-16] 이 기기에 적용된 권한(역할·허용 아이·허용 화면)을 기기에 기억 — 켤 때 서버 답을 받기 전에도
   아이·제한 보호자 기기에서 엄마 화면이 잠깐 보이지 않게 한다 (새 키, 기존 키는 건드리지 않음) */
export const FAMILY_ACCESS_KEY = "v6_family_access";

const ALL_KEYS = Object.values(SYNC_GROUPS).flat();
const UPLOAD_DELAY = 700;

export default function useFamilySync({ loaded, values, dailyData, applyField, applyDaily, replaceDaily, onNotice = () => {} }) {
  const [fam, setFam] = useState({ familyId: "", code: "", nickname: "", uid: "" });
  const [status, setStatus] = useState("off");          // off | connecting | live | error
  const [members, setMembers] = useState([]);
  const [error, setError] = useState("");
  const [ownerUid, setOwnerUid] = useState(null);       // null = 아직 모름 · "" = 방장 없음
  const reqOffRef = useRef(null);                        // 방장일 때만 — 참여 요청 구독
  const [requests, setRequests] = useState([]);         // 방장 기기 — 대기 중인 참여 요청
  const [pending, setPending] = useState(null);
  const [cachedFid, setCachedFid] = useState("");        // 저장된 가족 id (권한을 저장해 둔 기기만 — 연결 전 권한 적용용)         // 요청한 기기 — {familyId, code, nickname} 승인 대기
  const [ready, setReady] = useState(false);
  const [access, setAccess] = useState(null);           // 기기에 기억한 권한 (null = 아직 모름 → 제한 없음)            // 기기에 저장된 연결·대기 정보를 다 읽었다 (초대 링크 처리 전에 확인)
  const pendOffRef = useRef(null);
  const noticeRef = useRef(onNotice); noticeRef.current = onNotice;
  const clearLocalRef = useRef(null);

  const isRemoteSyncRef = useRef(false);               // 원격 값을 상태에 넣는 중 — 이 사이엔 올리지 않는다
  const lastJson = useRef({});                         // 항목 → 마지막으로 주고받은 JSON
  const lastDaily = useRef({});                        // 날짜 → 마지막으로 주고받은 JSON
  const readyRef = useRef(false);                      // 처음 내려받기를 마쳐야 올리기 시작 (낡은 기기 값이 덮어쓰지 않게)
  const famRef = useRef(fam); famRef.current = fam;
  const offRef = useRef([]);
  const identRef = useRef({});                         // 항목 → 마지막으로 비교한 값(객체 자체) — 그대로면 JSON 을 다시 만들지 않는다
  const dailyIdentRef = useRef(null);
  const upQueue = useRef({ fields: {}, dates: {} });   // 올릴 항목 모음
  const timer = useRef(0);
  const applyFieldRef = useRef(applyField); applyFieldRef.current = applyField;
  const applyDailyRef = useRef(applyDaily); applyDailyRef.current = applyDaily;

  const stopReq = () => { if (reqOffRef.current) { try { reqOffRef.current(); } catch (e) { /* 무시 */ } reqOffRef.current = null; } setRequests([]); };
  const stopAll = () => { offRef.current.forEach((f) => { try { f(); } catch (e) { /* 무시 */ } }); offRef.current = []; stopReq(); };

  /* 원격 값 넣기 — 플래그를 세우고, 다음 틱에 내린다 */
  const markRemote = () => { isRemoteSyncRef.current = true; setTimeout(() => { isRemoteSyncRef.current = false; }, 0); };

  const listen = useCallback((fid, uid) => {
    stopAll();
    offRef.current.push(subscribeFamily(fid, {
      onField: (k, v, raw) => {
        if (lastJson.current[k] === raw) return;          // 내가 올린 것 · 이미 받은 것
        lastJson.current[k] = raw;
        if (v == null) return;
        markRemote(); applyFieldRef.current(k, v);
      },
      onDaily: (d, entries, raw) => {
        if ((lastDaily.current[d] || enc({})) === raw) return;
        lastDaily.current[d] = raw;
        markRemote(); applyDailyRef.current(d, entries);
      },
      onError: (e) => { setStatus("error"); setError(e?.message || String(e)); },
    }));
    /* [2026-12-10] 방장이 가족 방을 지우면 구성원 문서가 먼저 사라진다 → 이 기기는 연결만 풀고 기록은 그대로 둔다 */
    const kicked = () => { stopAll(); clearLocalRef.current(); noticeRef.current("가족 공유 연결이 끊겼어요. 이 기기의 기록은 그대로예요"); };
    offRef.current.push(subscribeMembers(fid, (list, fromCache) => {
      if (!fromCache && list.length && !list.some((m) => m.uid === uid)) { kicked(); return; }
      setMembers(list);
      const me = list.find((m) => m.uid === uid);
      if (me) { const a = accessOf(me); setAccess(a); save(FAMILY_ACCESS_KEY, a); }
    }, (e) => { if (e && e.code === "permission-denied") kicked(); }));
    touchMember(fid, uid);
    /* 방장 uid 를 실시간으로 — 내가 방장일 때만 대기 중인 참여 요청을 구독 (넘기거나 이어받으면 바로 바뀐다) */
    offRef.current.push(subscribeOwner(fid, (o) => {
      setOwnerUid(o || "");
      if (o && o === uid) { if (!reqOffRef.current) reqOffRef.current = subscribeJoinRequests(fid, setRequests, () => {}); }
      else stopReq();
    }, () => {}));
    readyRef.current = true;
    setStatus("live"); setError("");
  }, []);

  /* 받아 온 전체 값으로 기준선을 잡고 상태에 넣는다 */
  const applyDownloaded = (dl, replace) => {
    markRemote();
    for (const k of ALL_KEYS) {
      if (!(k in dl.values)) continue;
      lastJson.current[k] = enc(dl.values[k]);
      if (dl.values[k] != null) applyFieldRef.current(k, dl.values[k]);
    }
    const byDate = splitDailyByDate(dl.dailyData);
    lastDaily.current = Object.fromEntries(Object.entries(byDate).map(([d, e]) => [d, enc(e)]));
    if (replace) replaceDaily(dl.dailyData);
    else Object.entries(byDate).forEach(([d, e]) => applyDailyRef.current(d, e));
  };

  /* 켜질 때 — 저장된 연결이 있으면 다시 잇는다
     [버그점검 2026-12-08] 오프라인으로 켜졌을 때 연결이 풀리거나 동기화가 멈춘 채 남지 않게
       · 구성원 확인이 '모름'(네트워크 오류)이면 연결을 풀지 않는다
       · 내려받기가 실패하면 10초 뒤·인터넷이 돌아오면 다시 시도한다 */
  useEffect(() => {
    if (!loaded) return undefined;
    let dead = false, retryT = 0, trying = false, done = false;
    let fid = "", code = "", nickname = "";
    const connect = async () => {
      if (dead || done || trying) return;
      trying = true; clearTimeout(retryT);
      try {
        const uid = await ensureAnonAuth();
        /* 구성원이 아니면(방장이 내보냈거나, 앱 데이터를 지워 로그인이 바뀐 경우) 연결을 풀고 다시 요청하게 한다 */
        const mem = await isMemberOf(fid, uid);
        if (dead) return;
        if (mem === false) {
          done = true;
          await clearLocal();
          noticeRef.current("가족 공유 연결이 풀렸어요. 가족 코드로 다시 연결 요청해 주세요");
          return;
        }
        if (mem === null) throw new Error("인터넷 연결을 확인하고 있어요");
        touchMember(fid, uid);
        const dl = await downloadFamily(fid);
        if (dead) return;
        applyDownloaded(dl, false);
        setFam({ familyId: fid, code, nickname, uid });
        famRef.current = { familyId: fid, code, nickname, uid };
        listen(fid, uid);
        done = true;
      } catch (e) {
        if (!dead) { setStatus("error"); setError(e?.message || String(e)); retryT = setTimeout(connect, 10000); }
      } finally { trying = false; }
    };
    const onOnline = () => connect();
    (async () => {
      fid = await load(FAMILY_ID_KEY);
      if (fid) { const a = await load(FAMILY_ACCESS_KEY); if (a && typeof a === "object" && !dead) { setAccess(a); setCachedFid(fid); } }
      if (!fid) {
        const p = await load(FAMILY_PENDING_KEY);              // 승인 대기 중에 앱을 껐다 켰으면 계속 기다린다
        if (p && p.familyId && !dead) { setPending(p); watchPending(p); }
        if (!dead) setReady(true);
        return;
      }
      code = (await load(FAMILY_CODE_KEY)) || ""; nickname = (await load(FAMILY_NICK_KEY)) || "";
      if (dead) return;
      setFam({ familyId: fid, code, nickname, uid: "" }); setStatus("connecting"); setReady(true);
      window.addEventListener("online", onOnline);
      connect();
    })();
    return () => {
      dead = true; clearTimeout(retryT); window.removeEventListener("online", onOnline);
      stopAll(); stopPending();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded]);

  /* 올리기 — 값이 바뀔 때마다 마지막 JSON 과 비교해 다른 것만 모은다 */
  const flush = useCallback(async () => {
    const f = famRef.current;
    if (!f.familyId || !f.uid) return;
    if (isRemoteSyncRef.current) { timer.current = setTimeout(flush, UPLOAD_DELAY); return; }
    const { fields, dates } = upQueue.current;
    upQueue.current = { fields: {}, dates: {} };
    try {
      if (Object.keys(fields).length) await uploadFields(f.familyId, fields, f.uid);
      if (Object.keys(dates).length) await uploadDailyDates(f.familyId, dates, f.uid);
    } catch (e) { setStatus("error"); setError(e?.message || String(e)); }
  }, []);

  useEffect(() => {
    if (!readyRef.current || !famRef.current.familyId) return;
    let any = false;
    for (const k of ALL_KEYS) {
      const v = values[k];
      if (v == null) continue;                          // 아직 안 읽힌 값(null)은 올리지 않는다
      if (identRef.current[k] === v) continue;
      identRef.current[k] = v;
      const j = enc(v);
      if (lastJson.current[k] === j) continue;
      lastJson.current[k] = j; upQueue.current.fields[k] = v; any = true;
    }
    const byDate = dailyIdentRef.current === dailyData ? null : splitDailyByDate(dailyData);
    dailyIdentRef.current = dailyData;
    const dates = byDate ? new Set([...Object.keys(byDate), ...Object.keys(lastDaily.current)]) : [];
    for (const d of dates) {
      const j = enc(byDate[d] || {});
      if ((lastDaily.current[d] || enc({})) === j) continue;
      lastDaily.current[d] = j; upQueue.current.dates[d] = byDate[d] || {}; any = true;
    }
    if (any) { clearTimeout(timer.current); timer.current = setTimeout(flush, UPLOAD_DELAY); }
  });   // 매 렌더 — 비교는 JSON 으로 하므로 바뀐 게 없으면 아무것도 안 한다

  /* ── 화면에서 부르는 동작 ── */
  const start = async (nickname) => {
    setStatus("connecting"); setError("");
    try {
      const r = await createFamily({ nickname, values, dailyData });
      lastJson.current = Object.fromEntries(ALL_KEYS.map((k) => [k, enc(values[k])]));
      lastDaily.current = Object.fromEntries(Object.entries(splitDailyByDate(dailyData)).map(([d, e]) => [d, enc(e)]));
      await save(FAMILY_ID_KEY, r.familyId); await save(FAMILY_CODE_KEY, r.code); await save(FAMILY_NICK_KEY, nickname);
      setFam({ familyId: r.familyId, code: r.code, nickname, uid: r.uid });
      famRef.current = { familyId: r.familyId, code: r.code, nickname, uid: r.uid };
      listen(r.familyId, r.uid);
      return r;
    } catch (e) { setStatus("error"); setError(e?.message || String(e)); throw e; }
  };
  /* 1단계: 코드 확인만 (교체 안내 전에) */
  const lookup = async (code) => findFamilyByCode(code);
  /* 2단계: 참여 요청을 남기고 방장의 승인을 기다린다 (데이터는 아직 안 바꾼다) */
  const requestToJoin = async (code, familyId, nickname, who = "") => {
    setError("");
    await requestJoin({ familyId, nickname, who });
    const p = { familyId, code: String(code), nickname, who };
    await save(FAMILY_PENDING_KEY, p);
    setPending(p); watchPending(p);
  };
  /* 대기 중인 요청 구독 — 수락되면 그때 내려받아 바꾸고, 거절되면 대기를 푼다 */
  const watchPending = (p) => {
    stopPending();
    let handled = false;
    ensureAnonAuth().then((uid) => {
      if (handled) return;
      pendOffRef.current = watchJoinRequest(p.familyId, uid, (req, fromCache) => {
        if (handled) return;
        if (!req && fromCache) return;                     // 오프라인 캐시의 '없음' — 서버 답을 기다린다 (대기가 저절로 풀리지 않게)
        if (req && req.status === "approved") { handled = true; stopPending(); completeJoin(p); }
        else if (req && req.status === "rejected") {
          handled = true; stopPending(); clearPending();
          noticeRef.current("참여 요청이 거절됐어요");
        } else if (!req) { handled = true; stopPending(); clearPending(); }
      }, (e) => setError(e?.message || String(e)));
    }).catch((e) => setError(e?.message || String(e)));
    pendCancelRef.current = () => { handled = true; };
  };
  const pendCancelRef = useRef(null);
  /* 구독을 끊고, 아직 로그인 확인 중이라 구독이 붙기 전이면 붙지 않게 막는다 */
  const stopPending = () => {
    if (pendCancelRef.current) { pendCancelRef.current(); pendCancelRef.current = null; }
    if (pendOffRef.current) { pendOffRef.current(); pendOffRef.current = null; }
  };
  const clearPending = async () => { setPending(null); await save(FAMILY_PENDING_KEY, null); };
  /* 승인됨 — 이 기기 데이터를 가족 데이터로 바꾸고 실시간 구독 */
  const completeJoin = async (p) => {
    setStatus("connecting");
    try {
      const uid = await joinFamily({ familyId: p.familyId, nickname: p.nickname });   // 방장이 만든 구성원 문서에 닉네임·활동 시각만
      /* 데이터를 바꾸기 전에 권한부터 — 아이·제한 보호자 기기에서 엄마 화면이 잠깐도 열리지 않게 */
      try { const me = await getMember(p.familyId, uid); if (me) { const a = accessOf(me); setAccess(a); await save(FAMILY_ACCESS_KEY, a); } } catch (e) { /* 구독에서 다시 받는다 */ }
      const dl = await downloadFamily(p.familyId);
      applyDownloaded(dl, true);
      await save(FAMILY_ID_KEY, p.familyId); await save(FAMILY_CODE_KEY, p.code); await save(FAMILY_NICK_KEY, p.nickname);
      await clearPending();
      setFam({ familyId: p.familyId, code: p.code, nickname: p.nickname, uid });
      famRef.current = { familyId: p.familyId, code: p.code, nickname: p.nickname, uid };
      listen(p.familyId, uid);
      noticeRef.current("가족과 연결됐어요 ✓");
    } catch (e) {
      /* 수락은 됐는데 연결 중 실패(오프라인 등) — 대기 표시는 남기고 5초 뒤 다시 (요청 문서가 approved 라 곧장 다시 잇는다) */
      setStatus("off"); setError(e?.message || String(e));
      setTimeout(() => { if (!famRef.current.familyId) watchPending(p); }, 5000);
    }
  };
  const cancelRequest = async () => {
    const p = pending; stopPending();
    try { if (p) await cancelJoinRequest(p.familyId, await ensureAnonAuth()); } catch (e) { /* 오프라인이어도 대기는 푼다 */ }
    await clearPending();
  };
  /* 방장 — 수락·거절 */
  const approve = async (req, acc) => { const f = famRef.current; await approveJoin(f.familyId, req, f.uid, acc); };
  /* 방장 — 구성원의 역할·허용 아이·허용 화면 고치기 */
  const setMemberAccess = async (uid, acc) => {
    const f = famRef.current;
    if (!f.familyId || !uid || uid === f.uid) return;
    if (ownerUid !== f.uid) throw new Error("방장만 바꿀 수 있어요");
    await updateMemberAccess(f.familyId, uid, acc);
  };
  const reject = async (req) => { const f = famRef.current; await rejectJoin(f.familyId, req.uid); };

  /* 방장 넘기기 · 비상 이어받기 */
  /* [사용자 요청 2026-12-10] 방장이 다른 가족을 내보낸다 — members/{uid} 삭제는 규칙상 방장에게 허용돼 있다.
     내보내진 기기는 구성원 목록에서 자기가 빠진 것을 보고 kicked() 로 스스로 연결을 정리한다 (기기 기록은 그대로). */
  const removeMember = async (targetUid) => {
    const f = famRef.current;
    if (!f.familyId || !targetUid || targetUid === f.uid) return;
    if (ownerUid !== f.uid) throw new Error("방장만 내보낼 수 있어요");
    await leaveFamily(f.familyId, targetUid);
  };
  const transferOwner = async (targetUid) => { const f = famRef.current; await fsTransferOwner(f.familyId, f.uid, targetUid); };
  const claimOwner = async () => { const f = famRef.current; await fsClaimOwner(f.familyId, f.uid); };

  const rename = async (nickname) => {
    const f = famRef.current; if (!f.familyId || !f.uid) return;
    await setMemberNickname(f.familyId, f.uid, nickname);
    await save(FAMILY_NICK_KEY, nickname);
    setFam((p) => ({ ...p, nickname }));
  };
  const leave = async () => {
    const f = famRef.current;
    clearTimeout(timer.current);
    try { if (f.familyId && f.uid) await leaveFamily(f.familyId, f.uid); } catch (e) { /* 오프라인이어도 기기 연결은 끊는다 */ }
    await clearLocal();
  };
  /* 방장 전용 — 서버의 가족 방을 통째로 지우고 이 기기 연결도 푼다 (기기 데이터는 그대로) */
  const deleteRoom = async () => {
    const f = famRef.current;
    if (!f.familyId || !f.uid) return;
    clearTimeout(timer.current);
    stopAll();                       // 내 구독부터 끊는다 — 지우는 동안 '빈 데이터'가 내 기기로 들어오지 않게
    try { await deleteFamilyRoom(f.familyId, f.code, f.uid); }
    catch (e) { listen(f.familyId, f.uid); throw e; }   // 실패하면 다시 잇는다
    await clearLocal();
  };
  /* 기기의 연결 정보만 지운다 (기기 데이터는 그대로) */
  const clearLocal = async () => {
    stopAll(); readyRef.current = false; identRef.current = {}; dailyIdentRef.current = null;
    lastJson.current = {}; lastDaily.current = {}; upQueue.current = { fields: {}, dates: {} };
    await save(FAMILY_ID_KEY, null); await save(FAMILY_CODE_KEY, null); await save(FAMILY_NICK_KEY, null);
    setFam({ familyId: "", code: "", nickname: "", uid: "" }); setMembers([]); setRequests([]); setOwnerUid(null);
    setAccess(null); setCachedFid(""); await save(FAMILY_ACCESS_KEY, null);
    setStatus("off"); setError("");
  };
  clearLocalRef.current = clearLocal;

  /* 방장이 구성원 목록에 없음 — 방장 uid 와 구성원 목록을 둘 다 받은 뒤에만 판단 (불러오는 중엔 false) */
  const ownerMissing = !!fam.familyId && status === "live" && ownerUid !== null && members.length > 0
    && !members.some((m) => m.uid === ownerUid);
  /* 이 기기에 적용할 권한 — 연결 안 됨이면 제한 없음. 방장이면 저장된 값과 상관없이 제한 없음 */
  const isOwnerNow = !!fam.uid && ownerUid === fam.uid;
  /* 오프라인으로 켜서 아직 못 이었어도, 이 기기에 가족 연결이 저장돼 있으면 저장된 권한을 먼저 쓴다
     (아이·제한 보호자 기기에서 연결 전 잠깐 엄마 화면이 열리지 않게) */
  const myAccess = (!fam.familyId && !cachedFid) || isOwnerNow ? FULL_ACCESS : (access || FULL_ACCESS);
  return { ...fam, ready, status, members, error, connected: !!fam.familyId, isOwner: isOwnerNow, access: myAccess, setMemberAccess,
    ownerUid, ownerMissing, requests, pending, start, lookup, requestToJoin, cancelRequest, approve, reject,
    transferOwner, claimOwner, removeMember, rename, leave, deleteRoom };
}
