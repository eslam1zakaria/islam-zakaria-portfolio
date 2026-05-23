const DATA_URL = '/content/data.json';
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const safe = v => (v ?? '').toString();
const esc = s => safe(s).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const toWhats = (num, msg) => `https://wa.me/${safe(num).replace(/\D/g,'')}?text=${encodeURIComponent(msg || 'السلام عليكم، وصلت لموقعك الشخصي وعايز أتواصل معاك.')}`;

function setText(id, value){ const el = document.getElementById(id); if(el) el.textContent = value || ''; }
function setAttr(id, attr, value){ const el = document.getElementById(id); if(el && value) el.setAttribute(attr, value); }
function openModal(html){ const m=$('#modal'); $('#modalBody').innerHTML=html; m.classList.add('open'); m.setAttribute('aria-hidden','false'); }
function closeModal(){ const m=$('#modal'); m.classList.remove('open'); m.setAttribute('aria-hidden','true'); $('#modalBody').innerHTML=''; }

async function loadData(){
  try{
    const res = await fetch(DATA_URL + '?v=' + Date.now(), {cache:'no-store'});
    if(!res.ok) throw new Error('Cannot load data');
    return await res.json();
  }catch(err){
    console.error(err);
    document.body.insertAdjacentHTML('afterbegin','<div style="padding:16px;background:#b80f2d;color:white;text-align:center">تعذر تحميل قاعدة بيانات المحتوى. تأكد من وجود ملف content/data.json.</div>');
    return null;
  }
}

function render(data){
  const {settings={}, profile={}} = data;
  document.documentElement.lang = settings.language || 'ar';
  document.title = settings.pageTitle || `${profile.nameEnglish || 'SnapFolio'} | Portfolio`;
  setText('brandName', settings.siteName || 'SnapFolio');
  setText('brandSub', profile.nameEnglish || 'Islam Zakaria Khalil');
  setText('brandInitial', (settings.siteName || 'S').slice(0,1).toUpperCase());
  setText('footerBrand', settings.siteName || 'SnapFolio');
  setText('heroName', profile.nameArabic || profile.nameEnglish);
  setText('heroTitle', `${profile.title || ''}${profile.subtitle ? ' | ' + profile.subtitle : ''}`);
  setText('heroLine', profile.shortLine);
  setText('sideName', profile.nameEnglish || profile.nameArabic);
  setText('sideTitle', `${profile.title || ''}${profile.subtitle ? ' | ' + profile.subtitle : ''}`);
  setText('aboutTitle', profile.aboutTitle || 'عني');
  setText('aboutText', profile.aboutText || '');
  if(profile.photo) $('#profilePhoto').src = profile.photo;
  const whatsappUrl = toWhats(profile.whatsapp || profile.phone, profile.whatsappMessage);
  setAttr('whatsappHero','href', whatsappUrl);
  setAttr('downloadCv','href', profile.cvFile || '#');
  setAttr('linkedinHero','href', profile.linkedin || '#');
  $('#contactChips').innerHTML = [profile.email, profile.phone, profile.location].filter(Boolean).map(v=>`<span class="chip">${esc(v)}</span>`).join('');

  $('#statsGrid').innerHTML = (data.stats||[]).map(x=>`<article class="stat-card reveal"><strong>${esc(x.number)}</strong><span>${esc(x.label)}</span><small>${esc(x.note)}</small></article>`).join('');

  $('#experienceList').innerHTML = (data.experiences||[]).map(x=>`<article class="timeline-item reveal"><div class="timeline-meta">${esc(x.period)}<br><small>${esc(x.location)}</small></div><div><h3>${esc(x.company)}</h3><h4>${esc(x.role)}</h4><p>${esc(x.details)}</p></div></article>`).join('');

  $('#projectsGrid').innerHTML = (data.projects||[]).map(x=>`<article class="content-card reveal"><img class="card-icon" src="${esc(x.image)}" alt=""><span class="tag">${esc(x.category)}</span><h3>${esc(x.title)}</h3><p>${esc(x.summary)}</p><div class="card-actions"><button class="small-btn red" data-detail="${esc(x.title)}" data-desc="${esc(x.summary)}">${esc(x.buttonText || 'تفاصيل')}</button>${x.file ? `<a class="small-btn" href="${esc(x.file)}" target="_blank">فتح الملف</a>`:''}</div></article>`).join('');

  $('#skillsGrid').innerHTML = (data.skills||[]).map(x=>`<article class="content-card reveal"><img class="card-icon" src="${esc(x.icon)}" alt=""><span class="tag">${esc(x.level)}</span><h3>${esc(x.name)}</h3><p>${esc(x.details)}</p><button class="small-btn red" data-detail="${esc(x.name)}" data-desc="${esc(x.details)}">تفاصيل المهارة</button></article>`).join('');

  $('#programsGrid').innerHTML = (data.programs||[]).map(x=>`<article class="content-card reveal"><img class="card-icon" src="${esc(x.image)}" alt=""><span class="tag">${esc(x.usage)}</span><h3>${esc(x.name)}</h3><p>${esc(x.details)}</p><button class="small-btn red" data-detail="${esc(x.name)}" data-desc="${esc(x.details)}">تفاصيل البرنامج</button></article>`).join('');

  $('#documentsGrid').innerHTML = (data.documents||[]).map(x=>`<article class="content-card reveal"><img class="card-icon" src="${esc(x.thumbnail)}" alt=""><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p><div class="card-actions">${x.pdf ? `<button class="small-btn red" data-file="${esc(x.pdf)}">عرض PDF</button><a class="small-btn" href="${esc(x.pdf)}" download>تحميل</a>` : `<button class="small-btn red" data-detail="${esc(x.title)}" data-desc="${esc(x.description)}">عرض</button>`}</div></article>`).join('');

  $('#galleryGrid').innerHTML = (data.gallery||[]).map(x=>`<article class="media-card reveal" data-image="${esc(x.image)}" data-title="${esc(x.title)}" data-desc="${esc(x.description)}"><div class="media-thumb"><img src="${esc(x.image)}" alt="${esc(x.title)}"></div><div class="media-info"><h3>${esc(x.title)}</h3><p>${esc(x.type)}</p></div></article>`).join('');

  $('#certificatesGrid').innerHTML = (data.certificates||[]).map(x=>`<article class="media-card reveal" data-image="${esc(x.image)}" data-title="${esc(x.title)}" data-desc="${esc(x.issuer)}"><div class="media-thumb"><img src="${esc(x.image)}" alt="${esc(x.title)}"></div><div class="media-info"><h3>${esc(x.title)}</h3><p>${esc(x.issuer)} ${x.date ? '— '+esc(x.date):''}</p>${x.file ? `<a class="small-btn red" href="${esc(x.file)}" target="_blank">فتح الملف</a>`:''}</div></article>`).join('');

  $('#coursesList').innerHTML = (data.courses||[]).map(x=>`<article class="course reveal"><h3>${esc(x.title)}</h3><p><strong>${esc(x.provider)}</strong> — ${esc(x.details)}</p></article>`).join('');

  $('#contactGrid').innerHTML = `
    <article class="contact-card whatsapp"><div><strong>WhatsApp</strong><small>${esc(profile.phone)}</small></div><a class="btn btn-whatsapp" href="${whatsappUrl}" target="_blank" rel="noopener">راسلني</a></article>
    <article class="contact-card linkedin"><div><strong>LinkedIn</strong><small>${esc(profile.linkedin)}</small></div><a class="btn btn-linkedin" href="${esc(profile.linkedin)}" target="_blank" rel="noopener">فتح الحساب</a></article>
    <article class="contact-card gmail"><div><strong>Gmail</strong><small>${esc(profile.email)}</small></div><a class="btn btn-gmail" href="mailto:${esc(profile.email)}"><b>G</b> Email</a></article>`;

  bindActions();
  revealNow();
}

