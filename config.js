// ============================================================
//  إعدادات الموقع — غيّري هنا بس
// ============================================================
window.WISHES_CONFIG = {
  // الاسم اللي هيظهر في الموقع
  friendName: "Miss Yoyo",

  // خط الجوابات — افتحي fonts.html واختاري، وبعدين اكتبي اسمه هنا بالظبط
  // الاختيارات: "Great Vibes" , "Parisienne" , "Alex Brush" , "Dancing Script" , "Pinyon Script"
  letterFont: "Great Vibes",

  // جوابك انتي — بيظهر أول واحد بشكل مميز
  myLetter: {
    from: "Miss Ayoya",
    env: "env06",           // شكل الظرف (env01 لحد env12)
    photo: "",              // لو عايزة صورة: حطيها في فولدر img واكتبي هنا مثلاً "img/us.jpg"
    message: "Happy birthday to my dearest friend! 💕\nYour students wrote these letters with all their love. I hope they make you smile today."
  },

  // اسم المجموعة اللي الرسايل هتتحفظ فيها في Firestore
  collection: "yoyo_wishes",

  // الصقي هنا firebaseConfig (ممكن نفس اللي في تطبيق Miss Ayoya)
  // طول ما apiKey مكتوب فيها PASTE الموقع هيشتغل "تجريبي" على جهازك بس
  firebase: {
    apiKey: "PASTE_YOUR_API_KEY",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  }
};
