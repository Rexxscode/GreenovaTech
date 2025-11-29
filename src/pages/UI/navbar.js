// === Navbar DOM Builder ===
function renderNavbar() {
  const navbar = document.getElementById("navbar");

  // Navbar container
  const nav = document.createElement("nav");
  nav.className = "navbar";

  // === 1️⃣ Logo ===
  const logoDiv = document.createElement("div");
  logoDiv.className = "logo";

  const logoImg = document.createElement("img");
  logoImg.src = "src/img/LOGOS.png";
  logoImg.alt = "EcoTech Logo";
  logoImg.className = "logo-img";
  logoImg.addEventListener("click", () => {
    window.location.href = "#";
  });
  logoDiv.appendChild(logoImg);

  // === 2️⃣ Menu Links ===
  const navLinks = document.createElement("ul");
  navLinks.className = "nav-links";

  const sections = ["Home", "About", "Education", "Games"];
  sections.forEach((section, index) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = `#${section.toLowerCase()}`;
    a.textContent = section;

    // Jadikan "Home" aktif saat pertama kali load
    if (index === 0) a.classList.add("active");

    li.appendChild(a);
    navLinks.appendChild(li);
  });

  // === 3️⃣ Toggle Button (Mobile) ===
  const menuToggle = document.createElement("div");
  menuToggle.className = "menu-toggle";

  const menuIcon = document.createElement("span");
  menuIcon.className = "menu-icon";
  menuIcon.textContent = "☰";

  const closeIcon = document.createElement("span");
  closeIcon.className = "close-icon";
  closeIcon.textContent = "✖";
  closeIcon.style.display = "none";

  menuToggle.appendChild(menuIcon);
  menuToggle.appendChild(closeIcon);

  // === 4️⃣ Gabungkan ===
  nav.appendChild(logoDiv);
  nav.appendChild(navLinks);
  nav.appendChild(menuToggle);
  navbar.appendChild(nav);

  // === 5️⃣ Interaksi Toggle (Animasi + Close) ===
  menuToggle.addEventListener("click", () => {
    const isActive = navLinks.classList.contains("active");

    if (!isActive) {
      navLinks.classList.remove("closing");
      navLinks.classList.add("active");
      menuIcon.style.display = "none";
      closeIcon.style.display = "inline";
    } else {
      navLinks.classList.remove("active");
      navLinks.classList.add("closing");
      menuIcon.style.display = "inline";
      closeIcon.style.display = "none";

      setTimeout(() => {
        navLinks.classList.remove("closing");
      }, 400);
    }
  });

  // === 6️⃣ Smooth Scroll Navigasi Antar Section ===
  document.addEventListener("click", (e) => {
    if (e.target.matches(".nav-links a")) {
      e.preventDefault();
      const target = document.querySelector(e.target.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        navLinks.classList.remove("active");
        menuIcon.style.display = "inline";
        closeIcon.style.display = "none";
      }
    }
  });

  // === 7️⃣ Navbar Transparan → Warna Saat Scroll ===
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  });

  // === 8️⃣ Update Active Link Berdasarkan Scroll ===
  const sectionEls = document.querySelectorAll("div[id]");
  const navLinkEls = navLinks.querySelectorAll("a");

  window.addEventListener("scroll", () => {
    let current = "";
    sectionEls.forEach((section) => {
      const sectionTop = section.offsetTop - 150;
      if (scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinkEls.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

// Navbar akan di-render oleh script di HTML
