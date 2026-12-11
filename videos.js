// ===============================================================
//  بيانات الموقع — هذا الملف الوحيد اللي تعدله
// ===============================================================

// ---------- المواد ----------
// code: رمز المادة كما في الجدول الجامعي (مثال: RIS400)
// name: اسم المادة
const COURSES = [
  { code: "RISK310", name: "Risk Strategy and Decision Making" }
];

// ---------- الفيديوهات ----------
// course:  رمز المادة من القائمة فوق (لازم يطابقه حرفياً)
// youtube: رابط الفيديو من YouTube (Unlisted أو Public)
//          اتركه "" إذا الفيديو لسا ما انرفع — يظهر "قريباً"
const VIDEOS = [
  {
    title: "حل ورقة العمل — Exercise 1: Expected Utility",
    course: "RISK310",
    description: "مقارنة استراتيجيتي High-risk و Low-risk stock مع رسوم وساطة 100 SAR، واختيار الأفضل لمستثمر Risk-averse بدالة U(W) = ln(W) عند W₀ = 2000 SAR.",
    youtube: "https://youtu.be/ClPjyA_Jf7Y"
  }
];
