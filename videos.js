// ===============================================================
//  بيانات الموقع — هذا الملف الوحيد اللي تعدله
// ===============================================================

// ---------- المواد ----------
// code: رمز المادة كما في الجدول الجامعي (مثال: RIS400)
// name: اسم المادة
const COURSES = [
  { code: "RISK310", name: "Risk Strategy and Decision Making" },
  { code: "BIS311", name: "Risk Information Systems" },
  { code: "RISK408", name: "Business Continuity Planning" }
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
  },
  {
    title: "حل Exercise: Value of Information و Sensitivity Analysis",
    course: "RISK310",
    description: "قرار فتح فرع جديد في الرياض: حساب EV بدون معلومات، EVPI، و EVII، وهل يستاهل شراء Market research report بتكلفة 70,000 SAR، مع Sensitivity analysis لو نزل احتمال High demand إلى 30%.",
    youtube: "https://youtu.be/DkZIOIPbuNc"
  },
  {
    title: "حل Exercise 1: Data Quality — Four Pillars of RIS Integrity",
    course: "BIS311",
    description: "تدقيق 1,500 تقرير حوادث في Risk Information System وحساب نسبة Completeness و Accuracy و Timeliness و Consistency.",
    youtube: "https://youtu.be/_9j0knLcvz0"
  },
  {
    title: "حل Exercise 3: EMV و Upper/Lower Bounds و Sensitivity Analysis",
    course: "RISK310",
    description: "المقارنة بين إطلاق Product A و Product B: حساب EMV وتفسيره، وتحديد Upper و Lower bounds، و One-way sensitivity لو زاد احتمال Low demand بنسبة 10%.",
    youtube: "https://youtu.be/Ow4r4GCacBE"
  },
  {
    title: "حل Worksheet كامل: EMV و Expected Utility لقرار الاستثمار",
    course: "RISK310",
    description: "المقارنة بين High-risk stock و Low-risk stock و Savings account بعائد 500 SAR، مع رسوم وساطة 200 SAR و W₀ = 10,000 SAR، واختيار الأفضل حسب EMV و EU.",
    youtube: "https://youtu.be/C_0DZzBNZiE"
  },
  {
    title: "حل Exercise 2: EMV و Expected Utility من Utility Function Graph",
    course: "RISK310",
    description: "مشروع استثماري بأربع نتائج من ربح 3,500 SAR إلى خسارة 1,000 SAR: حساب EMV، وحساب Expected Utility بقراءة القيم من رسم Concave utility function.",
    youtube: "https://youtu.be/l0V8wfb3s_o"
  },
  {
    title: "حل Homework: BIA — Priority Index وتحديد MTD/RTO/RPO",
    course: "RISK408",
    description: "حادث إقليمي يعطّل عدة وظائف 12 ساعة: تقييم الأثر على مقياس 1–5 بأوزان Financial و Operational و Reputational و Regulatory، وحساب Priority Index، وتحديد MTD و RTO و RPO لأعلى وظيفتين.",
    youtube: "https://youtu.be/yhqi3pPPO2s"
  },
  {
    title: "حل Final Practice Exam – Question 2: Inherent و Residual Risk بـ 5×5 Risk Matrix",
    course: "BIS311",
    description: "تقييم خطر Conveyor Belt Failure قبل وبعد Preventive maintenance: حساب Inherent و Residual risk score وتصنيفهم، وشرح Risk migration وهل الـ Control خفّض Likelihood أو Impact.",
    youtube: "https://youtu.be/wwG5LDptmWI"
  },
  {
    title: "حل Exercise 2: Architecture Priority Score (APS)",
    course: "BIS311",
    description: "اعتماد Architecture جديدة لـ Risk Management Information System: حساب APS من Influence weight و Satisfaction rating لثلاث فئات Stakeholders.",
    youtube: "https://youtu.be/ckZWUjrR034"
  }
];
