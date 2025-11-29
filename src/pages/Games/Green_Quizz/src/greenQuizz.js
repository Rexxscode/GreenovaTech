// === 🌿 ECOQUIZ MAIN SCRIPT ===
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;

  // =============================
  // BACKGROUND FOOTER-STYLE (untuk HERO + QUIZ)
  // =============================
  const bgWrapper = document.createElement("div");
  bgWrapper.className = "quiz-footer-bg";

  const canvas = document.createElement("canvas");
  canvas.id = "particle-bg";
  bgWrapper.appendChild(canvas);
  body.prepend(bgWrapper);

  const shapesContainer = document.createElement("div");
  shapesContainer.className = "quiz-footer-shapes";
  bgWrapper.appendChild(shapesContainer);

  for (let i = 0; i < 12; i++) {
    const s = document.createElement("span");
    s.className = "quiz-footer-shape";
    s.style.width = `${15 + Math.random() * 40}px`;
    s.style.height = s.style.width;
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.animationDuration = `${4 + Math.random() * 6}s`;
    shapesContainer.appendChild(s);
  }

  const ctx = canvas.getContext("2d");
  const particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  }

  function initParticles() {
    const w = canvas.width;
    const h = canvas.height;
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
  function addHeroBackButton() {
    const hero = document.getElementById("hero-section");
    if (!hero) return;
    const backBtn = document.createElement("a");
    backBtn.href = "../../../../index.html";
    backBtn.className = "back-btn";
    backBtn.textContent = "← Kembali ke Home";
    backBtn.style.marginTop = "20px";
    hero.appendChild(backBtn);
  }
  addHeroBackButton();

  function attachStartButton() {
    const startBtn = document.getElementById("start-btn");
    if (startBtn) startBtn.addEventListener("click", startQuiz);
    else setTimeout(attachStartButton, 100);
  }
  attachStartButton();

  // =============================
  // FUNGSI KUIS
  // =============================
  function startQuiz() {
    document.getElementById("hero-section").classList.add("hidden");

    const section = document.createElement("section");
    section.className = "ecoquiz-section";

    const content = document.createElement("div");
    content.className = "content";

    const intro = document.createElement("p");
    intro.innerHTML = `
      Jawablah pertanyaan tentang <b>lingkungan, energi terbarukan,</b> 
      dan <b>gaya hidup berkelanjutan</b> untuk melihat seberapa peduli kamu terhadap bumi 🌍
    `;
    content.appendChild(intro);

    const quizContainer = document.createElement("div");
    quizContainer.id = "quiz-container";

    const questionBox = document.createElement("div");
    questionBox.id = "question-box";

    const questionTitle = document.createElement("h3");
    questionTitle.id = "question";
    questionBox.appendChild(questionTitle);

    const optionsContainer = document.createElement("div");
    optionsContainer.id = "options";
    questionBox.appendChild(optionsContainer);

    const resultBox = document.createElement("div");
    resultBox.id = "result";
    resultBox.classList.add("hidden");

    quizContainer.appendChild(questionBox);
    quizContainer.appendChild(resultBox);

    const backBtn = document.createElement("a");
    backBtn.href = "../../../../index.html";
    backBtn.className = "back-btn";
    backBtn.textContent = "← Kembali";

    content.appendChild(quizContainer);
    content.appendChild(backBtn);
    section.appendChild(content);
    body.appendChild(section);

    // === 20 PERTANYAAN CONTOH (bisa lanjut ditambah ke 50) ===
const questions = [
  { q: "Apa tujuan utama dari daur ulang sampah?", a: ["Meningkatkan jumlah limbah", "Menghemat sumber daya dan energi", "Meningkatkan polusi udara", "Menambah konsumsi plastik"], c: 1, explanation: "Daur ulang membantu mengurangi penggunaan bahan mentah dan energi." },
  { q: "Teknologi ramah lingkungan disebut juga sebagai...", a: ["Teknologi Hijau", "Teknologi Cepat", "Teknologi Digital", "Teknologi Kimia"], c: 0, explanation: "Teknologi hijau bertujuan mengurangi dampak negatif terhadap lingkungan." },
  { q: "Sampah organik dapat diolah menjadi apa?", a: ["Kompos", "Baja", "Minyak bumi", "Logam berat"], c: 0, explanation: "Sampah organik seperti sisa makanan dapat diubah menjadi pupuk kompos alami." },
  { q: "Energi surya termasuk dalam jenis energi...", a: ["Tak terbarukan", "Fosil", "Terbarukan", "Listrik statis"], c: 2, explanation: "Energi surya berasal dari sinar matahari yang tidak akan habis." },
  { q: "Apa dampak dari penebangan hutan secara liar?", a: ["Meningkatnya oksigen", "Berkurangnya habitat hewan", "Berkurangnya karbon di udara", "Meningkatnya curah hujan"], c: 1, explanation: "Penebangan liar menyebabkan hilangnya rumah bagi satwa liar dan kerusakan ekosistem." },
  { q: "Berikut ini contoh energi terbarukan adalah...", a: ["Minyak bumi", "Gas alam", "Tenaga angin", "Batu bara"], c: 2, explanation: "Tenaga angin adalah energi alami yang tidak akan habis digunakan." },
  { q: "Plastik tergolong jenis sampah...", a: ["Organik", "Anorganik", "B3", "Biologis"], c: 1, explanation: "Plastik adalah bahan sintetis yang tidak mudah terurai." },
  { q: "Apa manfaat utama dari menanam pohon di sekitar rumah?", a: ["Menambah polusi udara", "Meningkatkan suhu udara", "Menyerap karbon dioksida", "Mengurangi oksigen"], c: 2, explanation: "Pohon menyerap CO₂ dan menghasilkan O₂, membantu udara jadi lebih bersih." },
  { q: "Kegiatan berikut yang termasuk gaya hidup berkelanjutan adalah...", a: ["Menggunakan kantong plastik sekali pakai", "Mematikan lampu saat tidak digunakan", "Membuang sampah sembarangan", "Membakar sampah plastik"], c: 1, explanation: "Menghemat listrik adalah bentuk nyata dari gaya hidup berkelanjutan." },
  { q: "Limbah medis seperti jarum suntik termasuk kategori...", a: ["Organik", "Anorganik", "B3 (Bahan Berbahaya dan Beracun)", "Terbarukan"], c: 2, explanation: "Limbah medis mengandung bahan berbahaya sehingga harus diolah khusus." },
  { q: "Gas rumah kaca yang paling berpengaruh adalah...", a: ["Oksigen", "Karbon Dioksida", "Hidrogen", "Nitrogen"], c: 1, explanation: "CO₂ menahan panas di atmosfer dan menyebabkan pemanasan global." },
  { q: "Tujuan utama konservasi air adalah...", a: ["Menambah konsumsi air", "Menghemat dan melindungi sumber daya air", "Mengurangi kualitas air", "Menambah limbah cair"], c: 1, explanation: "Konservasi air memastikan ketersediaan air bersih untuk masa depan." },
  { q: "Pembangkit listrik tenaga angin disebut juga...", a: ["Hydropower", "Wind Power", "Solar Power", "Geo Power"], c: 1, explanation: "Wind Power menggunakan kincir angin untuk menghasilkan listrik." },
  { q: "Panel surya mengubah energi...", a: ["Kimia menjadi listrik", "Matahari menjadi listrik", "Panas menjadi bahan bakar", "Air menjadi gas"], c: 1, explanation: "Panel surya menangkap sinar matahari dan mengubahnya menjadi listrik." },
  { q: "Recycle art berarti...", a: ["Seni dari bahan daur ulang", "Seni lukis air", "Seni pahat batu", "Seni modern digital"], c: 0, explanation: "Recycle art memanfaatkan barang bekas menjadi karya seni baru." },
  { q: "Manfaat kompos bagi tanaman adalah...", a: ["Menurunkan kesuburan", "Meningkatkan kesuburan tanah", "Menghentikan fotosintesis", "Menghambat pertumbuhan"], c: 1, explanation: "Kompos memperbaiki struktur tanah dan menambah nutrisi alami." },
  { q: "Energi panas bumi berasal dari...", a: ["Lapisan bumi", "Cahaya matahari", "Gelombang laut", "Arus udara"], c: 0, explanation: "Energi panas bumi memanfaatkan panas dari inti bumi." },
  { q: "Gas buang kendaraan bermotor dapat menyebabkan...", a: ["Ozon menebal", "Polusi udara", "Bumi menjadi sejuk", "Tumbuhan cepat tumbuh"], c: 1, explanation: "Gas buang mengandung karbon monoksida dan partikel berbahaya." },
  { q: "Daur ulang plastik membantu...", a: ["Meningkatkan limbah", "Mengurangi pencemaran lingkungan", "Menghabiskan energi", "Meningkatkan polusi air"], c: 1, explanation: "Mendaur ulang plastik mengurangi limbah dan menghemat sumber daya." },
  { q: "Sampah organik berasal dari...", a: ["Makhluk hidup", "Logam", "Plastik", "Kaca"], c: 0, explanation: "Sampah organik berasal dari bahan alami seperti makanan dan tumbuhan." },
  { q: "Pohon berperan penting dalam siklus...", a: ["Air", "Batu", "Emas", "Minyak"], c: 0, explanation: "Pohon membantu penyerapan air dan menjaga siklus air alami." },
  { q: "Kegiatan menanam kembali hutan yang gundul disebut...", a: ["Reboisasi", "Reformasi", "Rekreasi", "Restorasi"], c: 0, explanation: "Reboisasi bertujuan memulihkan ekosistem hutan yang rusak." },
  { q: "Apa yang dimaksud dengan green energy?", a: ["Energi fosil", "Energi dari sumber terbarukan", "Energi dari batu bara", "Energi dari plastik"], c: 1, explanation: "Green energy dihasilkan dari sumber ramah lingkungan seperti matahari, angin, dan air." },
  { q: "Pemanasan global disebabkan oleh meningkatnya...", a: ["Oksigen", "Gas rumah kaca", "Nitrogen", "Hidrogen"], c: 1, explanation: "Gas rumah kaca seperti CO₂ meningkatkan suhu rata-rata bumi." },
  { q: "Contoh bahan anorganik adalah...", a: ["Daun", "Kertas", "Plastik", "Buah"], c: 2, explanation: "Plastik tidak terurai secara alami, termasuk bahan anorganik." },
  { q: "Alat untuk mengubah energi angin menjadi listrik adalah...", a: ["Turbin angin", "Panel surya", "Generator uap", "Dinamo"], c: 0, explanation: "Turbin angin mengubah gerakan angin menjadi energi listrik." },
  { q: "Apa fungsi utama hutan mangrove?", a: ["Menangkap ikan", "Menahan abrasi pantai", "Menghasilkan minyak bumi", "Menarik wisatawan"], c: 1, explanation: "Akar mangrove melindungi pantai dari erosi dan gelombang besar." },
  { q: "Benda berikut yang bisa digunakan kembali adalah...", a: ["Kantong plastik", "Botol kaca", "Tisu", "Sedotan plastik"], c: 1, explanation: "Botol kaca bisa dicuci dan digunakan berkali-kali." },
  { q: "Pemanfaatan air hujan disebut juga...", a: ["Reboisasi", "Harvesting", "Distilasi", "Penyulingan"], c: 1, explanation: "Rainwater harvesting adalah teknik mengumpulkan air hujan untuk digunakan kembali." },
  { q: "Menghemat energi listrik dapat dilakukan dengan cara...", a: ["Menyalakan lampu terus", "Menggunakan alat hemat energi", "Membiarkan TV menyala", "Menggunakan banyak AC"], c: 1, explanation: "Gunakan alat hemat energi dan matikan listrik saat tidak digunakan." },
  { q: "Apa tujuan utama dari daur ulang sampah?", a: ["Meningkatkan jumlah limbah", "Menghemat sumber daya dan energi", "Meningkatkan polusi udara", "Menambah konsumsi plastik"], c: 1, explanation: "Daur ulang membantu mengurangi penggunaan bahan mentah dan energi." },
  { q: "Teknologi ramah lingkungan disebut juga sebagai...", a: ["Teknologi Hijau", "Teknologi Cepat", "Teknologi Digital", "Teknologi Kimia"], c: 0, explanation: "Teknologi hijau bertujuan mengurangi dampak negatif terhadap lingkungan." },
  { q: "Sampah organik dapat diolah menjadi apa?", a: ["Kompos", "Baja", "Minyak bumi", "Logam berat"], c: 0, explanation: "Sampah organik seperti sisa makanan dapat diubah menjadi pupuk kompos alami." },
  { q: "Energi surya termasuk dalam jenis energi...", a: ["Tak terbarukan", "Fosil", "Terbarukan", "Listrik statis"], c: 2, explanation: "Energi surya berasal dari sinar matahari yang tidak akan habis." },
  { q: "Apa dampak dari penebangan hutan secara liar?", a: ["Meningkatnya oksigen", "Berkurangnya habitat hewan", "Berkurangnya karbon di udara", "Meningkatnya curah hujan"], c: 1, explanation: "Penebangan liar menyebabkan hilangnya rumah bagi satwa liar dan kerusakan ekosistem." },
  { q: "Berikut ini contoh energi terbarukan adalah...", a: ["Minyak bumi", "Gas alam", "Tenaga angin", "Batu bara"], c: 2, explanation: "Tenaga angin adalah energi alami yang tidak akan habis digunakan." },
  { q: "Plastik tergolong jenis sampah...", a: ["Organik", "Anorganik", "B3", "Biologis"], c: 1, explanation: "Plastik adalah bahan sintetis yang tidak mudah terurai." },
  { q: "Apa manfaat utama dari menanam pohon di sekitar rumah?", a: ["Menambah polusi udara", "Meningkatkan suhu udara", "Menyerap karbon dioksida", "Mengurangi oksigen"], c: 2, explanation: "Pohon menyerap CO₂ dan menghasilkan O₂, membantu udara jadi lebih bersih." },
  { q: "Kegiatan berikut yang termasuk gaya hidup berkelanjutan adalah...", a: ["Menggunakan kantong plastik sekali pakai", "Mematikan lampu saat tidak digunakan", "Membuang sampah sembarangan", "Membakar sampah plastik"], c: 1, explanation: "Menghemat listrik adalah bentuk nyata dari gaya hidup berkelanjutan." },
  { q: "Limbah medis seperti jarum suntik termasuk kategori...", a: ["Organik", "Anorganik", "B3 (Bahan Berbahaya dan Beracun)", "Terbarukan"], c: 2, explanation: "Limbah medis mengandung bahan berbahaya sehingga harus diolah khusus." },
  { q: "Gas rumah kaca yang paling berpengaruh adalah...", a: ["Oksigen", "Karbon Dioksida", "Hidrogen", "Nitrogen"], c: 1, explanation: "CO₂ menahan panas di atmosfer dan menyebabkan pemanasan global." },
  { q: "Tujuan utama konservasi air adalah...", a: ["Menambah konsumsi air", "Menghemat dan melindungi sumber daya air", "Mengurangi kualitas air", "Menambah limbah cair"], c: 1, explanation: "Konservasi air memastikan ketersediaan air bersih untuk masa depan." },
  { q: "Pembangkit listrik tenaga angin disebut juga...", a: ["Hydropower", "Wind Power", "Solar Power", "Geo Power"], c: 1, explanation: "Wind Power menggunakan kincir angin untuk menghasilkan listrik." },
  { q: "Panel surya mengubah energi...", a: ["Kimia menjadi listrik", "Matahari menjadi listrik", "Panas menjadi bahan bakar", "Air menjadi gas"], c: 1, explanation: "Panel surya menangkap sinar matahari dan mengubahnya menjadi listrik." },
  { q: "Recycle art berarti...", a: ["Seni dari bahan daur ulang", "Seni lukis air", "Seni pahat batu", "Seni modern digital"], c: 0, explanation: "Recycle art memanfaatkan barang bekas menjadi karya seni baru." },
  { q: "Manfaat kompos bagi tanaman adalah...", a: ["Menurunkan kesuburan", "Meningkatkan kesuburan tanah", "Menghentikan fotosintesis", "Menghambat pertumbuhan"], c: 1, explanation: "Kompos memperbaiki struktur tanah dan menambah nutrisi alami." },
  { q: "Energi panas bumi berasal dari...", a: ["Lapisan bumi", "Cahaya matahari", "Gelombang laut", "Arus udara"], c: 0, explanation: "Energi panas bumi memanfaatkan panas dari inti bumi." },
  { q: "Gas buang kendaraan bermotor dapat menyebabkan...", a: ["Ozon menebal", "Polusi udara", "Bumi menjadi sejuk", "Tumbuhan cepat tumbuh"], c: 1, explanation: "Gas buang mengandung karbon monoksida dan partikel berbahaya." },
  { q: "Daur ulang plastik membantu...", a: ["Meningkatkan limbah", "Mengurangi pencemaran lingkungan", "Menghabiskan energi", "Meningkatkan polusi air"], c: 1, explanation: "Mendaur ulang plastik mengurangi limbah dan menghemat sumber daya." },
  { q: "Sampah organik berasal dari...", a: ["Makhluk hidup", "Logam", "Plastik", "Kaca"], c: 0, explanation: "Sampah organik berasal dari bahan alami seperti makanan dan tumbuhan." },
  { q: "Pohon berperan penting dalam siklus...", a: ["Air", "Batu", "Emas", "Minyak"], c: 0, explanation: "Pohon membantu penyerapan air dan menjaga siklus air alami." },
  { q: "Kegiatan menanam kembali hutan yang gundul disebut...", a: ["Reboisasi", "Reformasi", "Rekreasi", "Restorasi"], c: 0, explanation: "Reboisasi bertujuan memulihkan ekosistem hutan yang rusak." },
  { q: "Apa yang dimaksud dengan green energy?", a: ["Energi fosil", "Energi dari sumber terbarukan", "Energi dari batu bara", "Energi dari plastik"], c: 1, explanation: "Green energy dihasilkan dari sumber ramah lingkungan seperti matahari, angin, dan air." },
  { q: "Pemanasan global disebabkan oleh meningkatnya...", a: ["Oksigen", "Gas rumah kaca", "Nitrogen", "Hidrogen"], c: 1, explanation: "Gas rumah kaca seperti CO₂ meningkatkan suhu rata-rata bumi." },
  { q: "Contoh bahan anorganik adalah...", a: ["Daun", "Kertas", "Plastik", "Buah"], c: 2, explanation: "Plastik tidak terurai secara alami, termasuk bahan anorganik." },
  { q: "Alat untuk mengubah energi angin menjadi listrik adalah...", a: ["Turbin angin", "Panel surya", "Generator uap", "Dinamo"], c: 0, explanation: "Turbin angin mengubah gerakan angin menjadi energi listrik." },
  { q: "Apa fungsi utama hutan mangrove?", a: ["Menangkap ikan", "Menahan abrasi pantai", "Menghasilkan minyak bumi", "Menarik wisatawan"], c: 1, explanation: "Akar mangrove melindungi pantai dari erosi dan gelombang besar." },
  { q: "Benda berikut yang bisa digunakan kembali adalah...", a: ["Kantong plastik", "Botol kaca", "Tisu", "Sedotan plastik"], c: 1, explanation: "Botol kaca bisa dicuci dan digunakan berkali-kali." },
  { q: "Pemanfaatan air hujan disebut juga...", a: ["Reboisasi", "Harvesting", "Distilasi", "Penyulingan"], c: 1, explanation: "Rainwater harvesting adalah teknik mengumpulkan air hujan untuk digunakan kembali." },
  { q: "Menghemat energi listrik dapat dilakukan dengan cara...", a: ["Menyalakan lampu terus", "Menggunakan alat hemat energi", "Membiarkan TV menyala", "Menggunakan banyak AC"], c: 1, explanation: "Gunakan alat hemat energi dan matikan listrik saat tidak digunakan." },
  { q: "Apa manfaat bank sampah di masyarakat?", a: ["Menambah sampah", "Mengelola sampah bernilai ekonomi", "Menghasilkan limbah", "Meningkatkan polusi"], c: 1, explanation: "Bank sampah membantu masyarakat menukar sampah dengan nilai ekonomi." },
  { q: "Kendaraan listrik lebih ramah lingkungan karena...", a: ["Menggunakan bensin", "Tidak menghasilkan emisi gas buang", "Menggunakan oli berlebih", "Menghasilkan asap lebih banyak"], c: 1, explanation: "Mobil listrik tidak mengeluarkan emisi karbon langsung ke udara." },
  { q: "3R dalam pengelolaan sampah adalah singkatan dari...", a: ["Reuse, Reduce, Recycle", "Run, Ride, Relax", "Read, Write, Remember", "Refuse, Raise, Refill"], c: 0, explanation: "3R adalah prinsip dasar pengelolaan sampah berkelanjutan." },
  { q: "Apa fungsi energi biomassa?", a: ["Menyimpan panas bumi", "Menghasilkan energi dari bahan organik", "Mengubah logam jadi energi", "Menghasilkan energi nuklir"], c: 1, explanation: "Biomassa berasal dari sisa makhluk hidup untuk menghasilkan energi." },
  { q: "Pembuangan limbah ke sungai dapat menyebabkan...", a: ["Air bersih", "Pencemaran air", "Kesuburan tanah", "Pertumbuhan ikan"], c: 1, explanation: "Limbah mencemari air dan membunuh organisme di sungai." },
  { q: "Lapisan ozon berfungsi untuk...", a: ["Menahan panas bumi", "Melindungi bumi dari sinar UV", "Menambah polusi udara", "Meningkatkan efek rumah kaca"], c: 1, explanation: "Ozon menyerap radiasi ultraviolet berbahaya dari matahari." },
  { q: "Sampah elektronik termasuk kategori...", a: ["Organik", "E-waste", "B3", "Biologis"], c: 1, explanation: "E-waste adalah sampah dari perangkat elektronik yang perlu pengolahan khusus." },
  { q: "Menanam tanaman hidroponik dilakukan tanpa menggunakan...", a: ["Tanah", "Air", "Cahaya", "Pupuk"], c: 0, explanation: "Hidroponik menggunakan air bernutrisi tanpa media tanah." },
  { q: "Mengurangi penggunaan kertas dapat dilakukan dengan...", a: ["Mencetak dokumen berulang", "Menggunakan dokumen digital", "Membuang kertas baru", "Menulis di kertas sekali pakai"], c: 1, explanation: "Dokumen digital membantu menghemat kertas dan pohon." },
  { q: "Energi air dimanfaatkan melalui...", a: ["PLTA", "PLTU", "PLTG", "PLTN"], c: 0, explanation: "PLTA (Pembangkit Listrik Tenaga Air) menggunakan arus air untuk menghasilkan listrik." },
  { q: "Penggunaan pupuk kimia berlebihan dapat menyebabkan...", a: ["Kesuburan alami meningkat", "Pencemaran tanah dan air", "Udara makin bersih", "Pertumbuhan alami tumbuhan"], c: 1, explanation: "Pupuk kimia merusak struktur tanah dan mencemari air tanah." },
  { q: "Energi alternatif yang berasal dari laut disebut...", a: ["Geothermal", "Hidroenergi", "Energi gelombang", "Biomassa"], c: 2, explanation: "Energi gelombang laut memanfaatkan gerakan air laut sebagai sumber daya." },
  { q: "Menutup kran setelah digunakan termasuk...", a: ["Hemat energi", "Hemat air", "Hemat waktu", "Hemat bahan bakar"], c: 1, explanation: "Menutup kran mencegah pemborosan air bersih." },
  { q: "Apa akibat dari efek rumah kaca berlebihan?", a: ["Pemanasan global", "Pendinginan global", "Hujan terus-menerus", "Ozon menebal"], c: 0, explanation: "Efek rumah kaca menyebabkan suhu bumi meningkat drastis." },
  { q: "Tanaman berfungsi sebagai...", a: ["Penyerap karbon dioksida", "Penghasil karbon monoksida", "Penyerap nitrogen", "Penghasil racun"], c: 0, explanation: "Tanaman menyerap CO₂ untuk proses fotosintesis." },
  { q: "Minimarket yang tidak menyediakan kantong plastik mendukung...", a: ["Efisiensi waktu", "Program pengurangan plastik", "Konsumsi berlebih", "Kenaikan harga"], c: 1, explanation: "Langkah ini mendorong masyarakat membawa tas belanja sendiri." },
  { q: "Kegiatan urban farming bertujuan untuk...", a: ["Meningkatkan polusi", "Menanam di perkotaan", "Menggunduli hutan", "Mengurangi lahan hijau"], c: 1, explanation: "Urban farming adalah pertanian di lahan sempit kota untuk keberlanjutan." },
  { q: "Zat berikut yang berbahaya bagi lapisan ozon adalah...", a: ["CO₂", "O₂", "CFC", "H₂O"], c: 2, explanation: "CFC (Chlorofluorocarbon) merusak molekul ozon di atmosfer." },
  { q: "Energi geothermal diperoleh dari...", a: ["Panas bumi", "Gelombang laut", "Cahaya matahari", "Arus sungai"], c: 0, explanation: "Energi panas bumi memanfaatkan uap panas dari perut bumi." },
  { q: "Pembuangan minyak ke laut menyebabkan...", a: ["Air jernih", "Tumpahan minyak", "Ekosistem laut rusak", "Peningkatan oksigen"], c: 2, explanation: "Minyak menutupi permukaan air dan meracuni biota laut." },
  { q: "Sampah logam dapat diolah menjadi...", a: ["Pakaian", "Karya seni", "Barang logam baru", "Tanaman"], c: 2, explanation: "Sampah logam bisa dilebur ulang untuk digunakan kembali." },
  { q: "Menggunakan transportasi umum membantu...", a: ["Menambah kemacetan", "Mengurangi emisi kendaraan", "Menghemat udara bersih", "Meningkatkan konsumsi bensin"], c: 1, explanation: "Transportasi umum mengurangi jumlah kendaraan dan emisi gas buang." },
  { q: "Hewan yang terancam punah akibat perburuan liar adalah...", a: ["Ayam", "Harimau Sumatra", "Kucing", "Sapi"], c: 1, explanation: "Harimau Sumatra termasuk spesies langka akibat perburuan liar." },
  { q: "Program Earth Hour mengajak masyarakat untuk...", a: ["Menyalakan lampu lebih terang", "Mematikan listrik selama 1 jam", "Menghemat air", "Membersihkan pantai"], c: 1, explanation: "Earth Hour mendorong penghematan energi dengan mematikan lampu 1 jam." },
  { q: "Apa fungsi panel surya di atap rumah?", a: ["Menghasilkan air", "Menghasilkan listrik dari matahari", "Menyerap panas bumi", "Menangkap angin"], c: 1, explanation: "Panel surya mengubah energi matahari menjadi listrik rumah tangga." },
  { q: "Membuang baterai bekas sembarangan dapat...", a: ["Menyuburkan tanah", "Mencemari tanah dan air", "Meningkatkan hasil panen", "Mengurangi limbah"], c: 1, explanation: "Baterai mengandung logam berat yang berbahaya bagi lingkungan." },
  { q: "Mengapa hutan disebut paru-paru dunia?", a: ["Menghasilkan oksigen", "Menghasilkan minyak bumi", "Menyerap nitrogen", "Menghasilkan karbon"], c: 0, explanation: "Hutan menghasilkan oksigen dan menyerap karbon dioksida." },
  { q: "Sampah B3 harus diolah...", a: ["Sembarangan", "Secara khusus dan aman", "Dengan dibakar di rumah", "Dibuang ke sungai"], c: 1, explanation: "Sampah B3 berbahaya dan perlu penanganan profesional." },
  { q: "Energi nuklir menggunakan bahan bakar berupa...", a: ["Uranium", "Batu bara", "Minyak bumi", "Air laut"], c: 0, explanation: "Reaktor nuklir menggunakan uranium untuk menghasilkan energi panas." },
  { q: "Tujuan dari penghijauan kota adalah...", a: ["Menambah gedung", "Mengurangi polusi dan menambah oksigen", "Memperluas jalan", "Menghapus taman"], c: 1, explanation: "Penghijauan membantu menyejukkan udara dan menyerap CO₂." },
  { q: "Cara terbaik mengelola sampah rumah tangga adalah...", a: ["Dibuang sembarangan", "Dibakar di halaman", "Dikelompokkan dan didaur ulang", "Dibawa ke sungai"], c: 2, explanation: "Pemilahan sampah memudahkan daur ulang dan mengurangi polusi." },
];


    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    const selectedQuestions = questions.sort(() => 0.5 - Math.random()).slice(0, 5);

    function showQuestion() {
      answered = false;
      const q = selectedQuestions[currentQuestion];
      questionTitle.textContent = `(${currentQuestion + 1}/${selectedQuestions.length}) ${q.q}`;
      optionsContainer.innerHTML = "";

      q.a.forEach((option, index) => {
        const opt = document.createElement("div");
        opt.classList.add("option");
        opt.textContent = option;
        opt.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(opt);
      });
    }

    function selectAnswer(selectedIndex) {
      if (answered) return;
      answered = true;

      const q = selectedQuestions[currentQuestion];
      const options = document.querySelectorAll(".option");

      options.forEach((opt, i) => {
        opt.style.pointerEvents = "none";
        if (i === q.c) opt.classList.add("correct");
        else if (i === selectedIndex) opt.classList.add("wrong");
      });

      // === BOX PENJELASAN ===
      const explanationBox = document.createElement("div");
      explanationBox.id = "explanation";
      explanationBox.style.marginTop = "15px";
      explanationBox.style.padding = "12px";
      explanationBox.style.borderRadius = "10px";
      explanationBox.style.background = "rgba(255,255,255,0.85)";
      explanationBox.style.fontSize = "0.95rem";
      explanationBox.style.lineHeight = "1.5";
      explanationBox.style.color = "#004d40";
      explanationBox.style.boxShadow = "0 2px 6px rgba(0,0,0,0.1)";

      if (selectedIndex === q.c) {
        score += 1;
        explanationBox.innerHTML = `✅ <b>Benar!</b> ${q.explanation}`;
      } else {
        explanationBox.innerHTML = `❌ <b>Salah.</b> Jawaban yang benar adalah <b>${q.a[q.c]}</b>.<br>${q.explanation}`;
      }

      optionsContainer.after(explanationBox);

      // === PROGRESS BAR 3 DETIK ===
      const progress = document.createElement("div");
      progress.style.height = "5px";
      progress.style.width = "0%";
      progress.style.background = "#009688";
      progress.style.borderRadius = "5px";
      progress.style.marginTop = "10px";
      progress.style.transition = "width 3s linear";
      explanationBox.after(progress);

      // Jalankan animasi progress bar
      setTimeout(() => {
        progress.style.width = "100%";
      }, 50);

      // Tunggu 3 detik lalu lanjut ke pertanyaan berikutnya
      setTimeout(() => {
        explanationBox.remove();
        progress.remove();
        currentQuestion++;
        if (currentQuestion < selectedQuestions.length) showQuestion();
        else showResult();
      }, 3000);
    }

    function showResult() {
      questionBox.classList.add("hidden");

      let category = "";
      if (score <= 3) category = "🌱 Eco Beginner";
      else if (score <= 5) category = "🌿 Green Warrior";
      else category = "🌏 Earth Guardian";

      resultBox.classList.remove("hidden");
      resultBox.innerHTML = `
        <p>🎉 Kuis Selesai!</p>
        <p>Skor Akhir: <b>${score}</b> / ${selectedQuestions.length}</p>
        <p>Kategori Kamu: <b>${category}</b></p>
        <button id="replay-btn">Main Lagi</button>
      `;

      const replayBtn = document.getElementById("replay-btn");
      replayBtn.style.cssText = `
        margin-top: 15px;
        padding: 10px 20px;
        border: none;
        border-radius: 25px;
        background: #009688;
        color: #fff;
        cursor: pointer;
        font-weight: bold;
      `;
      replayBtn.onclick = () => location.reload();
    }

    showQuestion();
  }
});
