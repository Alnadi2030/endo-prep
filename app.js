/* Endo Prep — offline trainer for DHA Specialist Endocrinology (END5492).
   Data: questions.json  ->  [{id, topic, stem, options[4], correct (0-3), explanation, reference}]
   To add questions: append objects to questions.json with a unique id; nothing else needs changing. */
'use strict';

const TOPICS = ['Diabetes Mellitus','Obesity','Dyslipidemia','Thyroid Disorders','Hypothalamus and Pituitary Disorders',
  'Professionalism and Ethics','Adrenal Disorders','Parathyroid / Metabolic Bone Diseases','Reproductive Endocrinology',
  'Peds Endocrinology','Patient Safety'];
const EXAM_Q = 150, SEC_PER_Q = 72, PASS = 65, GOAL = 75;
const SRS_DAYS = [0, 1, 3, 7, 14, 30];           // Leitner boxes 1..5 ; box 6 = mastered
const KEY = 'endoprep.v1';
const L = 'ABCD';
const SOURCES = { endoprep: 'Endo Prep (specialist level, with explanations)', medqa: 'MedQA — USMLE vignettes (CC BY 4.0)', medmcqa: 'MedMCQA — short recall questions (Apache-2.0)' };
const SRC_SHORT = { endoprep: 'Endo Prep', medqa: 'MedQA', medmcqa: 'MedMCQA' };
const ACTIVE = () => QB.filter(q => !q.hidden);
const POOL = () => QB.filter(q => !q.hidden && (S.sources || {})[q.source || 'endoprep'] !== false);
const EXPL = q => (q.explanation ? esc(q.explanation) : '<i>No explanation in the source dataset. Check the topic in the guideline or textbook.</i>') + chartLinks(q);
const TAG = q => esc(q.topic) + (q.sub ? ' › ' + esc(q.sub) : '');

let QB = [], QMAP = {};
let S = load();
let tick = null;
const $app = document.getElementById('app');

/* ---------------- storage ---------------- */
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) return s; } catch (e) {}
  return { stats: {}, bank: {}, mocks: [], active: null, practice: null, dark: false, feedback: 'instant', sources: { endoprep: true, medqa: true, medmcqa: true } };
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { alert('Storage is full: progress could not be saved.'); } }

/* ---------------- helpers ---------------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const today = () => { const d = new Date(); d.setHours(0,0,0,0); return d.getTime(); };
const DAY = 864e5;
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const perm4 = () => shuffle([0,1,2,3]);
const fmt = s => { s = Math.max(0, s|0); const h = Math.floor(s/3600), m = Math.floor(s%3600/60), x = s%60;
  return (h ? h + ':' + String(m).padStart(2,'0') : m) + ':' + String(x).padStart(2,'0'); };
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
function setView(html) { stopTick(); closeChart(); $app.innerHTML = html; window.scrollTo(0, 0); }
function stopTick() { if (tick) { clearInterval(tick); tick = null; } }

/* record an answer in global stats + spaced-repetition bank */
function record(id, correct, fromReview) {
  const st = S.stats[id] || (S.stats[id] = { seen: 0, ok: 0 });
  st.seen++; if (correct) st.ok++;
  const b = S.bank[id];
  if (!correct) {
    S.bank[id] = { box: 1, due: today() };
  } else if (b && fromReview) {
    b.box++;
    if (b.box > 5) delete S.bank[id]; else b.due = today() + SRS_DAYS[b.box] * DAY;
  }
}
function topicStats() {
  const t = {}; TOPICS.forEach(x => t[x] = { seen: 0, ok: 0, n: 0 });
  POOL().forEach(q => { const x = t[q.topic] || (t[q.topic] = { seen: 0, ok: 0, n: 0 }); x.n++;
    const s = S.stats[q.id]; if (s) { x.seen += s.seen; x.ok += s.ok; } });
  return t;
}
const dueIds = () => Object.keys(S.bank).filter(id => QMAP[id] && !QMAP[id].hidden && S.bank[id].due <= today());
/* per-subtopic stats: key "topic|sub" -> {topic, sub, n, seen, ok, tried} */
function subStats() {
  const t = {};
  POOL().forEach(q => { const k = q.topic + '|' + (q.sub || 'General'); const x = t[k] || (t[k] = { topic: q.topic, sub: q.sub || 'General', n: 0, seen: 0, ok: 0, tried: 0 });
    x.n++; const s = S.stats[q.id]; if (s) { x.seen += s.seen; x.ok += s.ok; x.tried++; } });
  return t;
}
const MIN_SEEN = 5;
function weakSubs(limit) {
  return Object.entries(subStats()).filter(([, v]) => v.seen >= MIN_SEEN && pct(v.ok, v.seen) < GOAL)
    .sort((a, b) => a[1].ok / a[1].seen - b[1].ok / b[1].seen).slice(0, limit || 99);
}
const cls = v => !v.seen ? 'none' : pct(v.ok, v.seen) >= GOAL ? 'good' : pct(v.ok, v.seen) >= PASS ? 'mid' : 'poor';

