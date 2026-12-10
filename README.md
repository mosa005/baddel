<div dir="rtl">

# نسّق — أدوات الملفات

حوّل ملفاتك إلى أي صيغة، واضغطها إلى الحجم الذي تريده، ورتّب صفحات PDF، وامسح أوراقك بالكاميرا.
**كل شيء يتم داخل متصفحك، ولا يُرفع أي ملف إلى أي خادم.**

## المميزات

| النوع | يقبل | يحوّل إلى |
|---|---|---|
| الصور | JPG, PNG, WEBP, GIF, BMP, SVG, ICO, AVIF, HEIC | PNG، JPG، WEBP، PDF، دمج عدة صور في PDF |
| PDF | PDF | صور لكل صفحة، نص، Word، دمج، ترتيب الصفحات وحذفها وتدويرها، تقسيم، تدوير، ضغط |
| الماسح | الكاميرا أو صورة لورقة | صفحة مقصوصة ومعدّلة الميل (ألوان محسّنة أو أبيض وأسود)، ثم PDF |
| Word | DOCX | PDF، HTML، نص، Markdown |
| الجداول | XLSX, XLS, ODS, CSV, TSV | Excel، CSV، JSON، HTML، PDF |
| النصوص | TXT, MD, HTML | PDF، Word، HTML، نص |
| البيانات | JSON | CSV، Excel، HTML |
| الخرائط | KMZ, KML (Google Earth) | KML ↔ KMZ |
| الضغط | الصور، PDF، Word، Excel، PowerPoint، وأي ملف آخر | نفس الصيغة بحجم أصغر، بثلاثة مستويات (خفيف، متوسط، عالٍ) أو حجم محدد مثل 500 KB، مع ملخص التوفير. وإذا لم يصغر الملف يبقى الأصل |
| ZIP | أي ملف | ملف ZIP واحد |

## طريقة الاستخدام

1. افتح التطبيق.
2. اضغط الدائرة البيضاء واختر ملفاتك، أو اسحبها إلى الصفحة، أو ابدأ من أداة في «الأدوات السريعة».
3. اختر الصيغة المطلوبة، ثم اضغط «ابدأ التحويل».
4. احفظ الملفات واحدًا واحدًا، أو كلها في ملف ZIP، أو شاركها مباشرة من الجوال.

## التشغيل على جهازك

البرنامج ملف واحد: `index.html`. حمّله وافتحه بأي متصفح حديث (Chrome، Edge، Safari، Firefox).
يحتاج اتصالًا بالإنترنت أول مرة فقط لتحميل أدوات التحويل، وبعدها يعمل بدون إنترنت (`sw.js`).

## المكتبات المستخدمة

[pdf.js](https://mozilla.github.io/pdf.js/) ·
[pdf-lib](https://pdf-lib.js.org/) ·
[SheetJS](https://sheetjs.com/) ·
[mammoth.js](https://github.com/mwilliamson/mammoth.js) ·
[JSZip](https://stuk.github.io/jszip/) ·
[html2pdf.js](https://github.com/eKoopmans/html2pdf.js) ·
[marked](https://marked.js.org/) ·
[heic2any](https://github.com/alexcorvi/heic2any)

## الرخصة

[MIT](LICENSE)

</div>
