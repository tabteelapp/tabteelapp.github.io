// ============================================================
//  إعدادات موقع «تبتيل - Tabteel»
//  عدّل الروابط هنا فقط، وسيتحدّث الموقع تلقائيًا دون لمس التصميم.
// ============================================================
const TABTEEL_CONFIG = {
  // رابط التحميل المباشر لملف Android APK (من GitHub Releases)
  // اتركه فارغًا "" لإظهار زر «قريبًا» بدل رابط التحميل.
  apkDownloadUrl: "https://github.com/tabteelapp/tabteelapp.github.io/releases/download/v1.0.0/Tabteel-Android-Offline-Story-Scenes.apk",
  apkVersion: "1.0.0",

  // رابط صفحة التطبيق على Google Play
  googlePlayUrl: "https://play.google.com/store/apps/details?id=com.aistudio.tabteel.nqrkzt",
  // false = يظهر «قريبًا على Google Play» | true = رابط تحميل مباشر
  showGooglePlayLive: false,

  // رابط صفحة التطبيق على App Store
  appStoreUrl: "",
  // false = يظهر «قريبًا على App Store» | true = رابط تحميل مباشر
  showAppStoreLive: false,

  // رابط صفحة فيسبوك «تبتيل - Tabteel» (اتركه فارغًا لإخفاء الرابط)
  facebookPageUrl: "https://www.facebook.com/tabteelapp",

  // بريد التواصل الرسمي
  contactEmail: "contact@tabteelapp.com",

  // روابط MP4 مباشرة من Hugging Face لكل لغة.
  // اترك أي لغة فارغة "" وسيظهر مكانها ملصق أنيق «الفيديو التعريفي قريبًا».
  videos: {
    ar: "https://huggingface.co/datasets/tabteel/tabteel-story-audio/resolve/main/promo/tabteel-promo-ar.mp4", // العربية
    en: "https://huggingface.co/datasets/tabteel/tabteel-story-audio/resolve/main/promo/tabteel-promo-en.mp4", // English
    fr: "https://huggingface.co/datasets/tabteel/tabteel-story-audio/resolve/main/promo/tabteel-promo-fr.mp4", // Français
    ur: "https://huggingface.co/datasets/tabteel/tabteel-story-audio/resolve/main/promo/tabteel-promo-ur.mp4"  // اردو
  },

  // آراء مستخدمين حقيقية معتمدة فقط. مثال:
  // { name: "الاسم", country: "الدولة", rating: 5, text: { ar: "...", en: "...", fr: "...", ur: "..." } }
  reviews: []
};