/* ---------------- HOME ---------------- */
function home() {
  let seen = 0, ok = 0; Object.values(S.stats).forEach(s => { seen += s.seen; ok += s.ok; });
  const ms = S.mocks, last2 = ms.slice(-2);
  const goalMet = last2.length === 2 && last2.every(m => m.pct >= GOAL);
  const due = dueIds().length, bankN = Object.keys(S.bank).length;
  const ts = topicStats();
  const weak = weakSubs(4);
  setView(`
  <div class="card">
    <div class="grid2">
      <div class="kpi"><b>${pct(ok, seen)}%</b><span class="muted">correct overall</span></div>
      <div class="kpi"><b>${seen}</b><span class="muted">answers given</span></div>
      <div class="kpi"><b>${due}</b><span class="muted">reviews due</span></div>
      <div class="kpi"><b>${ms.length ? ms[ms.length-1].pct + '%' : '—'}</b><span class="muted">last mock</span></div>
    </div>
    <p class="muted" style="margin-top:12px">Goal before booking the real exam: <b>two consecutive mocks ≥${GOAL}%</b> (pass mark ≈${PASS}%).
    ${goalMet ? '<span class="good"><b>✔ Goal reached — ready to book!</b></span>' : ''}</p>
    ${weak.length ? `<p class="muted">Brush up next (tap to practise): ${weak.map(([k, v]) => `<button class="pill poorpill" onclick="quickPractice('${esc(k)}')">${esc(v.sub)} ${pct(v.ok, v.seen)}%</button>`).join(' ')}</p>` : ''}
  </div>
  <div class="card">
    ${S.active ? `<button class="btn" onclick="resumeMock()">▶ Resume mock exam (${fmt(S.active.left)} left)</button>` : ''}
    <button class="btn ${S.active ? 'sec' : ''}" onclick="mockSetup()">📝 Mock exam (Prometric style)</button>
    ${S.practice ? `<button class="btn sec" onclick="practiceShow()">▶ Continue practice block</button>` : ''}
    <button class="btn sec" onclick="practiceSetup()">🎯 Practice by topic & subtopic</button>
    <button class="btn sec" onclick="chartsView()">🗺️ Key charts (algorithms & tables)</button>
    <button class="btn sec" onclick="reviewStart()" ${bankN ? '' : 'disabled'}>🔁 Error bank & spaced repetition (${due} due / ${bankN} total)</button>
    <button class="btn sec" onclick="statsView()">📊 Progress & statistics</button>
    <button class="btn sec" onclick="searchView()">🔎 Search questions</button>
    <button class="btn sec" onclick="settingsView()">⚙️ Settings & backup</button>
  </div>
  <p class="muted">Question bank: ${ACTIVE().length} questions (${POOL().length} in selected sources) · works offline · progress stored on this device only.</p>`);
}

