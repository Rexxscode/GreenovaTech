 // ====================== FOOTER SECTION ======================
function renderFooter() {
  const footer = document.getElementById("footer");
  if (!footer) return;

  footer.innerHTML = "";

  // === CONTAINER UTAMA ===
  const footerSection = document.createElement("footer");
  footerSection.className = "footer-section";

  // === BACKGROUND (gradient + shapes + particles) ===
  const bg = document.createElement("div");
  bg.className = "footer-bg";

  const canvas = document.createElement("canvas");
  canvas.className = "footer-particles";
  bg.appendChild(canvas);

  const shapes = document.createElement("div");
  shapes.className = "footer-shapes";
  for (let i = 0; i < 12; i++) {
    const s = document.createElement("span");
    s.className = "shape";
    s.style.width = `${15 + Math.random() * 40}px`;
    s.style.height = s.style.width;
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.animationDuration = `${4 + Math.random() * 6}s`;
    shapes.appendChild(s);
  }
  bg.appendChild(shapes);

  // === FOOTER CONTENT ===
  const content = document.createElement("div");
  content.className = "footer-content fade-in";

  // === 3 COLUMN LAYOUT ===
  const columns = document.createElement("div");
  columns.className = "footer-columns";

  // --- About Column ---
  const aboutCol = document.createElement("div");
  aboutCol.className = "footer-col fade-in";

  const aboutTitle = document.createElement("h3");
  aboutTitle.textContent = "GreenovaTech";
  aboutTitle.className = "footer-logo";

  const aboutText = document.createElement("p");
  aboutText.textContent =
    "Empowering sustainability through technology and education. Together we build a greener, smarter future.";

  aboutCol.append(aboutTitle, aboutText);

  // --- Quick Links Column ---
  const linksCol = document.createElement("div");
  linksCol.className = "footer-col fade-in";

  const linksTitle = document.createElement("h4");
  linksTitle.textContent = "Quick Links";

  const linkList = document.createElement("ul");
  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Games", href: "#games" },
  ];

  links.forEach((l) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.textContent = l.name;
    a.href = l.href;
    li.appendChild(a);
    linkList.appendChild(li);
  });

  linksCol.append(linksTitle, linkList);

  // --- Contact Column ---
  const contactCol = document.createElement("div");
  contactCol.className = "footer-col fade-in";

  const contactTitle = document.createElement("h4");
  contactTitle.textContent = "Contact Us";

  const contactList = document.createElement("ul");

  const contacts = [
    { icon: "📍", text: "Bekasi, Indonesia" },
    { icon: "📧", text: "GreenovaTechTels@gmail.com" },
    { icon: "📞", text: "+62 851-5627-7286" },
  ];

  contacts.forEach((c) => {
    const li = document.createElement("li");
    li.textContent = `${c.icon} ${c.text}`;
    contactList.appendChild(li);
  });

  contactCol.append(contactTitle, contactList);

  // === MASUKKAN KE DALAM LAYOUT ===
  columns.append(aboutCol, linksCol, contactCol);

  // === COPYRIGHT ===
  const copyright = document.createElement("div");
  copyright.className = "footer-bottom fade-in";
  const year = new Date().getFullYear();
  copyright.innerHTML = `© ${year} <strong>GreenovaTech</strong>. All rights reserved.`;

  // === SUSUN SEMUA ELEMEN ===
  content.append(columns, copyright);
  footerSection.append(bg, content);
  footer.appendChild(footerSection);

  // === PARTICLE ANIMATION ===
  const ctx = canvas.getContext("2d");
  const particles = [];

  function initParticles() {
    const w = (canvas.width = footerSection.offsetWidth);
    const h = (canvas.height = footerSection.offsetHeight);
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

  // === FADE-IN ANIMATION ===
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

  footerSection.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
}  