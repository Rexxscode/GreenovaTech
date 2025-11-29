// ====================== ABOUT SECTION ======================
function renderAbout() {
  const about = document.getElementById("about");
  if (!about) return;

  // Kosongkan agar tidak dobel render
  about.innerHTML = "";

  // === SECTION UTAMA ===
  const aboutSection = document.createElement("section");
  aboutSection.className = "about-section";

  // === BACKGROUND (gradient + shapes + particles) ===
  const bg = document.createElement("div");
  bg.className = "about-bg";

  const canvas = document.createElement("canvas");
  canvas.className = "about-particles";
  bg.appendChild(canvas);

  const shapes = document.createElement("div");
  shapes.className = "about-shapes";
  for (let i = 0; i < 12; i++) {
    const s = document.createElement("span");
    s.className = "shape";
    s.style.width = `${15 + Math.random() * 50}px`;
    s.style.height = s.style.width;
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.animationDuration = `${4 + Math.random() * 5}s`;
    shapes.appendChild(s);
  }
  bg.appendChild(shapes);

  // === ISI ABOUT ===
  const content = document.createElement("div");
  content.className = "about-content fade-in";

  const title = document.createElement("h2");
  title.textContent = "About GreenovaTech";
  title.classList.add("fade-in");

  const desc = document.createElement("p");
  desc.textContent =
    "GreenovaTech berfokus pada pengembangan solusi inovatif di bidang teknologi berkelanjutan. Kami berkomitmen untuk menciptakan transformasi digital yang ramah lingkungan dan memberdayakan masyarakat untuk menjaga bumi secara berkelanjutan.";
  desc.classList.add("fade-in");

  // === VALUES ===
  const valuesContainer = document.createElement("div");
  valuesContainer.className = "values-container";
  const values = [
  {
    icon: "fa-solid fa-bullseye",
    title: "Misi Kami",
    text: "Mendorong inovasi berkelanjutan melalui penerapan teknologi yang ramah lingkungan.",
  },
  {
    icon: "fa-solid fa-paper-plane",
    title: "Visi Kami",
    text: "Menjadi pelopor global dalam transformasi digital yang mendukung kelestarian bumi.",
  },
  {
    icon: "fa-solid fa-thumbs-up",
    title: "Nilai Kami",
    text: "Menumbuhkan kesadaran dan tanggung jawab lingkungan melalui teknologi hijau yang berkelanjutan.",
  }
  ];

  values.forEach((val) => {
    const box = document.createElement("div");
    box.className = "value-box fade-in";

    const icon = document.createElement("i");
    icon.className = val.icon + " icon";

    const h3 = document.createElement("h3");
    h3.textContent = val.title;

    const p = document.createElement("p");
    p.textContent = val.text;

    box.append(icon, h3, p);
    valuesContainer.appendChild(box);
  });

  // === FEATURES ===

  const featuresContainer = document.createElement("div");
  featuresContainer.className = "features-container";

  const features = [
  { 
    icon: "fa-solid fa-book", 
    title: "Education", 
    text: "Mari belajar melestarikan lingkungan untuk membangun masa depan yang cerah  " 
  },

  {
    icon: "fa-solid fa-gamepad",
    title: "Games",
    text: "Bermain game tidak hanya untuk hiburan tapi juga bisa untuk mengasah otak",
  }
  ];

  features.forEach((f) => {
    const card = document.createElement("div");
    card.className = "feature-card fade-in";

    const icon = document.createElement("i");
    icon.className = f.icon + " icon";

    const h3 = document.createElement("h3");
    h3.textContent = f.title;

    const p = document.createElement("p");
    p.textContent = f.text;

    card.append(icon, h3, p);
    featuresContainer.appendChild(card);
  });

  // === CTA BUTTON ===
  const cta = document.createElement("button");
  cta.className = "about-btn fade-in";
  cta.textContent = "Learn More";
  cta.addEventListener("click", () => alert("More features coming soon!"));

  // === SUSUN ===
  content.append(title, desc, valuesContainer, featuresContainer, cta);
  aboutSection.append(bg, content);
  about.appendChild(aboutSection);

  // === PARTICLES ANIMATION ===
  const ctx = canvas.getContext("2d");
  const particles = [];

  function initParticles() {
    const w = (canvas.width = aboutSection.offsetWidth);
    const h = (canvas.height = aboutSection.offsetHeight);
    particles.length = 0;
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2 + 1,
        dx: Math.random() - 0.5,
        dy: Math.random() - 0.5,
      });
    }
  }

  function animate() {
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
    requestAnimationFrame(animate);
  }

  initParticles();
  animate();
  window.addEventListener("resize", initParticles);

  // === FADE-IN ON SCROLL ===
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("visible"), i * 150);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  aboutSection.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
}
