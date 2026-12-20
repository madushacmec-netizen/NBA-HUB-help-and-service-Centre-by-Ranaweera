/* =====================  SETTINGS  =====================
   To receive tickets, fill in ONE of these:
   - contactEmail: Submit opens the visitor's email app with the ticket ready to send.
   - formEndpoint: a Formspree (or similar) form URL. Tickets are sent there automatically.
   Leave both empty and tickets are only saved on the visitor's own device. */
const CONFIG = {
  contactEmail: '',
  formEndpoint: '',
  hubUrl: 'https://nba-hub.xyz.lk/',
  chessUrl: 'https://thestemarathon.github.io/NBA-HUB-Chess.com/'
};

const STORAGE_KEY = 'nba_hub_csc_tickets_v3';
const THEME_KEY = 'nba_hub_csc_theme';
const $ = (id) => document.getElementById(id);

function safeGet(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : v;
  } catch (e) { return fallback; }
}
function safeSet(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* storage blocked */ }
}

// 1. Dark / Light theme (remembered)
const themeBtn = $('themeToggleBtn');
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  themeBtn.innerHTML = t === 'dark' ? '&#9790;' : '&#9788;';
}
applyTheme(safeGet(THEME_KEY, 'light'));
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  safeSet(THEME_KEY, next);
});

// 2. Command palette (Ctrl+K / Cmd+K)
const cmdBackdrop = $('cmdBackdrop');
const cmdInput = $('cmdInput');
const cmdResults = $('cmdResults');
const go = (id) => () => $(id).scrollIntoView({ behavior: 'smooth' });

const commands = [
  { label: 'Visit NBA-HUB (nba-hub.xyz.lk)', tag: 'External', action: () => window.open(CONFIG.hubUrl, '_blank', 'noopener') },
  { label: 'Play on NBA-HUB-Chess.com', tag: 'External', action: () => window.open(CONFIG.chessUrl, '_blank', 'noopener') },
  { label: 'Submit a bug report or feature request', tag: 'Support', action: go('support') },
  { label: 'Try the interactive chess puzzle', tag: 'Lab', action: go('chess-lab') },
  { label: 'See website snapshots', tag: 'Preview', action: go('snapshots') },
  { label: 'Check system status', tag: 'Health', action: go('status') }
];

function renderCommands(filter) {
  cmdResults.innerHTML = '';
  const matches = commands.filter((c) => c.label.toLowerCase().includes(filter.toLowerCase()));
  if (!matches.length) {
    const li = document.createElement('li');
    li.style.padding = '12px 16px';
    li.textContent = 'No matching actions.';
    cmdResults.appendChild(li);
    return;
  }
  matches.forEach((cmd) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    const labelSpan = document.createElement('span');
    labelSpan.textContent = cmd.label;
    const tagSmall = document.createElement('small');
    tagSmall.textContent = cmd.tag;
    btn.appendChild(labelSpan);
    btn.appendChild(tagSmall);
    btn.addEventListener('click', () => { closePalette(); cmd.action(); });
    li.appendChild(btn);
    cmdResults.appendChild(li);
  });
}
function openCommandPalette() {
  cmdBackdrop.hidden = false;
  cmdInput.value = '';
  renderCommands('');
  cmdInput.focus();
}
function closePalette() { cmdBackdrop.hidden = true; }

$('openCmdBtn').addEventListener('click', openCommandPalette);
$('closeCmdBtn').addEventListener('click', closePalette);
cmdBackdrop.addEventListener('click', (e) => { if (e.target === cmdBackdrop) closePalette(); });
cmdInput.addEventListener('input', (e) => renderCommands(e.target.value));
cmdInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const first = cmdResults.querySelector('button');
    if (first) first.click();
  }
});
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    openCommandPalette();
  } else if (e.key === 'Escape') {
    closePalette();
  }
});

