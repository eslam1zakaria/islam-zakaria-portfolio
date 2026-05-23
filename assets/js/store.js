(function(){
  const KEY = 'snapfolio_elite_control_v3';
  const bc = 'BroadcastChannel' in window ? new BroadcastChannel('snapfolio_elite_channel') : null;

  const defaultData = {
    meta: {
      siteName: 'SnapFolio',
      brandSubtitle: 'Islam Zakaria Khalil',
      passwordHash: '73d5f510',
      primaryColor: '#e11d3f'
    },
    profile: {
      nameAr: 'إسلام زكريا خليل',
      nameEn: 'Islam Zakaria Khalil',
      role: 'Construction Document Controller | Site & Head Office',
      label: 'Document Control • Excel Systems • Site Coordination',
      tagline: 'منسق مستندات بيحب النظام، وبيحوّل الورق والملفات لشغل واضح وسهل المتابعة.',
      location: 'Alexandria, Egypt',
      email: 'islamzakareyakhalel@gmail.com',
      phoneDisplay: '+20 155 570 5394',
      phoneClean: '201555705394',
      linkedin: 'https://www.linkedin.com/in/islamzakariakhalil/',
      whatsappMessage: 'مرحبًا إسلام، أنا وصلت لك من موقع SnapFolio الخاص بك وكنت حابب أتواصل معاك بخصوص شغلك وخبرتك في إدارة المستندات وشيتات Excel.',
      photo: 'assets/img/profile/islam-profile.jpg',
      heroPhoto: 'assets/img/profile/islam-hero.jpg',
      cv: 'assets/files/Islam_Zakaria_Khalil_CV.pdf'
    },
    about: {
      text: 'أنا إسلام زكريا خليل، منسق مستندات في مجال الإنشاءات. شخصيتي في الشغل بسيطة وواضحة: بحب النظام، بحب كل ملف يبقى في مكانه، وكل مستند يبقى ليه رقم ومسار وحالة متابعة.\n\nبالطريقة المصرية: أنا الشخص اللي يحب يلم الورق، يرتبه، يسجله، ويربطه بروابط وشيتات تخلي المهندس أو الإدارة يوصلوا للمعلومة بسرعة من غير لف كتير. بالنسبة لي المستند مش مجرد ورقة؛ ده دليل، متابعة، ومسؤولية.\n\nخبرتي بين الموقع والمكتب الفني والمكتب الرئيسي خلتني فاهم حركة المستند من أول الاستلام لحد الاعتماد والأرشفة. وبجانب شغل الـ Document Control، بعمل شيتات Excel وDashboards وسجلات متابعة تساعد الفريق يشوف حالة الشغل بوضوح ويقلل وقت البحث والتكرار.',
      tags: ['Document Control', 'Excel Sheets', 'Technical Office', 'Site Coordination', 'SharePoint', 'ERP', 'Archiving']
    },
    standards: ['استلام وتسجيل المستندات', 'أرشفة رقمية منظمة', 'شيتات Excel للمتابعة', 'روابط مباشرة للملفات', 'متابعة الرسومات والمراجعات', 'تنسيق بين الموقع والمكتب الفني'],
    stats: [
      {id:'st1', value:'5+', label:'سنوات خبرة', description:'خبرة عملية في الموقع والمكتب الفني والمكتب الرئيسي.', icon:'star'},
      {id:'st2', value:'10+', label:'أنواع مستندات', description:'طلبات شراء، مستخلصات، رسومات، مراسلات، سجلات ومتابعات.', icon:'folder'},
      {id:'st3', value:'Excel', label:'Trackers & Dashboards', description:'شيتات متابعة وداشبورد وروابط ملفات لتقليل وقت البحث.', icon:'table'},
      {id:'st4', value:'Site + HO', label:'موقع + مكتب رئيسي', description:'تنسيق يومي بين المهندسين والإدارة والمكتب الفني.', icon:'connect'}
    ],
    experience: [
      {id:'ex1', company:'El Maadi Group', title:'Document Controller', period:'Jul 2025 - Present', place:'Cairo & Alexandria, Egypt', description:'استلام ومعالجة Purchase Requests وPayment Certificates وCash Flow Plans، تسجيل وتوجيه المستندات بين الأقسام، متابعة التوقيعات والاعتمادات، وتنظيم الملفات الورقية والرقمية.'},
      {id:'ex2', company:'Mustafa Kamel Military Hospital Project', title:'Technical Office Documentation Support', period:'2025 - Present', place:'Alexandria, Egypt', description:'متابعة مستندات HVAC، الكميات، المستخلصات، وسجلات المكتب الفني مع الحفاظ على دورة مستندية واضحة وسهلة الرجوع.'},
      {id:'ex3', company:'Concrete for Housing and Development', title:'Document Controller', period:'Dec 2024 - Jun 2025', place:'Ras El Hekma, Marsa Matrouh', description:'إدارة دورة المستندات في بيئة إنشاءات سريعة، إعداد Registers وTrackers، وتنسيق حركة المستندات بين الموقع والمكتب الفني.'},
      {id:'ex4', company:'Elsewedy Cables', title:'Document Control Assistant / Document Controller', period:'Mar 2021 - Aug 2023', place:'New Administrative Capital, Cairo', description:'تدريب ثم عمل فعلي في استقبال وتسجيل وأرشفة Incoming / Outgoing Documents، متابعة الرسومات والمراجعات، وتحديث السجلات اليومية.'}
    ],
    services: [
      {id:'sv1', icon:'folder', title:'Document Control Cycle', description:'استلام، تسجيل، توزيع، متابعة، أرشفة واسترجاع المستندات بطريقة واضحة وسريعة.'},
      {id:'sv2', icon:'table', title:'Excel Trackers & Dashboards', description:'تصميم شيتات متابعة، معادلات، فلاتر، روابط، Pivot Tables، وتقارير يومية للإدارة.'},
      {id:'sv3', icon:'revision', title:'Drawings & Revisions', description:'متابعة الرسومات والإصدارات وحالات الاعتماد مع حفظ تاريخ كل Revision.'},
      {id:'sv4', icon:'money', title:'Payment & Quantity Follow-up', description:'متابعة المستخلصات، الكميات، Cash Flow، وملفات المكتب الفني المرتبطة بالمشروعات.'},
      {id:'sv5', icon:'archive', title:'Digital Archive System', description:'تنظيم ملفات Soft Copy وHard Copy وربطها بروابط مباشرة لتقليل وقت البحث.'},
      {id:'sv6', icon:'connect', title:'Site & Head Office Coordination', description:'تنسيق حركة المستندات بين المهندسين، الإدارة، المكتب الفني، والأقسام المختلفة.'}
    ],
    skills: [
      {id:'sk1', name:'Microsoft Excel', level:'Advanced', category:'Excel Systems', iconImage:'assets/img/sheets/excel-dashboard.jpg', description:'تصميم شيتات متابعة احترافية، فلاتر، تنسيقات، روابط مباشرة، وتقارير تساعد الإدارة والمهندسين يشوفوا الحالة بسرعة.'},
      {id:'sk2', name:'VLOOKUP / IF / SUMIFS / COUNTIFS', level:'Advanced', category:'Formulas', iconImage:'assets/img/sheets/document-register.jpg', description:'استخدام معادلات Excel في البحث، التجميع، المقارنات، حساب الحالات، وتحويل الشيت من تسجيل يدوي إلى نظام متابعة ذكي.'},
      {id:'sk3', name:'Pivot Tables & Dashboards', level:'Advanced', category:'Reporting', iconImage:'assets/img/sheets/cashflow-plan.jpg', description:'عمل ملخصات ولوحات متابعة تساعد على قراءة حجم الشغل، الحالات المتأخرة، المستندات المغلقة، وحركة كل قسم.'},
      {id:'sk4', name:'SharePoint & OneDrive', level:'Good', category:'Digital Archive', iconImage:'assets/img/sheets/archive-system.jpg', description:'تنظيم الملفات الرقمية، الروابط، المشاركة، وسهولة الوصول للنسخ المعتمدة بدل تضييع الوقت في البحث.'},
      {id:'sk5', name:'ERP Systems', level:'Working Knowledge', category:'Systems', iconImage:'assets/img/sheets/certificate-sample.jpg', description:'التعامل مع أنظمة ERP في تسجيل ومتابعة المستندات والربط بين البيانات والاعتمادات الداخلية.'},
      {id:'sk6', name:'Microsoft Word & Outlook', level:'Good', category:'Office Work', iconImage:'assets/img/sheets/payment-certificate.jpg', description:'تجهيز الخطابات، الإيميلات، المتابعات اليومية، وتنسيق المراسلات بشكل واضح ومهني.'},
      {id:'sk7', name:'Adobe Acrobat', level:'Good', category:'PDF Control', iconImage:'assets/img/sheets/drawing-revision.jpg', description:'التعامل مع ملفات PDF، الدمج، المراجعة، التسمية، والتحضير للأرشفة أو الإرسال.'},
      {id:'sk8', name:'Arabic / English', level:'Native / Fair', category:'Communication', iconImage:'assets/img/profile/islam-profile.jpg', description:'التواصل اليومي مع المهندسين والإدارة وفهم المستندات العربية والإنجليزية المستخدمة في بيئة المشروعات.'}
    ],
    documents: [
      {id:'d1', name:'Purchase Requests', category:'Procurement', description:'طلبات شراء يتم تسجيلها ومتابعة مسارها بين الأقسام حتى الاعتماد.', image:'assets/img/sheets/document-register.jpg', file:'assets/files/Islam_Zakaria_Khalil_CV.pdf', fileName:'Purchase_Requests_Sample.pdf'},
      {id:'d2', name:'Payment Certificates / Extracts', category:'Payment', description:'مستخلصات وشهادات دفع مع متابعة التوقيعات والمرفقات وحالة كل مستند.', image:'assets/img/sheets/payment-certificate.jpg', file:'assets/files/Islam_Zakaria_Khalil_CV.pdf', fileName:'Payment_Certificates_Sample.pdf'},
      {id:'d3', name:'Cash Flow Plans', category:'Planning', description:'خطط Cash Flow وتحديثاتها مع تنظيم النسخ والاعتمادات.', image:'assets/img/sheets/cashflow-plan.jpg', file:'assets/files/Islam_Zakaria_Khalil_CV.pdf', fileName:'Cash_Flow_Plans_Sample.pdf'},
      {id:'d4', name:'Drawings & Revisions', category:'Technical Office', description:'رسومات ومراجعات وحالات اعتماد مع حفظ كل Revision بطريقة واضحة.', image:'assets/img/sheets/drawing-revision.jpg', file:'assets/files/Islam_Zakaria_Khalil_CV.pdf', fileName:'Drawings_Revisions_Sample.pdf'},
      {id:'d5', name:'Quantity Sheets', category:'Quantity Follow-up', description:'شيتات كميات ومتابعة تنفيذ ومقارنات بين الكميات والحالة الفعلية.', image:'assets/img/sheets/excel-dashboard.jpg', file:'assets/files/Islam_Zakaria_Khalil_CV.pdf', fileName:'Quantity_Sheets_Sample.pdf'},
      {id:'d6', name:'Technical Office Documents', category:'Technical Office', description:'ملفات المكتب الفني والتنسيقات والمرفقات المرتبطة بالمشروع.', image:'assets/img/sheets/archive-system.jpg', file:'assets/files/Islam_Zakaria_Khalil_CV.pdf', fileName:'Technical_Office_Documents_Sample.pdf'},
      {id:'d7', name:'Incoming / Outgoing Correspondence', category:'Correspondence', description:'خطابات ومراسلات واردة وصادرة مع تسجيل الرقم والتاريخ والمسؤول.', image:'assets/img/sheets/certificate-sample.jpg', file:'assets/files/Islam_Zakaria_Khalil_CV.pdf', fileName:'Correspondence_Sample.pdf'},
      {id:'d8', name:'Registers, Logs & Trackers', category:'Control Logs', description:'سجلات متابعة وربط وأرشفة تساعد في الوصول السريع لأي مستند.', image:'assets/img/sheets/document-register.jpg', file:'assets/files/Islam_Zakaria_Khalil_CV.pdf', fileName:'Registers_Logs_Trackers_Sample.pdf'}
    ],
    sheets: [
      {id:'sh1', title:'Document Register Dashboard', category:'Excel Tracker', description:'شيت متابعة للمستندات، الحالة، التاريخ، المسؤول، وروابط مباشرة للملفات.', image:'assets/img/sheets/excel-dashboard.jpg', file:'assets/files/Islam_Zakaria_Khalil_CV.pdf', fileName:'Document_Register_Sample.pdf'},
      {id:'sh2', title:'Payment Certificates Tracker', category:'Payment Follow-up', description:'نظام بسيط لمتابعة المستخلصات والشهادات والتوقيعات والمرفقات.', image:'assets/img/sheets/payment-certificate.jpg', file:'assets/files/Islam_Zakaria_Khalil_CV.pdf', fileName:'Payment_Tracker_Sample.pdf'},
      {id:'sh3', title:'Drawing Revision Control', category:'Revision Control', description:'متابعة الرسومات والإصدارات وتاريخ الاستلام والاعتماد.', image:'assets/img/sheets/drawing-revision.jpg', file:'assets/files/Islam_Zakaria_Khalil_CV.pdf', fileName:'Revision_Control_Sample.pdf'}
    ],

    programs: [
      {id:'pr1', title:'Microsoft Excel', level:'Advanced', image:'assets/img/programs/excel.svg', description:'أستخدم Excel في تصميم شيتات متابعة، داشبورد، معادلات، روابط ملفات، Pivot Tables، وتقارير يومية تساعد في قراءة حالة المستندات بسرعة.'},
      {id:'pr2', title:'Microsoft Word', level:'Good', image:'assets/img/programs/word.svg', description:'تجهيز خطابات، مذكرات، تنسيقات رسمية، Cover Letters، ومراسلات إدارية بشكل مرتب وواضح.'},
      {id:'pr3', title:'Microsoft Outlook', level:'Good', image:'assets/img/programs/outlook.svg', description:'متابعة الإيميلات اليومية، إرسال واستلام المرفقات، تنسيق المراسلات، وتوثيق التواصل بين الإدارات والموقع.'},
      {id:'pr4', title:'SharePoint', level:'Good', image:'assets/img/programs/sharepoint.svg', description:'تنظيم مكتبات الملفات، روابط الوصول، مشاركة المستندات، والحفاظ على نسخة واضحة يمكن الرجوع لها.'},
      {id:'pr5', title:'OneDrive', level:'Good', image:'assets/img/programs/onedrive.svg', description:'حفظ ومشاركة الملفات الرقمية وربطها بالشيتات لتقليل وقت البحث وتحسين سرعة الوصول للمعلومة.'},
      {id:'pr6', title:'ERP Systems', level:'Working Knowledge', image:'assets/img/programs/erp.svg', description:'التعامل مع أنظمة ERP في تسجيل ومراجعة ومتابعة بيانات ومستندات مرتبطة بإجراءات داخلية.'},
      {id:'pr7', title:'Adobe Acrobat', level:'Good', image:'assets/img/programs/acrobat.svg', description:'التعامل مع PDF: ترتيب الملفات، دمجها، مراجعتها، تجهيزها للأرشفة، وإرسالها بشكل مهني.'},
      {id:'pr8', title:'PowerPoint', level:'Good', image:'assets/img/programs/powerpoint.svg', description:'إعداد عروض مبسطة عند الحاجة لشرح تقرير أو ملخص شغل أو عرض نتائج متابعة بشكل واضح.'}
    ],
    certificates: [
      {id:'c1', title:'International Computer Driving License - ICDL', issuer:'Edraak / Specto', year:'', image:'assets/img/certificates/01-1.jpg', file:'assets/img/certificates/01-1.jpg', fileName:'ICDL.jpg'},
      {id:'c2', title:'أساسيات الإنترنت والمراسلات', issuer:'Edraak / Specto', year:'', image:'assets/img/certificates/02-2.jpg', file:'assets/img/certificates/02-2.jpg', fileName:'Internet_and_Correspondence.jpg'},
      {id:'c3', title:'الجداول الإلكترونية', issuer:'Edraak / Specto', year:'', image:'assets/img/certificates/03-3.jpg', file:'assets/img/certificates/03-3.jpg', fileName:'Electronic_Spreadsheets.jpg'},
      {id:'c4', title:'International Computer Driving License - Base', issuer:'Edraak / Specto', year:'', image:'assets/img/certificates/04-4.jpg', file:'assets/img/certificates/04-4.jpg', fileName:'ICDL_Base.jpg'},
      {id:'c5', title:'أساسيات الحاسوب', issuer:'Edraak / Specto', year:'', image:'assets/img/certificates/05-5.jpg', file:'assets/img/certificates/05-5.jpg', fileName:'Computer_Basics.jpg'},
      {id:'c6', title:'Google Digital Marketing Fundamentals', issuer:'Google', year:'', image:'assets/img/certificates/06-6.jpg', file:'assets/img/certificates/06-6.jpg', fileName:'Google_Digital_Marketing.jpg'},
      {id:'c7', title:'Web Application Track', issuer:'IEEE / EG-Academy', year:'2022', image:'assets/img/certificates/07-7.jpg', file:'assets/img/certificates/07-7.jpg', fileName:'Web_Application_Track.jpg'},
      {id:'c8', title:'Microsoft Word', issuer:'معارف', year:'', image:'assets/img/certificates/08-8.jpg', file:'assets/img/certificates/08-8.jpg', fileName:'Microsoft_Word.jpg'},
      {id:'c9', title:'Microsoft Excel', issuer:'معارف', year:'', image:'assets/img/certificates/09-9.jpg', file:'assets/img/certificates/09-9.jpg', fileName:'Microsoft_Excel.jpg'},
      {id:'c10', title:'Professional Financial Accounting - PFA', issuer:'Higher Institute / PFA', year:'', image:'assets/img/certificates/10-10.jpg', file:'assets/img/certificates/10-10.jpg', fileName:'PFA.jpg'},
      {id:'c11', title:'Advanced Excel 2016', issuer:'Higher Institute', year:'', image:'assets/img/certificates/11-11.jpg', file:'assets/img/certificates/11-11.jpg', fileName:'Advanced_Excel_2016.jpg'}
    ],
    gallery: [
      {id:'g1', title:'Professional Profile', description:'صورة شخصية داخل بيئة ملفات ومستندات.', image:'assets/img/profile/islam-profile.jpg'},
      {id:'g2', title:'Team & Training Moment', description:'صورة من بيئة تدريب وعمل جماعي.', image:'assets/img/gallery/12-photo_5_2025-06-19_16-06-34.jpg'},
      {id:'g3', title:'Document Register Sample', description:'نموذج بصري لسجل مستندات منظم.', image:'assets/img/sheets/document-register.jpg'},
      {id:'g4', title:'Digital Archive Sample', description:'أرشفة رقمية وروابط مباشرة.', image:'assets/img/sheets/archive-system.jpg'}
    ],
    downloads: [
      {id:'dl1', title:'Islam Zakaria CV - PDF', kind:'CV', file:'assets/files/Islam_Zakaria_Khalil_CV.pdf', fileName:'Islam_Zakaria_Khalil_CV.pdf'},
      {id:'dl2', title:'Islam Zakaria CV - Word', kind:'CV', file:'assets/files/Islam_Zakaria_Khalil_CV.docx', fileName:'Islam_Zakaria_Khalil_CV.docx'}
    ]
  };

  const clone = obj => JSON.parse(JSON.stringify(obj));
  const uid = (prefix='id') => prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2,7);

  function mergeDefaults(base, user){
    Object.keys(user || {}).forEach(k=>{
      if(Array.isArray(user[k])) base[k] = user[k];
      else if(user[k] && typeof user[k] === 'object') base[k] = {...(base[k] || {}), ...user[k]};
      else base[k] = user[k];
    });
    return base;
  }

  function load(){
    try{
      const raw = localStorage.getItem(KEY);
      if(!raw) return clone(defaultData);
      return mergeDefaults(clone(defaultData), JSON.parse(raw));
    }catch(e){
      console.warn('SnapFolio: fallback to defaults', e);
      return clone(defaultData);
    }
  }

  function save(data){
    localStorage.setItem(KEY, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent('snapfolio-updated', {detail:data}));
    if(bc) bc.postMessage({type:'updated'});
  }

  function reset(){
    localStorage.removeItem(KEY);
    const data = clone(defaultData);
    window.dispatchEvent(new CustomEvent('snapfolio-updated', {detail:data}));
    if(bc) bc.postMessage({type:'updated'});
    return data;
  }

  function onChange(callback){
    window.addEventListener('storage', e => { if(e.key === KEY) callback(load()); });
    window.addEventListener('snapfolio-updated', e => callback(e.detail || load()));
    if(bc) bc.onmessage = () => callback(load());
  }

  function guessType(name=''){
    const n = name.toLowerCase();
    if(n.endsWith('.pdf')) return 'application/pdf';
    if(n.match(/\.(jpg|jpeg|png|webp|gif)$/)) return 'image';
    if(n.match(/\.(xlsx|xls|csv)$/)) return 'spreadsheet';
    if(n.match(/\.(doc|docx)$/)) return 'word';
    return 'file';
  }

  function fileToData(file){
    return new Promise((resolve,reject)=>{
      if(!file) return resolve(null);
      const type = guessType(file.name);
      if(type === 'image'){
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const max = 1600;
            let {width, height} = img;
            if(width > max || height > max){
              const ratio = Math.min(max/width, max/height);
              width = Math.round(width * ratio);
              height = Math.round(height * ratio);
            }
            const canvas = document.createElement('canvas');
            canvas.width = width; canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            resolve({url:canvas.toDataURL('image/jpeg', .86), name:file.name, type:'image/jpeg', size:file.size});
          };
          img.onerror = () => resolve({url:reader.result, name:file.name, type:file.type || 'image', size:file.size});
          img.src = reader.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      }else{
        const reader = new FileReader();
        reader.onload = () => resolve({url:reader.result, name:file.name, type:file.type || type, size:file.size});
        reader.onerror = reject;
        reader.readAsDataURL(file);
      }
    });
  }

  function downloadJson(data, filename='snapfolio-backup.json'){
    const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href), 800);
  }

  window.SnapStore = {KEY, defaultData, load, save, reset, onChange, fileToData, uid, guessType, downloadJson};
})();

