// ====================== ECOTECH PAGE (DOM VERSION) ======================
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  body.innerHTML = ""; // Kosongkan body agar bersih

// ========== CANVAS PARTICLES ==========
const canvas = document.createElement("canvas");
canvas.className = "ecot-particles";
body.appendChild(canvas);
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const particles = Array.from({ length: 80 }, () => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  r: Math.random() * 2 + 1,
  dx: (Math.random() - 0.5) * 0.5,
  dy: (Math.random() - 0.5) * 0.5,
}));

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255,255,255,0.4)";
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

  // ================= HEADER =================
  const header = document.createElement("header");
  header.className = "page-header";
  header.setAttribute("data-aos", "zoom-in");
  const headerContainer = document.createElement("div");

  const icon = document.createElement("i");
  icon.className = "fa-solid fa-solar-panel fa-3x";
  icon.style.marginBottom = "15px";

  const h1 = document.createElement("h1");
  h1.textContent = "EcoTech";

  const pHeader = document.createElement("p");
  pHeader.textContent = "Memanfaatkan Inovasi untuk Masa Depan yang Lebih Bersih";

  headerContainer.append(icon, h1, pHeader);
  header.appendChild(headerContainer);
  body.appendChild(header);

  // ================= SECTION: CONTENT =================
  const section = document.createElement("section");
  section.className = "ecot-section";

  // ---- Bagian 1: Teknologi Sebagai Sahabat Bumi ----
  const div1 = document.createElement("div");
  div1.setAttribute("data-aos", "fade-up");
  div1.setAttribute("data-aos-delay", "100");
  div1.setAttribute("data-aos-duration", "800");

  const h2a = document.createElement("h2");
  h2a.textContent = "Teknologi Sebagai Sahabat Bumi";

  const p1 = document.createElement("p");
  p1.innerHTML = `Modul EcoTech adalah jawaban atas pertanyaan: <b>"Bagaimana teknologi dapat membantu menyelamatkan bumi?"</b> Kami menjelajahi inovasi-inovasi canggih yang dirancang untuk mengurangi dampak lingkungan, meningkatkan efisiensi sumber daya, dan memerangi perubahan iklim.`;

  const p2 = document.createElement("p");
  p2.innerHTML = `Teknologi hijau, atau <i>Green Technology</i>, bukan hanya tentang gadget, tetapi tentang sistem yang mengubah cara kita memproduksi energi, mengelola limbah, dan bahkan menanam makanan, demi mewujudkan masa depan yang berkelanjutan.`;

  div1.append(h2a, p1, p2);
  section.appendChild(div1);

  // ---- Bagian 2: Inovasi Kunci Teknologi Hijau ----
  const div2 = document.createElement("div");
  div2.setAttribute("data-aos", "fade-up");
  div2.setAttribute("data-aos-delay", "200");
  div2.setAttribute("data-aos-duration", "800");

  const h2b = document.createElement("h2");
  h2b.textContent = "Inovasi Kunci Teknologi Hijau";

  const p3 = document.createElement("p");
  p3.textContent =
    "Berikut adalah beberapa sektor utama di mana inovasi teknologi hijau sedang berkembang pesat:";

  const grid = document.createElement("div");
  grid.className = "inovasi-grid";

  // Data inovasi (agar ringkas)
  const inovasiData = [
    {
      icon: "fa-lightbulb",
      title: "Energi Terbarukan",
      desc: "Mempelajari teknologi panel surya, turbin angin, dan energi panas bumi yang menggantikan bahan bakar fosil, menciptakan sumber energi yang bersih dan tak terbatas.",
    },
    {
      icon: "fa-car-battery",
      title: "Mobilitas dan Transportasi",
      desc: "Menganalisis perkembangan mobil listrik (EV), kendaraan hidrogen, serta infrastruktur pengisian daya pintar yang bertujuan mengurangi emisi gas rumah kaca di perkotaan.",
    },
    {
      icon: "fa-seedling",
      title: "Pertanian Vertikal & Otomatisasi",
      desc: "Menjelajahi Vertical Farming dan Precision Agriculture yang menggunakan IoT dan AI untuk mengoptimalkan penggunaan air dan lahan, serta meningkatkan hasil panen secara berkelanjutan.",
    },
    {
      icon: "fa-recycle",
      title: "Sistem Daur Ulang Cerdas",
      desc: "Memahami bagaimana sensor, robotika, dan big data digunakan untuk memilah dan mengelola limbah dengan efisiensi tinggi, mewujudkan ekonomi sirkular.",
    },
  ];

  inovasiData.forEach((item, i) => {
    const card = document.createElement("div");
    card.className = "inovasi-card";
    card.setAttribute("data-aos", "fade-up");
    card.setAttribute("data-aos-delay", (i + 1) * 150);
    card.setAttribute("data-aos-duration", "600");

    const icon = document.createElement("i");
    icon.className = `fa-solid ${item.icon}`;

    const h3 = document.createElement("h3");
    h3.textContent = item.title;

    const p = document.createElement("p");
    p.textContent = item.desc;

    card.append(icon, h3, p);
    grid.appendChild(card);
  });

  div2.append(h2b, p3, grid);
  section.appendChild(div2);

  // ---- Bagian 3: Peran Anda dalam EcoTech ----
  const div3 = document.createElement("div");
  div3.setAttribute("data-aos", "fade-up");
  div3.setAttribute("data-aos-delay", "300");
  div3.setAttribute("data-aos-duration", "800");
  div3.style.marginTop = "50px";

  const h2c = document.createElement("h2");
  h2c.textContent = "Peran Anda dalam EcoTech";

  const p4 = document.createElement("p");
  p4.textContent =
    "Anda tidak perlu menjadi seorang insinyur untuk berpartisipasi dalam revolusi teknologi hijau. Anda dapat berkontribusi dengan cara:";

  const ul = document.createElement("ul");
  const listData = [
    "Mempelajari dan mengadvokasi kebijakan yang mendukung penggunaan energi terbarukan.",
    "Mendukung perusahaan yang berinvestasi pada teknologi ramah lingkungan.",
    "Mengadopsi produk berteknologi hijau dalam kehidupan sehari-hari (misalnya lampu LED, kendaraan hibrida/listrik).",
  ];

  listData.forEach((text, i) => {
    const li = document.createElement("li");
    li.setAttribute("data-aos", "fade-up");
    li.setAttribute("data-aos-delay", (i + 1) * 100);
    li.setAttribute("data-aos-duration", "500");
    li.textContent = text;
    ul.appendChild(li);
  });

  div3.append(h2c, p4, ul);
  section.appendChild(div3);

  // ---- Tombol Kembali ----
  const divBtn = document.createElement("div");
  divBtn.setAttribute("data-aos", "fade-up");
  divBtn.setAttribute("data-aos-delay", "400");
  divBtn.setAttribute("data-aos-duration", "600");
  divBtn.style.marginTop = "50px";
  divBtn.style.textAlign = "center";

  const backBtn = document.createElement("a");
  backBtn.href = "../../../../index.html";
  backBtn.className = "btn";
  backBtn.style.cssText =
    "background-color:#00796B;color:white;text-decoration:none;padding:10px 20px;border-radius:5px;display:inline-block;";
  backBtn.innerHTML = `<i class="fa-solid fa-arrow-left"></i> Kembali`;

  divBtn.appendChild(backBtn);
  section.appendChild(divBtn);

  body.appendChild(section);

  // ================= FOOTER =================
  const footer = document.createElement("footer");
  footer.setAttribute("data-aos", "fade-up");
  footer.setAttribute("data-aos-delay", "200");
  const pFooter = document.createElement("p");
  pFooter.innerHTML = "&copy; 2025 EcoTech | Cakra Rimba";
  footer.appendChild(pFooter);
  body.appendChild(footer);

  // ================= SCRIPTS =================
  const aosScript = document.createElement("script");
  aosScript.src = "https://unpkg.com/aos@2.3.1/dist/aos.js";
  body.appendChild(aosScript);

  const mainScript = document.createElement("script");
  mainScript.src = "script.js";
  body.appendChild(mainScript);

  aosScript.onload = () => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
      easing: 'ease-in-out',
    });
  };
});