// 3. Sign-in buttons: open each site's real sign-in page
$('scrollAuthBtn').addEventListener('click', () => {
  $('authPanel').scrollIntoView({ behavior: 'smooth' });
});
document.querySelectorAll('.auth-provider').forEach((btn) => {
  btn.addEventListener('click', () => {
    const url = btn.dataset.url;
    $('authStatus').textContent = `Opening ${btn.dataset.provider} sign-in in a new tab. Sign in on that page.`;
    window.open(url, '_blank', 'noopener');
  });
});

// 4. Interactive 4x4 checkmate-in-1 puzzle
const boardEl = $('miniChessBoard');
const promptEl = $('puzzlePrompt');
let selectedIdx = null;
let solved = false;
let boardState = [];

function resetPuzzle() {
  boardState = [
    '', '', '', '\u265A',
    '', '', '\u265F', '\u265F',
    '', '', '', '',
    '\u2656', '', '', '\u2654'
  ];
  selectedIdx = null;
  solved = false;
  promptEl.textContent = 'White to move: click the white rook, then click the square that gives checkmate.';
  drawBoard();
}
function drawBoard() {
  boardEl.innerHTML = '';
  boardState.forEach((piece, idx) => {
    const sq = document.createElement('div');
    const row = Math.floor(idx / 4);
    const col = idx % 4;
    sq.className = `sq ${(row + col) % 2 === 0 ? 'light' : 'dark'}${selectedIdx === idx ? ' selected' : ''}`;
    sq.textContent = piece;
    sq.setAttribute('role', 'button');
    sq.setAttribute('aria-label', `Square ${'abcd'[col]}${4 - row}${piece ? ', ' + piece : ''}`);
    sq.addEventListener('click', () => handleSquareClick(idx));
    boardEl.appendChild(sq);
  });
}
function handleSquareClick(idx) {
  if (solved) return;
  if (boardState[idx] === '\u2656') {
    selectedIdx = idx;
    promptEl.textContent = 'Rook selected. Now click the square on the top rank that attacks the black king.';
    drawBoard();
    return;
  }
  if (selectedIdx === 12 && idx === 0) {
    boardState[0] = '\u2656';
    boardState[12] = '';
    selectedIdx = null;
    solved = true;
    promptEl.textContent = 'Checkmate! 1. Ra4#. The pawns block the king in. Play full games on NBA-HUB-Chess.com!';
    drawBoard();
  } else if (selectedIdx !== null) {
    promptEl.textContent = 'Not quite. Try moving the rook all the way up to the top rank.';
  }
}
$('resetPuzzleBtn').addEventListener('click', resetPuzzle);
resetPuzzle();

// 5. Real reachability check (does the site answer from this browser?)
function check(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 7000);
  return fetch(url, { mode: 'no-cors', cache: 'no-store', signal: ctrl.signal })
    .then(() => true, () => false)
    .finally(() => clearTimeout(timer));
}
function setPill(el, state) {
  el.textContent = state === 'up' ? 'Reachable' : state === 'down' ? 'Not reachable' : 'Checking...';
  el.className = 'status-pill ' + (state === 'up' ? 'online' : 'checking');
}
async function runStatus() {
  const m = $('statusMain');
  const c = $('statusChess');
  const btn = $('refreshStatusBtn');
  btn.disabled = true;
  setPill(m, 'wait');
  setPill(c, 'wait');
  const [a, b] = await Promise.all([check(CONFIG.hubUrl), check(CONFIG.chessUrl)]);
  setPill(m, a ? 'up' : 'down');
  setPill(c, b ? 'up' : 'down');
  $('lastCheckedText').textContent = `Last checked: ${new Date().toLocaleTimeString()}`;
  btn.disabled = false;
}
$('refreshStatusBtn').addEventListener('click', runStatus);
runStatus();

// 6. Support tickets
function getTickets() {
  try {
    const list = JSON.parse(safeGet(STORAGE_KEY, '[]'));
    return Array.isArray(list) ? list : [];
  } catch (e) { return []; }
}
function saveTickets(list) { safeSet(STORAGE_KEY, JSON.stringify(list.slice(0, 50))); }

