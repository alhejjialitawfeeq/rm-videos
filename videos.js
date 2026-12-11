// ===============================================================
//  بيانات الموقع — هذا الملف الوحيد اللي تعدله
// ===============================================================

// ---------- المواد ----------
// code: رمز المادة كما في الجدول الجامعي (مثال: RIS400)
// name: اسم المادة
const COURSES = [
  { code: "RIS400", name: "مثال: Risk Analysis" },
  { code: "BCM410", name: "مثال: Business Continuity Management" },
  { code: "RIS420", name: "مثال: Enterprise Risk Management" }
];

// ---------- الفيديوهات ----------
// course:  رمز المادة من القائمة فوق (لازم يطابقه حرفياً)
// youtube: رابط الفيديو من YouTube (Unlisted أو Public)
//          اتركه "" إذا الفيديو لسا ما انرفع — يظهر "قريباً"
const VIDEOS = [
  {
    title: "مثال: حل معادلة Expected Loss",
    course: "RIS400",
    description: "شرح خطوة بخطوة لحساب الخسارة المتوقعة مع مثال محلول.",
    youtube: ""
  },
  {
    title: "مثال: حساب RTO و RPO",
    course: "BCM410",
    description: "طريقة تحديد RTO و RPO من نتائج BIA.",
    youtube: ""
  },
  {
    title: "مثال: مصفوفة المخاطر Probability × Impact",
    course: "RIS420",
    description: "كيف تقيّم الخطر وتحدد مستواه في المصفوفة.",
    youtube: ""
  }
];
