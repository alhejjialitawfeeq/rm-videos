# rm-videos — موقع شروحات RM | ALI TAWFEEQ

موقع ثابت (HTML/CSS/JS بدون build) منشور على GitHub Pages.

## الملفات
- `videos.js` — قائمة الفيديوهات. أي إضافة/تعديل فيديو يكون هنا فقط.
- `index.html` — التصميم والمنطق (بحث، فلترة حسب المادة، مشغّل YouTube منبثق).

## قواعد
- الفيديوهات مستضافة على YouTube (Unlisted/Public) وتنعرض embed. لا ترفع ملفات فيديو للمستودع (حد GitHub 100MB).
- حقل `youtube` يقبل أي شكل رابط YouTube؛ إذا فاضي يظهر الكرت "قريباً".
- الواجهة عربية RTL، والمصطلحات التقنية (RTO, BIA, Expected Loss...) تبقى بالإنجليزي.
- بعد أي تعديل: commit ثم push على main — GitHub Pages ينشر تلقائياً خلال دقيقة.