/* SnapFolio GitHub + Netlify CMS content bridge
   Keeps the original website design and details, but reads live content from content/data.json.
   Decap CMS edits this file in GitHub; Netlify redeploys it for all visitors. */
(function(){
  if(!window.SnapStore) return;
  const originalLoad = window.SnapStore.load;
  const clone = obj => JSON.parse(JSON.stringify(obj));
  let remoteData = null;

  function merge(base, user){
    Object.keys(user || {}).forEach(k=>{
      if(Array.isArray(user[k])) base[k] = user[k];
      else if(user[k] && typeof user[k] === 'object') base[k] = {...(base[k] || {}), ...user[k]};
      else base[k] = user[k];
    });
    return base;
  }

  window.SnapStore.load = function(){
    return remoteData ? clone(remoteData) : originalLoad();
  };

  function applyRemote(json){
    remoteData = merge(clone(window.SnapStore.defaultData), json || {});
    window.dispatchEvent(new CustomEvent('snapfolio-updated', {detail: clone(remoteData)}));
  }

  fetch('content/data.json?v=' + Date.now(), {cache:'no-store'})
    .then(r => r.ok ? r.json() : null)
    .then(json => { if(json) applyRemote(json); })
    .catch(err => console.warn('SnapFolio CMS content fallback to local/default data', err));
})();
