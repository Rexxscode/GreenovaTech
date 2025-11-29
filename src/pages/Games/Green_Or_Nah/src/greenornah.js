const startBtn = document.getElementById("start-btn");
const playBtn = document.getElementById("play-btn");
const restartBtn = document.getElementById("restart-btn");
const backBtn = document.getElementById("back-btn")

const startScreen = document.getElementById("start-screen");
const instructionScreen = document.getElementById("instruction-screen");
const gameScreen = document.getElementById("game-screen");
const resultScreen = document.getElementById("result-screen");

const imgEl = document.getElementById("question-image");
const captionEl = document.getElementById("image-caption");
const timerEl = document.getElementById("timer");
const scoreEl = document.getElementById("score");
const roundEl = document.getElementById("round");
const feedbackEl = document.getElementById("feedback");

const greenBtn = document.getElementById("green-btn");
const nahBtn = document.getElementById("nah-btn");

const finalScoreEl = document.getElementById("final-score");
const categoryEl = document.getElementById("category");

let questions = [
  {
    img: "https://www.rumahmesin.com/wp-content/uploads/2016/11/banyak-botol-plastik-di-rumah-manfaatkan-30-ide-kreatif-daur-ulang-botol-plastik-8.jpg",
    caption: "Mendaur ulang botol plastik menjadi pot tanaman.",
    correct: "green",
    fact: "Mendaur ulang membantu mengurangi sampah di TPA dan menghemat energi."
  },
  {
    img: "https://tse3.mm.bing.net/th/id/OIP.uaSq16Cd-buKrogg4jKCcwHaER?rs=1&pid=ImgDetMain&o=7&rm=3g",
    caption: "Menggunakan botol plastik sekali pakai.",
    correct: "nah",
    fact: "Penggunaan botol plastik sekali pakai menciptakan limbah sulit terurai."
  },
  {
    img: "https://sgp1.digitaloceanspaces.com/icubic-space/blogs/2021/02/bersepeda-di-jakarta.jpg",
    caption: "Bersepeda untuk berangkat ke sekolah atau kerja.",
    correct: "green",
    fact: "Menggunakan sepeda mengurangi emisi karbon dan menjaga kebugaran tubuh."
  },
  {
    img: "https://images.ctfassets.net/jarihqritqht/49ZfezMliTW1iFhi32KAl3/b47ebbbc49afdbd65e7e9545c1b9433d/Person-cutting-down-tree.jpg",
    caption: "Menebang pohon di hutan untuk membuka lahan.",
    correct: "nah",
    fact: "Penebangan hutan menyebabkan hilangnya habitat dan memperparah pemanasan global."
  },
  {
    img: "https://th.bing.com/th/id/OIP.p2nXE2CQvwHfTi1lPkIvegHaGu?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    caption: "Menggunakan energi surya di rumah.",
    correct: "green",
    fact: "Energi surya adalah sumber energi bersih yang berkelanjutan."
  },
  {
    img: "https://tse1.mm.bing.net/th/id/OIP.dJnT6ZLpNkwa6aX---xE8QHaE7?rs=1&pid=ImgDetMain&o=7&rm=3",
    caption: "Membuang sampah sembarangan di jalan.",
    correct: "nah",
    fact: "Membuang sampah sembarangan mencemari tanah dan air."
  },
  {
    img: "https://asset-a.grid.id/crop/0x0:0x0/700x465/photo/2023/01/09/menanam-pohonjpg-20230109033615.jpg",
    caption: "Menanam pohon di lingkungan sekitar rumah.",
    correct: "green",
    fact: "Menanam pohon membantu menyerap CO₂ dan menjaga kualitas udara."
  },
  {
    img: "https://tse4.mm.bing.net/th/id/OIP.5gTNYYbNf_CRBEXbGRXMXwHaE7?rs=1&pid=ImgDetMain&o=7&rm=3",
    caption: "Mengemudi mobil sendirian setiap hari.",
    correct: "nah",
    fact: "Berkendara sendiri meningkatkan polusi udara dan kemacetan."
  },
  {
    img: "https://down-id.img.susercontent.com/file/id-11134207-7qukz-liddi0zrflw6f9",
    caption: "Menggunakan tas kain untuk berbelanja.",
    correct: "green",
    fact: "Tas kain dapat digunakan berulang kali dan mengurangi sampah plastik."
  },
  {
    img: "https://www.rmit.edu.au/content/dam/rmit/rmit-images/news/2021/feb/face-mask-roads/news-face-mask-on-road.jpg",
    caption: "Membuang masker sekali pakai di tanah.",
    correct: "nah",
    fact: "Masker mengandung mikroplastik dan harus dibuang di tempat yang aman."
  }
];

let score = 0;
let currentIndex = 0;
let timer;
let timeLeft = 7;

// =========================
//  SCREEN FLOW
// =========================
startBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  instructionScreen.classList.remove("hidden");
});

backBtn.addEventListener("click", () => {
    // Sembunyikan layar hasil
    resultScreen.classList.add("hidden");
    // Tampilkan layar awal (Start Screen)
    startScreen.classList.remove("hidden");
});

playBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", () => location.reload());

function startGame() {
  instructionScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  score = 0;
  currentIndex = 0;
  nextQuestion();
}

// =========================
//  GAMEPLAY LOGIC
// =========================
function nextQuestion() {
  if (currentIndex >= questions.length) return endGame();
  feedbackEl.classList.add("hidden");
  let q = questions[currentIndex];
  imgEl.src = q.img;
  captionEl.textContent = q.caption;
  roundEl.textContent = `Ronde ${currentIndex + 1}/${questions.length}`;
  startTimer();
}

function startTimer() {
  clearInterval(timer);
  timeLeft = 7;
  timerEl.textContent = `⏱️ ${timeLeft}`;
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `⏱️ ${timeLeft}`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      showFeedback(false, "Waktu habis! 😅");
    }
  }, 1000);
}

greenBtn.addEventListener("click", () => checkAnswer("green"));
nahBtn.addEventListener("click", () => checkAnswer("nah"));

function checkAnswer(choice) {
  clearInterval(timer);
  let q = questions[currentIndex];
  if (choice === q.correct) {
    let bonus = timeLeft > 4 ? 50 : 0;
    score += 100 + bonus;
    showFeedback(true, q.fact);
  } else {
    showFeedback(false, q.fact);
  }
}

function showFeedback(correct, message) {
  feedbackEl.textContent = message;
  feedbackEl.classList.remove("hidden");
  feedbackEl.classList.toggle("correct", correct);
  feedbackEl.classList.toggle("wrong", !correct);
  scoreEl.textContent = `Skor: ${score}`;
  setTimeout(() => {
    currentIndex++;
    nextQuestion();
  }, 2500);
}

function endGame() {
  gameScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  finalScoreEl.textContent = `Total Skor: ${score}`;
  
  let correctCount = Math.round(score / 100);
  let category = "🌱 Eco Beginner";
  if (correctCount >= 6) category = "🌿 Green Thinker";
  if (correctCount >= 9) category = "🌎 Earth Guardian";

  categoryEl.textContent = `Kategori Kamu: ${category}`;
}
