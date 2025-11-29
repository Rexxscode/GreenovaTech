// ====================== GAMES SECTION ======================
function renderGames() {
  const games = document.getElementById("games");
  if (!games) return;

  // Kosongkan agar tidak dobel render
  games.innerHTML = "";

  // === SECTION UTAMA ===
  const gamesSection = document.createElement("section");
  gamesSection.className = "games-section";

  // === BACKGROUND (gradient + shapes + particles) ===
  const bg = document.createElement("div");
  bg.className = "games-bg";

  const canvas = document.createElement("canvas");
  canvas.className = "games-particles";
  bg.appendChild(canvas);

  const shapes = document.createElement("div");
  shapes.className = "games-shapes";

  for (let i = 0; i < 10; i++) {
    const s = document.createElement("span");
    s.className = "shape";
    s.style.width = `${20 + Math.random() * 40}px`;
    s.style.height = s.style.width;
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.animationDuration = `${4 + Math.random() * 5}s`;
    shapes.appendChild(s);
  }

  bg.appendChild(shapes);

  // === ISI SECTION ===

  const content = document.createElement("div");
  content.className = "games-content fade-in";

  const title = document.createElement("h2");
  title.textContent = "NovaGames";

  const desc = document.createElement("p");
  desc.textContent =
    "Belajar menjaga bumi jadi lebih seru! Pilih permainan edukatif EcoTech dan uji pengetahuanmu tentang lingkungan, energi, dan teknologi hijau.";

  content.append(title, desc);

  // === CONTAINER CARD ===
  const cardsContainer = document.createElement("div");
  cardsContainer.className = "games-cards";

  const gamesList = [
    {
      icon: "fa-solid fa-clipboard-question",
      title: "Green Quiz",
      desc: "Ayo uji pengetahuanmu tentang lingkungan hidup dan cara-cara menjaga bumi tetap hijau!",
      link: "src/pages/games/Green_quizz/index.html",
    },
    {
      icon: "fa-solid fa-recycle",
      title: "Recycle Rush",
      desc: "Mainkan permainan seru ini untuk belajar cara mendaur ulang sampah dengan benar!",
      link: "src/pages/games/Recycle_rush/index.html",
    },
    {
      icon: "fa-solid fa-cloud-sun",
      title: "Carbon Crusher",
      desc: "Kurangi jejak karbonmu dengan permainan interaktif yang mengajarkan cara hidup ramah lingkungan!",
      link: "src/pages/games/Carbon_Crusher/index.html",
    },
    {
      icon: "fa-solid fa-person-walking",
      title: "Green Or Not?",
      desc: "Tebak apakah suatu tindakan ramah lingkungan atau tidak dalam permainan edukatif ini!",
      link: "src/pages/games/Green_or_nah/index.html"
    }
  ];

  // === BUAT CARD SATU PER SATU ===
  gamesList.forEach((g, i) => {
    const card = document.createElement("div");
    card.className = "game-card fade-in";
    card.style.transitionDelay = `${i * 0.1}s`;

    const icon = document.createElement("i");
    icon.className = g.icon + " icon";

    const h3 = document.createElement("h3");
    h3.textContent = g.title;

    const p = document.createElement("p");
    p.textContent = g.desc;

    const btn = document.createElement("a");
    btn.textContent = "Mainkan";
    btn.href = g.link;
    btn.className = "game-btn";

    card.append(icon, h3, p, btn);
    cardsContainer.appendChild(card);
  });

  content.appendChild(cardsContainer);
  gamesSection.append(bg, content);
  games.appendChild(gamesSection);

  // === PARTICLE ANIMASI ===
  const ctx = canvas.getContext("2d");
  const particles = [];

  function initParticles() {
    const w = (canvas.width = gamesSection.offsetWidth);
    const h = (canvas.height = gamesSection.offsetHeight);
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
    ctx.fillStyle = "rgba(255,255,255,0.35)";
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

  // === FADE-IN ANIMASI ===
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("visible"), i * 200);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  gamesSection.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
}