/* ---------------- MOCK EXAM ---------------- */
function mockSetup() {
  const n = Math.min(EXAM_Q, POOL().length);
  setView(`<div class="card"><h2>Mock exam</h2>
    <p>Real exam: <b>150 MCQs · 3 hours</b> (≈72 s per question), single best answer, no negative marking, result Pass/Fail (≈${PASS}%).</p>
    <p class="muted">Active sources: ${Object.keys(SOURCES).filter(k => (S.sources||{})[k] !== false).map(k => SRC_SHORT[k]).join(', ')} — ${POOL().length} questions available (change in Settings). A full mock uses <b>${n}</b> questions (${fmt(n * SEC_PER_Q)}).
    Questions are drawn proportionally from all topics and answer order is shuffled.</p>
    <label class="muted">Number of questions</label>
    <select id="mn">${[20, 50, 100, n].filter((v, i, a) => v <= n && a.indexOf(v) === i).map(v => `<option value="${v}" ${v === n ? 'selected' : ''}>${v} questions · ${fmt(v * SEC_PER_Q)}</option>`).join('')}</select>
    ${S.active ? '<p class="poor">Starting a new mock will discard the unfinished one.</p>' : ''}
    <button class="btn" onclick="mockStart(+document.getElementById('mn').value)">Start</button>
    <button class="btn sec" onclick="home()">Cancel</button></div>`);
}
function pickBalanced(n) {
  const by = {}; shuffle(POOL()).forEach(q => (by[q.topic] = by[q.topic] || []).push(q.id));
  const out = []; const keys = Object.keys(by);
  while (out.length < n && keys.some(k => by[k].length)) keys.forEach(k => { if (out.length < n && by[k].length) out.push(by[k].pop()); });
  return shuffle(out);
}
function mockStart(n) {
  const ids = pickBalanced(n);
  S.active = { ids, perm: ids.map(perm4), ans: ids.map(() => null), flag: ids.map(() => false), cur: 0, left: n * SEC_PER_Q, total: n * SEC_PER_Q, started: Date.now() };
  save(); mockShow();
}
function resumeMock() { mockShow(); }
function mockShow() {
  const A = S.active; if (!A) return home();
  const i = A.cur, q = QMAP[A.ids[i]], p = A.perm[i], answered = A.ans.filter(x => x !== null).length;
  setView(`
  <div class="examhdr">
    <span>Q <b>${i + 1}</b>/${A.ids.length}</span>
    <span class="muted" style="color:#cfd6df">Answered ${answered}</span>
    <span class="timer ${A.left < 300 ? 'low' : ''}" id="tm">${fmt(A.left)}</span>
  </div>
  <div class="examwrap">
    <div class="nav" id="nav">
      <div class="navgrid">${A.ids.map((_, k) => `<button class="nb ${A.ans[k] !== null ? 'ans' : ''} ${A.flag[k] ? 'flg' : ''} ${k === i ? 'cur' : ''}" onclick="mockGo(${k})">${k + 1}</button>`).join('')}</div>
      <div class="legend">■ blue = answered · ● orange dot = flagged · outline = current</div>
    </div>
    <div>
      <div class="card">
        <div class="tag">Question ${i + 1}</div>
        <div class="stem">${esc(q.stem)}</div>
        ${p.map((oi, k) => `<button class="opt ${A.ans[i] === oi ? 'sel' : ''}" onclick="mockAns(${oi})"><span class="L">${L[k]}.</span><span>${esc(q.options[oi])}</span></button>`).join('')}
        <div class="ctrl">
          <button class="btn sec small" onclick="mockGo(${i - 1})" ${i ? '' : 'disabled'}>◀ Previous</button>
          <button class="btn sec small flagbtn ${A.flag[i] ? 'on' : ''}" onclick="mockFlag()">⚑ ${A.flag[i] ? 'Flagged' : 'Flag'}</button>
          <button class="btn small" onclick="${i < A.ids.length - 1 ? `mockGo(${i + 1})` : 'mockReview()'}">${i < A.ids.length - 1 ? 'Next ▶' : 'Review ▶'}</button>
        </div>
        <div class="ctrl">
          <button class="btn sec small navtoggle" onclick="document.getElementById('nav').classList.toggle('show')">☰ Questions</button>
          <button class="btn sec small" onclick="mockReview()">Review screen</button>
          <button class="btn sec small" onclick="mockPause()">⏸ Pause</button>
        </div>
      </div>
    </div>
  </div>`);
  startTimer();
}
function startTimer() {
  stopTick();
  tick = setInterval(() => {
    const A = S.active; if (!A) return stopTick();
    A.left--; const el = document.getElementById('tm');
    if (el) { el.textContent = fmt(A.left); if (A.left < 300) el.classList.add('low'); }
    if (A.left % 10 === 0) save();
    if (A.left <= 0) { stopTick(); alert('Time is up. The exam will be scored now.'); mockFinish(); }
  }, 1000);
}
function mockAns(oi) { S.active.ans[S.active.cur] = oi; save(); mockShow(); }
function mockGo(k) { const A = S.active; if (k < 0 || k >= A.ids.length) return; A.cur = k; save(); mockShow(); }
function mockFlag() { const A = S.active; A.flag[A.cur] = !A.flag[A.cur]; save(); mockShow(); }
function mockPause() { save(); stopTick(); home(); }
function mockReview() {
  const A = S.active; const un = A.ans.filter(x => x === null).length, fl = A.flag.filter(Boolean).length;
  setView(`
  <div class="examhdr"><span>Review screen</span><span class="timer" id="tm">${fmt(A.left)}</span></div>
  <div class="card"><h2>Review</h2>
    <p>Answered <b>${A.ids.length - un}</b> · Unanswered <b class="${un ? 'poor' : ''}">${un}</b> · Flagged <b>${fl}</b></p>
    <div class="row">
      <button class="btn sec small" onclick="mockGoFirst('un')" ${un ? '' : 'disabled'}>Review unanswered</button>
      <button class="btn sec small" onclick="mockGoFirst('fl')" ${fl ? '' : 'disabled'}>Review flagged</button>
      <button class="btn sec small" onclick="mockGo(0)">Review all</button>
    </div>
    <div class="navgrid" style="margin-top:12px">${A.ids.map((_, k) => `<button class="nb ${A.ans[k] !== null ? 'ans' : ''} ${A.flag[k] ? 'flg' : ''}" onclick="mockGo(${k})">${k + 1}</button>`).join('')}</div>
    <button class="btn danger" style="margin-top:16px" onclick="if(confirm('End the exam and see your score?'))mockFinish()">End exam & score</button>
  </div>`);
  startTimer();
}
function mockGoFirst(kind) {
  const A = S.active; const k = A.ids.findIndex((_, j) => kind === 'un' ? A.ans[j] === null : A.flag[j]);
  if (k >= 0) mockGo(k);
}
function mockFinish() {
  stopTick();
  const A = S.active; if (!A) return home();
  let score = 0; const by = {};
  A.ids.forEach((id, k) => { const q = QMAP[id]; const ok = A.ans[k] === q.correct; if (ok) score++;
    const t = by[q.topic] || (by[q.topic] = [0, 0]); t[1]++; if (ok) t[0]++;
    record(id, ok, false); });
  const res = { date: Date.now(), score, total: A.ids.length, pct: pct(score, A.ids.length), used: A.total - A.left, by, ids: A.ids, perm: A.perm, ans: A.ans };
  S.mocks.push(res); S.active = null;
  if (S.mocks.length > 30) S.mocks.forEach((m, i) => { if (i < S.mocks.length - 5) { delete m.ids; delete m.perm; delete m.ans; } });
  save(); mockResult(S.mocks.length - 1);
}
function mockResult(idx) {
  const m = S.mocks[idx];
  const rows = Object.entries(m.by).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])
    .map(([k, v]) => `<tr><td>${esc(k)}</td><td>${v[0]}/${v[1]}</td><td class="${pct(v[0], v[1]) >= PASS ? 'good' : 'poor'}">${pct(v[0], v[1])}%</td></tr>`).join('');
  const verdict = m.pct >= GOAL ? 'Above the booking goal (≥75%).' : m.pct >= PASS ? 'Above the pass mark, but below the 75% safety margin.' : 'Below the pass mark — focus on the weakest topics below.';
  let review = '';
  if (m.ids) review = m.ids.map((id, k) => { const q = QMAP[id]; if (!q) return ''; const ok = m.ans[k] === q.correct;
    return `<div class="card"><div class="tag">${k + 1}. ${TAG(q)} ${ok ? '✅' : '❌'}</div><div class="stem">${esc(q.stem)}</div>
      ${m.perm[k].map((oi, j) => `<div class="opt ${oi === q.correct ? 'ok' : (oi === m.ans[k] ? 'bad' : '')}"><span class="L">${L[j]}.</span><span>${esc(q.options[oi])}</span></div>`).join('')}
      ${m.ans[k] === null ? '<p class="poor">Not answered</p>' : ''}
      <div class="exp">${EXPL(q)}<div class="ref">📚 ${esc(q.reference || '')}</div></div></div>`; }).join('');
  setView(`<div class="card"><h2>Mock result</h2>
    <div class="big ${m.pct >= PASS ? 'good' : 'poor'}">${m.score}/${m.total} · ${m.pct}%</div>
    <p>${m.pct >= PASS ? 'PASS' : 'FAIL'} (pass ≈${PASS}%) · time used ${fmt(m.used)} · ${new Date(m.date).toLocaleString()}</p>
    <p><b>${verdict}</b></p>
    <table><tr><th>Topic</th><th>Correct</th><th>%</th></tr>${rows}</table>
    <p class="muted">Wrong answers were added to the Error bank for spaced repetition.</p>
    <button class="btn" onclick="home()">Home</button></div>
    ${review ? '<h3>Full review</h3>' + review : ''}`);
}

