/* ===== bootstrap + router ===== */
let S = loadState();
let loggedIn = false;

const VOL_NAV = [
  { path: '/home', label: 'الرئيسية', icon: 'home' },
  { path: '/events', label: 'الفرص', icon: 'calendar' },
  { path: '/hours', label: 'ساعاتي', icon: 'clock' },
  { path: '/announcements', label: 'الإعلانات', icon: 'bell' },
  { path: '/profile', label: 'ملفي', icon: 'user' }
];
const TEAM_NAV = [
  { path: '/team', label: 'لوحة الفريق', icon: 'chart' },
  { path: '/team/members', label: 'الأعضاء واللجان', icon: 'users' },
  { path: '/team/requests', label: 'طلبات الانضمام', icon: 'clip' },
  { path: '/team/events', label: 'إدارة الفعاليات', icon: 'calendar' },
  { path: '/team/attendance', label: 'الحضور بالـQR', icon: 'qr' },
  { path: '/team/hours', label: 'الساعات والشهادات', icon: 'award' },
  { path: '/team/announcements', label: 'نشر إعلان', icon: 'mega' },
  { path: '/team/cases', label: 'الحالات', icon: 'folder' }
];

function parseRoute() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [p, q] = raw.split('?');
  return { path: p.split('/').filter(Boolean), params: new URLSearchParams(q || '') };
}

function navForRole() {
  return isTeam() ? VOL_NAV.slice(0, 4).concat(TEAM_NAV) : VOL_NAV;
}

let pickRole = '';
function renderLogin() {
  document.getElementById('root').innerHTML = `
  <div class="login">
    <div class="login-brand">
      <div class="logo">اح</div>
      <h1>فريق احلم للأعمال الخيرية</h1>
      <p class="slog">«${esc(E7_SLOGAN)}»</p>
      <p>مساحة الأعضاء: الفعاليات والتسجيل، الحضور بكودك، الساعات والشهادات، وإدارة الفريق.</p>
      <ul>
        <li>${icon('calendar')}<span>سجل في القوافل والموائد والزيارات من موبايلك</span></li>
        <li>${icon('qr')}<span>حضور بكودك الشخصي أو QR الكارت، والساعات بتتحسب لوحدها</span></li>
        <li>${icon('award')}<span>شهادة تطوع جاهزة PDF في أي وقت</span></li>
        <li>${icon('shield')}<span>بيانات الحالات محمية — للجنة المساعدات والرئيس بس</span></li>
      </ul>
    </div>
    <div class="login-form-wrap">
      <div class="login-card">
        <h2>تسجيل الدخول</h2>
        <p class="small muted mt8">اختار بابك الأول: متطوع، مسؤول، ولا إدارة — وبعدها ادخل بكودك الشخصي ورقم موبايلك.</p>
        <div class="role-pick mt12">
          <button class="rp ${pickRole === 'volunteer' ? 'on' : ''}" data-act="pick-role" data-role="volunteer">${icon('heart')}<span>متطوع</span></button>
          <button class="rp ${pickRole === 'member' ? 'on' : ''}" data-act="pick-role" data-role="member">${icon('users')}<span>مسؤول</span></button>
          <button class="rp ${pickRole === 'owner' ? 'on' : ''}" data-act="pick-role" data-role="owner">${icon('shield')}<span>إدارة</span></button>
        </div>
        <div class="field mt16"><label>كود الدخول الشخصي</label><input id="lgCode" placeholder="الكود الشخصي" dir="ltr" inputmode="numeric" value="${pickRole === 'owner' ? '482913' : pickRole === 'member' ? '730192' : pickRole === 'volunteer' ? '907321' : ''}"></div>
        <div class="field"><label>رقم الموبايل</label><input id="lgPhone" placeholder="0100 000 0000" dir="ltr" inputmode="tel" value="${pickRole === 'owner' ? '0100 000 0000' : pickRole === 'member' ? '0103 333 3333' : pickRole === 'volunteer' ? '0108 888 8888' : ''}"></div>
        <button class="btn block" data-act="login">دخول</button>
        <div class="row mt12" style="gap:8px;flex-wrap:wrap">
          <a class="btn sm ghost" href="index.html">الصفحة الرئيسية</a>
          <a class="btn sm ghost" href="guest.html">صفحة الزائر</a>
        </div>
        <div class="demo-box">
          <div class="lab">نسخة تجريبية — بيانات وهمية</div>
          <div class="small">كود <code>482913</code> · موبايل <code>0100 000 0000</code></div>
          
      </div>
    </div>
  </div>`;
  /* lgLogoFix: اللوجو في لوحة الدخول */
  (function(){ const lg = document.querySelector('.login-brand .logo');
    if (lg) { lg.style.backgroundImage = 'var(--logo)'; lg.style.backgroundSize = 'contain';
      lg.style.backgroundRepeat = 'no-repeat'; lg.style.backgroundPosition = 'center'; lg.style.backgroundColor = '#fff'; } })();
}

