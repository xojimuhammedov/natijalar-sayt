/* =========================================================
   SAYT MA'LUMOTLARI — faqat shu faylni tahrirlang.
   Sahifadagi barcha raqamlar (jami, foiz, eng yuqori ball,
   daraja bo'yicha taqsimot, filtrlar) shu yerdan hisoblanadi.
   Hozirgi ism va ballar — NAMUNA. Haqiqiy natijalar bilan almashtiring.
   ========================================================= */

window.SITE = {
  name: "Ustoz Ismi",               // logotip yonidagi asosiy nom
  subtitle: "ACADEMY NOMI",         // nom ostidagi kichik yozuv
  initials: "UI",                   // logotip belgisidagi harflar
  managerUrl: "https://t.me/username_manager?text=Assalomu%20alaykum!%20Kursga%20yozilmoqchiman",
  managerHandle: "@username_manager",
  channelUrl: "https://t.me/kanal_nomi",
  channelHandle: "@kanal_nomi",
  description: "Kurslar haqida qisqa tavsif: qaysi fan, qanday formatda, kimlar uchun. Shu matn footerda chiqadi.",
  tagline: "Ilm sari ilk qadamingiz",
  year: 2026,
};

/* Imtihon turlari: nomi va maksimal ball */
window.EXAMS = [
  { id: "A", name: "Imtihon A", max: 150 },
  { id: "B", name: "CEFR / Multilevel", max: 75 },
];

/* Darajalar — yuqoridan pastga tartibda. "high: true" = "B2 va undan yuqori" hisobiga kiradi */
window.LEVELS = [
  { id: "C1", high: true },
  { id: "B2", high: true },
  { id: "B1", high: false },
];

/* Muddat guruhlari (natijaga qancha vaqtda kelingani) */
window.DURATIONS = ["1 oy", "1,5–6 oy", "8–11 oy"];

/* Natijalar ro'yxati.
   level    — LEVELS dagi id
   exam     — EXAMS dagi id
   duration — DURATIONS dagi qiymat (aynan shunday yozilsin)
   label    — jadvalda ko'rinadigan muddat (masalan "1,5 oy"); bo'sh bo'lsa duration ishlatiladi
   post     — e'lon qilingan asl post havolasi (Telegram va h.k.) */
window.RESULTS = [
  { level: "C1", name: "Namuna A.", exam: "A", course: "Kurs 1", duration: "1 oy",     score: 121,   post: "#" },
  { level: "C1", name: "Namuna B.", exam: "A", course: "Kurs 1", duration: "1 oy",     score: 112.5, post: "#" },
  { level: "C1", name: "Namuna D.", exam: "A", course: "Kurs 2", duration: "1 oy",     score: 104,   post: "#" },
  { level: "C1", name: "Namuna E.", exam: "A", course: "Kurs 2", duration: "1 oy",     score: 98.4,  post: "#" },
  { level: "C1", name: "Namuna F.", exam: "A", course: "Kurs 3", duration: "8–11 oy",  label: "10 oy", score: 101.2, post: "#" },
  { level: "C1", name: "Namuna G.", exam: "A", course: "Kurs 4", duration: "1,5–6 oy", label: "2 oy",  score: 93,    post: "#" },
  { level: "C1", name: "Namuna H.", exam: "B", course: "Kurs 5", duration: "1 oy",     score: 64,    post: "#" },
  { level: "B2", name: "Namuna I.", exam: "A", course: "Kurs 1", duration: "1 oy",     score: 90.5,  post: "#" },
  { level: "B2", name: "Namuna J.", exam: "A", course: "Kurs 2", duration: "1 oy",     score: 85,    post: "#" },
  { level: "B2", name: "Namuna K.", exam: "A", course: "Kurs 4", duration: "1,5–6 oy", label: "3 oy",  score: 80.2,  post: "#" },
  { level: "B2", name: "Namuna L.", exam: "A", course: "Kurs 3", duration: "8–11 oy",  label: "9 oy",  score: 76,    post: "#" },
  { level: "B2", name: "Namuna M.", exam: "B", course: "Kurs 5", duration: "1 oy",     score: 61,    post: "#" },
  { level: "B2", name: "Namuna N.", exam: "B", course: "Kurs 5", duration: "1 oy",     score: 58,    post: "#" },
  { level: "B2", name: "Namuna O.", exam: "B", course: "Kurs 5", duration: "1 oy",     score: 55.5,  post: "#" },
  { level: "B2", name: "Namuna P.", exam: "B", course: "Kurs 4", duration: "1,5–6 oy", label: "1,5 oy", score: 53,  post: "#" },
  { level: "B2", name: "Namuna Q.", exam: "B", course: "Kurs 5", duration: "1 oy",     score: 51,    post: "#" },
  { level: "B1", name: "Namuna R.", exam: "A", course: "Kurs 2", duration: "1 oy",     score: 69,    post: "#" },
  { level: "B1", name: "Namuna S.", exam: "B", course: "Kurs 5", duration: "1 oy",     score: 48,    post: "#" },
  { level: "B1", name: "Namuna T.", exam: "B", course: "Kurs 5", duration: "1 oy",     score: 44.5,  post: "#" },
  { level: "B1", name: "Namuna U.", exam: "B", course: "Kurs 4", duration: "1,5–6 oy", label: "4 oy",  score: 41,    post: "#" },
];
