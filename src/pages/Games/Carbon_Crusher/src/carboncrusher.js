

document.addEventListener("DOMContentLoaded", () => {
  // Config
  const MAX_POLLUTION = 5;           // game over when >=
  const INITIAL_SPAWN_MS = 1200;     // initial spawn interval
  const MIN_SPAWN_MS = 350;          // fastest spawn
  const DIFFICULTY_RAMP_EVERY = 8000;// ms, ramp difficulty
  const GAME_DURATION = 9999999;     // not used; game runs until pollution reaches max

  // State
  let score = 0;
  let pollution = 0;
  let elapsed = 0;
  let spawnInterval = INITIAL_SPAWN_MS;
  let spawnTimer = null;
  let rampTimer = null;
  let elapsedTimer = null;
  let running = false;
  let cloudId = 0;

  // DOM
  const area = document.getElementById("game-area");
  const scoreEl = document.getElementById("score");
  const pollutionEl = document.getElementById("pollution");
  const maxPollutionEl = document.getElementById("maxPollution");
  const elapsedEl = document.getElementById("elapsed");
  const startBtn = document.getElementById("startBtn");
  const pauseBtn = document.getElementById("pauseBtn");
  const restartBtn = document.getElementById("restartBtn");
  const overlay = document.getElementById("overlay");
  const resultBox = document.getElementById("result");
  const playAgainBtn = document.getElementById("playAgainBtn");

  maxPollutionEl.textContent = MAX_POLLUTION;

  // facts for end screen
  const facts = [
    "Tahukah kamu? Setiap pohon dapat menyerap hingga ~22 kg CO₂ per tahun (variasi menurut jenis pohon & kondisi).",
    "Mengurangi penggunaan kendaraan pribadi satu hari per minggu dapat menurunkan emisi rumah tangga signifikan.",
    "Energi terbarukan seperti surya & angin membantu menurunkan emisi CO₂ tahunan.",
    "Tanam pohon, hemat energi, dan kurangi limbah — tindakan kecil berdampak besar!"
  ];

  // Audio helpers (WebAudio)
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const audioCtx = AudioCtx ? new AudioCtx() : null;

  function playBeep(type = "ok") {
    if (!audioCtx) return;
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type === "ok" ? "sine" : "square";
    o.frequency.setValueAtTime(type === "ok" ? 880 : 220, audioCtx.currentTime);
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.01);
    o.connect(g); g.connect(audioCtx.destination);
    o.start();
    setTimeout(() => {
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.08);
      setTimeout(() => o.stop(), 120);
    }, 100);
  }

  // create a cloud element
  function spawnCloud() {
    if (!running) return;
    cloudId++;
    const id = "cloud-" + cloudId;
    const el = document.createElement("div");
    el.className = "cloud";
    el.id = id;

    // random size (smaller sizes at higher difficulty)
    const minSize = Math.max(46, 90 - Math.floor((INITIAL_SPAWN_MS - spawnInterval) / 8));
    const maxSize = Math.max(70, 140 - Math.floor((INITIAL_SPAWN_MS - spawnInterval) / 4));
    const size = Math.floor(Math.random() * (maxSize - minSize + 1)) + minSize;

    el.style.width = size + "px";
    el.style.height = size + "px";
    el.style.borderRadius = (size/2) + "px";

    // emoji/content
    el.textContent = "☁️";
    // random x position (within area)
    const areaRect = area.getBoundingClientRect();
    const x = Math.random() * Math.max(10, (areaRect.width - size - 20));
    el.style.left = x + "px";
    // start y above the area
    el.style.top = (-size - 10) + "px";
    // add to area
    area.appendChild(el);

    // speed: time to cross area (ms). smaller size -> slightly faster
    const baseSpeed = Math.max(3800 - (size * 6), 1200); // ms to reach bottom
    const randomFactor = 400 + Math.random() * 800;
    const fallTime = Math.max(900, baseSpeed - (spawnInterval / 2) + randomFactor);

    // animate fall using requestAnimationFrame
    const start = performance.now();
    const startY = -size - 10;
    const endY = areaRect.height - size - 8; // bottom threshold
    let stopped = false;

    function step(now) {
      if (!running || stopped) return;
      const t = (now - start) / fallTime;
      const curY = startY + (endY - startY) * easeOutCubic(Math.min(1, t));
      el.style.top = curY + "px";

      if (t >= 1) {
        // reached bottom -> pollution increases
        stopped = true;
        destroyCloud(el, false);
        return;
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);

    // click handler
    function onClickCloud(e) {
      if (!running || stopped) return;
      stopped = true;
      // destroy and give points
      destroyCloud(el, true);
      e.stopPropagation();
    }
    el.addEventListener("click", onClickCloud);
    // also allow touch
    el.addEventListener("touchstart", onClickCloud);
  }

  function destroyCloud(el, destroyedByPlayer) {
    if (!el) return;
    // fade out
    el.style.transition = "transform 0.12s ease, opacity 0.2s ease";
    el.style.opacity = "0";
    el.style.transform = "scale(0.8) translateY(-8px)";
    setTimeout(() => {
      try { el.remove(); } catch(e){}
    }, 220);

    if (destroyedByPlayer) {
      score += 10;
      updateHud();
      playBeep("ok");
    } else {
      // not destroyed -> pollution increments
      pollution += 1;
      updateHud();
      playBeep("bad");
      // slight screen shake
      shakeArea();
    }
    updateBackground();
    checkGameOver();
  }

  function updateHud() {
    scoreEl.textContent = score;
    pollutionEl.textContent = pollution;
  }

  function updateBackground() {
    // background color depends on pollution level
    const body = document.querySelector(".cc-body") || document.body;
    if (pollution === 0) {
      body.style.background = "linear-gradient(180deg, #87CEEB, #c7e9ff)";
    } else if (pollution < Math.floor(MAX_POLLUTION/2)) {
      body.style.background = "linear-gradient(180deg, #b5c6d0, #d5dbe1)";
    } else if (pollution < MAX_POLLUTION) {
      body.style.background = "linear-gradient(180deg, #b0a7a7, #9b9b9b)";
    } else {
      body.style.background = "linear-gradient(180deg, #6e6e6e, #3b3b3b)";
    }
  }

  function shakeArea() {
    const el = area;
    el.style.transition = "transform 0.08s";
    el.style.transform = "translateY(-6px)";
    setTimeout(() => {
      el.style.transform = "";
    }, 90);
  }

  function easeOutCubic(t){ return 1 - Math.pow(1 - t, 3); }

  function rampDifficulty() {
    // make spawn faster gradually, but not below MIN_SPAWN_MS
    spawnInterval = Math.max(MIN_SPAWN_MS, Math.floor(spawnInterval * 0.88));
    // restart spawn timer with new interval
    if (spawnTimer) {
      clearInterval(spawnTimer);
      spawnTimer = setInterval(spawnCloud, spawnInterval);
    }
  }

  function startTimers() {
    // spawn
    spawnTimer = setInterval(spawnCloud, spawnInterval);
    // ramp difficulty periodically
    rampTimer = setInterval(rampDifficulty, DIFFICULTY_RAMP_EVERY);
    // elapsed time update
    elapsed = 0;
    elapsedTimer = setInterval(() => {
      elapsed += 1;
      elapsedEl.textContent = elapsed;
    }, 1000);
  }

  function stopTimers() {
    if (spawnTimer) { clearInterval(spawnTimer); spawnTimer = null; }
    if (rampTimer) { clearInterval(rampTimer); rampTimer = null; }
    if (elapsedTimer) { clearInterval(elapsedTimer); elapsedTimer = null; }
  }

  function resetGame() {
    // remove existing clouds
    document.querySelectorAll(".cloud").forEach(c => c.remove());
    score = 0;
    pollution = 0;
    spawnInterval = INITIAL_SPAWN_MS;
    elapsed = 0;
    updateHud();
    updateBackground();
    elapsedEl.textContent = "0";
    scoreEl.textContent = "0";
    pollutionEl.textContent = "0";
  }

  function startGame() {
    if (running) return;
    running = true;
    resetGame();
    startBtn.disabled = true;
    pauseBtn.disabled = false;
    restartBtn.disabled = false;
    overlay.classList.add("hidden");
    startTimers();
    // immediate spawn to give action
    spawnCloud();
  }

  function pauseGame() {
    running = false;
    stopTimers();
    startBtn.disabled = false;
    pauseBtn.disabled = true;
  }

  function endGame() {
    running = false;
    stopTimers();
    // show overlay
    overlay.classList.remove("hidden");
    // craft result
    const fact = facts[Math.floor(Math.random() * facts.length)];
    const msg = pollution >= MAX_POLLUTION ? "Langit terlalu tercemar." : "Permainan selesai.";
    document.getElementById("go-msg").textContent = msg;
    document.getElementById("go-score").textContent = `Skor akhir: ${score}`;
    document.getElementById("go-fact").textContent = fact;
    // bind play again
    document.getElementById("playAgainBtn").onclick = () => {
      overlay.classList.add("hidden");
      resetGame();
      startGame();
    };
    // disable pause
    pauseBtn.disabled = true;
    startBtn.disabled = false;
  }

  function checkGameOver() {
    if (pollution >= MAX_POLLUTION) {
      endGame();
    }
  }

  // button events
  startBtn.addEventListener("click", () => {
    // resume audio context on user gesture if needed
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    startGame();
  });
  pauseBtn.addEventListener("click", () => {
    pauseGame();
  });
  restartBtn.addEventListener("click", () => {
    resetGame();
    overlay.classList.add("hidden");
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    restartBtn.disabled = true;
  });

  // allow playAgain default binding as well
  playAgainBtn && (playAgainBtn.onclick = () => {
    overlay.classList.add("hidden");
    resetGame();
    startGame();
  });

  // click on background to optionally destroy nearest cloud (optional UX)
  area.addEventListener("click", (e) => {
    // clicking empty space does nothing
  });

  // initial hud
  updateHud();
  updateBackground();
});
