// ====================== GREENOVA PAGE (DOM VERSION + PARTICLE) ======================
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  body.innerHTML = ""; // Kosongkan body agar bersih

  // ========== CANVAS PARTICLES ==========
  const canvas = document.createElement("canvas");
  canvas.className = "greenova-particles";
  body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const particles = Array.from({ length: 90 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 2 + 1,
    dx: (Math.random() - 0.5) * 0.4,
    dy: (Math.random() - 0.5) * 0.4,
  }));

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    requestAnimationFrame(drawParticles);
  }
  drawParticles();

  // ========== HEADER ==========
  const header = document.createElement("header");
  header.className = "page-header";
  const headerContainer = document.createElement("div");
  headerContainer.setAttribute("data-aos", "zoom-in");

  const icon = document.createElement("i");
  icon.className = "fa-solid fa-house fa-3x";

  const h1 = document.createElement("h1");
  h1.textContent = "Sustainable Living (Gaya Hidup Berkelanjutan)";

  const pHeader = document.createElement("p");
  pHeader.textContent = "Membuat Perubahan Besar dari Kebiasaan Kecil di Rumah";

  headerContainer.append(icon, h1, pHeader);
  header.appendChild(headerContainer);
  body.appendChild(header);

  // ========== SECTION KONTEN ==========
  const section = document.createElement("section");
  section.className = "content-materi";

  // ---- Bagian 1 ----
  const div1 = document.createElement("div");
  div1.setAttribute("data-aos", "fade-up");

  const h2a = document.createElement("h2");
  h2a.textContent = "Mulai Selamatkan Bumi dari Dapur dan Kamar Anda";
  const p1 = document.createElement("p");
  p1.textContent =
    "Sustainable Living adalah filosofi hidup di mana kita berusaha mengurangi jejak ekologis kita secara individu. Artinya, setiap keputusan konsumsi dan kebiasaan harian kita harus mempertimbangkan dampaknya pada sumber daya alam dan lingkungan.";
  const p2 = document.createElement("p");
  p2.textContent =
    "Modul ini adalah panduan praktis untuk semua orang—dari pemula hingga yang sudah mahir—tentang cara membuat pilihan yang lebih hijau, hemat energi, dan meminimalisir sampah dalam kehidupan sehari-hari.";
  div1.append(h2a, p1, p2);
  section.appendChild(div1);

  // ---- Bagian 2: Prinsip 4R ----
  const div2 = document.createElement("div");
  div2.setAttribute("data-aos", "fade-up");

  const h2b = document.createElement("h2");
  h2b.textContent = "Prinsip 4R dalam Gaya Hidup";
  const p3 = document.createElement("p");
  p3.textContent =
    "Sederhanakan kehidupan Anda dan kurangi sampah dengan mengikuti prinsip dasar 4R (yang dikembangkan dari 3R klasik):";

  const ul4R = document.createElement("ul");
  ul4R.className = "action-list";

  const prinsipData = [
    { icon: "fa-ban", title: "Refuse (Tolak)", text: "Tolak barang-barang yang tidak perlu, terutama barang sekali pakai seperti sedotan plastik, kantong plastik, atau flyer promosi." },
    { icon: "fa-rotate-left", title: "Reduce (Kurangi)", text: "Kurangi konsumsi secara keseluruhan. Beli hanya yang benar-benar Anda butuhkan; kurangi limbah makanan; kurangi penggunaan listrik." },
    { icon: "fa-wrench", title: "Reuse (Gunakan Kembali)", text: "Gunakan kembali wadah, botol minum, dan tas belanja. Perbaiki barang yang rusak alih-alih langsung membuangnya." },
    { icon: "fa-recycle", title: "Recycle (Daur Ulang)", text: "Pilah sampah dengan benar (organik, anorganik, B3) dan pastikan sampah non-organik diolah melalui fasilitas daur ulang." },
  ];

  prinsipData.forEach((item, i) => {
    const li = document.createElement("li");
    li.setAttribute("data-aos", "fade-right");
    li.setAttribute("data-aos-delay", i * 100);
    li.innerHTML = `<i class="fa-solid ${item.icon}"></i> <b>${item.title}:</b> ${item.text}`;
    ul4R.appendChild(li);
  });

  div2.append(h2b, p3, ul4R);
  section.appendChild(div2);

  // ---- Bagian 3: Tips Praktis ----
  const div3 = document.createElement("div");
  div3.setAttribute("data-aos", "fade-up");
  const h2c = document.createElement("h2");
  h2c.textContent = "Tips Praktis di Rumah";
  const p4 = document.createElement("p");
  p4.textContent = "Berikut adalah beberapa langkah nyata yang dapat Anda mulai hari ini:";

  const ulTips = document.createElement("ul");
  const tips = [
    "Hemat Energi: Cabut steker peralatan elektronik saat tidak digunakan, ganti lampu dengan LED, dan atur suhu AC lebih tinggi.",
    "Hemat Air: Mandi lebih cepat, matikan keran saat menyikat gigi, dan kumpulkan air bekas cuci sayur untuk menyiram tanaman.",
    "Beralih ke Transportasi Hijau: Prioritaskan berjalan kaki, bersepeda, atau menggunakan transportasi umum daripada kendaraan pribadi.",
    "Diet Sadar Lingkungan: Kurangi konsumsi daging (terutama daging merah) dan dukung produk lokal yang mengurangi jejak karbon transportasi.",
    "Kelola Sampah Organik: Mulai membuat kompos (komposting) di rumah untuk mengurangi sampah yang berakhir di TPA.",
  ];

  tips.forEach((t, i) => {
    const li = document.createElement("li");
    li.textContent = t;
    li.setAttribute("data-aos", "fade-up");
    li.setAttribute("data-aos-delay", i * 100);
    ulTips.appendChild(li);
  });

  div3.append(h2c, p4, ulTips);
  section.appendChild(div3);

  // ---- Tombol Kembali ----
  const divBtn = document.createElement("div");
  divBtn.className = "back-btn";
  divBtn.setAttribute("data-aos", "fade-up");
  const backBtn = document.createElement("a");
  backBtn.href = "../../../../index.html";
  backBtn.className = "btn";
  backBtn.innerHTML = `<i class="fa-solid fa-arrow-left"></i> Kembali`;
  divBtn.appendChild(backBtn);
  section.appendChild(divBtn);

  body.appendChild(section);

  // ========== FOOTER ==========
  const footer = document.createElement("footer");
  const pFooter = document.createElement("p");
  pFooter.innerHTML = "&copy; 2025 EcoTech | Cakra Rimba";
  footer.appendChild(pFooter);
  body.appendChild(footer);

  // ========== AOS ==========
  const aosScript = document.createElement("script");
  aosScript.src = "https://unpkg.com/aos@2.3.1/dist/aos.js";
  body.appendChild(aosScript);
  aosScript.onload = () => {
    AOS.init({ duration: 1000, once: true });
  };
});