function bindActions(){
  $$('[data-detail]').forEach(b=>b.addEventListener('click',()=>openModal(`<div class="modal-text"><h2>${esc(b.dataset.detail)}</h2><p>${esc(b.dataset.desc)}</p></div>`)));
  $$('[data-file]').forEach(b=>b.addEventListener('click',()=>openModal(`<iframe src="${esc(b.dataset.file)}"></iframe>`)));
  $$('[data-image]').forEach(c=>c.addEventListener('click',()=>openModal(`<img src="${esc(c.dataset.image)}" alt=""><div class="modal-text"><h2>${esc(c.dataset.title)}</h2><p>${esc(c.dataset.desc)}</p></div>`)));
}

function revealNow(){
  const io = new IntersectionObserver(entries => entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target);} }), {threshold:.12});
  $$('.reveal').forEach(el=>io.observe(el));
}

$('#modalClose').addEventListener('click', closeModal);
$('#modal').addEventListener('click', e => { if(e.target.id==='modal') closeModal(); });
$('#menuBtn').addEventListener('click', () => $('#mainNav').classList.toggle('open'));
$$('#mainNav a').forEach(a=>a.addEventListener('click',()=>$('#mainNav').classList.remove('open')));

if (window.netlifyIdentity) {
  window.netlifyIdentity.on('init', user => {
    if (!user && window.location.hash.includes('invite_token')) window.netlifyIdentity.open('signup');
  });
  window.netlifyIdentity.on('login', () => { if(location.pathname !== '/admin/') location.href='/admin/'; });
}

loadData().then(data => data && render(data));