function render() {
  if (!loggedIn) { renderLogin(); return; }
  const { path, params } = parseRoute();
  const m = me();
  const nav = navForRole();
  const current = '/' + path.join('/');
  const activeOf = (p) => (current === p || (p !== '/team' && current.startsWith(p)) || (p === '/team' && current === '/team')) ? 'on' : '';

  document.getElementById('root').innerHTML = `
  <div class="app">
    <div class="demo-bar">
      <div><b>نسخة تجريبية</b> — بيانات وهمية، مش بيانات الفريق الحقيقية</div>
      <div class="roles">
        <span class="tiny">شوف الصفحة كـ:</span>
        <button class="${S.role === 'volunteer' ? 'on' : ''}" data-act="role" data-role="volunteer">متطوع</button>
        <button class="${S.role === 'member' ? 'on' : ''}" data-act="role" data-role="member">عضو فريق</button>
        <button class="${S.role === 'hr' ? 'on' : ''}" data-act="role" data-role="hr">الموارد البشرية</button>
        <button class="${S.role === 'owner' ? 'on' : ''}" data-act="role" data-role="owner">المسؤول</button>
        <button data-act="reset">رجّع</button>
      </div>
    </div>
    <div class="topbar"><div class="topbar-in">
      <div class="brand"><div class="logo">اح</div>
        <div><div class="brand-name">فريق احلم</div><div class="brand-sub">${esc(E7_SLOGAN)}</div></div></div>
      <div class="grow"></div>
      <div class="user-pill">
        ${avatar(m)}
        <div style="line-height:1.2"><div class="small" style="font-weight:700">${esc(m.name)}</div>
        <div class="tiny muted">${esc(ROLE_LABEL[S.role])}</div></div>
        <button class="btn sm ghost" data-act="logout" style="padding:6px 10px">${icon('logout')}</button>
      </div>
    </div></div>

    <div class="main">
      <aside class="side">
        <div class="side-label">المتطوع</div>
        ${VOL_NAV.map(n => `<a class="${activeOf(n.path)}" href="#${n.path}">${icon(n.icon)}${n.label}</a>`).join('')}
        ${isTeam() ? `<div class="side-label">إدارة الفريق</div>
          ${TEAM_NAV.map(n => `<a class="${activeOf(n.path)}" href="#${n.path}">${icon(n.icon)}${n.label}</a>`).join('')}` : ''}
      </aside>
      <div class="view" id="view">${viewFor(path, params)}</div>
    </div>

    <nav class="tabbar">
      ${(isTeam() ? [VOL_NAV[0], TEAM_NAV[0], TEAM_NAV[1], TEAM_NAV[3], VOL_NAV[4]] : VOL_NAV).map(n =>
        `<a class="${activeOf(n.path)}" href="#${n.path}">${icon(n.icon)}${n.label}</a>`).join('')}
    </nav>
  </div>`;

  if (path[0] === 'team' && path[1] === 'attendance') drawQR();
  if (path[0] === 'profile') drawMemberQR();
  if (path[0] === 'team' && path[1] === 'members') {
    const s = document.getElementById('memSearch');
    if (s) {
      s.addEventListener('input', (e) => {
        memQuery = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const el = document.getElementById('memSearch');
        if (el) { el.focus(); el.setSelectionRange(pos, pos); }
      });
      document.getElementById('memCommittee').addEventListener('change', (e) => { memFilter = e.target.value; render(); });
    }
  }
  if (path[0] === 'team' && path[1] === 'attendance') {
    document.getElementById('attSel').addEventListener('change', (e) => { attEvent = e.target.value; render(); });
  }
}

