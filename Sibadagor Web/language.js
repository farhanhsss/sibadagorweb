// 🌐 Sistem Bahasa Global untuk Seluruh Halaman Si Badagor
const translations = {
  id: {
    // 🔹 Navbar & Footer
    "nav-home": "Halaman Utama",
    "nav-menu": "Menu",
    "nav-about": "Tentang",
    "footer": "© 2025 Si Badagor — Lezat, Gurih, Bahagia!",

    // 🔹 Home Page
    "hero-title": "Lezatnya Ikan & Bento Khas Si Badagor",
    "hero-subtitle": "Hidangan siap saji berbahan dasar ikan segar — gurih, bergizi, dan mengenyangkan!",
    "hero-btn": "Lihat Menu",
    "highlight-title": "Menu Favorit Kami",
    "price-label": "Harga:",
    "about-title": "Tentang Si Badagor",
    "about-desc": "Si Badagor menghadirkan cita rasa ikan gurih dalam aneka gorengan dan paket bento siap saji. Dibuat dengan bahan segar, halal, dan penuh cinta 💛 Nikmati pengalaman makan ikan yang berbeda — cepat, lezat, dan bergizi!",
    "about-btn": "Baca Selengkapnya",
    "testimoni-title": "Kata Mereka",
    "testi-1": "\"Dory Steak-nya enak banget, lembut dan gurih! Wajib coba!\"",
    "testi-1-name": "- Rina, Mahasiswa",
    "testi-2": "\"Harga terjangkau tapi rasanya kayak resto mahal, recommended!\"",
    "testi-2-name": "- Dimas, Pegawai Kantoran",
    "testi-3": "\"Pas buat acara kantor, anak-anak juga suka banget bentonya.\"",
    "testi-3-name": "- Sari, HRD",
    "contact-title": "Hubungi Kami",
    "contact-desc": "Kami siap melayani pesanan kamu dengan cepat dan hangat 💛",
    "menu-detail-btn": "Pesan via WhatsApp",

    // 🔹 Menu Page
    "menu-title": "Menu Andalan Kami",

    // 🔹 About Page
    "about-title": "Tentang Si Badagor",
    "about-desc": "Si Badagor lahir dari semangat untuk menghadirkan kelezatan ikan gurih yang praktis dan bergizi. Kami percaya bahwa makanan cepat saji tidak harus kalah sehat dan nikmat. Dari dapur kecil di Bandung, kami mulai mengolah ikan segar menjadi gorengan khas dan paket bento yang disukai banyak orang.",
    "vision": "Visi:",
    "vision-desc": "Menjadi pilihan utama makanan ikan cepat saji di Indonesia.",
    "mission": "Misi:",
    "mission-1": "Menyajikan makanan ikan yang lezat, bergizi, dan terjangkau.",
    "mission-2": "Memberdayakan bahan lokal dan pelaku UMKM sekitar.",
    "mission-3": "Menjaga standar kualitas dan pelayanan terbaik bagi pelanggan.",
    "commit-title": "Komitmen Kami",
    "commit-desc": "Semua menu Si Badagor dibuat menggunakan bahan baku ikan pilihan yang segar setiap hari. Kami tidak hanya menjaga cita rasa, tapi juga memastikan setiap porsi mengandung nutrisi yang baik untuk tubuh.",
    "commit-strong": "Halal, higienis, dan penuh cinta 💛",
    "contact-address": "📍 Warung Si Badagor, Jl. Purnawarman No. 45, Bandung",
    "contact-phone": "📞 0851-7310-2075",
  },

  en: {
    // 🔹 Navbar & Footer
    "nav-home": "Home",
    "nav-menu": "Menu",
    "nav-about": "About",
    "footer": "© 2025 Si Badagor — Tasty, Crispy, Happy!",

    // 🔹 Home Page
    "hero-title": "Delicious Fish & Bento by Si Badagor",
    "hero-subtitle": "Fresh fish-based meals — tasty, nutritious, and filling!",
    "hero-btn": "See Menu",
    "highlight-title": "Our Favorite Menu",
    "price-label": "Price",
    "about-title": "About Si Badagor",
    "about-desc": "Si Badagor brings the savory taste of fish through delicious fried snacks and ready-to-eat bento boxes. Made with fresh, halal ingredients and full of love 💛 Enjoy a new fish experience — fast, tasty, and healthy!",
    "about-btn": "Read More",
    "testimoni-title": "What They Say",
    "testi-1": "\"The Dory Steak is super delicious, soft, and flavorful! Must try!\"",
    "testi-1-name": "- Rina, Student",
    "testi-2": "\"Affordable price but tastes like fine dining! Highly recommended!\"",
    "testi-2-name": "- Dimas, Office Worker",
    "testi-3": "\"Perfect for office events, even kids love the bento!\"",
    "testi-3-name": "- Sari, HR Manager",
    "contact-title": "Contact Us",
    "contact-desc": "We’re ready to serve your order quickly and warmly 💛",
    "menu-detail-btn": "Order via WhatsApp",

    // 🔹 Menu Page
    "menu-title": "Our Signature Menu",

    // 🔹 About Page
    "about-title": "About Si Badagor",
    "about-desc": "Si Badagor was born from the spirit of bringing delicious and nutritious fish dishes. We believe that fast food can be both healthy and tasty. Starting from a small kitchen in Bandung, we began making signature fried fish and bento loved by many.",
    "vision": "Vision:",
    "vision-desc": "To become Indonesia's top choice for quick fish meals.",
    "mission": "Mission:",
    "mission-1": "Serve delicious, nutritious, and affordable fish dishes.",
    "mission-2": "Empower local ingredients and small businesses.",
    "mission-3": "Maintain top quality standards and excellent customer service.",
    "commit-title": "Our Commitment",
    "commit-desc": "All Si Badagor dishes are made from carefully selected fresh fish every day. We not only maintain great taste but also ensure every portion provides good nutrition.",
    "commit-strong": "Halal, hygienic, and made with love 💛",
    "contact-address": "📍 Si Badagor Shop, Jl. Purnawarman No. 45, Bandung",
    "contact-phone": "📞 +62 851-7310-2075",
  }
};

// 🚀 Fungsi untuk mengubah bahasa
function setLanguage(lang) {
  document.querySelectorAll("[data-lang]").forEach((el) => {
    const key = el.getAttribute("data-lang");
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });

  // simpan ke localStorage
  localStorage.setItem("language", lang);

  // aktifkan tombol
  document.querySelectorAll(".language-switch button").forEach(btn => btn.classList.remove("active"));
  document.getElementById(`lang-${lang}`).classList.add("active");
}

// 🔘 Event listener
document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("language") || "id";
  setLanguage(savedLang);
  
  // 🔄 Update deskripsi menu sesuai bahasa
function updateMenuDescriptions(lang) {
  document.querySelectorAll(".menu-card").forEach(card => {
    const descID = card.getAttribute("data-desc");
    const descEN = card.getAttribute("data-desc-en");
    const descElement = card.querySelector(".menu-desc");

    if (descElement) {
      descElement.textContent = lang === "en" ? descEN : descID;
    }
  });
  updateMenuDescriptions(lang);
}


  document.getElementById("lang-id").addEventListener("click", () => setLanguage("id"));
  document.getElementById("lang-en").addEventListener("click", () => setLanguage("en"));
});
