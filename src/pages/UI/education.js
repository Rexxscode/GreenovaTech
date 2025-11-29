// ====================== EDUCATION SECTION ======================
function renderEducation() {
  const root = document.getElementById("education");
  if (!root) return;

  // Bersihkan isi sebelumnya
  root.innerHTML = "";

  // === SECTION CONTAINER ===
  const section = document.createElement("section");
  section.className = "materi-section";

  // === BACKGROUND LAYER (gradient + shapes + particles) ===
  const bg = document.createElement("div");
  bg.className = "materi-bg";

  const canvas = document.createElement("canvas");
  canvas.className = "materi-particles";
  bg.appendChild(canvas);

  const shapesContainer = document.createElement("div");
  shapesContainer.className = "materi-shapes";
  for (let i = 0; i < 10; i++) {
    const shape = document.createElement("span");
    shape.className = "shape";
    shape.style.width = `${20 + Math.random() * 60}px`;
    shape.style.height = shape.style.width;
    shape.style.left = `${Math.random() * 100}%`;
    shape.style.top = `${Math.random() * 100}%`;
    shape.style.animationDuration = `${4 + Math.random() * 5}s`;
    shapesContainer.appendChild(shape);
  }
  bg.appendChild(shapesContainer);

  // === CONTENT WRAPPER ===
  const content = document.createElement("div");
  content.className = "materi-content";

  const title = document.createElement("h2");
  title.textContent = "Education";

  const subtitle = document.createElement("p");
  subtitle.className = "subtitle";
  subtitle.textContent =
    "Yuk, jelajahi materi GreenovaTech dan temukan cara mudah menjaga bumi dengan cerdas!";

  // === KATEGORI CONTAINER ===
  const kategori = document.createElement("div");
  kategori.className = "kategori";

  const data = [
    {
      icon: "fa-solid fa-leaf",
      title: "Ecosystem",
      desc:
        "Pernah terpikir bagaimana bumi bekerja untuk kita? Yuk pelajari cara menjaga ekosistem, mengurangi polusi, dan melindungi alam agar tetap seimbang untuk generasi berikutnya!",
      link: "src/pages/Education/Ecosystem/Index.html",
    },
    {
      icon: "fa-solid fa-tree",
      title: "Biodiversity",
      desc:
        "Bumi dipenuhi jutaan makhluk unik yang saling bergantung satu sama lain! Yuk pelajari bagaimana hewan, tumbuhan, dan manusia hidup berdampingan menjaga keseimbangan ini.",
      link: "src/pages/Education/Biodiversity/index.html",
    },
    {
      icon: "fa-solid fa-solar-panel",
      title: "EcoTech",
      desc:
        "Teknologi bisa jadi sahabat bumi, lho! Temukan bagaimana inovasi seperti energi terbarukan, mobil listrik, dan pertanian modern bisa bantu menciptakan masa depan yang lebih hijau.",
      link: "src/pages/Education/Ecotech/index.html",
    },
    {
      icon: "fa-solid fa-house",
      title: "Sustainable Living",
      desc:
        "Kamu bisa mulai selamatkan bumi dari rumah sendiri! Yuk temukan kebiasaan kecil yang bisa berdampak besar — mulai dari daur ulang, hemat energi, sampai hidup sehat tanpa sampah.",
      link: "src/pages/Education/Sustainable/index.html",
    },
  ];

  // === BUAT CARD DARI DATA ===
  data.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card fade-in";

    const icon = document.createElement("i");
    icon.className = item.icon + " icon";

    const h3 = document.createElement("h3");
    h3.textContent = item.title;

    const p = document.createElement("p");
    p.textContent = item.desc;

    const a = document.createElement("a");
    a.textContent = "Mulai!";
    a.href = item.link;

    card.append(icon, h3, p, a);
    kategori.appendChild(card);
  });

  // === SUSUN SEMUA KE DALAM CONTENT ===
  content.append(title, subtitle, kategori);
  section.append(bg, content);
  root.appendChild(section);

  // === PARTICLE ANIMATION ===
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

  // === FADE-IN EFFECT ===
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("visible");
          }, i * 100);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  section.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
}
