(function(){
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const toast = msg => { const t=$('#toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),1800); };
  const esc = v => String(v ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const state = {data: window.SnapStore.load(), tab:'profile', editing:null};

  const tabs = [
    ['profile','البيانات والصورة'], ['about','نبذة عني'], ['stats','أرقام الواجهة'], ['experience','الخبرات'], ['services','الخدمات'],
    ['sheets','المشروعات وشيتات Excel'], ['gallery','المعرض'], ['certificates','الشهادات والكورسات'], ['skills','المهارات'], ['programs','البرامج'], ['documents','المستندات'], ['downloads','التحميلات'], ['settings','الإعدادات']
  ];
  const schemas = {
    stats:{title:'أرقام الواجهة الرئيسية', fields:[['value','الرقم أو القيمة'],['label','العنوان الصغير'],['description','وصف مختصر','textarea'],['icon','Icon: check/star/folder/table/archive/connect']],},
    experience:{title:'الخبرات', fields:[['company','الشركة'],['title','المسمى'],['period','الفترة'],['place','المكان'],['description','الوصف','textarea']]},
    services:{title:'الخدمات', fields:[['icon','Icon: folder/table/revision/money/archive/connect'],['title','العنوان'],['description','الوصف','textarea']]},
    skills:{title:'المهارات', fields:[['name','اسم المهارة'],['level','المستوى'],['category','التصنيف'],['description','تفاصيل المهارة','textarea'],['iconImage','صورة مصغرة / أيقونة المهارة','image']]},
    documents:{title:'المستندات', fields:[['name','اسم المستند'],['category','التصنيف'],['description','الوصف','textarea'],['image','صورة مصغرة للمستند','image'],['file','ملف PDF للمستند','pdf'],['fileName','اسم ملف التحميل']]},
    sheets:{title:'المشروعات وشيتات Excel', fields:[['title','اسم الشيت أو المشروع'],['category','التصنيف'],['description','الوصف','textarea'],['image','صورة الشيت أو المشروع','image'],['file','ملف الشيت أو رابط التحميل','file'],['fileName','اسم ملف التحميل']]},
    programs:{title:'البرامج والأنظمة', fields:[['title','اسم البرنامج'],['level','مستوى الاستخدام'],['description','تفاصيل الاستخدام','textarea'],['image','صورة أو أيقونة البرنامج','image']]},
    certificates:{title:'الشهادات', fields:[['title','اسم الشهادة'],['issuer','الجهة'],['year','السنة'],['image','صورة الشهادة','image'],['file','ملف الشهادة أو رابط التحميل','file'],['fileName','اسم ملف التحميل']]},
    gallery:{title:'المعرض', fields:[['title','العنوان'],['description','الوصف','textarea'],['image','الصورة','image']]},
    downloads:{title:'التحميلات', fields:[['title','اسم الملف'],['kind','النوع'],['file','الملف أو الرابط','file'],['fileName','اسم ملف التحميل']]}
  };

  function hashText(text){
    let hash = 0x811c9dc5;
    for(let i=0;i<text.length;i++){
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16).padStart(8,'0');
  }

  function verifyPassword(pass){
    const meta = state.data.meta || {};
    if(meta.passwordHash) return hashText(pass) === meta.passwordHash;
    if(meta.password) return pass === meta.password; // دعم النسخ القديمة فقط بدون إظهار كلمة المرور
    return false;
  }

  function login(){
    const pass = $('#passwordInput').value.trim();
    if(verifyPassword(pass)){ sessionStorage.setItem('snapfolio_admin','yes'); openDashboard(); }
    else toast('كلمة المرور غير صحيحة');
  }
  updateAdminBrand();
  $('#loginBtn').addEventListener('click', login);
  $('#passwordInput').addEventListener('keydown', e=>{ if(e.key==='Enter') login(); });
  if(sessionStorage.getItem('snapfolio_admin') === 'yes') openDashboard();

  function openDashboard(){
    updateAdminBrand();
    $('#loginBox').classList.add('hidden');
    $('#dashboard').classList.remove('hidden');
    renderTabs(); render();
  }

  function updateAdminBrand(){
    const name = (state.data.meta && state.data.meta.siteName) || 'SnapFolio';
    const a = $('#adminLoginBrandName'); if(a) a.textContent = name;
    const b = $('#adminSideBrandName'); if(b) b.textContent = name;
  }

  function renderTabs(){
    $('#adminTabs').innerHTML = tabs.map(([id,label])=>`<button class="${state.tab===id?'active':''}" data-tab="${id}" type="button">${esc(label)}</button>`).join('');
    $$('#adminTabs button').forEach(b=>b.onclick=()=>{state.tab=b.dataset.tab; state.editing=null; renderTabs(); render();});
  }
  function persist(msg='تم الحفظ'){
    window.SnapStore.save(state.data);
    toast(msg);
  }
  function render(){
    updateAdminBrand();
    const tab = state.tab;
    $('#adminTitle').textContent = tabs.find(t=>t[0]===tab)?.[1] || 'تعديل الموقع';
    if(tab==='profile') return renderProfile();
    if(tab==='about') return renderAbout();
    if(tab==='settings') return renderSettings();
    return renderCollection(tab, schemas[tab]);
  }

  function input(name,label,value='',type='text'){
    if(type==='textarea') return `<label class="field"><span>${esc(label)}</span><textarea name="${esc(name)}" rows="5">${esc(value)}</textarea></label>`;
    return `<label class="field"><span>${esc(label)}</span><input name="${esc(name)}" value="${esc(value)}" type="${type}"></label>`;
  }
  function fileField(name,label,value='',accept=''){
    return `<label class="field"><span>${esc(label)}</span><input name="${esc(name)}" value="${esc(value)}" placeholder="رابط موجود أو ارفع ملف جديد"></label><label class="field file-pick"><span>رفع ${esc(label)}</span><input name="${esc(name)}Upload" type="file" ${accept?`accept="${accept}"`:''}></label>`;
  }

  function renderProfile(){
    const p = state.data.profile;
    $('#adminContent').innerHTML = `<section class="admin-card glass-card"><h2>البيانات الأساسية</h2><form id="profileForm" class="admin-form grid-2">
      ${input('nameAr','الاسم بالعربي',p.nameAr)}${input('nameEn','الاسم بالإنجليزي',p.nameEn)}${input('role','المسمى الوظيفي',p.role)}${input('label','السطر الصغير فوق الاسم',p.label)}
      ${input('tagline','الجملة التعريفية',p.tagline)}${input('location','الموقع',p.location)}${input('email','الإيميل',p.email,'email')}${input('phoneDisplay','رقم الهاتف للعرض',p.phoneDisplay)}${input('phoneClean','رقم الواتساب بدون + أو مسافات',p.phoneClean)}${input('linkedin','رابط LinkedIn',p.linkedin)}
      ${input('cv','رابط CV',p.cv)}${fileField('photo','الصورة الشخصية',p.photo,'image/*')}${fileField('heroPhoto','خلفية الهيرو',p.heroPhoto,'image/*')}
      <label class="field wide"><span>رسالة واتساب الجاهزة</span><textarea name="whatsappMessage" rows="4">${esc(p.whatsappMessage)}</textarea></label>
      <button class="btn btn-primary wide" type="submit">حفظ البيانات</button>
    </form></section>`;
    $('#profileForm').onsubmit = async e => {
      e.preventDefault(); const f=e.target;
      const keys=['nameAr','nameEn','role','label','tagline','location','email','phoneDisplay','phoneClean','linkedin','cv','whatsappMessage'];
      keys.forEach(k=>p[k]=f[k].value.trim());
      p.photo = f.photo.value.trim();
      p.heroPhoto = f.heroPhoto.value.trim();
      const photo = await window.SnapStore.fileToData(f.photoUpload.files[0]); if(photo) p.photo = photo.url;
      const hero = await window.SnapStore.fileToData(f.heroPhotoUpload.files[0]); if(hero) p.heroPhoto = hero.url;
      persist('تم تحديث بياناتك والصورة'); render();
    };
  }

  function renderAbout(){
    const a = state.data.about;
    $('#adminContent').innerHTML = `<section class="admin-card glass-card"><h2>نبذة عني</h2><form id="aboutForm" class="admin-form">
      <label class="field"><span>الكلام اللي يظهر في قسم عني</span><textarea name="text" rows="10">${esc(a.text)}</textarea></label>
      <label class="field"><span>Tags مفصولة بفاصلة</span><input name="tags" value="${esc(a.tags.join(', '))}"></label>
      <button class="btn btn-primary" type="submit">حفظ النبذة</button>
    </form></section>`;
    $('#aboutForm').onsubmit = e => { e.preventDefault(); a.text=e.target.text.value; a.tags=e.target.tags.value.split(',').map(x=>x.trim()).filter(Boolean); persist('تم تحديث النبذة'); };
  }

  function renderSettings(){
    const m = state.data.meta;
    $('#adminContent').innerHTML = `<section class="admin-card glass-card"><h2>إعدادات الموقع</h2><form id="settingsForm" class="admin-form grid-2">
      ${input('siteName','اسم الموقع اللي يظهر في اللوجو وعنوان التبويب',m.siteName)}${input('brandSubtitle','الاسم الصغير تحت اللوجو',m.brandSubtitle)}${input('primaryColor','لون الموقع الأساسي',m.primaryColor,'color')}
      <label class="field"><span>تغيير كلمة مرور الأدمن - اختياري</span><input name="newPassword" type="password" autocomplete="new-password" placeholder="اتركه فارغ لو مش عايز تغيرها"></label>
      <label class="field wide"><span>شريط المعايير - اكتب كل عنصر في سطر</span><textarea name="standards" rows="6">${esc(state.data.standards.join('\n'))}</textarea></label>
      <button class="btn btn-primary wide" type="submit">حفظ الإعدادات</button>
    </form></section>`;
    $('#settingsForm').onsubmit = async e => {
      e.preventDefault();
      const f=e.target;
      m.siteName=f.siteName.value;
      m.brandSubtitle=f.brandSubtitle.value;
      m.primaryColor=f.primaryColor.value;
      if(f.newPassword.value.trim()){
        m.passwordHash = hashText(f.newPassword.value.trim());
        delete m.password;
      }
      state.data.standards=f.standards.value.split('\n').map(x=>x.trim()).filter(Boolean);
      persist('تم حفظ الإعدادات');
      render();
    };
  }

  function renderCollection(key, schema){
    const list = state.data[key] || [];
    const current = state.editing ? list.find(x=>x.id===state.editing) : null;
    $('#adminContent').innerHTML = `<section class="admin-card glass-card"><div class="admin-section-head"><div><h2>${esc(schema.title)}</h2><p>اضافة / تعديل / حذف، والتغييرات تظهر في الموقع مباشرة.</p></div><button class="btn btn-soft" id="newItemBtn" type="button">عنصر جديد</button></div>
      <form id="itemForm" class="admin-form grid-2">${schema.fields.map(([name,label,type])=> fieldFor(current||{}, name, label, type)).join('')}<button class="btn btn-primary wide" type="submit">${current?'حفظ التعديل':'إضافة العنصر'}</button></form>
    </section>
    <section class="admin-list">${list.length?list.map(item=>itemRow(key,item)).join(''):'<p class="empty-list">لا توجد عناصر بعد.</p>'}</section>`;
    $('#newItemBtn').onclick = () => {state.editing=null; render();};
    $('#itemForm').onsubmit = async e => saveItem(e, key, schema);
    $$('.edit-item').forEach(b=>b.onclick=()=>{state.editing=b.dataset.id; render(); window.scrollTo({top:0,behavior:'smooth'});});
    $$('.delete-item').forEach(b=>b.onclick=()=>{ if(confirm('متأكد من الحذف؟')){ state.data[key]=state.data[key].filter(x=>x.id!==b.dataset.id); persist('تم الحذف'); render(); }});
  }
  function fieldFor(item, name, label, type){
    if(type==='textarea') return input(name,label,item[name]||'', 'textarea');
    if(type==='image') return fileField(name,label,item[name]||'','image/*');
    if(type==='pdf') return fileField(name,label,item[name]||'','application/pdf');
    if(type==='file') return fileField(name,label,item[name]||'');
    return input(name,label,item[name]||'');
  }
  function itemRow(key,item){
    const preview = item.image || item.iconImage;
    const img = preview ? `<img src="${esc(preview)}" alt="">` : `<span class="row-icon">${esc((item.title||item.name||'?').slice(0,1))}</span>`;
    return `<article class="admin-row glass-card">${img}<div><h3>${esc(item.title||item.name||item.company||item.value||'عنصر')}</h3><p>${esc(item.description||item.issuer||item.period||item.level||item.kind||item.label||'')}</p></div><div class="row-actions"><button class="btn btn-soft edit-item" data-id="${esc(item.id)}" type="button">تعديل</button><button class="btn btn-danger delete-item" data-id="${esc(item.id)}" type="button">حذف</button></div></article>`;
  }
  async function saveItem(e,key,schema){
    e.preventDefault(); const f=e.target;
    const item = state.editing ? {...state.data[key].find(x=>x.id===state.editing)} : {id: window.SnapStore.uid(key.slice(0,2))};
    for(const [name,,type] of schema.fields){
      if(type==='image' || type==='file' || type==='pdf'){
        const upload = await window.SnapStore.fileToData(f[`${name}Upload`].files[0]);
        item[name] = upload ? upload.url : f[name].value.trim();
        if(upload && name==='file' && !item.fileName) item.fileName = upload.name;
      }else item[name] = f[name].value.trim();
    }
    if(state.editing){ state.data[key] = state.data[key].map(x=>x.id===state.editing?item:x); }
    else state.data[key].unshift(item);
    state.editing=null; persist('تم حفظ العنصر'); render();
  }

  $('#backupBtn').onclick = () => window.SnapStore.downloadJson(state.data, 'snapfolio-islam-backup.json');
  $('#restoreInput').onchange = e => {
    const file=e.target.files[0]; if(!file) return;
    const r=new FileReader(); r.onload=()=>{ try{ state.data = JSON.parse(r.result); persist('تم استرجاع النسخة'); renderTabs(); render(); }catch{toast('ملف Backup غير صحيح');} }; r.readAsText(file);
  };
  $('#resetBtn').onclick = () => { if(confirm('هترجع الموقع للوضع الأصلي. متأكد؟')){ state.data=window.SnapStore.reset(); toast('تم الرجوع للوضع الأصلي'); render(); }};
})();
