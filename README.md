 # تطبيق قائمة المهام (To-Do List)

تطبيق سطح مكتب لإدارة المهام، مبني بـ **Electron** و **JavaScript**.

## المميزات

- **مهام نصية:** أضف مهامك اليومية العادية واحذفها بسهولة.
- **مهام مؤقتة:** حدّد وقتاً للمهمة، ويصلك **إشعار** عند حلول موعدها.
- **مهام مع صور:** أرفق صورة مع المهمة لتوضيحها.

## طريقة التشغيل

1. ثبّت [Node.js](https://nodejs.org) أولاً.
2. حمّل المشروع وافتح مجلده في الـ Terminal.
3. ثبّت المكتبات:

```bash
npm install
```

4. شغّل التطبيق:

```bash
npm start
```

## بناء نسخة جاهزة (اختياري)

```bash
npm run package-mac     # macOS
npm run package-win     # Windows
npm run package-linux   # Linux
```

تظهر النسخة الجاهزة داخل مجلد `release-builds`.



## التقنيات المستخدمة

- Electron
- HTML / CSS (SCSS) / JavaScript