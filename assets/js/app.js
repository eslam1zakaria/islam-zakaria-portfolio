(function(){
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const data = () => window.SnapStore.load();
  const icon = name => {
    const paths = {
      table:'M4 5h16v14H4z M4 10h16 M9 5v14 M15 5v14', download:'M12 3v10 M8 9l4 4 4-4 M5 19h14', mail:'M4 6h16v12H4z M4 7l8 7 8-7', phone:'M8 5l3 3-2 2c1 2 3 4 5 5l2-2 3 3-2 3c-7 0-12-5-12-12l3-2z', map:'M12 21s7-5 7-11a7 7 0 0 0-14 0c0 6 7 11 7 11z M12 10h.01', link:'M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1 M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1', whatsapp:'M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3z M9 8c.5 3 3 5 6 6', linkedin:'M6 9v9 M6 6h.01 M10 18v-5a3 3 0 0 1 6 0v5 M10 9v9', view:'M2 12s4-7 10-7 10-7 10 7-4 7-10 7S2 12 2 12z M12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6', file:'M7 3h7l5 5v13H7z M14 3v6h5', folder:'M3 6h7l2 2h9v11H3z', revision:'M4 12a8 8 0 0 1 13-6 M20 12a8 8 0 0 1-13 6 M17 3v4h-4 M7 21v-4h4', money:'M12 4v16 M7 8h7a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h8', archive:'M4 7h16 M6 7v13h12V7 M9 11h6', connect:'M7 8a3 3 0 1 0 0.1 0 M17 16a3 3 0 1 0 .1 0 M10 9l4 5', check:'M4 12l5 5L20 6', info:'M12 17v-5 M12 8h.01', pdf:'M7 3h7l5 5v13H7z M14 3v6h5 M9 15h6 M9 18h4', star:'M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17.8 6.6 20.6l1-6.1L3.2 10.4l6.1-.9z'
    };
    const p = paths[name] || paths.file;
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg>`;
  };
  const esc = v => String(v ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const para = text => String(text||'').split('\n').filter(Boolean).map(t=>`<p>${esc(t)}</p>`).join('');
  const whatsapp = p => `https://wa.me/${String(p.phoneClean||'').replace(/\D/g,'')}?text=${encodeURIComponent(p.whatsappMessage||'مرحبًا إسلام، وصلت لك من موقع SnapFolio الخاص بك وكنت حابب أتواصل معاك.')}`;
  const isImage = url => /\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(url||'') || String(url||'').startsWith('data:image');
  const isPdf = url => /\.pdf(\?|$)/i.test(url||'') || String(url||'').startsWith('data:application/pdf');

  function render(d){
    const p = d.profile;
    document.documentElement.style.setProperty('--accent', d.meta.primaryColor || '#e11d3f');
    document.title = `${d.meta.siteName || 'SnapFolio'} | ${p.nameAr || p.nameEn || ''}`;
    const siteName = d.meta.siteName || 'SnapFolio';
    const brandName = $('#brandName'); if(brandName) brandName.textContent = siteName;
    const loaderBrand = $('#loaderBrandName'); if(loaderBrand) loaderBrand.textContent = siteName;
    $('#brandSmall').textContent = d.meta.brandSubtitle || p.nameEn;
    const footerBrand = $('#footerBrandName'); if(footerBrand) footerBrand.textContent = siteName;
    const footerPerson = $('#footerPersonName'); if(footerPerson) footerPerson.textContent = p.nameEn || p.nameAr || '';
    $('#profileName').textContent = p.nameAr;
    $('#profileRole').textContent = p.role;
    $('#profileTagline').textContent = p.tagline;
    $('#heroLabel').textContent = p.label;
    $('#panelName').textContent = p.nameEn || p.nameAr;
    $('#panelTitle').textContent = p.role;
    $('#profilePhoto').src = p.photo;
    $('#heroBg').style.backgroundImage = `url('${p.heroPhoto || p.photo}')`;
    $('#year').textContent = new Date().getFullYear();

    $('#heroActions').innerHTML = `
      <a class="btn btn-whatsapp" href="${whatsapp(p)}" target="_blank" rel="noopener">${icon('whatsapp')} WhatsApp</a>
      <a class="btn btn-linkedin" href="${esc(p.linkedin)}" target="_blank" rel="noopener">${icon('linkedin')} LinkedIn</a>
      <a class="btn btn-google" href="mailto:${esc(p.email)}">${icon('mail')} Gmail</a>
      <a class="btn btn-soft" href="${esc(p.cv)}" target="_blank" rel="noopener">${icon('download')} Download CV</a>`;

    $('#miniContact').innerHTML = [
      {t:p.email, i:'mail', href:`mailto:${p.email}`},
      {t:p.phoneDisplay, i:'phone', href:`tel:+${p.phoneClean}`},
      {t:p.location, i:'map', href:'#contact'}
    ].map(x=>`<a class="chip" href="${esc(x.href)}">${icon(x.i)}<span>${esc(x.t)}</span></a>`).join('');

    $('#standardsTrack').innerHTML = [...d.standards, ...d.standards].map(s=>`<span>${icon('check')} ${esc(s)}</span>`).join('');
    $('#statsGrid').innerHTML = d.stats.map((s,i)=>statCard(s,i)).join('');
    $('#aboutContent').innerHTML = para(d.about.text);
    $('#aboutTags').innerHTML = d.about.tags.map(t=>`<span>${esc(t)}</span>`).join('');

    $('#experienceList').innerHTML = d.experience.map((e,i)=>`<article class="timeline-item reveal delay-${(i%3)+1}"><div class="timeline-point"></div><div class="timeline-card glass-card"><div class="item-meta">${esc(e.period)} • ${esc(e.place)}</div><h3>${esc(e.title)}</h3><h4>${esc(e.company)}</h4><p>${esc(e.description)}</p></div></article>`).join('');

    $('#servicesGrid').innerHTML = d.services.map((s,i)=>`<article class="service-card glass-card reveal delay-${(i%3)+1}"><div class="card-icon">${icon(s.icon)}</div><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p></article>`).join('');

    const skillsWrap = $('#skillsCloud');
    skillsWrap.className = 'skills-cloud skill-cards';
    skillsWrap.innerHTML = d.skills.map(x=>skillCard(x)).join('');

    $('#documentsGrid').innerHTML = d.documents.map(x=>documentCard(x)).join('');
    $('#sheetsGrid').innerHTML = d.sheets.map(x=>workCard(x)).join('');
    $('#programsGrid').innerHTML = (d.programs || []).map(x=>programCard(x)).join('');
    $('#certificatesGrid').innerHTML = d.certificates.map(x=>certCard(x)).join('');
    $('#galleryGrid').innerHTML = d.gallery.map(x=>galleryCard(x)).join('');
    $('#downloadsList').innerHTML = d.downloads.map(x=>downloadItem(x)).join('');
    $('#contactCard').innerHTML = contactHtml(p);
    $('#footerLinks').innerHTML = `<a href="admin.html">Admin</a><a href="${whatsapp(p)}" target="_blank" rel="noopener">WhatsApp</a><a href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn</a><a href="mailto:${esc(p.email)}">Gmail</a>`;
    bindMedia(d);
    revealRefresh();
  }

  function statCard(x,i){
    const statIcon = x.icon ? `<div class="stat-icon">${icon(x.icon)}</div>` : `<div class="stat-icon">${icon('check')}</div>`;
    return `<article class="stat-card stat-card-pro reveal delay-${(i%4)+1}">
      ${statIcon}
      <strong>${esc(x.value)}</strong>
      <span>${esc(x.label)}</span>
      ${x.description?`<p>${esc(x.description)}</p>`:''}
    </article>`;
  }

  function skillIcon(x){
    if(x.iconImage) return `<img src="${esc(x.iconImage)}" alt="${esc(x.name)}">`;
    return icon(x.icon || 'star');
  }
  function skillCard(x){
    return `<article class="skill-card glass-card reveal" data-open="${esc(x.id)}" data-type="skill">
      <div class="skill-icon">${skillIcon(x)}</div>
      <div class="skill-content"><span>${esc(x.category || 'Skill')}</span><h3>${esc(x.name)}</h3><p>${esc(x.description || 'مهارة عملية مستخدمة في تنظيم المستندات، المتابعة، وتحسين سرعة الوصول للمعلومة.')}</p></div>
      <div class="skill-footer"><small>${esc(x.level || 'Good')}</small><button class="mini-btn" type="button">${icon('info')} تفاصيل</button></div>
    </article>`;
  }
  function documentCard(x){
    const thumb = x.image ? `<img src="${esc(x.image)}" alt="${esc(x.name)}">` : `<div class="doc-thumb-icon">${icon('pdf')}</div>`;
    const file = x.file || '';
    return `<article class="doc-card document-card reveal" data-open="${esc(x.id)}" data-type="document">
      <div class="doc-thumb">${thumb}<span>${esc(x.category || 'Document')}</span></div>
      <div class="doc-body"><h3>${esc(x.name)}</h3><p>${esc(x.description)}</p><div class="card-actions"><button class="mini-btn" type="button">${icon('view')} عرض</button>${file?`<a class="mini-btn" href="${esc(file)}" target="_blank" rel="noopener">${icon('pdf')} PDF</a><a class="mini-btn" href="${esc(file)}" download="${esc(x.fileName||x.name)}">${icon('download')} تحميل</a>`:''}</div></div>
    </article>`;
  }
  function workCard(x){
    return `<article class="work-card glass-card reveal" data-open="${esc(x.id)}" data-type="sheet">
      <div class="work-img"><img src="${esc(x.image)}" alt="${esc(x.title)}"></div>
      <div class="work-body"><span>${esc(x.category)}</span><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p><div class="card-actions"><button class="mini-btn" type="button">${icon('view')} عرض</button>${x.file?`<a class="mini-btn" href="${esc(x.file)}" download="${esc(x.fileName||x.title)}">${icon('download')} تحميل</a>`:''}</div></div>
    </article>`;
  }
  function programCard(x){
    return `<article class="program-card glass-card reveal" data-open="${esc(x.id)}" data-type="program">
      <div class="program-img"><img src="${esc(x.image)}" alt="${esc(x.title)}"></div>
      <div class="program-body"><span>${esc(x.level || 'Good')}</span><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p><button class="mini-btn" type="button">${icon('info')} تفاصيل البرنامج</button></div>
    </article>`;
  }

  function certCard(x){
    return `<article class="cert-card glass-card reveal" data-open="${esc(x.id)}" data-type="certificate">
      <div class="cert-img"><img src="${esc(x.image)}" alt="${esc(x.title)}"></div>
      <div class="cert-body"><h3>${esc(x.title)}</h3><p>${esc(x.issuer)} ${x.year?`• ${esc(x.year)}`:''}</p><div class="card-actions"><button class="mini-btn" type="button">${icon('view')} عرض الشهادة</button></div></div>
    </article>`;
  }
  function galleryCard(x){
    return `<article class="gallery-card reveal" data-open="${esc(x.id)}" data-type="gallery"><img src="${esc(x.image)}" alt="${esc(x.title)}"><div><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p></div></article>`;
  }
  function downloadItem(x){
    return `<a class="download-item" href="${esc(x.file)}" download="${esc(x.fileName||x.title)}"><span>${icon('download')}</span><b>${esc(x.title)}</b><small>${esc(x.kind)}</small></a>`;
  }
  function contactHtml(p){
    return `<div class="contact-buttons social-buttons">
      <a class="btn btn-whatsapp full" href="${whatsapp(p)}" target="_blank" rel="noopener">${icon('whatsapp')} تواصل واتساب برسالة جاهزة</a>
      <a class="btn btn-linkedin full" href="${esc(p.linkedin)}" target="_blank" rel="noopener">${icon('linkedin')} افتح LinkedIn</a>
      <a class="btn btn-google full" href="mailto:${esc(p.email)}">${icon('mail')} إرسال Gmail</a>
    </div>
    <div class="contact-list">
      <p class="contact-google">${icon('mail')} <a href="mailto:${esc(p.email)}">${esc(p.email)}</a></p>
      <p class="contact-whatsapp">${icon('phone')} <a href="${whatsapp(p)}" target="_blank" rel="noopener">${esc(p.phoneDisplay)}</a></p>
      <p>${icon('map')} ${esc(p.location)}</p>
    </div>`;
  }

  function bindMedia(d){
    $$('[data-open]').forEach(el=>{
      el.addEventListener('click', ev=>{
        if(ev.target.closest('a')) return;
        const type = el.dataset.type;
        const all = {skill:d.skills, document:d.documents, sheet:d.sheets, program:(d.programs || []), certificate:d.certificates, gallery:d.gallery}[type] || [];
        const item = all.find(v=>v.id === el.dataset.open);
        if(item) openViewer(item, type);
      });
    });
  }

  function openViewer(item, type){
    const src = type === 'document' ? (item.file || item.image) : (item.image || item.file || item.iconImage);
    let media = '';
    if(type === 'skill'){
      const visual = item.iconImage ? `<img class="viewer-skill-icon" src="${esc(item.iconImage)}" alt="${esc(item.name)}">` : `<div class="viewer-skill-icon icon-only">${icon(item.icon || 'star')}</div>`;
      media = `<div class="viewer-file skill-viewer">${visual}<h3>${esc(item.name)}</h3><small>${esc(item.level || '')}</small></div>`;
    }else if(isImage(src)) media = `<img src="${esc(src)}" alt="${esc(item.title||item.name)}">`;
    else if(isPdf(src)) media = `<iframe src="${esc(src)}" title="${esc(item.title||item.name)}"></iframe>`;
    else media = `<div class="viewer-file">${icon('file')}<h3>الملف جاهز للتحميل</h3><a class="btn btn-primary" href="${esc(item.file||src)}" download="${esc(item.fileName||item.title||item.name)}">تحميل الملف</a></div>`;
    const title = item.title || item.name || 'تفاصيل';
    const desc = item.description || item.issuer || item.category || '';
    $('#viewerShell').innerHTML = `<div class="viewer-media">${media}</div><div class="viewer-caption"><h3>${esc(title)}</h3><p>${esc(desc)}</p>${item.file?`<a class="mini-btn" href="${esc(item.file)}" target="_blank" rel="noopener">${icon('view')} فتح الملف</a><a class="mini-btn" href="${esc(item.file)}" download="${esc(item.fileName||title)}">${icon('download')} تحميل</a>`:''}</div>`;
    $('#viewer').classList.add('active');
    $('#viewer').setAttribute('aria-hidden','false');
  }
  function closeViewer(){ $('#viewer').classList.remove('active'); $('#viewer').setAttribute('aria-hidden','true'); $('#viewerShell').innerHTML=''; }

  function setupUI(){
    $('#menuToggle').addEventListener('click', ()=>$('#mainNav').classList.toggle('open'));
    $$('#mainNav a').forEach(a=>a.addEventListener('click',()=>$('#mainNav').classList.remove('open')));
    $('#viewerClose').addEventListener('click', closeViewer);
    $('#viewer').addEventListener('click', e=>{ if(e.target.id === 'viewer') closeViewer(); });
    document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeViewer(); });
    window.addEventListener('scroll',()=>$('#topbar').classList.toggle('scrolled', window.scrollY > 20));
    setTimeout(()=>$('#loader')?.classList.add('hide'), 450);
  }

  let obs;
  function revealRefresh(){
    if(obs) obs.disconnect();
    obs = new IntersectionObserver(entries=>entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('show'); }), {threshold:.12});
    $$('.reveal').forEach(el=>obs.observe(el));
  }

  setupUI();
  render(data());
  window.SnapStore.onChange(render);
})();
