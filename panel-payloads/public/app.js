// SOUL DD PANEL v5 - shared helpers (cookie-based auth)
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

async function api(path, opts={}) {
  const headers = { 'Content-Type': 'application/json', ...(opts.headers||{}) };
  const res = await fetch(path, {
    credentials: 'include',
    method: opts.method || 'GET',
    headers,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  let data = {};
  try { data = await res.json(); } catch {}
  if (!res.ok) throw Object.assign(new Error(data.error || 'request_failed'), { status: res.status, data });
  return data;
}

function toast(msg, kind='ok') {
  const t = document.createElement('div');
  t.className = `toast ${kind}`; t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 250); }, 2800);
}

function fmtDate(s) {
  if (!s) return '—';
  try { return new Date(s).toLocaleString(); } catch { return s; }
}

async function logout() {
  try { await api('/auth/logout', { method: 'POST' }); } catch {}
  window.location.href = '/login';
}

// Auto-check auth on protected pages
async function requireAuth() {
  try { const me = await api('/auth/me'); return me.user; }
  catch { window.location.href = '/login'; return null; }
}

function copyText(text) {
  navigator.clipboard.writeText(text).then(() => toast('Copied to clipboard','ok'));
}
