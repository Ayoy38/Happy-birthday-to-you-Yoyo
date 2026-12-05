// Shared data layer: Firebase Firestore when configured, local demo otherwise.
const CFG = window.WISHES_CONFIG;
export const DEMO = !CFG.firebase.apiKey || CFG.firebase.apiKey.includes("PASTE");

const V = "10.12.2";
let fs = null, db = null;

async function fb() {
  if (db) return;
  const app = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  fs = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
  const a = app.initializeApp(CFG.firebase, "wishes");
  // This project's database is a named one (not "(default)")
  const DB_ID = CFG.databaseId || "ai-studio-missayoya-a965264c-05aa-42db-8bc3-acf9ab540f4e";
  db = fs.initializeFirestore(a, { experimentalAutoDetectLongPolling: true }, DB_ID);
}

const LS = "wishes_demo_" + CFG.collection;
function demoRead() {
  try { return JSON.parse(localStorage.getItem(LS) || "[]"); } catch { return []; }
}

export async function addWish(w) {
  if (DEMO) {
    const all = demoRead();
    all.push({ ...w, id: "d" + Date.now(), createdAt: Date.now() });
    try { localStorage.setItem(LS, JSON.stringify(all)); } catch { throw new Error("storage"); }
    return;
  }
  await fb();
  const write = fs.addDoc(fs.collection(db, CFG.collection), { ...w, createdAt: fs.serverTimestamp() });
  const limit = new Promise((_, rej) => setTimeout(() => rej(new Error("timeout: could not reach the database")), 20000));
  await Promise.race([write, limit]);
}

export async function watchWishes(cb, onErr) {
  if (DEMO) {
    let all = demoRead();
    if (!all.length) all = SAMPLES;
    cb(all);
    return;
  }
  await fb();
  const q = fs.query(fs.collection(db, CFG.collection), fs.orderBy("createdAt", "asc"));
  fs.onSnapshot(q, snap => {
    cb(snap.docs.map(d => {
      const x = d.data();
      return { ...x, id: d.id, createdAt: x.createdAt?.toMillis?.() ?? Date.now() };
    }));
  }, onErr);
}

// Shown only in demo mode (before Firebase is connected) so the design can be previewed.
const SAMPLES = [
  { id: "s1", name: "Malak", cls: "4A", env: "env01", sticker: "🎂", message: "Happy birthday Miss Yoyo! We miss you so much in class. Kiss the baby for us 💕" },
  { id: "s2", name: "Omar", cls: "4C", env: "env08", sticker: "⭐", message: "You are the best teacher ever. Come back soon please!" },
  { id: "s3", name: "Jana", cls: "4B", env: "env02", sticker: "🦋", message: "كل سنة وحضرتك طيبة يا ميس، وحشتينا جدًا وربنا يخليلك البيبي ❤️" },
  { id: "s4", name: "Youssef", cls: "4A", env: "env05", sticker: "🎈", message: "Happy birthday! I got full mark in the quiz for you 😄" },
  { id: "s5", name: "Farida", cls: "4C", env: "env12", sticker: "🌸", message: "I hope your day is full of cake and sleep 😴🍰" },
  { id: "s6", name: "Adam", cls: "4B", env: "env03", sticker: "💖", message: "Happy birthday Miss! Our class is not the same without you." },
  { id: "s7", name: "Lojain", cls: "4A", env: "env10", sticker: "🍰", message: "Wishing you and the baby a beautiful year 🌷" },
  { id: "s8", name: "Hamza", cls: "4C", env: "env04", sticker: "⭐", message: "Happy birthday to the coolest teacher in the galaxy!" }
];