function viewFor(path, params) {
  const [a, b] = path;
  if (!a) return isTeam() ? tDash() : vHome();
  if (a === 'home') return vHome();
  if (a === 'events') return vEvents();
  if (a === 'event') return vEvent(b);
  if (a === 'hours') return vHours();
  if (a === 'certificate') return vCertificate(b);
  if (a === 'announcements') return vAnnouncements();
  if (a === 'profile') return vProfile();
  if (a === 'checkin') return vCheckin(b);
  if (a === 'team') {
    if (!isTeam()) return `<div class="card">${emptyState('شاشة الفريق مش متاحة للمتطوعين. غيّر الدور من الشريط اللي فوق.', 'shield')}</div>`;
    switch (b) {
      case 'members': return tMembers();
      case 'requests': return tRequests();
      case 'events': return tEvents();
      case 'attendance': return tAttendance();
      case 'hours': return tHours();
      case 'announcements': return tAnnounce();
      case 'cases': return tCases();
      default: return tDash();
    }
  }
  return vHome();
}

function drawQR() {
  const el = document.getElementById('qrTarget');
  if (!el || typeof qrcode !== 'function') return;
  const ev = evById(attEvent) || upcoming()[0];
  if (!ev) return;
  try {
    const qr = qrcode(0, 'M');
    const base = location.href.split('#')[0];
    qr.addData(base + '#/checkin/' + ev.id + '?c=' + ev.code);
    qr.make();
    el.innerHTML = qr.createSvgTag({ cellSize: 5, margin: 0 });
    const svg = el.querySelector('svg');
    if (svg) { svg.setAttribute('width', '190'); svg.setAttribute('height', '190'); }
  } catch (e) { el.textContent = 'QR'; }
}

function drawMemberQR() {
  const el = document.getElementById('memQr');
  const m = me();
  if (!el || !m || typeof qrcode !== 'function') return;
  try {
    const base = location.origin + location.pathname;
    const qr = qrcode(0, 'M');
    qr.addData(base + '?c=' + encodeURIComponent(m.code || ''));
    qr.make();
    el.innerHTML = qr.createSvgTag({ cellSize: 5, margin: 0 });
    const svg = el.querySelector('svg');
    if (svg) { svg.setAttribute('width', '190'); svg.setAttribute('height', '190'); }
  } catch (e) { el.textContent = 'QR'; }
}

