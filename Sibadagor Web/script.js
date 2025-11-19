// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});

// Ambil elemen modal
const modal = document.getElementById("menuModal");
const modalImg = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalPrice = document.getElementById("modalPrice");
const closeBtn = document.querySelector(".close");
const waButton = document.getElementById("waButton");

// Nomor WhatsApp kamu (ganti sesuai nomor bisnis)
const whatsappNumber = "6282124037730"; // contoh: +62 diubah jadi 628...

// Saat klik harga menu
document.querySelectorAll(".menu-card .price").forEach(priceEl => {
  priceEl.addEventListener("click", (e) => {
    e.stopPropagation();

    const card = priceEl.closest(".menu-card");
    const imgSrc = card.getAttribute("data-image");
    const title = card.getAttribute("data-title");
    const price = card.getAttribute("data-price");

    // 🔹 Ambil bahasa aktif
    const currentLang = localStorage.getItem("language") || "id";
    const desc = currentLang === "en"
      ? card.getAttribute("data-desc-en")
      : card.getAttribute("data-desc");
    const priceLabel = currentLang === "en" ? "Price:" : "";
    if (currentLang === "en") {
      modalPrice.innerText = `Price: ${price}`;
    } else {
      modalPrice.innerText = `${price}`;
    }


    // Isi modal
    modalImg.src = imgSrc;
    modalTitle.innerText = title;
    modalDesc.innerText = desc;
    modalPrice.innerText = `${priceLabel} ${price}`;

    // 🔹 Isi link WhatsApp otomatis sesuai bahasa
    const message = currentLang === "en"
      ? `Hello Si Badagor! I'd like to order: *${title}* (%0APrice: ${price})`
      : `Halo Si Badagor! Saya mau pesan menu: *${title}* (%0AHarga: ${price})`;

    waButton.href = `https://wa.me/${whatsappNumber}?text=${message}`;

    // Tampilkan modal
    modal.style.display = "flex";
  });
});

// Tutup modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Tutup modal saat klik area luar
window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

// Smooth scroll backup
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});
