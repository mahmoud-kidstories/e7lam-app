/* بيانات تجريبية بالكامل — لا تحتوي على أي بيانات حقيقية لأعضاء أو حالات.
   النسخة الحقيقية هتجيب البيانات من قاعدة بيانات محمية. */

const E7_COMMITTEES = [
  { id: 'convoys', name: 'القوافل',        color: '#9A5A26' },
  { id: 'aid',     name: 'المساعدات',      color: '#2f6fd0' },
  { id: 'life',    name: 'حياة إنسان',     color: '#b8452f' },
  { id: 'hr',      name: 'الموارد البشرية', color: '#8a5a10' },
  { id: 'pr',      name: 'العلاقات العامة', color: '#7a3fa8' },
  { id: 'academy', name: 'الأكاديمية',     color: '#0f7f8a' },
  { id: 'media',   name: 'الإعلام',        color: '#c0392b' }
];

const E7_ROLES = ['متطوع', 'عضو فريق', 'قائد لجنة', 'نائب الرئيس', 'رئيس الفريق'];

const E7_SEED = {
  version: 5,
  team: { name: 'فريق احلم للأعمال الخيرية', short: 'احلم', since: '2013' },
  me: 'E7-1042',
  role: 'volunteer',
  members: [
    { id:'E7-1042', code:'482913', name:'محمود عبدالرحمن', phone:'0100 000 0000', email:'demo@e7lam.app', committee:'convoys', role:'قائد لجنة', owner:true, joined:'2015-03-01', status:'نشط' },
    { id:'E7-1001', code:'517304', name:'سارة حسن',        phone:'0101 111 1111', email:'sara@example.com',   committee:'hr',      role:'رئيس الفريق', joined:'2016-01-12', status:'نشط' },
    { id:'E7-1007', code:'268451', name:'محمد فتحي',       phone:'0102 222 2222', email:'m.fathy@example.com',committee:'pr',      role:'نائب الرئيس', joined:'2016-05-20', status:'نشط' },
    { id:'E7-1013', code:'730192', name:'ندى عمرو',        phone:'0103 333 3333', email:'nada@example.com',   committee:'aid',     role:'قائد لجنة', joined:'2018-02-03', status:'نشط' },
    { id:'E7-1020', code:'845617', name:'يوسف خالد',       phone:'0104 444 4444', email:'youssef@example.com',committee:'life',    role:'قائد لجنة', joined:'2019-09-14', status:'نشط' },
    { id:'E7-1026', code:'391205', name:'مريم سامي',       phone:'0105 555 5555', email:'mariam@example.com', committee:'academy', role:'قائد لجنة', joined:'2020-03-22', status:'نشط' },
    { id:'E7-1031', code:'624078', name:'كريم منصور',      phone:'0106 666 6666', email:'karim@example.com',  committee:'media',   role:'قائد لجنة', joined:'2020-11-08', status:'نشط' },
    { id:'E7-1049', code:'158463', name:'هبة مصطفى',       phone:'0107 777 7777', email:'heba@example.com',   committee:'convoys', role:'عضو فريق', joined:'2021-07-19', status:'نشط' },
    { id:'E7-1055', code:'907321', name:'أحمد جمال',       phone:'0108 888 8888', email:'ahmed.g@example.com',committee:'convoys', role:'متطوع',    joined:'2022-04-02', status:'نشط' },
    { id:'E7-1061', code:'336840', name:'دعاء علي',        phone:'0109 999 9999', email:'doaa@example.com',   committee:'aid',     role:'متطوع',    joined:'2022-10-30', status:'نشط' },
    { id:'E7-1068', code:'471926', name:'زياد طارق',       phone:'0110 101 0101', email:'ziad@example.com',   committee:'media',   role:'متطوع',    joined:'2023-01-15', status:'نشط' },
    { id:'E7-1073', code:'682514', name:'سلمى إبراهيم',    phone:'0111 121 2121', email:'salma@example.com',  committee:'life',    role:'متطوع',    joined:'2023-06-11', status:'نشط' },
    { id:'E7-1079', code:'219637', name:'عمر شريف',        phone:'0112 131 3131', email:'omar@example.com',   committee:'academy', role:'متطوع',    joined:'2023-11-05', status:'نشط' },
    { id:'E7-1084', code:'560183', name:'نورهان مجدي',     phone:'0113 141 4141', email:'nourhan@example.com',committee:'hr',      role:'عضو فريق', joined:'2024-02-17', status:'نشط' },
    { id:'E7-1090', code:'793460', name:'حسام الدين عادل', phone:'0114 151 5151', email:'hossam@example.com', committee:'convoys', role:'متطوع',    joined:'2024-08-09', status:'نشط' },
    { id:'E7-1096', code:'142859', name:'آية محمود',       phone:'0115 161 6161', email:'aya@example.com',    committee:'pr',      role:'متطوع',    joined:'2025-01-26', status:'نشط' },
    { id:'E7-1102', code:'385072', name:'بلال أيمن',       phone:'0116 171 7171', email:'bilal@example.com',  committee:'aid',     role:'متطوع',    joined:'2025-05-04', status:'منقطع' }
  ],
  events: [
    { id:'EV-101', title:'قافلة قرية سنرو', type:'قافلة', committee:'convoys', date:'2026-12-18T06:30',
      place:'التجمع: مركز شباب شبرا — التحرك للفيوم', capacity:40, hours:9, status:'قادم', code:'4821',
      desc:'قافلة شاملة: كشف طبي، توزيع شنط غذائية وملابس، وألعاب للأطفال. التجمع ٦:٣٠ ص والتأخير يوقف القافلة.',
      registered:['E7-1049','E7-1055','E7-1061','E7-1073','E7-1090','E7-1096','E7-1102','E7-1068'] },
    { id:'EV-102', title:'مائدة الرحمن — المرج', type:'مائدة', committee:'aid', date:'2026-12-21T16:00',
      place:'شارع ترعة الجبل، المرج', capacity:25, hours:5, status:'قادم', code:'5917',
      desc:'تجهيز وتوزيع ١٦٠ وجبة ساخنة. مطلوب ٦ أفراد توزيع و٤ تجهيز.',
      registered:['E7-1013','E7-1061','E7-1073'] },
    { id:'EV-103', title:'زيارة دار أيتام — عين شمس', type:'زيارة', committee:'life', date:'2026-12-26T11:00',
      place:'دار الرحمة، عين شمس', capacity:20, hours:4, status:'قادم', code:'7345',
      desc:'يوم ترفيهي: أنشطة، هدايا، وتوزيع ملابس شتوية.',
      registered:['E7-1020','E7-1073','E7-1096'] },
    { id:'EV-104', title:'حملة تبرع بالدم', type:'حملة', committee:'life', date:'2027-01-01T09:00',
      place:'كلية العلوم — جامعة عين شمس', capacity:30, hours:6, status:'قادم', code:'6108',
      desc:'بالتعاون مع بنك الدم الإقليمي. مطلوب منظمين للطابور وتوعية.',
      registered:['E7-1020','E7-1055'] },
    { id:'EV-105', title:'تجهيز عرائس — المخزن', type:'ورشة', committee:'aid', date:'2027-01-09T14:00',
      place:'مخزن الفريق، شبرا الخيمة', capacity:18, hours:5, status:'قادم', code:'3056',
      desc:'تجهيز ٣ عرائس: شنطة العروسة، مفروشات، وأدوات منزلية.',
      registered:['E7-1013','E7-1061'] },
    { id:'EV-106', title:'ورشة: إعداد بحث الحالة', type:'ورشة', committee:'academy', date:'2026-12-16T19:00',
      place:'أونلاين — Zoom', capacity:30, hours:3, status:'قادم', code:'8873',
      desc:'تدريب للباحثين الاجتماعيين على استمارة بحث الحالة والتوثيق.',
      registered:['E7-1026','E7-1079','E7-1042'] },

    { id:'EV-089', title:'قافلة قرية سنرو', type:'قافلة', committee:'convoys', date:'2026-11-28T06:30',
      place:'الفيوم — قرية سنرو', capacity:40, hours:9, status:'منتهي', code:'1102',
      desc:'', registered:[], attended:['E7-1042','E7-1049','E7-1055','E7-1090','E7-1068','E7-1096','E7-1001','E7-1007'] },
    { id:'EV-090', title:'مائدة الرحمن — غمرة', type:'مائدة', committee:'aid', date:'2026-11-21T16:00',
      place:'غمرة، القاهرة', capacity:25, hours:5, status:'منتهي', code:'1103',
      desc:'', registered:[], attended:['E7-1042','E7-1013','E7-1061','E7-1007'] },
    { id:'EV-091', title:'زيارة دار أيتام — عين شمس', type:'زيارة', committee:'life', date:'2026-11-14T11:00',
      place:'دار الرحمة، عين شمس', capacity:20, hours:4, status:'منتهي', code:'1104',
      desc:'', registered:[], attended:['E7-1042','E7-1020','E7-1073','E7-1001'] },
    { id:'EV-092', title:'حملة تبرع بالدم', type:'حملة', committee:'life', date:'2026-11-07T09:00',
      place:'كلية العلوم — جامعة عين شمس', capacity:30, hours:6, status:'منتهي', code:'1105',
      desc:'', registered:[], attended:['E7-1042','E7-1020','E7-1055','E7-1096','E7-1001','E7-1007'] },
    { id:'EV-094', title:'ورشة بحث الحالة', type:'ورشة', committee:'academy', date:'2026-10-24T19:00',
      place:'أونلاين', capacity:30, hours:4, status:'منتهي', code:'1106',
      desc:'', registered:[], attended:['E7-1042','E7-1026','E7-1079','E7-1084','E7-1007'] },
    { id:'EV-095', title:'قافلة أطفيح', type:'قافلة', committee:'convoys', date:'2026-10-17T06:00',
      place:'أطفيح، الجيزة', capacity:35, hours:9, status:'منتهي', code:'1107',
      desc:'', registered:[], attended:['E7-1042','E7-1049','E7-1055','E7-1090'] },
    { id:'EV-096', title:'توزيع بطاطين الشتاء', type:'حملة', committee:'aid', date:'2026-11-30T15:00',
      place:'شبرا الخيمة', capacity:20, hours:6, status:'منتهي', code:'1108',
      desc:'', registered:[], attended:['E7-1001','E7-1007','E7-1049','E7-1055','E7-1061','E7-1068','E7-1073','E7-1084'] },
    { id:'EV-097', title:'قافلة ديروط', type:'قافلة', committee:'convoys', date:'2026-10-03T06:00',
      place:'ديروط، المنيا', capacity:35, hours:10, status:'منتهي', code:'1109',
      desc:'', registered:[], attended:['E7-1001','E7-1007','E7-1020','E7-1049','E7-1055','E7-1090'] },
    { id:'EV-098', title:'مائدة الرحمن — عين شمس', type:'مائدة', committee:'aid', date:'2026-09-26T16:30',
      place:'عين شمس', capacity:25, hours:5, status:'منتهي', code:'1110',
      desc:'', registered:[], attended:['E7-1001','E7-1013','E7-1026','E7-1061','E7-1073','E7-1079'] }
  ],
  announcements: [
    { id:'AN-1', title:'فتح باب التقديم للمتطوعين الجدد', body:'التقديم مفتوح لحد ٢٠ ديسمبر. الحد الأدنى ١٦ سنة، والمقابلات في مقر الفريق. قدّم من صفحة "انضم للفريق" أو ابعت لأي عضو في لجنة الموارد البشرية.',
      committee:'hr', date:'2026-12-07T20:00', pinned:true, audience:'الكل' },
    { id:'AN-2', title:'قافلة الجمعة — التجمع ٦:٣٠ ص', body:'اللي مسجل في قافلة سنرو ياريت يكون في مركز شباب شبرا ٦:٣٠ ص بالظبط. هدوم مريحة وكاب، والفطار على الفريق.',
      committee:'convoys', date:'2026-12-08T21:30', pinned:false, audience:'الكل' },
    { id:'AN-3', title:'شهادات نوفمبر جاهزة', body:'شهادات ساعات شهر نوفمبر اتنزلت على صفحتك. تقدر تحملها PDF من صفحة "ساعاتي".',
      committee:'hr', date:'2026-12-05T18:10', pinned:false, audience:'الكل' },
    { id:'AN-4', title:'تسليم بطاطين الشتاء', body:'بدأنا التوزيع في شبرا الخيمة. أي حد عنده حالات محتاجة بطاطين يبعت للجنة المساعدات بالتفاصيل.',
      committee:'aid', date:'2026-12-03T13:45', pinned:false, audience:'الكل' },
    { id:'AN-5', title:'ورشة الأكاديمية — الأربعاء', body:'ورشة إعداد بحث الحالة الأربعاء ٧ م أونلاين. الحضور مهم لكل الباحثين الاجتماعيين الجدد.',
      committee:'academy', date:'2026-12-01T11:20', pinned:false, audience:'الكل' }
  ],
  requests: [
    { id:'RQ-1', name:'مصطفى عادل', phone:'0120 555 1212', email:'mostafa@example.com', area:'شبرا الخيمة',
      committee:'convoys', note:'طالب هندسة، عنده خبرة في التنظيم ومتاح أيام الجمعة.', date:'2026-12-08T17:20' },
    { id:'RQ-2', name:'إسراء طلعت', phone:'0121 666 2323', email:'esraa@example.com', area:'عين شمس',
      committee:'life', note:'صيدلانية، عايزة تساعد في القوافل الطبية وزيارات الأيتام.', date:'2026-12-08T20:05' },
    { id:'RQ-3', name:'أمير سعيد', phone:'0122 777 3434', email:'amir@example.com', area:'المرج',
      committee:'media', note:'مصور فوتوغرافي، عنده كاميرا وشغل سابق مع جمعيات.', date:'2026-12-09T10:40' }
  ],
  cases: [
    { id:'CS-217', area:'شبرا الخيمة', need:'تسقيف سطح + بطاطين', committee:'aid', status:'قيد البحث', updated:'2026-12-08', priority:'عالي' },
    { id:'CS-218', area:'المرج', need:'علاج شهري لطفل', committee:'life', status:'جديدة', updated:'2026-12-09', priority:'عالي' },
    { id:'CS-219', area:'عين شمس', need:'تجهيز عروسة', committee:'aid', status:'تم التسليم', updated:'2026-12-02', priority:'متوسط' },
    { id:'CS-220', area:'الفيوم — سنرو', need:'شنط غذائية لأسرة ٦ أفراد', committee:'convoys', status:'قيد البحث', updated:'2026-12-06', priority:'متوسط' },
    { id:'CS-221', area:'شبرا', need:'كرسي متحرك', committee:'life', status:'جديدة', updated:'2026-12-09', priority:'منخفض' }
  ],
  monthly: [
    { m:'يوليو',  attended: 96,  events: 4 },
    { m:'أغسطس', attended: 132, events: 6 },
    { m:'سبتمبر',attended: 118, events: 5 },
    { m:'أكتوبر',attended: 168, events: 7 },
    { m:'نوفمبر',attended: 152, events: 6 },
    { m:'ديسمبر',attended: 88,  events: 3 }
  ]
};

/* ===== سطر «وتعاونوا» في الصفحة الرئيسية =====
   غيّر النص والسند من هنا وبس — الصفحة بتقراه لوحدها. */
const E7_SLOGAN = 'منقذ نجم البحر';

const E7_AYAH = { text: '«المؤمن للمؤمن كالبنيان يشد بعضه بعضا»', ref: 'متفق عليه' };

/* ===== أبواب الدخول =====
   كل باب صفحة لوحده. عشان تضيف دور تالت/رابع: زوّد عنصر هنا + صفحة HTML صغيرة.
   غيّر label بس لو اسم الدور اتظبط عند الفريق. */
const E7_ENTRIES = [
  { key:'volunteer', file:'volunteer.html', label:'متطوع',  title:'دخول المتطوعين', icon:'heart' },
  { key:'team',      file:'team.html',      label:'مسؤول', title:'دخول المسؤولين', icon:'users' },
  { key:'board',     file:'board.html',     label:'إدارة', title:'دخول الإدارة', icon:'shield' }
];
