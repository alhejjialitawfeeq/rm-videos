# rm-videos — موقع شروحات RM | ALI TAWFEEQ

موقع ثابت (HTML/CSS/JS بدون build) منشور على GitHub Pages.

## الملفات
- `videos.js` — قائمة الفيديوهات. أي إضافة/تعديل فيديو يكون هنا فقط.
- `index.html` — التصميم والمنطق (بحث، فلترة حسب المادة، مشغّل YouTube منبثق، قسم "عن الشروحات").
- `logo.png` / `favicon.png` — شعار قناة RM | Ali Tawfeeq (كحلي وذهبي). ألوان الموقع مبنية عليه.

## قواعد
- الفيديوهات مستضافة على YouTube (Unlisted/Public) وتنعرض embed. لا ترفع ملفات فيديو للمستودع (حد GitHub 100MB).
- حقل `youtube` يقبل أي شكل رابط YouTube؛ إذا فاضي يظهر الكرت "قريباً".
- الواجهة عربية RTL، والمصطلحات التقنية (RTO, BIA, Expected Loss...) تبقى بالإنجليزي.
- بعد أي تعديل: commit ثم push على main — GitHub Pages ينشر تلقائياً خلال دقيقة.
- رابط Telegram: https://t.me/+LrCfQXjUvYdlNDk0 (رابط دعوة — إذا تغيّر حدّثه في index.html).
- أي تعديل تصميم يُفحص على الجوال (390px) وما يكون فيه scroll أفقي.
