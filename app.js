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

function renderLogin() {
  document.getElementById('root').innerHTML = `
  <div class="login">
    <div class="login-brand">
      <div class="logo">اح</div>
      <h1>فريق احلم</h1>
      <p>مكان واحد للأعضاء: الفعاليات والتسجيل، الحضور بالكود، الساعات والشهادات، وإدارة الفريق.</p>
      <ul>
        <li>${icon('calendar')}<span>سجل في القوافل والموائد والزيارات من موبايلك</span></li>
        <li>${icon('qr')}<span>حضور بالكود الشخصي أو الـQR والساعات بتتحسب لوحدها</span></li>
        <li>${icon('award')}<span>شهادة تطوع جاهزة PDF في أي وقت</span></li>
        <li>${icon('shield')}<span>بيانات الحالات محمية — للجنة المساعدات والرئيس بس</span></li>
      </ul>
    </div>
    <div class="login-form-wrap">
      <div class="login-card">
        <h2>تسجيل الدخول</h2>
        <p class="small muted mt8">كل عضو له كود شخصي خاص بيه، والدخول بالكود + رقم موبايله.</p>
        <div class="field mt16"><label>الكود الشخصي</label><input id="lgCode" placeholder="E7-1042" dir="ltr" value="E7-1042"></div>
        <div class="field"><label>رقم الموبايل</label><input id="lgPhone" placeholder="0100 000 0000" dir="ltr" value="0100 000 0000"></div>
        <button class="btn block" data-act="login">دخول</button>
        <div class="demo-box">
          <div class="lab">نسخة تجريبية — بيانات وهمية</div>
          <div class="small">كود <code>E7-1042</code> · موبايل <code>0100 000 0000</code> (مسؤول)</div>
          <div class="demo-quick">
            <button data-act="quick" data-role="volunteer">متطوع</button>
            <button data-act="quick" data-role="member">عضو فريق</button>
            <button data-act="quick" data-role="owner">مسؤول</button>
          </div>
        </div>
      </div>
    </div>
  </div>`;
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
        <span class="tiny">شوف التطبيق كـ:</span>
        <button class="${S.role === 'volunteer' ? 'on' : ''}" data-act="role" data-role="volunteer">متطوع</button>
        <button class="${S.role === 'member' ? 'on' : ''}" data-act="role" data-role="member">عضو فريق</button>
        <button class="${S.role === 'hr' ? 'on' : ''}" data-act="role" data-role="hr">الموارد البشرية</button>
        <button class="${S.role === 'owner' ? 'on' : ''}" data-act="role" data-role="owner">المسؤول</button>
        <button data-act="reset">رجّع</button>
      </div>
    </div>
    <div class="topbar"><div class="topbar-in">
      <div class="brand"><div class="logo">اح</div>
        <div><div class="brand-name">فريق احلم</div><div class="brand-sub">تطبيق الأعضاء</div></div></div>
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

/* ===== actions ===== */
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-act]');
  if (!t) return;
  const act = t.dataset.act;
  const id = t.dataset.id;

  if (act === 'login') {
    const idv = ($('#lgId').value || '').trim().toUpperCase();
    const ph = ($('#lgPhone').value || '').replace(/\D/g, '');
    const em = ($('#lgEmail').value || '').trim().toLowerCase();
    const found = S.members.find(m => m.id.toUpperCase() === idv &&
      (m.phone.replace(/\D/g, '') === ph || m.email.toLowerCase() === em));
    if (!found) { toast('البيانات مش مطابقة لسجل العضو — راجع رقم العضوية والموبايل'); return; }
    S.me = found.id;
    S.role = found.role === 'متطوع' ? 'volunteer' : 'member';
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
    toast('بقيت شايف التطبيق كـ ' + ROLE_LABEL[S.role]);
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
    S.members.push({ id: 'E7-' + num, name: r.name, phone: r.phone, email: r.email, committee: r.committee, role: 'متطوع', joined: new Date().toISOString().slice(0, 10), status: 'نشط' });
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
  const c = (params.get('c') || '').trim().toUpperCase();
  const ph = (params.get('p') || '').replace(/\D/g, '');
  if (c && ph) {
    const f = memberByCode(c);
    if (f && f.phone.replace(/\D/g, '') === ph) { S.me = f.id; S.role = roleFromMember(f); loggedIn = true; saveState(); }
  }
  if (!loggedIn && params.get('auto')) { S.role = params.get('auto'); loggedIn = true; }
  render();
})();
