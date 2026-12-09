/* ===== شاشات المتطوع ===== */
let evFilter = 'all';

function vHome() {
  const m = me();
  const nx = upcoming()[0];
  const h = myHours();
  const tier = nextTier(h);
  const anns = S.announcements.slice().sort((a, b) => d(b.date) - d(a.date)).slice(0, 2);
  return `
  <div class="brandhead"><div class="mark"></div><div class="bt">
    <p class="nm">فريق احلم للأعمال الخيرية</p>
    <p class="sl">«${esc(E7_SLOGAN)}»</p></div></div>
  <p class="ayah-in">${esc(E7_AYAH.text)}<span>${esc(E7_AYAH.ref)}</span></p>
  <div class="page-head">
    <h1>أهلاً ${esc(m.name.split(' ')[0])}</h1>
    <p>${fullDate(new Date().toISOString())} — عندك ${upcoming().filter(e => isRegistered(e, S.me)).length} فعاليات مسجل فيها</p>
  </div>
  ${nx ? `<div class="hero-ev">
    <div class="lab">أقرب فعالية ليك</div>
    <h2>${esc(nx.title)}</h2>
    <div class="meta">
      <span>${icon('calendar')}${fullDate(nx.date)}</span>
      <span>${icon('pin')}${esc(nx.place)}</span>
      <span>${icon('award')}${nx.hours} ساعات</span>
    </div>
    <div class="foot">
      <span class="tiny" style="opacity:.9">${spotsLeft(nx)} أماكن فاضلة من ${nx.capacity}</span>
      <div class="row" style="gap:8px">
        <a class="btn" href="#/event/${nx.id}">${isRegistered(nx, S.me) ? 'إنت مسجل ✓' : 'اعرف التفاصيل'}</a>
      </div>
    </div>
  </div>` : ''}

  <div class="kpis mt16">
    ${kpi('ساعاتي التطوعية', h, `فاضل ${tier - h} ساعة على شهادة ${tier}`, 'clock')}
    ${kpi('فعاليات حضرتها', eventsCount(S.me), 'من أول ما انضميت', 'calendar')}
    ${kpi('شهادات جاهزة', h >= 25 ? 1 : 0, h >= 25 ? 'شهادة ٢٥ ساعة' : 'تظهر عند ٢٥ ساعة', 'award')}
    ${kpi('ترتيبك في الفريق', '#' + (S.members.map(x => ({ id: x.id, h: hoursOf(x.id) })).sort((a, b) => b.h - a.h).findIndex(x => x.id === S.me) + 1), 'بحسب الساعات', 'chart')}
  </div>

  <div class="sect-title"><h2>فعاليات جاية</h2><a href="#/events">شوف الكل</a></div>
  ${upcoming().slice(1, 4).map(eventCard).join('') || emptyState('مفيش فعاليات جاية دلوقتي')}

  <div class="sect-title"><h2>آخر الإعلانات</h2><a href="#/announcements">شوف الكل</a></div>
  ${anns.map(a => `<div class="ann ${a.pinned ? 'pin' : ''}">
      <h3>${a.pinned ? icon('pin') : ''}${esc(a.title)}</h3>
      <p>${esc(a.body)}</p>
      <div class="foot">${committeeChip(a.committee)}<span>${relTime(a.date)}</span></div>
    </div>`).join('')}`;
}

function vEvents() {
  const types = ['all', 'قافلة', 'مائدة', 'زيارة', 'حملة', 'ورشة'];
  const list = upcoming().filter(e => evFilter === 'all' || e.type === evFilter);
  return `
  <div class="page-head"><h1>الفرص والفعاليات</h1><p>سجل في اللي يناسبك، والساعات بتتحسبلك أوتوماتيك بعد الحضور.</p></div>
  <div class="row scroll-r mb16">${types.map(t => `<span class="chip click ${evFilter === t ? 'on' : ''}" data-act="filter" data-v="${t}">${t === 'all' ? 'الكل' : t}</span>`).join('')}</div>
  ${list.map(eventCard).join('') || emptyState('مفيش فعاليات في القسم ده')}`;
}

