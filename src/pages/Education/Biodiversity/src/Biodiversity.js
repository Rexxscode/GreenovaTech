// ====================== 🌿 BIODIVERSITY PAGE FINAL ======================
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  body.innerHTML = "";

  // Scroll effect untuk navbar
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".bio-navbar");
    if (window.scrollY > 50) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
  });

  // ========== CANVAS PARTIKEL (Background Hijau) ==========
  const canvas = document.createElement("canvas");
  canvas.className = "bio-particles";
  body.appendChild(canvas);

  const content = document.createElement("div");
  content.className = "bio-content";

  // ========== HEADER ==========
  const header = document.createElement("header");
  header.className = "page-header";
  header.innerHTML = `
    <div data-aos="zoom-in">
      <i class="fa-solid fa-tree fa-3x" style="margin-bottom:15px;color:#00796b;"></i>
      <h1>Biodiversity</h1>
      <p>Memahami Jaring Kehidupan dan Melindungi Spesies Unik Dunia</p>
    </div>
  `;
  body.appendChild(header);

  const section = document.createElement("section");
  section.id = "biodiversity"
  section.className = "biodiversity-section";
  section.innerHTML = `
    <div data-aos="fade-right">
      <h2>Apa Itu Keanekaragaman Hayati?</h2>
      <p>
        Keanekaragaman hayati, atau "biodiversity", adalah variasi kehidupan di Bumi — 
        mulai dari gen, spesies, hingga ekosistem. Ini merupakan jaring kehidupan yang kompleks 
        dan saling bergantung yang menjaga keseimbangan planet kita.
      </p>
      <p>
        Indonesia, sebagai salah satu negara dengan biodiversitas tertinggi di dunia, 
        memiliki tanggung jawab besar untuk melestarikan kekayaan hayati ini.
      </p>
    </div>

    <div data-aos="fade-up">
      <h2>Tingkatan Biodiversity</h2>
      <div class="point-container">
        <div class="point-card">
          <h3>1. Keanekaragaman Genetik</h3>
          <p>Variasi genetik di dalam satu spesies, seperti ribuan varietas padi di dunia.</p>
        </div>
        <div class="point-card">
          <h3>2. Keanekaragaman Spesies</h3>
          <p>Variasi makhluk hidup di suatu wilayah — misalnya harimau, gajah, dan bunga bangkai.</p>
        </div>
        <div class="point-card">
          <h3>3. Keanekaragaman Ekosistem</h3>
          <p>Perbedaan ekosistem seperti hutan hujan, terumbu karang, dan lahan basah.</p>
        </div>
        <div class="point-card">
          <h3>Mengapa Penting?</h3>
          <p>Biodiversity menyediakan oksigen, makanan, air bersih, obat, dan keseimbangan iklim.</p>
        </div>
      </div>
    </div>

    <div class="biodiversity-tips" data-aos="fade-up">
      <h2>Cara Kita Menjaga Keanekaragaman Hayati</h2>
      <ul>
        <li>Dukung produk berkelanjutan dan ramah lingkungan.</li>
        <li>Kurangi konsumsi daging dan produk penyebab deforestasi.</li>
        <li>Hindari membeli satwa liar yang dilindungi.</li>
        <li>Ikut serta dalam program reboisasi atau konservasi.</li>
        <li>Sebarkan edukasi tentang pentingnya biodiversitas.</li>
      </ul>
    </div>

    <div class="back-section">
      <a href="../../../../index.html" class="btn-back">
        <i class="fa-solid fa-arrow-left"></i> Kembali       </a>
    </div>
  `;
  body.appendChild(section);

  // ========== FOOTER ==========
  const footer = document.createElement("footer");
  footer.innerHTML = "<p>© 2025 GreenovaTech | Edukasi Hijau untuk Indonesia Emas 🌏";
  body.appendChild(footer);

  // ========== AOS ANIMATION ==========
  const aosScript = document.createElement("script");
  aosScript.src = "https://unpkg.com/aos@2.3.1/dist/aos.js";
  aosScript.onload = () => AOS.init({ duration: 1000, once: true });
  document.body.appendChild(aosScript);
});

const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initParticles() {
    resizeCanvas();
    particles = [];
    for (let i = 0; i < 70; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 1,
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5,
      });
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 🌿 Warna partikel hijau lembut transparan
    ctx.fillStyle = "rgba(0, 255, 120, 0.45)";

    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      // Gerakan
      p.x += p.dx;
      p.y += p.dy;

      // Pantulan dari tepi
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });

    requestAnimationFrame(animateParticles);
  }

  window.addEventListener("load", () => {
    initParticles();
    animateParticles();
  });

  window.addEventListener("resize", initParticles);