function renderTickets() {
  const tickets = getTickets();
  const wrap = $('recentReportsWrap');
  const list = $('recentReports');
  if (!tickets.length) { wrap.hidden = true; return; }
  wrap.hidden = false;
  list.innerHTML = '';
  tickets.slice(0, 10).forEach((t) => {
    const li = document.createElement('li');
    const title = document.createElement('strong');
    title.textContent = `#${t.id} [${t.status || 'Open'}] ${t.type} \u2014 ${t.site}`;
    const meta = document.createElement('div');
    meta.style.fontSize = '0.78rem';
    meta.style.opacity = '0.75';
    meta.textContent = `By ${t.name} \u2022 Priority: ${t.priority} \u2022 ${t.time}`;
    const desc = document.createElement('p');
    desc.style.marginTop = '4px';
    desc.textContent = t.details;
    li.append(title, meta, desc);
    list.appendChild(li);
  });
}

async function deliver(ticket) {
  const text =
    `Ticket #${ticket.id}\nType: ${ticket.type}\nWebsite: ${ticket.site}\nPriority: ${ticket.priority}\n` +
    `From: ${ticket.name}${ticket.contact ? ' (' + ticket.contact + ')' : ''}\n\n${ticket.details}`;
  if (CONFIG.formEndpoint) {
    const r = await fetch(CONFIG.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(ticket)
    });
    if (!r.ok) throw new Error('send failed');
    return 'sent';
  }
  if (CONFIG.contactEmail) {
    location.href = `mailto:${CONFIG.contactEmail}?subject=${encodeURIComponent(`[${ticket.type}] #${ticket.id} ${ticket.site}`)}&body=${encodeURIComponent(text)}`;
    return 'email';
  }
  try { await navigator.clipboard.writeText(text); return 'copied'; } catch (e) { return 'local'; }
}

$('reportForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  const status = $('formStatus');
  const submitBtn = form.querySelector('button[type="submit"]');
  const ticket = {
    id: Math.floor(1000 + Math.random() * 9000),
    name: String(data.get('name')).trim().slice(0, 60),
    site: data.get('site'),
    type: data.get('type'),
    priority: data.get('priority'),
    contact: String(data.get('contact')).trim().slice(0, 100),
    details: String(data.get('details')).trim().slice(0, 2000),
    status: 'Open',
    time: new Date().toLocaleString()
  };
  status.className = 'form-feedback';
  status.textContent = 'Sending...';
  submitBtn.disabled = true;
  try {
    const how = await deliver(ticket);
    const existing = getTickets();
    existing.unshift(ticket);
    saveTickets(existing);
    const msgs = {
      sent: `Ticket #${ticket.id} sent. Save your ID.`,
      email: `Ticket #${ticket.id}: your email app opened. Press send there to finish.`,
      copied: `Ticket #${ticket.id} saved on this device and copied. Sending is not set up yet, so paste it to Vihan.`,
      local: `Ticket #${ticket.id} saved on this device only. Sending is not set up yet, so copy it and send it to Vihan.`
    };
    status.textContent = msgs[how];
    form.reset();
    renderTickets();
  } catch (err) {
    status.className = 'form-feedback err';
    status.textContent = 'Could not send the ticket. Check your connection and try again.';
  }
  submitBtn.disabled = false;
});

$('ticketLookupBtn').addEventListener('click', () => {
  const raw = $('ticketLookupInput').value.replace('#', '').trim();
  const out = $('ticketLookupResult');
  const found = getTickets().find((t) => String(t.id) === raw);
  out.textContent = found
    ? `Ticket #${found.id} (${found.site}): ${found.status || 'Open'}.`
    : 'No ticket with that ID was sent from this device.';
});
$('clearTicketsBtn').addEventListener('click', () => {
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  renderTickets();
});
renderTickets();
