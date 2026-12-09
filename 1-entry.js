/* صفحة دخول لكل دور: نفس الكود، محتوى مختلف حسب data-entry على الـbody */
const E7_EP = {
  volunteer: {
    icon: 'heart', label: 'متطوع', title: 'دخول المتطوعين',
    lead: 'كودك الشخصي بيوصلك من لجنة الموارد البشرية بعد اعتماد عضويتك، ومطبوع على كارت العضوية مع QR. بيه بتسجل في القوافل والموائد، وبتسجل حضورك.',
    feats: [['calendar', 'الفعاليات القادمة والتسجيل بضغطة'], ['qr', 'حضور بكودك أو بمسح QR الكارت'], ['award', 'ساعاتك وشهادة PDF في أي وقت']],
    demo: { code: '907321', phone: '0108 888 8888', who: 'أحمد جمال — متطوع' },
    help: 'الكود مش معاك؟ كلّم لجنة الموارد البشرية في الفريق.'
  },
  team: {
    icon: 'users', label: 'مسؤول', title: 'دخول المسؤولين',
    lead: 'لأعضاء الفريق وقادة اللجان: دليل الأعضاء، طلبات الانضمام واعتمادها، إدارة الفعاليات، وتسجيل الحضور بكود العضو.',
    feats: [['users', 'دليل الأعضاء واللجان'], ['clip', 'طلبات الانضمام والاعتماد'], ['qr', 'تسجيل الحضور بكود العضو']],
    demo: { code: '730192', phone: '0103 333 3333', who: 'ندى عمرو — قائد لجنة المساعدات' },
    help: 'الصلاحيات بتتحدد من لجنتك ودورك في الفريق.'
  },
  board: {
    icon: 'shield', label: 'إدارة', title: 'دخول الإدارة',
    lead: 'لرئيس الفريق ونائبه ومالك المنصة: كل الشاشات مفتوحة، ومعاها بيانات الحالات اللي محتاجة صلاحية.',
    feats: [['chart', 'لوحة الفريق والأرقام'], ['folder', 'بيانات الحالات بصلاحية'], ['shield', 'صلاحيات كاملة على الشاشات']],
    demo: { code: '482913', phone: '0100 000 0000', who: 'محمود عبدالرحمن — إدارة' },
    help: 'الحالات بتظهر لرئيس الفريق ونائبه ولجنة المساعدات بس.'
  }
};

var S = loadState();

(function () {
  const key = document.body.dataset.entry || 'volunteer';
  const cfg = E7_EP[key] || E7_EP.volunteer;
  const card = document.getElementById('epCard');
  card.innerHTML = `
    <span class="ep-badge">${icon(cfg.icon)} ${esc(cfg.label)}</span>
    <h1>${esc(cfg.title)}</h1>
    <p class="lead">${esc(cfg.lead)}</p>
    <ul class="ep-feat">${cfg.feats.map(f => `<li>${icon(f[0])}<span>${esc(f[1])}</span></li>`).join('')}</ul>
    <div class="field mt16"><label>كود الدخول الشخصي</label><input id="epCode" dir="ltr" inputmode="numeric" placeholder="123456" autocomplete="off"></div>
    <div class="field"><label>رقم الموبايل</label><input id="epPhone" dir="ltr" inputmode="tel" placeholder="0100 000 0000" autocomplete="off"></div>
    <button class="btn block" id="epGo">دخول</button>
    <p class="tiny center" id="epErr" style="color:var(--danger);min-height:18px;margin-top:8px"></p>
    <div class="notice mt8">معاك QR على كارت العضوية؟ امسحه بكاميرا موبايلك، هيوصلك على نفس الصفحة دي بالكود جاهز.</div>
    <div class="demo-box">
      <div class="lab">نسخة تجريبية — بيانات وهمية</div>
      <div class="small">كود <code>${cfg.demo.code}</code> · موبايل <code>${cfg.demo.phone}</code><br>${esc(cfg.demo.who)}</div>
      <div class="demo-quick"><button id="epDemo">دخول تجريبي</button></div>
    </div>
    <p class="tiny muted mt16 center">${esc(cfg.help)}</p>
    <p class="tiny mt12 center">
      <a href="index.html" style="font-weight:800;color:var(--brand-2)">كل أبواب الدخول</a> ·
      <a href="guest.html" style="font-weight:800;color:var(--brand-2)">صفحة الزائر</a>
    </p>`;

  const codeEl = document.getElementById('epCode');
  const phoneEl = document.getElementById('epPhone');
  const errEl = document.getElementById('epErr');

  function go(code, phone) {
    const m = memberByCode(code);
    if (!m) { errEl.textContent = 'الكود مش موجود في سجل الفريق.'; return; }
    if (m.phone.replace(/\D/g, '') !== String(phone || '').replace(/\D/g, '')) {
      errEl.textContent = 'رقم الموبايل مش مطابق للكود ده.'; return;
    }
    errEl.textContent = '';
    location.href = 'app.html?c=' + encodeURIComponent(code) + '&p=' + m.phone.replace(/\D/g, '');
  }

  document.getElementById('epGo').addEventListener('click', () => go(codeEl.value, phoneEl.value));
  document.getElementById('epDemo').addEventListener('click', () => { codeEl.value = cfg.demo.code; phoneEl.value = cfg.demo.phone; go(cfg.demo.code, cfg.demo.phone); });
  [codeEl, phoneEl].forEach(el => el.addEventListener('keydown', e => { if (e.key === 'Enter') go(codeEl.value, phoneEl.value); }));

  const qc = new URLSearchParams(location.search).get('c');
  if (qc) { codeEl.value = qc; go(qc, ''); }
})();
