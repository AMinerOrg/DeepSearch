/* Leaderboard data: Table "Main results on the 300 test topics" (camera-ready). */
const LB_MAIN = [
  { type: 'react', model: 'DeepSeek-V4-flash',    url: 'https://arxiv.org/abs/2606.19348', recall: 12.56, precision: 5.41,  f1: 6.82,  cic: 17.28, tas: 21.53, category: 28.02, llmjudge: 61.00, cscore: 22.28 },
  { type: 'react', model: 'GLM-5.1',              url: 'https://arxiv.org/abs/2602.15763', recall: 9.45,  precision: 4.23,  f1: 4.95,  cic: 12.41, tas: 30.50, category: 20.59, llmjudge: 73.00, cscore: 21.17 },
  { type: 'react', model: 'Qwen3.6-plus',         url: 'https://qwen.ai/blog?id=qwen3.6', recall: 7.96,  precision: 6.54,  f1: 6.03,  cic: 18.29, tas: 32.02, category: 12.88, llmjudge: 54.00, cscore: 21.06 },
  { type: 'react', model: 'GPT-5.5',              url: 'https://openai.com/index/introducing-gpt-5-5/', recall: 11.87, precision: 7.28, f1: 7.41, cic: 15.27, tas: 31.55, category: 24.88, llmjudge: 74.00, cscore: 23.90 },
  { type: 'react', model: 'Claude Opus 4.7',      url: 'https://www.anthropic.com/news/claude-opus-4-7', recall: 12.47, precision: 4.72, f1: 6.11, cic: 17.55, tas: 21.30, category: 25.62, llmjudge: 69.00, cscore: 21.49 },
  { type: 'react', model: 'Gemini-3-Pro',         url: 'https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-3-Pro-Model-Card.pdf', recall: 12.05, precision: 7.71, f1: 8.39, cic: 14.28, tas: 25.98, category: 25.71, llmjudge: 71.00, cscore: 21.99 },
  { type: 'dr',    model: 'PaSa',                 url: 'https://arxiv.org/abs/2501.10120', recall: 4.07,  precision: 14.29, f1: 4.72,  cic: 3.12,  tas: 32.37, category: 20.74, llmjudge: 66.00, cscore: 18.74 },
  { type: 'dr',    model: 'SPAR',                 url: 'https://arxiv.org/abs/2507.15245', recall: 10.98, precision: 11.65, f1: 10.22, cic: 33.80, tas: 22.59, category: 31.32, llmjudge: 39.00, cscore: 29.24 },
  { type: 'dr',    model: 'PaperFinder',          url: 'https://github.com/allenai/asta-paper-finder', recall: 5.32, precision: 10.61, f1: 7.13, cic: 27.12, tas: 25.15, category: 47.03, llmjudge: 46.00, cscore: 33.10 },
  { type: 'dr',    model: 'OpenAI Deep Research', url: 'https://cdn.openai.com/deep-research-system-card.pdf', recall: 23.32, precision: 14.89, f1: 18.24, cic: 52.33, tas: 33.11, category: 80.02, llmjudge: 70.00, cscore: 55.15 },
  { type: 'dr',    model: 'Gemini Deep Research', url: 'https://gemini.google.com/', recall: 16.71, precision: 17.12, f1: 17.24, cic: 49.89, tas: 29.96, category: 71.30, llmjudge: 74.00, cscore: 50.38 },
  { type: 'ours',  model: 'SFT Agent',            url: null, recall: 29.27, precision: 15.79, f1: 17.59, cic: 53.12, tas: 25.51, category: 68.00, llmjudge: 67.00, cscore: 48.88 },
  { type: 'ours',  model: 'RL Agent',             url: null, recall: 30.36, precision: 15.19, f1: 17.93, cic: 43.78, tas: 30.12, category: 75.35, llmjudge: 63.00, cscore: 49.75 },
  { type: 'ours',  model: 'SFT+RL Agent',         url: null, recall: 35.77, precision: 15.30, f1: 19.21, cic: 61.02, tas: 33.87, category: 77.17, llmjudge: 79.00, cscore: 57.35 },
];
const METRICS = ['recall', 'precision', 'f1', 'cic', 'tas', 'category', 'llmjudge', 'cscore'];
const TYPE_LABEL = { react: 'ReAct Agent', dr: 'Deep Research Agent', ours: 'Ours' };
const GROUP_ORDER = ['react', 'dr', 'ours'];