/* ---------------- PRACTICE BY TOPIC ---------------- */
function practiceSetup() {
  const ss = subStats();
  const sel = new Set(S.sel || []);
  const groups = TOPICS.map(t => {
    const subs = Object.entries(ss).filter(([, v]) => v.topic === t).sort((a, b) => b[1].n - a[1].n);
    if (!subs.length) return '';
    const n = subs.reduce((a, [, v]) => a + v.n, 0), seen = subs.reduce((a, [, v]) => a + v.seen, 0), ok = subs.reduce((a, [, v]) => a + v.ok, 0);
    const allOn = subs.every(([k]) => sel.has(k)), someOn = subs.some(([k]) => sel.has(k));
    return `<details class="tg" ${someOn ? 'open' : ''}><summary><label class="chk tgl" onclick="event.stopPropagation()"><input type="checkbox" data-topic="${esc(t)}" ${allOn ? 'checked' : ''} onchange="selTopic(this)"> <b>${esc(t)}</b></label>
      <span class="sc ${cls({ seen, ok })}">${seen ? pct(ok, seen) + '%' : '—'}</span><span class="muted"> ${n}</span></summary>
      ${subs.map(([k, v]) => `<label class="chk sub"><input type="checkbox" class="sb" value="${esc(k)}" ${sel.has(k) ? 'checked' : ''} onchange="selCount()">
        <span class="sn">${esc(v.sub)}</span><span class="sc ${cls(v)}">${v.seen ? pct(v.ok, v.seen) + '%' : '—'}</span><span class="muted"> ${v.tried}/${v.n}</span></label>`).join('')}
    </details>`; }).join('');
  setView(`<div class="card"><h2>Practice by topic & subtopic</h2>
    <p class="muted">Tick one or more subtopics. Colour = your accuracy: <span class="sc good">≥${GOAL}%</span> <span class="sc mid">${PASS}–${GOAL - 1}%</span> <span class="sc poor">&lt;${PASS}%</span> <span class="sc none">not tried</span>. Numbers = questions tried / available.</p>
    <div class="row">
      <button class="btn sec small" onclick="selQuick('weak')">Weak (&lt;${GOAL}%)</button>
      <button class="btn sec small" onclick="selQuick('new')">Not started</button>
      <button class="btn sec small" onclick="selQuick('all')">All</button>
      <button class="btn sec small" onclick="selQuick('none')">Clear</button>
    </div>
    ${groups}
    <p id="selc" class="muted"></p>
    <label class="muted" style="margin-top:10px;display:block">Number of questions</label>
    <select id="pn"><option value="10">10</option><option value="20" selected>20</option><option value="50">50</option><option value="0">Unlimited (all available)</option></select>
    <label class="chk"><input type="checkbox" id="pu"> Only questions I have not answered correctly yet</label>
    <label class="muted">Explanations</label>
    <select id="pf"><option value="instant" ${S.feedback === 'instant' ? 'selected' : ''}>Show immediately after each answer</option>
      <option value="end" ${S.feedback === 'end' ? 'selected' : ''}>Show at the end of the block</option></select>
    <button class="btn" onclick="practiceStart()">Start</button>
    <button class="btn sec" onclick="home()">Cancel</button></div>`);
  selCount();
}
function selKeys() { return [...document.querySelectorAll('input.sb:checked')].map(x => x.value); }
function selCount() {
  const keys = new Set(selKeys()); S.sel = [...keys]; save();
  document.querySelectorAll('input[data-topic]').forEach(t => { const subs = [...t.closest('details').querySelectorAll('input.sb')];
    t.checked = subs.every(x => x.checked); t.indeterminate = !t.checked && subs.some(x => x.checked); });
  const n = POOL().filter(q => keys.has(q.topic + '|' + (q.sub || 'General'))).length, el = document.getElementById('selc');
  if (el) el.innerHTML = keys.size ? `<b>${keys.size}</b> subtopics selected · <b>${n}</b> questions` : 'Nothing selected — all topics will be mixed.';
}
function selTopic(cb) { cb.closest('details').querySelectorAll('input.sb').forEach(x => x.checked = cb.checked); if (cb.checked) cb.closest('details').open = true; selCount(); }
function selQuick(kind) {
  const ss = subStats();
  document.querySelectorAll('input.sb').forEach(x => { const v = ss[x.value];
    x.checked = kind === 'all' ? true : kind === 'none' ? false : kind === 'new' ? v.tried === 0 : (v.seen >= MIN_SEEN && pct(v.ok, v.seen) < GOAL); });
  document.querySelectorAll('details.tg').forEach(d => d.open = !!d.querySelector('input.sb:checked'));
  selCount();
  if (kind === 'weak' && !selKeys().length) alert(`No weak subtopics yet: answer at least ${MIN_SEEN} questions in a subtopic first.`);
}
function practiceStart() {
  const n = +document.getElementById('pn').value, un = document.getElementById('pu').checked, f = document.getElementById('pf').value;
  startBlock(new Set(selKeys()), n, un, f);
}
function startBlock(keys, n, un, f) {
  S.feedback = f;
  let pool = POOL();
  if (keys.size) pool = pool.filter(q => keys.has(q.topic + '|' + (q.sub || 'General')));
  if (un) pool = pool.filter(q => !(S.stats[q.id] && S.stats[q.id].ok));
  let ids = shuffle(pool.map(q => q.id)); if (n) ids = ids.slice(0, n);
  if (!ids.length) { alert('No questions match these settings.'); return; }
  S.practice = { ids, perm: ids.map(perm4), ans: ids.map(() => null), cur: 0, mode: f, review: false };
  save(); practiceShow();
}
function quickPractice(key) { S.sel = [key]; startBlock(new Set([key]), 20, false, S.feedback || 'instant'); }
function practiceShow() {
  const P = S.practice; if (!P) return home();
  const i = P.cur, q = QMAP[P.ids[i]], a = P.ans[i], showExp = a !== null && P.mode === 'instant';
  const done = P.ans.filter(x => x !== null).length, ok = P.ans.filter((x, k) => x !== null && x === QMAP[P.ids[k]].correct).length;
  setView(`
  <div class="row muted" style="justify-content:space-between"><span>${P.review ? 'Error-bank review' : 'Practice'} · ${i + 1}/${P.ids.length}</span><span>${ok}/${done} correct</span></div>
  <div class="bar"><i style="width:${pct(done, P.ids.length)}%"></i></div>
  <div class="card"><div class="tag">${TAG(q)} · <span class="muted">${SRC_SHORT[q.source || 'endoprep']}</span></div><div class="stem">${esc(q.stem)}</div>
    ${P.perm[i].map((oi, k) => { let c = '';
      if (a !== null) c = showExp ? (oi === q.correct ? 'ok' : oi === a ? 'bad' : '') : (oi === a ? 'sel' : '');
      return `<button class="opt ${c}" ${a !== null ? 'disabled' : ''} onclick="practiceAns(${oi})"><span class="L">${L[k]}.</span><span>${esc(q.options[oi])}</span></button>`; }).join('')}
    ${showExp ? `<div class="exp"><b>${a === q.correct ? '✅ Correct' : '❌ Incorrect — correct answer: ' + L[P.perm[i].indexOf(q.correct)]}</b><br>${EXPL(q)}<div class="ref">📚 ${esc(q.reference || '')}</div></div>` : ''}
    <div class="ctrl">
      <button class="btn sec small" onclick="practiceGo(${i - 1})" ${i ? '' : 'disabled'}>◀ Prev</button>
      ${i < P.ids.length - 1 ? `<button class="btn small" onclick="practiceGo(${i + 1})">Next ▶</button>` : `<button class="btn small" onclick="practiceEnd()">Finish ▶</button>`}
    </div>
    <button class="btn sec small" onclick="if(confirm('End this block now?'))practiceEnd()">End block</button>
  </div>`);
}
function practiceAns(oi) {
  const P = S.practice; if (P.ans[P.cur] !== null) return;
  P.ans[P.cur] = oi; record(P.ids[P.cur], oi === QMAP[P.ids[P.cur]].correct, P.review); save(); practiceShow();
}
function practiceGo(k) { const P = S.practice; if (k < 0 || k >= P.ids.length) return; P.cur = k; save(); practiceShow(); }
function practiceEnd() {
  const P = S.practice; let ok = 0, n = 0, list = '';
  P.ids.forEach((id, k) => { const q = QMAP[id], a = P.ans[k]; if (a === null) return; n++; const c = a === q.correct; if (c) ok++;
    list += `<div class="card"><div class="tag">${TAG(q)} ${c ? '✅' : '❌'}</div><div class="stem">${esc(q.stem)}</div>
      ${P.perm[k].map((oi, j) => `<div class="opt ${oi === q.correct ? 'ok' : (oi === a ? 'bad' : '')}"><span class="L">${L[j]}.</span><span>${esc(q.options[oi])}</span></div>`).join('')}
      <div class="exp">${EXPL(q)}<div class="ref">📚 ${esc(q.reference || '')}</div></div></div>`; });
  S.practice = null; save();
  setView(`<div class="card"><h2>Block finished</h2><div class="big">${ok}/${n} · ${pct(ok, n)}%</div>
    <button class="btn" onclick="home()">Home</button><button class="btn sec" onclick="practiceSetup()">New block</button></div>
    ${P.mode === 'end' || P.review ? '<h3>Review</h3>' + list : ''}`);
}

