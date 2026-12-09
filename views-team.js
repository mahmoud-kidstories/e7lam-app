/* ===== شاشات الفريق ===== */
let memQuery = '', memFilter = 'all', attEvent = null;

function tDash() {
  const active = S.members.filter(m => m.status === 'نشط').length;
  const up = upcoming().length;
  const monthAtt = S.monthly[S.monthly.length - 1];
  const totalHours = S.members.reduce((s, m) => s + hoursOf(m.id), 0);
  const maxA = Math.max(...S.monthly.map(x => x.attended));
  const byCommittee = E7_COMMITTEES.map(c => ({
    ...c, n: S.members.filter(m => m.committee === c.id).length
  })).sort((a, b) => b.n - a.n);
  const maxN = Math.max(...byCommittee.map(c => c.n));
  return `
  <p class="ayah-in">${esc(E7_AYAH.text)}<span>${esc(E7_AYAH.ref)}</span></p>
  <div class="page-head"><h1>لوحة الفريق</h1><p>نظرة سريعة على الأعضاء والفعاليات والحضور.</p></div>
  <div class="kpis">
    ${kpi('أعضاء الفريق', S.members.length, `${active} نشط`, 'users')}
    ${kpi('فعاليات قادمة', up, 'مسجل فيها ' + upcoming().reduce((s, e) => s + (e.registered || []).length, 0) + ' متطوع', 'calendar')}
    ${kpi('حضور ديسمبر', monthAtt.attended, `في ${monthAtt.events} فعاليات`, 'check')}
    ${kpi('إجمالي الساعات', totalHours, 'لكل الأعضاء', 'clock')}
  </div>

  <div class="grid2 mt16" style="gap:16px">
    <div class="card">
      <div class="spread mb16"><h3 style="font-size:15px">الحضور آخر ٦ شهور</h3><span class="badge b-green">ساعة تطوع</span></div>
      <div class="row" style="align-items:flex-end;gap:10px;height:150px">
        ${S.monthly.map(x => `<div class="grow center">
          <div style="font-size:11px;font-weight:700;color:var(--brand-2)">${x.attended}</div>
          <div style="height:${Math.round(x.attended / maxA * 100)}px;background:linear-gradient(180deg,var(--brand-3),var(--brand));border-radius:8px 8px 4px 4px;margin:4px 0"></div>
          <div class="tiny muted">${x.m}</div></div>`).join('')}
      </div>
    </div>
    <div class="card">
      <h3 style="font-size:15px" class="mb12">توزيع الأعضاء على اللجان</h3>
      ${byCommittee.map(c => `<div class="mb12">
        <div class="spread tiny" style="margin-bottom:4px"><b>${esc(c.name)}</b><span class="muted">${c.n} عضو</span></div>
        <div class="bar" style="margin:0"><i style="width:${Math.round(c.n / maxN * 100)}%;background:${c.color}"></i></div>
      </div>`).join('')}
    </div>
  </div>

  ${isHR() && S.requests.length ? `<div class="sect-title"><h2>طلبات انضمام محتاجة قرارك</h2><a href="#/team/requests">شوف الكل</a></div>
    <div class="card"><div class="spread" style="flex-wrap:wrap;gap:14px">
      <div class="row" style="gap:12px;flex:1;min-width:220px">
        <div style="width:42px;height:42px;border-radius:13px;background:var(--brand-soft);color:var(--brand-2);display:grid;place-items:center;flex:0 0 42px">${icon('users')}</div>
        <div><b>${S.requests.length} طلبات جديدة</b>
          <div class="tiny muted">${S.requests.map(r => esc(r.name)).join(' · ')}</div></div>
      </div>
      <a class="btn sm" href="#/team/requests">راجعها</a>
    </div></div>` : ''}

  <div class="sect-title"><h2>آخر حركة على الفريق</h2></div>
  <div class="card">
    ${S.events.filter(e => e.status === 'منتهي').slice(0, 4).map(e => `<div class="list-tile">
      <div class="ico" style="width:34px;height:34px;border-radius:11px;background:var(--brand-soft);color:var(--brand-2);display:grid;place-items:center">${icon('check')}</div>
      <div class="grow"><b class="small">${esc(e.title)}</b><div class="tiny muted">${(e.attended || []).length} حضروا · ${(e.attended || []).length * e.hours} ساعة</div></div>
      <span class="tiny muted">${shortDate(e.date)}</span>
    </div>`).join('')}
  </div>`;
}

