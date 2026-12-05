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
    photo: "img/us.jpg",
    message: "Dearest yoyo ♥️\nI miss you so much. I hope you will be here ASAP. I thought too much to make this day special and I got that ✨😚\nHappy birthday, Suli’s Mommy 💋"
  },

  // اسم المجموعة اللي الرسايل هتتحفظ فيها في Firestore
  collection: "yoyo_wishes",

  // الصقي هنا firebaseConfig (ممكن نفس اللي في تطبيق Miss Ayoya)
  // طول ما apiKey مكتوب فيها PASTE الموقع هيشتغل "تجريبي" على جهازك بس
  firebase: {
    apiKey: "AIzaSyDRrJAOQIo-JxPpkjAa9K9rQNJpXYeSDOg",
    authDomain: "gen-lang-client-0244358424.firebaseapp.com",
    projectId: "gen-lang-client-0244358424",
    storageBucket: "gen-lang-client-0244358424.firebasestorage.app",
    messagingSenderId: "1092035885523",
    appId: "1:1092035885523:web:a508545f427ebf84491726"
  }
};