/* ---------------- ERROR BANK (spaced repetition) ---------------- */
function reviewStart() {
  let ids = dueIds();
  const all = Object.keys(S.bank).filter(id => QMAP[id]);
  if (!ids.length) {
    if (!all.length) return home();
    const next = Math.min(...all.map(id => S.bank[id].due));
    if (!confirm(`Nothing is due today. Next review: ${new Date(next).toLocaleDateString()}.\nReview all ${all.length} error-bank questions anyway?`)) return;
    ids = all;
  }
  ids = shuffle(ids);
  S.practice = { ids, perm: ids.map(perm4), ans: ids.map(() => null), cur: 0, mode: 'instant', review: true };
  save(); practiceShow();
}

/* ---------------- STATS ---------------- */
function statsView() {
  const ts = topicStats(), ss = subStats();
  const rows = TOPICS.map(t => { const v = ts[t]; const p = pct(v.ok, v.seen);
    const subs = Object.entries(ss).filter(([, x]) => x.topic === t).sort((a, b) => b[1].n - a[1].n)
      .map(([k, x]) => `<tr class="subrow"><td>↳ ${esc(x.sub)}<div class="bar" style="margin-top:3px"><i class="${cls(x)}" style="width:${x.seen ? pct(x.ok, x.seen) : 0}%"></i></div></td><td class="${cls(x)}">${x.seen ? pct(x.ok, x.seen) + '%' : '—'}</td><td class="muted">${x.tried}/${x.n}</td><td><button class="btn sec small" onclick="quickPractice('${esc(k)}')">▶</button></td></tr>`).join('');
    return `<tr class="toprow"><td><b>${esc(t)}</b><div class="bar" style="margin-top:4px"><i class="${cls(v)}" style="width:${v.seen ? p : 0}%"></i></div></td><td class="${cls(v)}"><b>${v.seen ? p + '%' : '—'}</b></td><td class="muted">${v.seen}</td><td></td></tr>${subs}`; }).join('');
  const weak = weakSubs(8);
  const fresh = Object.entries(ss).filter(([, v]) => v.tried === 0 && v.n >= 8).sort((a, b) => b[1].n - a[1].n).slice(0, 6);
  const brush = `<div class="card"><h2>What to brush up</h2>
    ${weak.length ? `<p class="muted">Lowest accuracy (≥${MIN_SEEN} answers, below ${GOAL}%):</p>` + weak.map(([k, v]) => `<div class="row brush"><span class="sc ${cls(v)}">${pct(v.ok, v.seen)}%</span><span style="flex:1">${esc(v.sub)} <span class="muted">· ${esc(v.topic)}</span></span><button class="btn small" onclick="quickPractice('${esc(k)}')">Practise</button>${chartFor(v.sub) ? `<button class="btn sec small" onclick="openChart('${chartFor(v.sub).id}')">🗺️</button>` : ''}</div>`).join('')
      : `<p class="muted">No weak subtopics yet — answer at least ${MIN_SEEN} questions per subtopic to get recommendations.</p>`}
    ${fresh.length ? `<p class="muted" style="margin-top:12px">Not started yet:</p>` + fresh.map(([k, v]) => `<div class="row brush"><span class="sc none">new</span><span style="flex:1">${esc(v.sub)} <span class="muted">· ${esc(v.topic)} · ${v.n} q</span></span><button class="btn sec small" onclick="quickPractice('${esc(k)}')">Start</button></div>`).join('') : ''}
  </div>`;
  const mocks = S.mocks.slice().reverse().map((m, ri) => { const idx = S.mocks.length - 1 - ri;
    return `<tr><td>${new Date(m.date).toLocaleDateString()}</td><td>${m.score}/${m.total}</td><td class="${m.pct >= GOAL ? 'good' : m.pct >= PASS ? '' : 'poor'}"><b>${m.pct}%</b></td><td>${m.ids ? `<button class="btn sec small" onclick="mockResult(${idx})">Open</button>` : ''}</td></tr>`; }).join('');
  const boxes = [1, 2, 3, 4, 5].map(b => Object.values(S.bank).filter(x => x.box === b).length);
  setView(`${brush}<div class="card"><h2>By topic and subtopic</h2><table><tr><th>Topic</th><th>Correct</th><th>Answers</th><th></th></tr>${rows}</table></div>
    <div class="card"><h2>Mock exam history</h2>${mocks ? `<table><tr><th>Date</th><th>Score</th><th>%</th><th></th></tr>${mocks}</table>` : '<p class="muted">No mocks yet.</p>'}
      <p class="muted">Goal: two consecutive mocks ≥${GOAL}% before booking the real exam.</p></div>
    <div class="card"><h2>Error bank</h2><p class="muted">Leitner boxes (review after 0/1/3/7/14 days; after box 5 the question is mastered):</p>
      <div class="row">${boxes.map((n, i) => `<span class="pill">Box ${i + 1}: ${n}</span>`).join('')}</div></div>
    <button class="btn sec" onclick="home()">Home</button>`);
}