function vEvent(id) {
  const ev = evById(id);
  if (!ev) return emptyState('الفعالية مش موجودة');
  const reg = isRegistered(ev, S.me);
  const left = spotsLeft(ev);
  const people = (ev.registered || []).map(memberById).filter(Boolean);
  return `
  <a href="#/events" class="row small mb16" style="color:var(--brand);font-weight:700">${icon('arrow')} رجوع للفعاليات</a>
  <div class="card">
    <div class="row" style="gap:10px;flex-wrap:wrap"><h1 style="font-size:22px">${esc(ev.title)}</h1>${committeeChip(ev.committee)}</div>
    <div class="meta row wrap-r mt12 small muted" style="gap:16px">
      <span class="row" style="gap:6px">${icon('calendar')}${fullDate(ev.date)}</span>
      <span class="row" style="gap:6px">${icon('pin')}${esc(ev.place)}</span>
      <span class="row" style="gap:6px">${icon('award')}${ev.hours} ساعات تطوعية</span>
    </div>
    <p class="mt16" style="font-size:14.5px;color:var(--ink-2)">${esc(ev.desc || 'التفاصيل هتنزل قبل الفعالية.')}</p>
    <div class="mt16">
      <div class="spread small"><b>${(ev.registered || []).length} من ${ev.capacity} متطوع</b><span class="muted">فاضل ${left} أماكن</span></div>
      <div class="bar ${left <= 5 ? 'warn' : ''}" style="height:8px"><i style="width:${Math.round((ev.registered || []).length / ev.capacity * 100)}%"></i></div>
    </div>
    <div class="row mt24" style="gap:10px;flex-wrap:wrap">
      ${reg
        ? `<button class="btn ghost" data-act="cancel" data-id="${ev.id}">إلغاء التسجيل</button>
           <a class="btn soft" href="#/checkin/${ev.id}">${icon('qr')} افتح كود الحضور</a>`
        : `<button class="btn" data-act="join" data-id="${ev.id}" ${left === 0 ? 'disabled' : ''}>${left === 0 ? 'القائمة كاملة' : 'سجل في الفعالية'}</button>`}
      <a class="btn soft" href="#/events">فعاليات تانية</a>
    </div>
  </div>
  <div class="card mt16">
    <h3 style="font-size:15px" class="mb12">المسجلين (${people.length})</h3>
    <div class="row wrap-r" style="gap:8px">
      ${people.map(p => `<span class="chip">${esc(p.name)}</span>`).join('') || '<span class="muted small">لسه محدش سجل</span>'}
    </div>
  </div>`;
}

function vHours() {
  const h = myHours(), tier = nextTier(h), pct = Math.min(100, Math.round(h / tier * 100));
  const attended = S.events.filter(e => (e.attended || []).includes(S.me)).sort((a, b) => d(b.date) - d(a.date));
  return `
  <div class="page-head"><h1>ساعاتي وإنجيلي</h1><p>كل ساعة بتتسجل بحضورك، والشهادة بتتطلع لوحدها.</p></div>
  <div class="card progress-card">
    <div class="ring" style="--p:${pct}"><div><b>${h}</b><span>ساعة</span></div></div>
    <div class="grow">
      <h3 style="font-size:17px">فاضل ${tier - h} ساعة على شهادة ${tier} ساعة</h3>
      <p class="small muted mt8">${attended.length} فعالية — ${committee(me().committee).name}</p>
      <div class="row mt16" style="gap:8px;flex-wrap:wrap">
        <a class="btn" href="#/certificate/${S.me}">${icon('award')} حمّل الشهادة PDF</a>
        <a class="btn soft" href="#/events">سجل في فعالية</a>
      </div>
    </div>
  </div>
  <div class="sect-title"><h2>سجل الحضور</h2></div>
  <div class="card">
    <div class="tl">
      ${attended.map(e => `<div class="item">
        <h4>${esc(e.title)}</h4>
        <div class="meta">${shortDate(e.date)} · ${esc(e.place)}</div>
        <span class="badge b-green mt8">+${e.hours} ساعات</span>
      </div>`).join('') || emptyState('لسه محضرش فعاليات')}
    </div>
  </div>`;
}

function vCertificate(memberId) {
  const m = memberById(memberId) || me();
  const h = hoursOf(m.id), cnt = eventsCount(m.id);
  return `
  <div class="row no-print spread mb16">
    <a href="#/hours" class="row small" style="color:var(--brand);font-weight:700">${icon('arrow')} رجوع</a>
    <button class="btn" data-act="print">${icon('print')} طباعة / حفظ PDF</button>
  </div>
  <div class="cert">
    <div class="cert-in">
      <div class="eyebrow">فريق احلم للأعمال الخيرية</div>
      <h2>شهادة شكر وتقدير</h2>
      <p class="small muted">تُمنح هذه الشهادة إلى</p>
      <div class="name">${esc(m.name)}</div>
      <p class="body-txt">تقديرًا لمجهوده التطوعي في أنشطة الفريق، وإتمامه <b>${h} ساعة</b> تطوعية
      في <b>${cnt} ${cnt >= 3 ? 'فعاليات' : 'فعالية'}</b> من بينها القوافل والموائد وزيارات الأيتام، خلال الفترة من يناير 2026 حتى ديسمبر 2026.</p>
      <div class="stats">
        <div><b>${h}</b><span>ساعة تطوعية</span></div>
        <div><b>${cnt}</b><span>فعالية</span></div>
        <div><b>${esc(committee(m.committee).name)}</b><span>اللجنة</span></div>
      </div>
      <div class="signs">
        <div>رئيس الفريق</div>
        <div>لجنة الموارد البشرية</div>
      </div>
      <div class="seal">ختم<br>الفريق</div>
    </div>
  </div>
  <p class="small muted center mt16 no-print">الشهادة بتطلع باسم العضو ورقم عضويته: ${esc(m.id)} — تحفظها PDF من نافذة الطباعة.</p>`;
}

