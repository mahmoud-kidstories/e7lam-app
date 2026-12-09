/* ===== helpers ===== */
const LS_KEY = 'e7lam_demo_v1';
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

const ICON = {
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
  bell:'<path d="M18 9a6 6 0 1 0-12 0c0 5-2 6-2 6h16s-2-1-2-6"/><path d="M10.5 21a2 2 0 0 0 3 0"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-6 8-6s8 2 8 6"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5"/><path d="M17 8.5a3 3 0 0 1 0 6M18 20c0-2.5-.8-4-2-5"/>',
  clip:'<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h4"/>',
  qr:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3h-3zM20 14v3M14 20h3M20 20h1"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  mega:'<path d="M3 11v2a2 2 0 0 0 2 2h1l4 4V5L6 9H5a2 2 0 0 0-2 2z"/><path d="M15 8a5 5 0 0 1 0 8"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  logout:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 8l-4 4 4 4M6 12h9"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  check:'<path d="m5 13 4 4L19 7"/>',
  x:'<path d="M6 6l12 12M18 6 6 18"/>',
  arrow:'<path d="M14 6l-6 6 6 6"/>',
  pin:'<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  print:'<path d="M7 9V4h10v5"/><rect x="4" y="9" width="16" height="7" rx="2"/><path d="M7 16h10v5H7z"/>',
  truck:'<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
  heart:'<path d="M12 20s-7-4.4-7-9.3A4 4 0 0 1 12 8a4 4 0 0 1 7 2.7C19 15.6 12 20 12 20z"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  bolt:'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
  phone:'<path d="M5 3h4l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>'
};
const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[n] || ''}</svg>`;
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const AR_DAYS = ['الأحد','الاتنين','التلات','الأربع','الخميس','الجمعة','السبت'];

function d(iso) { return new Date(iso); }
function dayNum(iso) { return d(iso).getDate(); }
function monthName(iso) { return AR_MONTHS[d(iso).getMonth()]; }
function weekday(iso) { return AR_DAYS[d(iso).getDay()]; }
function timeStr(iso) {
  const t = d(iso), h = t.getHours(), m = t.getMinutes();
  const hh = h % 12 === 0 ? 12 : h % 12, suf = h < 12 ? 'ص' : 'م';
  return `${hh}:${String(m).padStart(2, '0')} ${suf}`;
}
function fullDate(iso) { return `${weekday(iso)} ${dayNum(iso)} ${monthName(iso)} — ${timeStr(iso)}`; }
function shortDate(iso) { return `${dayNum(iso)} ${monthName(iso)} ${d(iso).getFullYear()}`; }
function relTime(iso) {
  const diff = (Date.now() - d(iso).getTime()) / 3600000;
  if (diff < 1) return 'من شوية';
  if (diff < 24) return `من ${Math.round(diff)} ساعة`;
  const days = Math.round(diff / 24);
  return days === 1 ? 'امبارح' : `من ${days} يوم`;
}
const initials = (n) => n.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('');
const AV_COLORS = ['#C2550B', '#2f6fd0', '#b8452f', '#7a3fa8', '#0f7f8a', '#8a5a10'];
function avatar(m, cls = '') {
  const i = (m.name || '?').length % AV_COLORS.length;
  return `<div class="avatar ${cls}" style="background:${AV_COLORS[i]}">${esc(initials(m.name || '؟'))}</div>`;
}
function committee(id) { return E7_COMMITTEES.find(c => c.id === id) || { name: '—', color: '#666' }; }
function committeeChip(id) {
  const c = committee(id);
  return `<span class="chip" style="background:${c.color}14;color:${c.color}">${esc(c.name)}</span>`;
}

/* ===== state ===== */
function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version === E7_SEED.version) return parsed;
    }
  } catch (e) { /* ignore */ }
  const fresh = JSON.parse(JSON.stringify(E7_SEED));
  localStorage.setItem(LS_KEY, JSON.stringify(fresh));
  return fresh;
}
function saveState() { localStorage.setItem(LS_KEY, JSON.stringify(S)); }
function resetState() { localStorage.removeItem(LS_KEY); S = loadState(); render(); toast('تم رجوع البيانات التجريبية لأصلها'); }

function me() { return S.members.find(m => m.id === S.me) || S.members[0]; }
function memberById(id) { return S.members.find(m => m.id === id); }
function evById(id) { return S.events.find(e => e.id === id); }
function hoursOf(id) {
  return S.events.reduce((sum, e) => sum + ((e.attended || []).includes(id) ? (e.hours || 0) : 0), 0);
}
function eventsCount(id) {
  return S.events.filter(e => (e.attended || []).includes(id)).length;
}
function myHours() { return hoursOf(S.me); }
function isRegistered(ev, id) { return (ev.registered || []).includes(id); }
function spotsLeft(ev) { return Math.max(0, ev.capacity - (ev.registered || []).length); }
function upcoming() {
  return S.events.filter(e => e.status === 'قادم').sort((a, b) => d(a.date) - d(b.date));
}
function pastEvents() { return S.events.filter(e => e.status === 'منتهي').sort((a, b) => d(b.date) - d(a.date)); }
function nextTier(h) { return h < 25 ? 25 : h < 50 ? 50 : h < 100 ? 100 : 200; }

/* permissions */
const ROLE_LABEL = { volunteer: 'متطوع', member: 'عضو فريق', hr: 'الموارد البشرية', owner: 'المسؤول (مالك المنصة)' };
/* الدور بيتحدد من بيانات العضو نفسه، مش من اختيار المستخدم */
function roleFromMember(m) {
  if (!m) return 'volunteer';
  if (m.owner) return 'owner';
  if (m.committee === 'hr' || m.role === 'رئيس الفريق' || m.role === 'نائب الرئيس') return 'hr';
  if (m.role === 'متطوع') return 'volunteer';
  return 'member';
}
function memberByCode(code) {
  const c = String(code || '').trim().toUpperCase().replace(/\s/g, '');
  return S.members.find(m => String(m.code || '').toUpperCase() === c);
}
function isOwner() { return S.role === 'owner'; }
function isHR() { return S.role === 'hr' || isOwner(); }
function isTeam() { return S.role !== 'volunteer'; }
function canSeeCases() {
  if (isOwner()) return true;
  const m = me();
  return isTeam() && (m.committee === 'aid' || m.role === 'رئيس الفريق' || m.role === 'نائب الرئيس');
}

/* ===== ui bits ===== */
function toast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  requestAnimationFrame(() => t.classList.add('on'));
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove('on'), 2600);
}
function emptyState(txt, ic = 'clip') {
  return `<div class="empty">${icon(ic)}<p>${esc(txt)}</p></div>`;
}
function kpi(label, val, sub, ic) {
  return `<div class="kpi"><div class="ico">${icon(ic)}</div><div class="lab">${esc(label)}</div>
    <div class="val">${val}</div><div class="sub">${esc(sub || '')}</div></div>`;
}
function eventCard(ev) {
  const left = spotsLeft(ev);
  const pct = Math.round(((ev.registered || []).length / ev.capacity) * 100);
  const reg = isRegistered(ev, S.me);
  return `<div class="ev">
    <div class="date"><b>${dayNum(ev.date)}</b><span>${monthName(ev.date)}</span></div>
    <div class="body">
      <div class="row" style="gap:8px;flex-wrap:wrap"><h3>${esc(ev.title)}</h3>${committeeChip(ev.committee)}</div>
      <div class="meta">
        <span>${icon('clock')}${timeStr(ev.date)}</span>
        <span>${icon('pin')}${esc(ev.place)}</span>
        <span>${icon('award')}${ev.hours} ساعات</span>
      </div>
      <div class="bar ${left <= 5 ? 'warn' : ''}"><i style="width:${pct}%"></i></div>
      <div class="tiny muted mt8">${(ev.registered || []).length} من ${ev.capacity} متطوع${left <= 5 ? ' — فاضل ' + left + ' أماكن' : ''}</div>
    </div>
    <div class="side-act">
      <a class="btn sm ${reg ? 'ghost' : ''}" href="#/event/${ev.id}">${reg ? 'مسجل ✓' : 'تفاصيل'}</a>
    </div>
  </div>`;
}