/* ===== actions ===== */
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const act = t.dataset.act;
  const id = t.dataset.id;

  if (act === 'pick-role') { pickRole = t.dataset.role; render(); return; }
  if (act === 'login') {
    const code = ($('#lgCode').value || '').trim().toUpperCase().replace(/\s/g, '');
    const ph = ($('#lgPhone').value || '').replace(/\D/g, '');
    const found = memberByCode(code);
    if (!found || found.phone.replace(/\D/g, '') !== ph) {
      toast('الكود أو رقم الموبايل مش مطابق لسجل العضو');
      return;
    }
    S.me = found.id;
    S.role = roleFromMember(found);
    saveState(); loggedIn = true;
    location.hash = '#/home';
    render(); return;
  }
  if (act === 'quick') {
    S.role = t.dataset.role; saveState(); loggedIn = true;
    location.hash = S.role === 'volunteer' ? '#/home' : '#/team';
    render(); return;
  }
  if (act === 'logout') { loggedIn = false; location.hash = ''; render(); return; }
  if (act === 'reset') { resetState(); return; }
  if (act === 'role') {
    S.role = t.dataset.role; saveState();
    location.hash = S.role === 'volunteer' ? '#/home' : '#/team';
    render();
    toast('بقيت شايف الصفحة كـ ' + ROLE_LABEL[S.role]);
    return;
  }
  if (act === 'filter') { evFilter = t.dataset.v; render(); return; }
  if (act === 'print') { window.print(); return; }

  if (act === 'join') {
    const ev = evById(id);
    if (spotsLeft(ev) === 0) { toast('الفعالية كاملة — هنتواصل معاك لو فضى مكان'); return; }
    ev.registered = ev.registered || [];
    ev.registered.push(S.me); saveState(); render();
    toast('تم تسجيلك في ' + ev.title); return;
  }
  if (act === 'cancel') {
    const ev = evById(id);
    ev.registered = (ev.registered || []).filter(x => x !== S.me); saveState(); render();
    toast('تم إلغاء التسجيل'); return;
  }
  if (act === 'attend') {
    const ev = evById(id);
    ev.attended = ev.attended || [];
    if (!ev.attended.includes(S.me)) ev.attended.push(S.me);
    if (ev.status === 'منتهي') ev.status = 'قادم';
    saveState(); render();
    toast('حضورك اتسجل — ' + ev.hours + ' ساعات اتضافت'); return;
  }
  if (act === 'attend-code') {
    const ev = evById(t.dataset.ev);
    const m = memberByCode($('#attCode').value);
    if (!m) { toast('مفيش عضو بالكود ده'); return; }
    ev.attended = ev.attended || [];
    if (ev.attended.includes(m.id)) { toast(m.name + ' حضوره مسجل بالفعل'); return; }
    ev.attended.push(m.id); saveState(); render();
    toast('تم تسجيل حضور ' + m.name + ' — ' + ev.hours + ' ساعات');
    return;
  }
  if (act === 'attend-manual') {
    const ev = evById(t.dataset.ev);
    ev.attended = ev.attended || [];
    if (!ev.attended.includes(id)) ev.attended.push(id);
    saveState(); render(); toast('تم تسجيل الحضور'); return;
  }
  if (act === 'unattend') {
    const ev = evById(t.dataset.ev);
    ev.attended = (ev.attended || []).filter(x => x !== id);
    saveState(); render(); toast('تم إلغاء الحضور'); return;
  }
  if (act === 'save-profile') {
    const m = me();
    $$('[data-f]').forEach(el => { if (el.value) m[el.dataset.f] = el.value; });
    saveState(); render(); toast('تم حفظ بياناتك'); return;
  }
  if (act === 'approve') {
    const r = S.requests.find(x => x.id === id);
    const num = 1100 + S.members.length;
    S.members.push({ id: 'E7-' + num, name: r.name, phone: r.phone, email: r.email, committee: r.committee, role: 'متطوع', joined: new Date().toISOString().slice(0, 10), status: 'نشط',
      code: String(Math.floor(100000 + Math.random() * 900000)) });
    S.requests = S.requests.filter(x => x.id !== id);
    saveState(); render(); toast('تم اعتماد ' + r.name + ' كعضو — رقم عضويته E7-' + num); return;
  }
  if (act === 'reject') {
    const r = S.requests.find(x => x.id === id);
    S.requests = S.requests.filter(x => x.id !== id);
    saveState(); render(); toast('تم رفض طلب ' + r.name); return;
  }
  if (act === 'create-event') {
    const title = $('#evTitle').value.trim();
    if (!title) { toast('اكتب اسم الفعالية الأول'); return; }
    const date = $('#evDate').value || '2027-01-16T07:00';
    S.events.push({
      id: 'EV-' + (200 + S.events.length), title, type: $('#evType').value, committee: $('#evCom').value,
      date, place: $('#evPlace').value || 'مكان التجمع', capacity: +$('#evCap').value || 30,
      hours: +$('#evHours').value || 6, status: 'قادم', code: $('#evCode').value || '1234',
      desc: '', registered: []
    });
    saveState(); render(); toast('الفعالية اتضافت وظهرت للمتطوعين'); return;
  }
  if (act === 'create-ann') {
    const title = $('#anTitle').value.trim(), body = $('#anBody').value.trim();
    if (!title || !body) { toast('اكتب العنوان والنص'); return; }
    S.announcements.unshift({
      id: 'AN-' + Date.now(), title, body, committee: $('#anCom').value,
      date: new Date().toISOString(), pinned: $('#anPin').value === '1', audience: 'الكل'
    });
    saveState(); render(); toast('الإعلان اتنشر لكل الأعضاء'); return;
  }
});

window.addEventListener('hashchange', () => { render(); if (loggedIn) window.scrollTo(0, 0); });

/* boot */
(function boot() {
  const params = new URLSearchParams(location.search);
  const code = (params.get('c') || '').trim().toUpperCase().replace(/\s/g, '');
  const ph = (params.get('p') || '').replace(/\D/g, '');
  if (code) {
    const m = memberByCode(code);
    if (m && (!ph || m.phone.replace(/\D/g, '') === ph)) {
      S.me = m.id; S.role = roleFromMember(m); saveState(); loggedIn = true;
    }
  }
  if (params.get('auto')) { S.role = params.get('auto'); loggedIn = true; }
  render();
})();