function vAnnouncements() {
  const list = S.announcements.slice().sort((a, b) => (b.pinned - a.pinned) || (d(b.date) - d(a.date)));
  return `
  <div class="page-head"><h1>الإعلانات</h1><p>كل جديد من لجان الفريق.</p></div>
  ${list.map(a => `<div class="ann ${a.pinned ? 'pin' : ''}">
      <h3>${a.pinned ? icon('pin') : ''}${esc(a.title)}</h3>
      <p>${esc(a.body)}</p>
      <div class="foot">${committeeChip(a.committee)}<span>${relTime(a.date)}</span><span class="badge b-grey">${esc(a.audience || 'الكل')}</span></div>
    </div>`).join('')}`;
}

function vProfile() {
  const m = me();
  return `
  <div class="page-head"><h1>ملفي</h1><p>بياناتك بتظهر للفريق بس، والحالات المرضية ليها صلاحيات منفصلة.</p></div>
  <div class="card">
    <div class="row mb16">${avatar(m, 'lg')}<div><h3 style="font-size:16px">${esc(m.name)}</h3>
      <p class="small muted">رقم العضوية ${esc(m.id)} · ${esc(m.role)}</p></div></div>
    <div class="grid2">
      <div class="field"><label>الاسم</label><input value="${esc(m.name)}" data-f="name"></div>
      <div class="field"><label>رقم الموبايل (واتساب)</label><input value="${esc(m.phone)}" data-f="phone" dir="ltr"></div>
      <div class="field"><label>الإيميل</label><input value="${esc(m.email)}" data-f="email" dir="ltr"></div>
      <div class="field"><label>اللجنة</label><select data-f="committee">
        ${E7_COMMITTEES.map(c => `<option value="${c.id}" ${m.committee === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
      </select></div>
      <div class="field"><label>المنطقة</label><input value="شبرا الخيمة" data-f="area"></div>
      <div class="field"><label>مقاس التيشيرت</label><select data-f="size"><option>M</option><option selected>L</option><option>XL</option><option>XXL</option></select></div>
      <div class="field"><label>رقم للطوارئ</label><input value="0100 000 0001" dir="ltr"></div>
      <div class="field"><label>تاريخ الانضمام</label><input value="${shortDate(m.joined)}" disabled></div>
    </div>
    <button class="btn mt8" data-act="save-profile">حفظ التعديلات</button>
  </div>
  <div class="card mt16">
    <h3 style="font-size:15px" class="mb8">صلاحياتك</h3>
    <div class="row wrap-r" style="gap:8px">
      <span class="badge b-green">${esc(ROLE_LABEL[S.role])}</span>
      <span class="badge b-grey">${esc(committee(m.committee).name)}</span>
      ${canSeeCases() ? '<span class="badge b-amber">يشوف بيانات الحالات</span>' : '<span class="badge b-grey">مش بيشوف بيانات الحالات</span>'}
      ${isHR() ? '<span class="badge b-blue">يعتمد الأعضاء الجدد</span>' : ''}
    </div>
  </div>
  <div class="card mt16">
    <h3 style="font-size:15px" class="mb8">كودك الشخصي</h3>
    <div class="row" style="gap:18px;flex-wrap:wrap">
      <div class="qrbox" id="memQr"></div>
      <div style="flex:1;min-width:180px">
        <p class="small muted">بالكود ده بتدخل، وبتسجل حضورك في الفعاليات. الكارت فيه نفس الكود كـQR — متبعتوش لحد.</p>
        <div class="code-big mt8">${esc(m.code || '—')}</div>
      </div>
    </div>
  </div>`;
}

function vCheckin(id) {
  const ev = evById(id);
  if (!ev) return emptyState('الكود مش صحيح');
  const reg = isRegistered(ev, S.me);
  const done = (ev.attended || []).includes(S.me);
  return `
  <div class="card center" style="max-width:460px;margin:0 auto">
    <div style="width:56px;height:56px;border-radius:50%;background:${done ? 'var(--brand-soft)' : 'var(--accent-soft)'};display:grid;place-items:center;margin:0 auto 12px;color:${done ? 'var(--brand-2)' : '#8a5a10'}">
      ${icon(done ? 'check' : 'qr')}
    </div>
    <h2 style="font-size:19px">${esc(ev.title)}</h2>
    <p class="small muted mt8">${fullDate(ev.date)}</p>
    ${done ? `<p class="mt16 badge b-green">حضورك مسجل — ${ev.hours} ساعات اتضافت لساعاتك</p>`
      : reg ? `<p class="mt16 small">إنت مسجل في الفعالية. اضغط تحت لتسجيل حضورك بكود الفعالية.</p>
          <button class="btn mt16" data-act="attend" data-id="${ev.id}">سجل حضوري</button>`
      : `<p class="mt16 small muted">إنت مش مسجل في الفعالية دي.</p><a class="btn mt16" href="#/event/${ev.id}">سجل الأول</a>`}
  </div>`;
}
