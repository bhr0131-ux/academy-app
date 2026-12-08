/* ════════════════════════════════════════════════════════════════════════
   useFamilySync — 가족 실시간 공유를 App 상태와 잇는 훅 (사용자 확정 2026-12-08)
   ────────────────────────────────────────────────────────────────────────
   App 은 ① 올릴 값 묶음(values)과 dailyData, ② 받은 값을 상태에 넣는 함수(applyField·applyDaily)만 넘긴다.
   여기서 하는 일
     · 켜질 때 저장된 가족 연결(v6_family_id)이 있으면 내려받아 맞춘 뒤 실시간 구독
     · 내 기기에서 바뀐 항목만 골라 0.7초 모아서 올리기
     · 받은 값을 다시 올리지 않기 — 항목마다 '마지막으로 주고받은 JSON'을 기억해 두고 같으면 건너뛴다.
       받는 동안은 isRemoteSyncRef 를 세워 그 사이 올리기를 미룬다.
   기기 저장(v6_*)은 App 의 기존 저장 그대로 — 받은 값도 상태에 들어가면 기존 저장이 기기에 남긴다(오프라인·백업용).
   ════════════════════════════════════════════════════════════════════════ */
import { useCallback, useEffect, useRef, useState } from "react";
import { save, load } from "./dates.js";
import {
  SYNC_GROUPS, FAMILY_ID_KEY, FAMILY_CODE_KEY, FAMILY_NICK_KEY, enc, splitDailyByDate,
  createFamily, findFamilyByCode, downloadFamily, joinFamily, uploadFields, uploadDailyDates,
  subscribeFamily, subscribeMembers, touchMember, setMemberNickname, leaveFamily,
} from "./familySync.js";
import { ensureAnonAuth } from "./firebase.js";

const ALL_KEYS = Object.values(SYNC_GROUPS).flat();
const UPLOAD_DELAY = 700;

export default function useFamilySync({ loaded, values, dailyData, applyField, applyDaily, replaceDaily }) {
  const [fam, setFam] = useState({ familyId: "", code: "", nickname: "", uid: "" });
  const [status, setStatus] = useState("off");          // off | connecting | live | error
  const [members, setMembers] = useState([]);
  const [error, setError] = useState("");

  const isRemoteSyncRef = useRef(false);               // 원격 값을 상태에 넣는 중 — 이 사이엔 올리지 않는다
  const lastJson = useRef({});                         // 항목 → 마지막으로 주고받은 JSON
  const lastDaily = useRef({});                        // 날짜 → 마지막으로 주고받은 JSON
  const readyRef = useRef(false);                      // 처음 내려받기를 마쳐야 올리기 시작 (낡은 기기 값이 덮어쓰지 않게)
  const famRef = useRef(fam); famRef.current = fam;
  const offRef = useRef([]);
  const identRef = useRef({});                         // 항목 → 마지막으로 비교한 값(객체 자체) — 그대로면 JSON 을 다시 만들지 않는다
  const dailyIdentRef = useRef(null);
  const pending = useRef({ fields: {}, dates: {} });
  const timer = useRef(0);
  const applyFieldRef = useRef(applyField); applyFieldRef.current = applyField;
  const applyDailyRef = useRef(applyDaily); applyDailyRef.current = applyDaily;

  const stopAll = () => { offRef.current.forEach((f) => { try { f(); } catch (e) { /* 무시 */ } }); offRef.current = []; };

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
    offRef.current.push(subscribeMembers(fid, setMembers, () => {}));
    touchMember(fid, uid);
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

  /* 켜질 때 — 저장된 연결이 있으면 다시 잇는다 */
  useEffect(() => {
    if (!loaded) return undefined;
    let dead = false;
    (async () => {
      const fid = await load(FAMILY_ID_KEY);
      if (!fid) return;
      const code = (await load(FAMILY_CODE_KEY)) || "", nickname = (await load(FAMILY_NICK_KEY)) || "";
      setFam({ familyId: fid, code, nickname, uid: "" }); setStatus("connecting");
      try {
        const uid = await ensureAnonAuth();
        /* 구성원 문서를 먼저 (보안 규칙상 구성원만 읽을 수 있다 — 앱 데이터를 지워 로그인이 바뀐 경우도 다시 들어간다) */
        await setMemberNickname(fid, uid, nickname || "가족");
        const dl = await downloadFamily(fid);
        if (dead) return;
        applyDownloaded(dl, false);
        setFam({ familyId: fid, code, nickname, uid });
        listen(fid, uid);
      } catch (e) { if (!dead) { setStatus("error"); setError(e?.message || String(e)); } }
    })();
    return () => { dead = true; stopAll(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded]);

  /* 올리기 — 값이 바뀔 때마다 마지막 JSON 과 비교해 다른 것만 모은다 */
  const flush = useCallback(async () => {
    const f = famRef.current;
    if (!f.familyId || !f.uid) return;
    if (isRemoteSyncRef.current) { timer.current = setTimeout(flush, UPLOAD_DELAY); return; }
    const { fields, dates } = pending.current;
    pending.current = { fields: {}, dates: {} };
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
      lastJson.current[k] = j; pending.current.fields[k] = v; any = true;
    }
    const byDate = dailyIdentRef.current === dailyData ? null : splitDailyByDate(dailyData);
    dailyIdentRef.current = dailyData;
    const dates = byDate ? new Set([...Object.keys(byDate), ...Object.keys(lastDaily.current)]) : [];
    for (const d of dates) {
      const j = enc(byDate[d] || {});
      if ((lastDaily.current[d] || enc({})) === j) continue;
      lastDaily.current[d] = j; pending.current.dates[d] = byDate[d] || {}; any = true;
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
  /* 2단계: 내려받아 이 기기 데이터를 바꾸고 구독 */
  const join = async (code, familyId, nickname) => {
    setStatus("connecting"); setError("");
    try {
      const uid = await joinFamily({ familyId, nickname });   // 구성원으로 먼저 들어가야 읽을 수 있다 (보안 규칙)
      const dl = await downloadFamily(familyId);
      applyDownloaded(dl, true);
      await save(FAMILY_ID_KEY, familyId); await save(FAMILY_CODE_KEY, String(code)); await save(FAMILY_NICK_KEY, nickname);
      setFam({ familyId, code: String(code), nickname, uid });
      famRef.current = { familyId, code: String(code), nickname, uid };
      listen(familyId, uid);
    } catch (e) { setStatus("error"); setError(e?.message || String(e)); throw e; }
  };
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
    stopAll(); readyRef.current = false; identRef.current = {}; dailyIdentRef.current = null;
    lastJson.current = {}; lastDaily.current = {}; pending.current = { fields: {}, dates: {} };
    await save(FAMILY_ID_KEY, null); await save(FAMILY_CODE_KEY, null); await save(FAMILY_NICK_KEY, null);
    setFam({ familyId: "", code: "", nickname: "", uid: "" }); setMembers([]); setStatus("off"); setError("");
  };

  return { ...fam, status, members, error, connected: !!fam.familyId, start, lookup, join, rename, leave };
}
