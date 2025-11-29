// === 🌿 RECYCLE RUSH DOM SCRIPT ===
document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("particle-bg");
  const ctx = canvas.getContext("2d");
  const particles = [];

  // =============================
  // BACKGROUND PARTIKEL
  // =============================
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  }

  function initParticles() {
    particles.length = 0;
    for (let i = 0; i < 40; i++) {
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
    requestAnimationFrame(animateParticles);
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  animateParticles();

  // =============================
  // HERO SECTION
  // =============================
  const app = document.getElementById("app");
  const hero = document.createElement("section");
  hero.className = "hero-section fade-element";
  hero.innerHTML = `
    <h1>♻️ RecycleRush</h1>
    <p>Seret dan lepaskan sampah ke tempat yang benar!<br>Uji kecepatan dan ketepatanmu!</p>
    <button id="start-btn">Mulai Permainan 🚀</button>
    <a href="../../../../index.html" class="back-btn">← Kembali ke Home</a>
  `;
  app.appendChild(hero);

  document.getElementById("start-btn").addEventListener("click", startGame);

  // =============================
  // GAME SECTION
  // =============================
  function startGame() {
    hero.remove();

    const section = document.createElement("section");
    section.className = "recyclerush-section fade-element";
    section.innerHTML = `
      <div class="content">
        <h2>♻️ RecycleRush</h2>
        <p>Pilah sampah dengan cepat ke tempat yang benar!</p>

        <div id="game-container">
          <div id="bins">
            <div class="bin" data-type="organik">Organik</div>
            <div class="bin" data-type="anorganik">Anorganik</div>
            <div class="bin" data-type="b3">B3</div>
          </div>
          <div id="items"></div>
        </div>

        <div id="info">
          <p>🏆 Skor: <span id="score">0</span></p>
        </div>

        <div id="result" class="hidden"></div>
        <a href="../../../../index.html" class="back-btn">← Kembali</a>
      </div>
    `;
    app.appendChild(section);

    initGame();
    animateElements();
  }

  // =============================
  // GAME LOGIC
  // =============================
  function initGame() {
    // 🗑️ DATA SAMPAH
    const itemsData = [
      // 🌱 Organik
      { emoji: "🍌", type: "organik" }, { emoji: "🍎", type: "organik" }, { emoji: "🥕", type: "organik" },
      { emoji: "🍂", type: "organik" }, { emoji: "🍞", type: "organik" }, { emoji: "🌽", type: "organik" },
      { emoji: "🍊", type: "organik" }, { emoji: "🥦", type: "organik" }, { emoji: "🍉", type: "organik" },
      { emoji: "🍃", type: "organik" }, { emoji: "🥬", type: "organik" }, { emoji: "🍋", type: "organik" },
      { emoji: "🍒", type: "organik" }, { emoji: "🍇", type: "organik" }, { emoji: "🌾", type: "organik" },
      { emoji: "🍑", type: "organik" }, { emoji: "🥔", type: "organik" }, { emoji: "🥭", type: "organik" },
      { emoji: "🌻", type: "organik" }, { emoji: "🍅", type: "organik" },

      // 🧴 Anorganik
      { emoji: "🧴", type: "anorganik" }, { emoji: "🧃", type: "anorganik" }, { emoji: "🥫", type: "anorganik" },
      { emoji: "🥤", type: "anorganik" }, { emoji: "📦", type: "anorganik" }, { emoji: "🪣", type: "anorganik" },
      { emoji: "🍶", type: "anorganik" }, { emoji: "💿", type: "anorganik" }, { emoji: "📄", type: "anorganik" },
      { emoji: "🧂", type: "anorganik" }, { emoji: "🔋", type: "anorganik" }, { emoji: "🪥", type: "anorganik" },
      { emoji: "🪞", type: "anorganik" }, { emoji: "🧷", type: "anorganik" }, { emoji: "📎", type: "anorganik" },
      { emoji: "🧲", type: "anorganik" }, { emoji: "🧯", type: "anorganik" }, { emoji: "💡", type: "anorganik" },
      { emoji: "🧺", type: "anorganik" }, { emoji: "🧼", type: "anorganik" },

      // ☣️ B3
      { emoji: "💉", type: "b3" }, { emoji: "🧪", type: "b3" }, { emoji: "🧫", type: "b3" }, { emoji: "🧬", type: "b3" },
      { emoji: "☠️", type: "b3" }, { emoji: "⚗️", type: "b3" }, { emoji: "💊", type: "b3" }, { emoji: "🧯", type: "b3" },
      { emoji: "🩸", type: "b3" }, { emoji: "🧹", type: "b3" }, { emoji: "🔋", type: "b3" }, { emoji: "🩹", type: "b3" },
      { emoji: "🧽", type: "b3" }, { emoji: "🧻", type: "b3" }, { emoji: "🧰", type: "b3" },
      { emoji: "🧴", type: "b3" }, { emoji: "🧪", type: "b3" }, { emoji: "🧼", type: "b3" },
      { emoji: "🧲", type: "b3" }, { emoji: "🧯", type: "b3" },
    ];

    let score = 0;
    const bins = document.querySelectorAll(".bin");
    const itemsContainer = document.getElementById("items");
    const scoreDisplay = document.getElementById("score");
    const resultBox = document.getElementById("result");

    // 🎲 Ambil 30 item acak
    const randomItems = itemsData.sort(() => 0.5 - Math.random()).slice(0, 8);
    randomItems.forEach(item => {
      const div = document.createElement("div");
      div.classList.add("item", "fade-element");
      div.textContent = item.emoji;
      div.draggable = true;
      div.dataset.type = item.type;
      div.addEventListener("dragstart", dragStart);
      itemsContainer.appendChild(div);
    });

    function dragStart(e) {
      e.dataTransfer.setData("type", e.target.dataset.type);
      e.dataTransfer.setData("element", e.target.textContent);
    }

    bins.forEach(bin => {
      bin.addEventListener("dragover", e => {
        e.preventDefault();
        bin.classList.add("hovered");
      });
      bin.addEventListener("dragleave", () => bin.classList.remove("hovered"));
      bin.addEventListener("drop", dropItem);
    });

    function dropItem(e) {
      e.preventDefault();
      const itemType = e.dataTransfer.getData("type");
      const itemEmoji = e.dataTransfer.getData("element");
      e.target.classList.remove("hovered");

      if (itemType === e.target.dataset.type) {
        score += 10;
        removeItem(itemEmoji);
      } else {
        score = Math.max(score - 5, 0); // tidak kurang dari 0
        e.target.style.background = "#e53935";
        setTimeout(() => (e.target.style.background = ""), 400);
      }
      scoreDisplay.textContent = score;
    }

    function removeItem(emoji) {
      const items = document.querySelectorAll(".item");
      items.forEach(item => {
        if (item.textContent === emoji) item.remove();
      });

      if (document.querySelectorAll(".item").length === 0) {
        showResult();
      }
    }

    function showResult() {
      document.getElementById("bins").classList.add("hidden");
      resultBox.classList.remove("hidden");

      let category = "";
      if (score <= 100) category = "🌱 Pemula Daur Ulang";
      else if (score <= 200) category = "🌿 Pejuang Hijau";
      else category = "🌏 Guardian of Earth";

      resultBox.innerHTML = `
        <h3>🎉 Permainan Selesai!</h3>
        <p>Skor Akhir: <b>${score}</b></p>
        <p>Kategori Kamu: <b>${category}</b></p>
        <button onclick="location.reload()" class="mainLagi">Main Lagi</button>
      `;
    }
  }

  // =============================
  // ANIMASI FADE IN
  // =============================
  function animateElements() {
    const elements = document.querySelectorAll(".fade-element");
    elements.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      setTimeout(() => {
        el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, i * 150);
    });
  }

  animateElements();
});