/* Human-alignment data: Table "Alignment with human preferences on 200 calibration pairs". */
const ALIGN = [
  { metric: 'F1',       pbt: 0.4268, sbt: 0.4415, pwauc: 0.6652, avg: 0.5112 },
  { metric: 'CIC',      pbt: 0.5971, sbt: 0.5386, pwauc: 0.6992, avg: 0.6116 },
  { metric: 'TAS',      pbt: 0.3916, sbt: 0.3742, pwauc: 0.6581, avg: 0.4746 },
  { metric: 'Category', pbt: 0.6224, sbt: 0.6376, pwauc: 0.7689, avg: 0.6763 },
  { metric: 'LLMJudge', pbt: 0.6402, sbt: 0.6289, pwauc: 0.7735, avg: 0.6809 },
  { metric: 'CScore',   pbt: 0.6813, sbt: 0.6735, pwauc: 0.8014, avg: 0.7187, key: true },
];

/* best / second-best per column (ties share the mark) */
function rankMarks() {
  const marks = {};
  METRICS.forEach(k => {
    const vals = [...new Set(LB_MAIN.map(r => r[k]))].sort((a, b) => b - a);
    marks[k] = { best: vals[0], second: vals[1] };
  });
  return marks;
}
const MARKS = rankMarks();

const state = { sortKey: null, sortDir: 'desc', filter: 'all' };

function fmt(v) { return v.toFixed(2); }

function renderLeaderboard() {
  const tbody = document.querySelector('#lb-main-table tbody');
  let rows = LB_MAIN.filter(r => state.filter === 'all' || r.type === state.filter);
  const grouped = !state.sortKey;
  if (!grouped) {
    rows = rows.slice().sort((a, b) => state.sortDir === 'desc' ? b[state.sortKey] - a[state.sortKey] : a[state.sortKey] - b[state.sortKey]);
  }
  tbody.innerHTML = '';
  let prevType = null;
  rows.forEach((r, i) => {
    const tr = document.createElement('tr');
    if (r.type === 'ours') tr.classList.add('is-ours');
    if (grouped && prevType !== null && prevType !== r.type) tr.classList.add('group-start');

    const showType = !grouped || prevType !== r.type;
    const modelHtml = r.url
      ? `<a href="${r.url}" target="_blank" rel="noopener">${r.model}</a>`
      : `<span class="model-plain">${r.model}</span>`;
    let html = `<td class="col-rank">${grouped ? '' : i + 1}</td>`;
    html += `<td class="type-cell${showType ? '' : ' span-hidden'}"><span class="type-badge"><span class="type-dot ${r.type}"></span>${showType ? TYPE_LABEL[r.type] : ''}</span></td>`;
    html += `<td class="col-model">${modelHtml}</td>`;
    METRICS.forEach(k => {
      let v = fmt(r[k]);
      if (r[k] === MARKS[k].best) v = `<b>${v}</b>`;
      else if (r[k] === MARKS[k].second) v = `<u>${v}</u>`;
      const sorted = state.sortKey === k ? ' is-sorted' : '';
      if (k === 'cscore') {
        html += `<td class="${sorted.trim()}"><div class="cscore-cell"><span class="cscore-val">${v}</span><span class="cscore-bar" title="CScore ${fmt(r[k])} / 100"><span style="width:${r[k]}%"></span></span></div></td>`;
      } else {
        html += `<td class="${sorted.trim()}">${v}</td>`;
      }
    });
    tr.innerHTML = html;
    tbody.appendChild(tr);
    prevType = r.type;
  });

  document.querySelectorAll('#lb-main-table th.sortable').forEach(th => {
    th.classList.remove('sorted-desc', 'sorted-asc');
    if (th.dataset.key === state.sortKey) th.classList.add(state.sortDir === 'desc' ? 'sorted-desc' : 'sorted-asc');
  });
  document.getElementById('lb-reset').hidden = grouped;
}