function tMembers() {
  let list = S.members.slice();
  if (memQuery) list = list.filter(m => (m.name + m.id + m.phone).includes(memQuery));
  if (memFilter !== 'all') list = list.filter(m => m.committee === memFilter);
  return `
  <div class="page-head"><h1>الأعضاء واللجان</h1><p>${S.members.length} عضو على النظام · ${S.members.filter(m => m.status === 'نشط').length} نشط</p></div>
  <div class="row mb16" style="gap:10px;flex-wrap:wrap">
    <div class="row" style="flex:1;min-width:220px;background:#fff;border:1.5px solid var(--line);border-radius:12px;padding:0 12px">
      ${icon('search')}<input id="memSearch" placeholder="ابحث بالاسم أو رقم العضوية أو الموبايل" value="${esc(memQuery)}"
        style="border:0;background:transparent;padding:11px 4px;outline:none;flex:1">
    </div>
    <select id="memCommittee" style="padding:11px 14px;border-radius:12px;border:1.5px solid var(--line);background:#fff">
      <option value="all">كل اللجان</option>
      ${E7_COMMITTEES.map(c => `<option value="${c.id}" ${memFilter === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
    </select>
  </div>
  <div class="tbl-wrap">
    <table class="t-mem">
      <thead><tr><th>العضو</th><th>رقم العضوية</th><th>اللجنة</th><th>الدور</th><th>الساعات</th><th>الحالة</th><th></th></tr></thead>
      <tbody>
      ${list.map(m => `<tr>
        <td><div class="who">${avatar(m)}<div><b>${esc(m.name)}</b><div class="tiny muted" dir="ltr">${esc(m.phone)}</div></div></div></td>
        <td class="small" dir="ltr">${esc(m.id)}</td>
        <td>${committeeChip(m.committee)}</td>
        <td class="small">${esc(m.role)}</td>
        <td><b>${hoursOf(m.id)}</b> <span class="tiny muted">ساعة</span></td>
        <td><span class="badge ${m.status === 'نشط' ? 'b-green' : 'b-grey'}">${esc(m.status)}</span></td>
        <td><a class="btn sm soft" href="#/certificate/${m.id}">شهادة</a></td>
      </tr>`).join('')}
      </tbody>
    </table>
  </div>
  ${isHR() ? `<p class="small muted mt12">${icon('shield')} تغيير الأدوار واعتماد الأعضاء متاح للموارد البشرية والمسؤول بس.</p>` : ''}`;
}

function tRequests() {
  if (!isHR()) return `<div class="card">${emptyState('اعتماد الأعضاء الجدد مسؤولية لجنة الموارد البشرية والمسؤول.', 'shield')}</div>`;
  return `
  <div class="page-head"><h1>طلبات الانضمام</h1><p>${S.requests.length} طلب مستني قرار · الموافقة بتضيف العضو على النظام بصلاحية متطوع.</p></div>
  ${S.requests.map(r => `<div class="req">
    <div class="spread" style="align-items:flex-start">
      <div class="row">${avatar({ name: r.name })}
        <div><b>${esc(r.name)}</b>
          <div class="tiny muted" dir="ltr">${esc(r.phone)} · ${esc(r.email)}</div>
          <div class="tiny muted">${esc(r.area)} · ${relTime(r.date)}</div>
        </div>
      </div>
      ${committeeChip(r.committee)}
    </div>
    <p class="small mt12" style="color:var(--ink-2)">${esc(r.note)}</p>
    <div class="acts">
      <button class="btn sm" data-act="approve" data-id="${r.id}">${icon('check')} موافقة</button>
      <button class="btn sm danger" data-act="reject" data-id="${r.id}">${icon('x')} رفض</button>
      <a class="btn sm soft" href="#/team/members">دليل الأعضاء</a>
    </div>
  </div>`).join('') || emptyState('مفيش طلبات جديدة')}`;
}

function tEvents() {
  return `
  <div class="page-head"><h1>إدارة الفعاليات</h1><p>الفعالية اللي تضيفها بتظهر للمتطوعين فورًا في قائمة الفرص.</p></div>
  <div class="card mb16">
    <h3 style="font-size:15px" class="mb12">${icon('plus')} فعالية جديدة</h3>
    <div class="grid2">
      <div class="field"><label>اسم الفعالية</label><input id="evTitle" placeholder="مثال: قافلة قرية ديروط"></div>
      <div class="field"><label>النوع</label><select id="evType"><option>قافلة</option><option>مائدة</option><option>زيارة</option><option>حملة</option><option>ورشة</option></select></div>
      <div class="field"><label>اللجنة المسؤولة</label><select id="evCom">${E7_COMMITTEES.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}</select></div>
      <div class="field"><label>التاريخ والوقت</label><input id="evDate" type="datetime-local" value="2027-01-16T07:00"></div>
      <div class="field"><label>المكان</label><input id="evPlace" placeholder="مكان التجمع"></div>
      <div class="field"><label>عدد المتطوعين</label><input id="evCap" type="number" value="30" min="1"></div>
      <div class="field"><label>عدد الساعات</label><input id="evHours" type="number" value="6" min="1"></div>
      <div class="field"><label>كود الحضور (QR)</label><input id="evCode" value="${Math.floor(1000 + Math.random() * 8999)}" dir="ltr"></div>
    </div>
    <button class="btn" data-act="create-event">${icon('plus')} أضف الفعالية</button>
  </div>
  <div class="tbl-wrap">
    <table class="t-ev">
      <thead><tr><th>الفعالية</th><th>التاريخ</th><th>اللجنة</th><th>المسجلين</th><th>الحضور</th><th>الحالة</th><th></th></tr></thead>
      <tbody>${S.events.slice().sort((a, b) => d(b.date) - d(a.date)).map(e => `<tr>
        <td><b>${esc(e.title)}</b><div class="tiny muted">${esc(e.type)} · ${e.hours} ساعات</div></td>
        <td class="small">${shortDate(e.date)}</td>
        <td>${committeeChip(e.committee)}</td>
        <td class="small">${(e.registered || []).length} / ${e.capacity}</td>
        <td class="small">${(e.attended || []).length}</td>
        <td><span class="badge ${e.status === 'قادم' ? 'b-green' : 'b-grey'}">${esc(e.status)}</span></td>
        <td>${e.status === 'قادم' ? `<a class="btn sm soft" href="#/team/attendance?ev=${e.id}">${icon('qr')} الحضور</a>` : ''}</td>
      </tr>`).join('')}</tbody>
    </table>
  </div>`;
}

function tAttendance() {
  const ups = upcoming();
  const ev = evById(attEvent) || ups[0];
  if (!ev) return emptyState('مفيش فعاليات قادمة');
  const regs = (ev.registered || []).map(memberById).filter(Boolean);
  const attended = ev.attended || [];
  return `
  <div class="page-head"><h1>الحضور بالـQR</h1><p>المتطوع يفتح الكود من موبايله، أو الفريق يسجل الحضور يدوي من القائمة.</p></div>
  <div class="row mb16" style="gap:10px;flex-wrap:wrap">
    <select id="attSel" style="padding:11px 14px;border-radius:12px;border:1.5px solid var(--line);background:#fff;flex:1;min-width:240px">
      ${ups.map(e => `<option value="${e.id}" ${e.id === ev.id ? 'selected' : ''}>${esc(e.title)} — ${shortDate(e.date)}</option>`).join('')}
    </select>
    <a class="btn soft" href="#/checkin/${ev.id}">${icon('qr')} افتح شاشة المتطوع (محاكاة المسح)</a>
  </div>
  <div class="grid2" style="gap:16px">
    <div class="card center">
      <p class="small muted mb12">كود حضور الفعالية</p>
      <div class="qrbox" id="qrTarget"></div>
      <div class="code-big mt16">${esc(ev.code)}</div>
      <p class="tiny muted mt8">أو افتح الرابط: <span dir="ltr">#/checkin/${ev.id}</span></p>
      <hr style="border:0;border-top:1px solid var(--line);margin:16px 0">
      <p class="small muted mb8">تسجيل حضور بكود العضو</p>
      <div class="row" style="gap:8px">
        <input id="attCode" placeholder="482913" dir="ltr" inputmode="numeric" style="flex:1;padding:10px 12px;border:1.5px solid var(--line);border-radius:12px;background:#fff">
        <button class="btn sm" data-act="attend-code" data-ev="${ev.id}">سجّل</button>
      </div>
    </div>
    <div class="card">
      <div class="spread mb12"><h3 style="font-size:15px">المسجلين (${regs.length})</h3>
        <span class="badge b-green">${attended.length} حاضر</span></div>
      ${regs.map(m => `<div class="list-tile">
        ${avatar(m)}
        <div class="grow"><b class="small">${esc(m.name)}</b><div class="tiny muted">${esc(m.id)}</div></div>
        ${attended.includes(m.id)
          ? `<button class="btn sm ghost" data-act="unattend" data-ev="${ev.id}" data-id="${m.id}">${icon('check')} حاضر</button>`
          : `<button class="btn sm soft" data-act="attend-manual" data-ev="${ev.id}" data-id="${m.id}">سجل حضور</button>`}
      </div>`).join('') || emptyState('مفيش مسجلين لسه')}
    </div>
  </div>`;
}

function tHours() {
  const rows = S.members.map(m => ({ m, h: hoursOf(m.id), c: eventsCount(m.id) })).sort((a, b) => b.h - a.h);
  return `
  <div class="page-head"><h1>الساعات والشهادات</h1><p>الساعات بتتحسب من الحضور المسجل، والشهادة بتتطلع لأي عضو في ثانية.</p></div>
  <div class="kpis mb16">
    ${kpi('إجمالي الساعات', rows.reduce((s, r) => s + r.h, 0), 'لكل الأعضاء', 'clock')}
    ${kpi('متوسط الساعات', Math.round(rows.reduce((s, r) => s + r.h, 0) / rows.length), 'للعضو', 'chart')}
    ${kpi('شهادات مستحقة', rows.filter(r => r.h >= 25).length, 'فوق ٢٥ ساعة', 'award')}
    ${kpi('أعلى عضو', rows[0].h + ' س', esc(rows[0].m.name.split(' ')[0]), 'bolt')}
  </div>
  <div class="tbl-wrap">
    <table class="t-hrs">
      <thead><tr><th>#</th><th>العضو</th><th>اللجنة</th><th>فعاليات</th><th>الساعات</th><th>المستوى</th><th></th></tr></thead>
      <tbody>${rows.map((r, i) => `<tr>
        <td class="small muted">${i + 1}</td>
        <td><div class="who">${avatar(r.m)}<b>${esc(r.m.name)}</b></div></td>
        <td>${committeeChip(r.m.committee)}</td>
        <td class="small">${r.c}</td>
        <td><b>${r.h}</b></td>
        <td><span class="badge ${r.h >= 100 ? 'b-amber' : r.h >= 50 ? 'b-blue' : r.h >= 25 ? 'b-green' : 'b-grey'}">
          ${r.h >= 100 ? 'بلاتيني' : r.h >= 50 ? 'ذهبي' : r.h >= 25 ? 'فضي' : 'مبتدئ'}</span></td>
        <td><a class="btn sm soft" href="#/certificate/${r.m.id}">إصدار شهادة</a></td>
      </tr>`).join('')}</tbody>
    </table>
  </div>`;
}

function tAnnounce() {
  return `
  <div class="page-head"><h1>الإعلانات</h1><p>أي إعلان بتكتبه بيوصل لكل المتطوعين على صفحاتهم.</p></div>
  <div class="card mb16">
    <div class="field"><label>العنوان</label><input id="anTitle" placeholder="مثال: تأجيل قافلة الجمعة"></div>
    <div class="field"><label>النص</label><textarea id="anBody" placeholder="اكتب التفاصيل..."></textarea></div>
    <div class="grid2">
      <div class="field"><label>اللجنة</label><select id="anCom">${E7_COMMITTEES.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}</select></div>
      <div class="field"><label>تثبيت في الأعلى</label><select id="anPin"><option value="0">عادي</option><option value="1">مثبت</option></select></div>
    </div>
    <button class="btn" data-act="create-ann">${icon('mega')} نشر الإعلان</button>
  </div>
  ${S.announcements.slice().sort((a, b) => (b.pinned - a.pinned) || (d(b.date) - d(a.date))).map(a => `<div class="ann ${a.pinned ? 'pin' : ''}">
    <h3>${a.pinned ? icon('pin') : ''}${esc(a.title)}</h3><p>${esc(a.body)}</p>
    <div class="foot">${committeeChip(a.committee)}<span>${relTime(a.date)}</span></div></div>`).join('')}`;
}

function tCases() {
  if (!canSeeCases()) {
    return `<div class="card">${emptyState('بيانات الحالات متاحة للجنة المساعدات ورئيس الفريق والمسؤول بس.', 'shield')}
      <p class="small muted center">الصلاحية دي بتتحكم من إعدادات العضو.</p></div>`;
  }
  const st = (s) => s === 'تم التسليم' ? 'b-green' : s === 'قيد البحث' ? 'b-blue' : s === 'مرفوضة' ? 'b-red' : 'b-amber';
  return `
  <div class="page-head"><h1>الحالات</h1><p>بيانات حساسة — الظهور محدود بلجنة المساعدات والرئيس والمسؤول.</p></div>
  <div class="notice mb16">${icon('shield')} البيانات هنا تجريبية بالكامل. في النسخة الحقيقية كل فتح للحالة بيتسجل، وأي عضو مش من اللجنة بيشوف الأكواد بس.</div>
  <div class="tbl-wrap">
    <table class="t-cas">
      <thead><tr><th>الكود</th><th>المنطقة</th><th>الاحتياج</th><th>اللجنة</th><th>الأولوية</th><th>الحالة</th><th>آخر تحديث</th></tr></thead>
      <tbody>${S.cases.map(c => `<tr>
        <td class="small" dir="ltr"><b>${esc(c.id)}</b></td>
        <td class="small">${esc(c.area)}</td>
        <td class="small">${esc(c.need)}</td>
        <td>${committeeChip(c.committee)}</td>
        <td><span class="badge ${c.priority === 'عالي' ? 'b-red' : c.priority === 'متوسط' ? 'b-amber' : 'b-grey'}">${esc(c.priority)}</span></td>
        <td><span class="badge ${st(c.status)}">${esc(c.status)}</span></td>
        <td class="small muted">${esc(c.updated)}</td>
      </tr>`).join('')}</tbody>
    </table>
  </div>`;
}
