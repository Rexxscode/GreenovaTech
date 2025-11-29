// ====================== HOME SECTION ======================
function renderHome() {
  const home = document.getElementById("home");
  home.innerHTML = "";

  // SECTION UTAMA
  const homeSection = document.createElement("section");
  homeSection.className = "home-section";

  // CANVAS PARTIKEL
  const canvas = document.createElement("canvas");
  canvas.className = "home-particles";
  homeSection.appendChild(canvas);

  // SHAPES (DEKORASI)
  const shapesContainer = document.createElement("div");
  shapesContainer.className = "shapes-container";
  for (let i = 0; i < 10; i++) {
    const shape = document.createElement("div");
    shape.className = "floating-shape";
    shapesContainer.appendChild(shape);
  }
  homeSection.appendChild(shapesContainer);

  // KONTEN (KIRI & KANAN)
  const contentContainer = document.createElement("div");
  contentContainer.className = "home-content";

  // KANAN → LOGO
  const logoContainer = document.createElement("div");
  logoContainer.className = "home-logo";
  const logo = document.createElement("img");
  logo.src = "src/img/LOGOS.png";
  logo.alt = "GreenovaTech Logo";
  logo.className = "logos-img";
  logoContainer.appendChild(logo);

  // KIRI → TEKS & SOSIAL
  const textContainer = document.createElement("div");
  textContainer.className = "home-text";

  const heroTitle = document.createElement("h1");
  heroTitle.className = "hero-title";
  heroTitle.innerHTML = `Welcome to <span id="typed-text" class="eco-gradient"></span>`;

  const heroSubtitle = document.createElement("p");
  heroSubtitle.className = "hero-subtitle";
  heroSubtitle.textContent =
    "GreenovaTech adalah website inovatif yang memadukan teknologi dan keberlanjutan. Kami memberdayakan masyarakat untuk menciptakan solusi yang lebih cerdas dan ramah lingkungan untuk masa depan.";

  const socialContainer = document.createElement("div");
  socialContainer.className = "social-icons";
  const socials = [
    { icon: "fa-solid fa-globe", link: "#" },
    { icon: "fa-brands fa-instagram", link: "#" },
    { icon: "fa-brands fa-facebook-f", link: "#" },
    { icon: "fa-brands fa-tiktok", link: "#"},
    { icon: "fa-brands fa-youtube", link: "#"}
  ];
  socials.forEach((s) => {

    const icon = document.createElement("i");
    icon.className = s.icon + " icon";

    const a = document.createElement("a");
    a.href = s.link;
    a.innerHTML = s.icon;
    a.className = "social-link";
    socialContainer.appendChild(icon);
  });

  textContainer.appendChild(heroTitle);
  textContainer.appendChild(heroSubtitle);
  textContainer.appendChild(socialContainer);

  contentContainer.appendChild(logoContainer);
  contentContainer.appendChild(textContainer);
  homeSection.appendChild(contentContainer);
  home.appendChild(homeSection);

  // ================= PARTICLE ANIMATION =================
  const ctx = canvas.getContext("2d");
  const particles = [];

  function initParticles() {
    canvas.width = homeSection.offsetWidth;
    canvas.height = homeSection.offsetHeight;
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

  // PARALLAX EFFECT
  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    shapesContainer.style.transform = `translate(${x}px, ${y}px)`;
  });

  // ================= TYPED.JS EFFECT =================
  const typed = new Typed("#typed-text", {
    strings: ["GreenovaTech",],
    typeSpeed: 80,
    backSpeed: 40,
    backDelay: 1500,
    loop: true,
  });
}

document.addEventListener("DOMContentLoaded", renderHome);
