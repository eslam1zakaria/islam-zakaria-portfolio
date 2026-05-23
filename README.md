# SnapFolio - GitHub + Netlify CMS Version

هذه النسخة مبنية على نفس الموقع الذي أرسلته، بدون تغيير شكل الموقع أو تفاصيله الأساسية.
تم فقط إضافة لوحة إدارة Online باستخدام Decap CMS + Netlify Identity + Git Gateway.

## الملفات المهمة

- `index.html` الموقع الرئيسي
- `content/data.json` قاعدة بيانات المحتوى داخل GitHub
- `admin/` لوحة الإدارة الجديدة
- `assets/` الصور والملفات والتنسيقات
- `netlify.toml` إعداد Netlify

## طريقة الرفع المختصرة

1. ارفع محتويات هذا الفولدر إلى GitHub، وليس الفولدر نفسه.
2. لازم يظهر في جذر الريبو:
   - `index.html`
   - `admin/`
   - `assets/`
   - `content/`
   - `netlify.toml`
3. في Netlify اختر: Add new site → Import from GitHub.
4. Build command: اتركه فارغ.
5. Publish directory: اكتب `.`
6. بعد النشر: Site configuration → Identity → Enable Identity.
7. فعّل Git Gateway.
8. من Identity اعمل Invite للإيميل الخاص بك.
9. افتح `/admin/` وسجل دخولك.

## مهم

بعد أي تعديل من لوحة الإدارة، Decap CMS يحفظ التغيير في GitHub داخل `content/data.json`، وNetlify يعيد نشر الموقع تلقائيًا. التعديل يظهر للناس بعد انتهاء الـ Deploy، غالبًا خلال دقيقة أو دقيقتين.

هذه ليست Local Storage. هذه نسخة Git-backed CMS، أي أن الزوار يرون التعديلات بعد النشر.
