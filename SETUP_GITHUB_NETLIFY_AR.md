# خطوات تشغيل لوحة الإدارة على Netlify

## 1) GitHub
ارفع محتويات فولدر الموقع مباشرة داخل الريبو. لا ترفع الفولدر كاملًا داخل الريبو.

الصحيح:
```
index.html
admin/
assets/
content/
netlify.toml
```

## 2) Netlify
- Add new site
- Import an existing project
- اختر GitHub
- اختر الريبو
- Build command: فارغ
- Publish directory: `.`

## 3) تفعيل الأدمن
- افتح Netlify Site configuration
- Identity → Enable Identity
- Services / Git Gateway → Enable Git Gateway
- Identity → Invite users → اكتب إيميلك
- افتح الإيميل واعمل قبول للدعوة
- افتح رابط الموقع ثم `/admin/`

## 4) طريقة التعديل
من لوحة الإدارة عدّل أي قسم ثم Save. سيعمل Netlify Deploy تلقائي، وبعدها يظهر التعديل لكل الناس.