/* ---------------- SEARCH ---------------- */
function searchView() {
  setView(`<div class="card"><h2>Search</h2><input type="search" id="sq" placeholder="e.g. cabergoline, TI-RADS, denosumab" autofocus>
    <div id="sr" class="muted" style="margin-top:10px">Type at least 3 letters.</div></div><button class="btn sec" onclick="home()">Home</button>`);
  document.getElementById('sq').addEventListener('input', e => {
    const s = e.target.value.trim().toLowerCase(), out = document.getElementById('sr');
    if (s.length < 3) { out.textContent = 'Type at least 3 letters.'; return; }
    const hits = ACTIVE().filter(q => (q.stem + ' ' + q.options.join(' ') + ' ' + (q.explanation || '') + ' ' + q.topic + ' ' + (q.sub || '')).toLowerCase().includes(s)).slice(0, 40);
    const re = new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    const hl = t => esc(t).replace(re, m => `<span class="hl">${m}</span>`);
    out.innerHTML = hits.length ? hits.map(q => `<div class="card"><div class="tag">${TAG(q)} · ${esc(q.id)}</div><div>${hl(q.stem)}</div>
      <details><summary>Answer & explanation</summary><p><b>${esc(q.options[q.correct])}</b></p><div class="exp">${q.explanation ? hl(q.explanation) : EXPL(q)}<div class="ref">📚 ${esc(q.reference || '')}</div></div></details></div>`).join('')
      : 'No matches.';
  });
}

