# منيو مشويات الباشا – EL BASHA GRILL

منيو إلكتروني تفاعلي كامل لمشويات الباشا مع **لوحة تحكم سحابية** بنفس هوية المطعم و**دعم تثبيت التطبيق (PWA)** للأندرويد والآيفون، مُجهز للنشر على **Cloudflare Pages + Cloudflare KV**.

## الملفات

- `index.html` : المنيو الرئيسي (الهيرو، زر تثبيت الابليكيشن، البحث والفلاتر، السلة، الفوتر).
- `style.css` : التصميم الكامل بهوية مشويات الباشا والأنيميشن.
- `script.js` : منطق العرض، البحث، الفلاتر، السلة، واتساب، والمزامنة السحابية.
- `menu-data.js` : طبقة البيانات المشتركة (`ELBASHA_STORE`) بين المنيو ولوحة التحكم.
- `admin.html` : لوحة التحكم الكاملة (إدارة الأقسام، الأصناف، الأحجام، الأسعار، الإعلان، الإعدادات، تغيير كلمة المرور، النسخ الاحتياطي).
- `pwa.js` + `sw.js` + `manifest.json` + `assets/icons/` : دعم التثبيت كـ تطبيق (Android / iOS).
- `functions/api/auth.js` : تحقق وتغيير كلمة المرور عبر Cloudflare Secret / KV (بدون أي كلمات مرور داخل الكود).
- `functions/api/menu.js` : API قراءة وحفظ بيانات المنيو عبر Cloudflare KV.

## إعداد Cloudflare Pages

1. اربط المستودع بمشروع Cloudflare Pages على فرع `main` (بدون build command، و Output directory: `/`).
2. من **Settings → Bindings** أضف KV namespace باسم متغير **`MENU_KV`**.
3. من **Settings → Variables and secrets** أضف Secret باسم **`ADMIN_PASSWORD`** بقيمة كلمة المرور المطلوبة.
4. أعد النشر ليتم تفعيل المتغيرات ووظائف `/api/*`.
