// ====================== ECOSYSTEM PAGE ======================
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  body.innerHTML = "";

  // ========== SECTION UTAMA ==========
  const section = document.createElement("section");
  section.id = "ecosystem";
  section.className = "ecosystem-section";

  // Background Partikel
  const canvas = document.createElement("canvas");
  canvas.className = "eco-particles";
  section.appendChild(canvas);

  const content = document.createElement("div");
  content.className = "eco-content";

  const h2 = document.createElement("h2");
  h2.textContent = "Ekosistem";
  const p = document.createElement("p");
  p.textContent =
    "Ekosistem adalah sistem alami yang terdiri dari makhluk hidup dan lingkungan tempat mereka tinggal. Setiap hewan, tumbuhan, dan mikroorganisme saling bergantung untuk menjaga keseimbangan alam. Tanpa ekosistem yang sehat, kehidupan di bumi akan terganggu.";

  content.appendChild(h2);
  content.appendChild(p);

  // ========== GRID CARDS ==========
  const ecoCards = document.createElement("div");
  ecoCards.className = "eco-cards";

  const cardData = [
    {
      title: "1. Komponen Ekosistem",
      desc: "Terdiri dari komponen biotik (makhluk hidup) dan abiotik (unsur tak hidup seperti air, tanah, udara, cahaya).",
      video: "https://youtu.be/1XfkVva5p2Q?si=rISOEOx6nBSQDP5V",
    },
    {
      title: "2. Jenis Ekosistem",
      desc: "Ada ekosistem darat (hutan, gurun, padang rumput) dan ekosistem air (laut, sungai, danau).",
      video: "https://www.youtube.com/embed/aFny3rYV-38",
    },
    {
      title: "3. Ciri Ciri Ekosistem",
      desc: "Wilayah geografis tempat tumbuhan, hewan, organisme lain, cuaca dan lanskap, bekerja sama membentuk gelembung kehidupan.",
      video: "https://www.youtube.com/embed/XManTqRDPfE",
    },
    {
      title: "4. Pentingnya Keseimbangan",
      desc: "Jika satu komponen rusak (misalnya polusi air atau deforestasi), seluruh sistem bisa terpengaruh.",
      video: "https://www.youtube.com/embed/IYA9Uxn_t0U",
    },
  ];

  cardData.forEach((data) => {
    const card = document.createElement("div");
    card.className = "eco-card";

    const h3 = document.createElement("h3");
    h3.textContent = data.title;
    const p = document.createElement("p");
    p.textContent = data.desc;

    const iframe = document.createElement("iframe");
    iframe.width = "100%";
    iframe.height = "250";
    iframe.src = data.video;
    iframe.title = "YouTube video player";
    iframe.frameBorder = "0";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;

    card.appendChild(h3);
    card.appendChild(p);
    card.appendChild(iframe);
    ecoCards.appendChild(card);
  });

  content.appendChild(ecoCards);

  // ========== ECO TIPS ==========
  const ecoTips = document.createElement("div");
  ecoTips.className = "eco-tips";
  const tipsTitle = document.createElement("h3");
  tipsTitle.textContent = "💡 Yuk, Mulai dari Sekarang!";
  const tipsList = document.createElement("ul");
  const tips = [
    "Kurangi penggunaan plastik sekali pakai",
    "Tanam pohon di sekitar rumah",
    "Gunakan energi ramah lingkungan",
    "Ikut kegiatan bersih-bersih lingkungan",
  ];
  tips.forEach((tip) => {
    const li = document.createElement("li");
    li.textContent = tip;
    tipsList.appendChild(li);
  });
  ecoTips.appendChild(tipsTitle);
  ecoTips.appendChild(tipsList);
  content.appendChild(ecoTips);

  // Tombol kembali
  const backBtn = document.createElement("a");
  backBtn.href = "../../../../index.html";
  backBtn.className = "back-btn";
  backBtn.textContent = "← Kembali";
  content.appendChild(backBtn);

  section.appendChild(content);
  body.appendChild(section);

  
  const footer = document.createElement("footer");
  const footerText = document.createElement("p");
  footerText.textContent = "© 2025 GreenovaTech | Edukasi Hijau untuk Indonesia Emas 🌏";
  footer.appendChild(footerText);
  body.appendChild(footer);

  
  const ctx = canvas.getContext("2d");
  const particles = [];

  function initParticles() {
    canvas.width = section.offsetWidth;
    canvas.height = section.offsetHeight;
    particles.length = 0;
    for (let i = 0; i < 35; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 1,
        dx: Math.random() - 0.5,
        dy: Math.random() - 0.5,
      });
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    }
    requestAnimationFrame(animateParticles);
  }

  initParticles();
  animateParticles();
  window.addEventListener("resize", initParticles);
});