function initLeaderboard() {
  document.querySelectorAll('#lb-main-table th.sortable').forEach(th => {
    th.addEventListener('click', () => {
      const k = th.dataset.key;
      if (state.sortKey === k) state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
      else { state.sortKey = k; state.sortDir = 'desc'; }
      renderLeaderboard();
    });
  });
  document.querySelectorAll('.lb-filters .lb-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lb-filters .lb-chip').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.filter = btn.dataset.filter;
      renderLeaderboard();
    });
  });
  document.getElementById('lb-reset').addEventListener('click', () => { state.sortKey = null; renderLeaderboard(); });

  // default view: sorted by CScore, like a leaderboard
  state.sortKey = 'cscore';
  renderLeaderboard();

  // tabs
  document.querySelectorAll('.lb-tabs li').forEach(li => {
    li.addEventListener('click', () => {
      document.querySelectorAll('.lb-tabs li').forEach(x => x.classList.remove('is-active'));
      li.classList.add('is-active');
      document.querySelectorAll('.lb-panel').forEach(p => p.classList.add('is-hidden'));
      document.getElementById(li.dataset.tab).classList.remove('is-hidden');
    });
  });
}

function renderAlign(measure) {
  const box = document.querySelector('#align-chart .align-bars');
  const rows = ALIGN.slice().sort((a, b) => b[measure] - a[measure]);
  box.innerHTML = '';
  rows.forEach(r => {
    const v = r[measure];
    const lab = document.createElement('div');
    lab.className = 'align-label' + (r.key ? ' is-key' : '');
    lab.textContent = r.metric;
    const track = document.createElement('div');
    track.className = 'align-track';
    track.title = `${r.metric}: ${v.toFixed(4)}`;
    track.innerHTML = (measure === 'pwauc' ? '<span class="ref-line" title="chance = 0.5"></span>' : '') +
      `<span class="align-bar${r.key ? ' is-key' : ''}" style="width:${v * 100}%"></span>` +
      `<span class="align-val${r.key ? ' is-key' : ''}" style="left:${v * 100}%">${v.toFixed(4)}</span>`;
    box.appendChild(lab);
    box.appendChild(track);
  });
}

function initAlign() {
  renderAlign('pwauc');
  document.querySelectorAll('.align-controls .lb-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.align-controls .lb-chip').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderAlign(btn.dataset.measure);
      document.getElementById('align-note').style.visibility = btn.dataset.measure === 'pwauc' ? 'visible' : 'hidden';
    });
  });
}

function initNav() {
  const burger = document.querySelector('.navbar-burger');
  const menu = document.getElementById(burger.dataset.target);
  burger.addEventListener('click', () => { burger.classList.toggle('is-active'); menu.classList.toggle('is-active'); });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { burger.classList.remove('is-active'); menu.classList.remove('is-active'); }));
}

function initCopy() {
  const btn = document.getElementById('copy-bib');
  btn.addEventListener('click', () => {
    const text = document.getElementById('bibtex').innerText;
    navigator.clipboard.writeText(text).then(() => {
      btn.querySelector('span:last-child').textContent = 'Copied';
      setTimeout(() => { btn.querySelector('span:last-child').textContent = 'Copy'; }, 1500);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initLeaderboard();
  initAlign();
  initCopy();
  if (window.renderMathInElement) {
    renderMathInElement(document.body, { delimiters: [{ left: '\\(', right: '\\)', display: false }] });
  }
});