/* ---------------- SETTINGS ---------------- */
function settingsView() {
  setView(`<div class="card"><h2>Settings</h2>
    <label class="chk"><input type="checkbox" ${S.dark ? 'checked' : ''} onchange="toggleDark()"> Dark mode</label>
    <h3>Question sources</h3>
    ${Object.entries(SOURCES).map(([k, v]) => `<label class="chk"><input type="checkbox" ${(S.sources||{})[k] !== false ? 'checked' : ''} onchange="setSource('${k}', this.checked)"> ${v} — ${ACTIVE().filter(q => (q.source || 'endoprep') === k).length}</label>`).join('')}
    <h3>Backup</h3><p class="muted">Progress is stored only on this device. Export a backup file to move it to another device.</p>
    <button class="btn sec small" onclick="exportData()">Export progress</button>
    <label class="btn sec small" style="display:inline-block">Import progress<input type="file" accept=".json" style="display:none" onchange="importData(this)"></label>
    <h3>Reset</h3><button class="btn danger small" onclick="if(confirm('Delete ALL progress on this device? This cannot be undone.')){localStorage.removeItem(KEY);S=load();applyTheme();home();}">Reset all progress</button>
    <h3>About</h3><p class="muted">Practice questions written to the DHA Specialist Endocrinology blueprint using ADA, Endocrine Society, ATA, AACE/ACE and ESC/EAS guidance. They are <b>not</b> official DHA/Prometric questions. Always confirm exam format and fees on dha.gov.ae and prometric.com.</p>
    <p class="muted">Bank: ${ACTIVE().length} questions (${QB.length - ACTIVE().length} duplicates/off-topic items hidden).</p>
    <p class="muted"><b>Attribution.</b> MedQA: Jin et al., “What Disease does this Patient Have?” (2021), via the GBaker/MedQA-USMLE-4-options dataset, licensed CC BY 4.0. MedMCQA: Pal et al., CHIL 2022, licensed Apache-2.0. Questions were filtered and lightly cleaned (whitespace, duplicates removed). MedMCQA items come from Indian exams and some may be outdated; MedQA ethics items reflect US practice.</p></div><button class="btn sec" onclick="home()">Home</button>`);
}
function exportData() {
  const blob = new Blob([JSON.stringify(S)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'endo-prep-backup-' + new Date().toISOString().slice(0, 10) + '.json'; a.click();
}
function importData(inp) {
  const f = inp.files[0]; if (!f) return; const r = new FileReader();
  r.onload = () => { try { const d = JSON.parse(r.result); if (!d.stats) throw 0; S = d; save(); applyTheme(); alert('Progress imported.'); home(); } catch (e) { alert('This is not a valid backup file.'); } };
  r.readAsText(f);
}
function setSource(k, on) { S.sources = S.sources || {}; S.sources[k] = on; if (!POOL().length) { S.sources[k] = true; alert('At least one source must stay on.'); } save(); settingsView(); }
function toggleDark() { S.dark = !S.dark; save(); applyTheme(); }
function applyTheme() { document.body.classList.toggle('dark', !!S.dark); }

/* ---------------- KEY CHARTS ---------------- */
const CH = () => (typeof CHARTS !== 'undefined' ? CHARTS : []);
const chartFor = sub => CH().find(c => c.subs.includes(sub));
function chartLinks(q) {
  const cs = CH().filter(c => c.subs.includes(q.sub));
  return cs.length ? `<div class="chl">${cs.map(c => `<button class="btn sec small" onclick="openChart('${c.id}')">🗺️ ${esc(c.title)}</button>`).join('')}</div>` : '';
}
function openChart(id) {
  const c = CH().find(x => x.id === id); if (!c) return;
  closeChart();
  const d = document.createElement('div'); d.id = 'chartModal'; d.className = 'modal';
  d.innerHTML = `<div class="mbox"><div class="mhead"><b>${esc(c.title)}</b><button class="icon dark" onclick="closeChart()" aria-label="Close">✕</button></div>
    <div class="chart">${c.html}</div><p class="ref">📚 ${esc(c.src)}</p>
    <p class="muted">Summary for revision — always check the current guideline.</p><button class="btn" onclick="closeChart()">Close</button></div>`;
  d.addEventListener('click', e => { if (e.target === d) closeChart(); });
  document.body.appendChild(d); document.body.style.overflow = 'hidden';
}
function closeChart() { const d = document.getElementById('chartModal'); if (d) d.remove(); document.body.style.overflow = ''; }
function chartsView() {
  const ss = subStats();
  setView(`<div class="card"><h2>Key charts</h2><p class="muted">Algorithms and tables for the most-tested topics. They also appear under the explanation of every question in the same subtopic.</p>
    ${TOPICS.map(t => { const cs = CH().filter(c => c.topic === t); if (!cs.length) return '';
      return `<h3>${esc(t)}</h3>` + cs.map(c => { const k = Object.entries(ss).filter(([, v]) => c.subs.includes(v.sub)), seen = k.reduce((a, [, v]) => a + v.seen, 0), ok = k.reduce((a, [, v]) => a + v.ok, 0);
        return `<button class="opt" onclick="openChart('${c.id}')"><span class="L">🗺️</span><span style="flex:1">${esc(c.title)}</span><span class="sc ${cls({ seen, ok })}">${seen ? pct(ok, seen) + '%' : '—'}</span></button>`; }).join(''); }).join('')}
  </div><button class="btn sec" onclick="home()">Home</button>`);
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeChart(); });

/* ---------------- boot ---------------- */
document.getElementById('homeBtn').onclick = () => { if (S.active) save(); home(); };
document.getElementById('themeBtn').onclick = toggleDark;
applyTheme();
fetch('questions.json').then(r => r.json()).then(d => {
  QB = d.filter(q => q && q.id && Array.isArray(q.options) && q.options.length === 4 && q.correct >= 0 && q.correct < 4);
  QMAP = {}; QB.forEach(q => QMAP[q.id] = q);
  if (S.active && S.active.ids.some(id => !QMAP[id])) S.active = null;
  if (S.practice && S.practice.ids.some(id => !QMAP[id])) S.practice = null;
  home();
}).catch(() => { $app.innerHTML = '<div class="card"><h2>Could not load questions</h2><p>Open the app once while online so it can be saved for offline use.</p></div>'; });
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('service-worker.js');
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
