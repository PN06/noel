(() => {
  const CORRECT_PIN = "24122512"; // Hiển thị dạng 2412-2512

  const WISH_TEXT =
    "Noel này chẳng ước gì cao sang, chỉ mong em luôn mạnh khỏe, bình an, ngày nào cũng ngập tràn niềm vui và tiếng cười. " +
    "Mong những mùa đông sau này, dù gió lạnh có ùa về thì em vẫn luôn cảm thấy ấm áp, chẳng phải co ro vì rét. " +
    "Chúc em có một đêm Giáng sinh thật vui, được thỏa sức vui chơi, tận hưởng trọn vẹn những khoảnh khắc lung linh và mang về thật nhiều kỷ niệm đẹp. " +
    "À, nhớ giữ gìn sức khỏe, về nhà an toàn và đừng ham chơi quá kẻo đi lạc nhé!\n\n" +

    "Ngoài ra, mong em tăng thêm vài phần hiền ngoan. " +
    "Biết đâu trong tương lai, thị trường lao động lại xuất hiện một vị trí đặc biệt: không yêu cầu bằng cấp, không giới hạn kinh nghiệm, " +
    "chỉ cần chăm chỉ, ngoan ngoãn, biết nấu ăn, dọn dẹp và có tinh thần phục vụ tốt. " +
    "Phúc lợi hấp dẫn, chế độ đãi ngộ thương lượng, môi trường làm việc thân thiện, cụ thể là gì chắc hẳn em đã biết 🙄.\n" +

    "Thế nhé bé cá osin😘.\n" +
    "Good Luck!!❤️";

  const screenLock = document.getElementById("screen-lock");
  const screenGift = document.getElementById("screen-gift");
  const screenScene = document.getElementById("screen-scene");

  const pinCard = document.getElementById("pinCard");
  const pinDots = Array.from(document.querySelectorAll("#pinDots .dot"));
  const pinError = document.getElementById("pinError");
  const keypad = document.querySelector(".keypad");

  const giftBox = document.getElementById("giftBox");
  const toggleMusicBtn = document.getElementById("toggleMusicBtn");
  const toggleSnowBtn = document.getElementById("toggleSnowBtn");
  const resetBtn = document.getElementById("resetBtn");

  const wishModal = document.getElementById("wishModal");
  const wishBody = document.getElementById("wishBody");
  const closeWishBtn = document.getElementById("closeWishBtn");

  function showScreen(target) {
    [screenLock, screenGift, screenScene].forEach((el) => el.classList.remove("active"));
    target.classList.add("active");
  }

  // ==================== BƯỚC 1: BÀN PHÍM SỐ PIN 8 SỐ (2412-2512) ====================
  let enteredPin = "";

  function updateDots() {
    pinDots.forEach((dot, idx) => {
      dot.classList.toggle("filled", idx < enteredPin.length);
    });
  }

  function checkPin() {
    if (enteredPin === CORRECT_PIN) {
      pinError.textContent = "";
      setTimeout(() => {
        showScreen(screenGift);
        enteredPin = "";
        updateDots();
      }, 220);
    } else {
      pinError.textContent = "Sai mật khẩu rồi, thử lại nhé!";
      pinCard.classList.remove("shake");
      void pinCard.offsetWidth;
      pinCard.classList.add("shake");
      setTimeout(() => {
        enteredPin = "";
        updateDots();
      }, 420);
    }
  }

  keypad.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const key = btn.dataset.key;
    const action = btn.dataset.action;

    if (action === "delete") {
      enteredPin = enteredPin.slice(0, -1);
      pinError.textContent = "";
      updateDots();
      return;
    }

    if (key !== undefined && enteredPin.length < CORRECT_PIN.length) {
      enteredPin += key;
      pinError.textContent = "";
      updateDots();
      if (enteredPin.length === CORRECT_PIN.length) {
        checkPin();
      }
    }
  });

  // Tuyết nền nhẹ cho màn hình khóa & hộp quà
  (() => {
    const canvas = document.getElementById("bgSnowCanvas");
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, flakes = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      flakes = Array.from({ length: 55 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.4 + 0.8,
        vy: Math.random() * 0.75 + 0.25,
        vx: (Math.random() - 0.5) * 0.35,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
      for (const f of flakes) {
        f.x += f.vx;
        f.y += f.vy;
        if (f.y > h) { f.y = -5; f.x = Math.random() * w; }
        if (f.x > w) f.x = 0;
        if (f.x < 0) f.x = w;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    resize();
    draw();
  })();

  // ==================== BƯỚC 2: HỘP QUÀ -> RUNG, BẬT NẮP, BÙNG SÁNG -> BẬT NHẠC & HIỆN CÂY THÔNG ====================
  let isOpening = false;
  giftBox.addEventListener("click", () => {
    if (isOpening) return;
    isOpening = true;
    giftBox.classList.add("opening");

    setTimeout(() => {
      showScreen(screenScene);
      sceneApp.start(true);

      // Tự động phát nhạc từ file noel.mp4 trên GitHub khi bắt đầu hiện cây thông
      musicPlayer.play();
      toggleMusicBtn.textContent = "Nhạc: Bật";

      isOpening = false;
    }, 980);
  });

  // ==================== BƯỚC 3: MODAL LỜI CHÚC (CHẠY TỪ TRÁI SANG PHẢI, KHÔNG VỠ EMOJI) ====================
  let typeTimer = null;

  function openWishModal() {
    wishModal.classList.add("open");
    wishBody.textContent = "";
    clearInterval(typeTimer);
    const chars = Array.from(WISH_TEXT);
    let i = 0;
    typeTimer = setInterval(() => {
      wishBody.textContent += chars[i++];
      wishBody.scrollTop = wishBody.scrollHeight;
      if (i >= chars.length) clearInterval(typeTimer);
    }, 24);
  }

  function closeWishModal() {
    wishModal.classList.remove("open");
    clearInterval(typeTimer);
  }

  closeWishBtn.addEventListener("click", closeWishModal);
  wishModal.addEventListener("click", (e) => {
    if (e.target === wishModal) closeWishModal();
  });

  // ==================== ĐIỀU KHIỂN SCENE ====================
  toggleSnowBtn.addEventListener("click", () => {
    const on = sceneApp.toggleSnow();
    toggleSnowBtn.textContent = on ? "Tuyết: Bật" : "Tuyết: Tắt";
  });

  toggleMusicBtn.addEventListener("click", () => {
    const playing = musicPlayer.toggle();
    toggleMusicBtn.textContent = playing ? "Nhạc: Bật" : "Nhạc: Tắt";
  });

  resetBtn.addEventListener("click", () => {
    closeWishModal();
    musicPlayer.stop();
    toggleMusicBtn.textContent = "Nhạc: Tắt";
    giftBox.classList.remove("opening");
    enteredPin = "";
    updateDots();
    showScreen(screenLock);
  });

  // ==================== CANVAS: CÂY THÔNG TỰ CO GIÃN + 8 CÁ & 10 CÁ NÓC + ÔNG GIÀ NOEL ====================
  const sceneApp = (() => {
    const canvas = document.getElementById("sceneCanvas");
    const ctx = canvas.getContext("2d");

    let w = 0, h = 0;
    let treeParticles3D = [];
    let snowFlakes = [];
    let seaCreatures = [];
    let burstParticles = [];
    let sleighTrail = [];
    let snowOn = true;
    let time = 0;
    let started = false;
    let pulseBoost = 0;
    let assembleProgress = 1;

    function randomStart() {
      return {
        startX: Math.random() * (w + 180) - 90,
        startY: Math.random() * (h + 180) - 90,
        delay: Math.random() * 0.35,
      };
    }

    function getEasedFactor(delay) {
      if (assembleProgress >= 1) return 1;
      const local = Math.max(0, Math.min(1, (assembleProgress - delay) / (1 - delay)));
      return 1 - Math.pow(1 - local, 3);
    }

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      buildScene();
    }

    function buildScene() {
      treeParticles3D = [];
      // Tự co giãn thông minh theo cả chiều rộng (điện thoại/đa nhiệm) lẫn chiều cao (laptop)
      const isNarrow = w < 640;
      const treeH = Math.min(h * (isNarrow ? 0.54 : 0.65), w * 1.15, 500);
      const maxR = Math.min(treeH * 0.52, w * (isNarrow ? 0.36 : 0.32));

      // 1. THÂN TRỤ GỖ: Rõ nét ở gốc dưới cùng, làm mờ dần phần bị tán lá che
      const bottomTierY = -treeH * 0.13;
      for (let i = 0; i < 620; i++) {
        const isBase = i < 340;
        const y = isBase
          ? -Math.random() * (treeH * 0.16)
          : bottomTierY - Math.random() * (treeH * 0.72);
        const radius = isBase
          ? Math.random() * 16 + 4
          : Math.random() * 10 + 1;
        const angle = Math.random() * Math.PI * 2;

        treeParticles3D.push({
          radius,
          angle,
          yOffset: y,
          color: isBase
            ? Math.random() < 0.45 ? "#92400e" : "#78350f"
            : "#5c2808",
          size: isBase ? Math.random() * 2.5 + 1.6 : Math.random() * 1.4 + 0.8,
          alphaScale: isBase ? 1.0 : 0.22,
          phase: Math.random() * Math.PI * 2,
          speed: 0.01,
          glow: 0,
          ...randomStart(),
        });
      }

      // 2. 5 TẦNG LÁ TAM GIÁC XẾP KHÍT HƠN (giảm khoảng hở giữa các tầng)
      const tiers = [
        { topY: -treeH, bottomY: -treeH * 0.74, maxR: maxR * 0.36, count: 560, branches: 7 },
        { topY: -treeH * 0.84, bottomY: -treeH * 0.56, maxR: maxR * 0.54, count: 820, branches: 9 },
        { topY: -treeH * 0.68, bottomY: -treeH * 0.40, maxR: maxR * 0.72, count: 1050, branches: 11 },
        { topY: -treeH * 0.51, bottomY: -treeH * 0.25, maxR: maxR * 0.89, count: 1250, branches: 13 },
        { topY: -treeH * 0.35, bottomY: -treeH * 0.12, maxR: maxR * 1.04, count: 1450, branches: 15 },
      ];

      const innerLeaves = ["#064e3b", "#065f46", "#047857"];
      const midLeaves = ["#059669", "#10b981", "#34d399"];
      const outerLeaves = ["#2dd4bf", "#6ee7b7", "#a7f3d0"];
      const ornamentColors = ["#fb7185", "#f43f5e", "#fde047", "#38bdf8", "#a78bfa", "#fb923c", "#ffffff"];

      tiers.forEach((tier, tIdx) => {
        for (let i = 0; i < tier.count; i++) {
          const p = Math.pow(Math.random(), 0.72);
          const angle = Math.random() * Math.PI * 2;
          const branchWave = 0.88 + 0.16 * Math.abs(Math.cos(angle * tier.branches * 0.5));
          const yOffset = tier.topY + p * (tier.bottomY - tier.topY) + (Math.random() - 0.5) * 9;
          const edgeR = p * tier.maxR * branchWave;
          const fillRatio = 0.45 + Math.random() * 0.57;
          const radius = edgeR * fillRatio;

          const isSnowEdge = p > 0.80 && fillRatio > 0.86 && Math.random() < 0.48;
          const isOrnament = !isSnowEdge && fillRatio > 0.84 && Math.random() < 0.072;

          let color;
          let size = Math.random() * 2.1 + 0.95;
          let glow = 0;

          if (isSnowEdge) {
            color = Math.random() < 0.65 ? "#ffffff" : "#e0f2fe";
            size = Math.random() * 2.2 + 1.15;
            glow = 4;
          } else if (isOrnament) {
            color = ornamentColors[Math.floor(Math.random() * ornamentColors.length)];
            size = Math.random() * 3.4 + 2.3;
            glow = 11;
          } else if (fillRatio < 0.74) {
            color = innerLeaves[Math.floor(Math.random() * innerLeaves.length)];
          } else if (fillRatio < 0.90) {
            color = midLeaves[Math.floor(Math.random() * midLeaves.length)];
          } else {
            color = outerLeaves[Math.floor(Math.random() * outerLeaves.length)];
          }

          treeParticles3D.push({
            radius,
            angle,
            yOffset,
            color,
            size,
            alphaScale: 1.0,
            phase: Math.random() * Math.PI * 2,
            speed: Math.random() * 0.032 + 0.014,
            glow,
            ...randomStart(),
          });
        }

        // Viền đèn vàng lấp lánh chạy quanh rìa dưới mỗi tầng lá
        const rimCount = 28 + tIdx * 10;
        for (let j = 0; j < rimCount; j++) {
          const angle = (j / rimCount) * Math.PI * 2;
          const branchWave = 0.90 + 0.14 * Math.abs(Math.cos(angle * tier.branches * 0.5));
          treeParticles3D.push({
            radius: tier.maxR * branchWave * 1.02,
            angle,
            yOffset: tier.bottomY + Math.sin(j * 0.8) * 3.5,
            color: j % 2 === 0 ? "#fef08a" : "#fbbf24",
            size: 2.7,
            alphaScale: 1.0,
            phase: j * 0.25 + tIdx,
            speed: 0.045,
            glow: 9,
            ...randomStart(),
          });
        }
      });

      // 3. Ngôi sao đỉnh cây rực sáng
      const starY = -treeH - 16;
      for (let i = 0; i < 120; i++) {
        const a = Math.random() * Math.PI * 2;
        const spike = i % 2 === 0 ? 28 : 11;
        const r = Math.random() * spike;
        treeParticles3D.push({
          radius: Math.abs(Math.cos(a * 5) * r * 0.85),
          angle: a,
          yOffset: starY + Math.sin(a * 5) * r * 0.85,
          color: Math.random() < 0.65 ? "#fef9c3" : "#facc15",
          size: Math.random() * 2.8 + 1.5,
          alphaScale: 1.0,
          phase: Math.random() * Math.PI * 2,
          speed: 0.05,
          glow: 14,
          ...randomStart(),
        });
      }

      // 4. Cụm hộp quà dưới gốc cây
      const giftScale = isNarrow ? 0.72 : 1;
      const giftConfigs = [
        { ox: -84 * giftScale, oz: 24 * giftScale, width: 48 * giftScale, height: 38 * giftScale, c: "#fb7185" },
        { ox: 12 * giftScale, oz: 46 * giftScale, width: 58 * giftScale, height: 46 * giftScale, c: "#fbbf24" },
        { ox: 78 * giftScale, oz: -18 * giftScale, width: 50 * giftScale, height: 36 * giftScale, c: "#a78bfa" },
        { ox: -38 * giftScale, oz: -46 * giftScale, width: 44 * giftScale, height: 34 * giftScale, c: "#38bdf8" },
      ];
      giftConfigs.forEach((g) => {
        for (let i = 0; i < 130; i++) {
          const lx = g.ox + (Math.random() - 0.5) * g.width;
          const lz = g.oz + (Math.random() - 0.5) * g.width;
          treeParticles3D.push({
            radius: Math.hypot(lx, lz),
            angle: Math.atan2(lz, lx),
            yOffset: -Math.random() * g.height,
            color: Math.random() < 0.28 ? "#ffffff" : g.c,
            size: Math.random() * 2.2 + 1.0,
            alphaScale: 1.0,
            phase: Math.random() * Math.PI * 2,
            speed: 0.04,
            glow: 5,
            ...randomStart(),
          });
        }
      });

      // 5. Tuyết rơi tự nhiên
      snowFlakes = Array.from({ length: 140 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.8 + 0.9,
        vy: Math.random() * 0.85 + 0.28,
        vx: (Math.random() - 0.5) * 0.45,
        phase: Math.random() * Math.PI * 2,
        o: Math.random() * 0.65 + 0.25,
      }));

      // 6. ĐÀN 8 CÁ & 10 CÁ NÓC MÀU NEON SÁNG NỔI BẬT (TỰ CO GIÃN THEO MÀN HÌNH)
      const fishPalettes = [
        { c: "#00f2fe", f: "#e0f2fe" }, // Xanh cyan sáng rực
        { c: "#ff4ecd", f: "#fce7f3" }, // Hồng neon
        { c: "#ffea00", f: "#fef9c3" }, // Vàng chanh phát sáng
        { c: "#00ff87", f: "#d1fae5" }, // Xanh ngọc mint sáng
        { c: "#c084fc", f: "#f3e8ff" }, // Tím oải hương sáng
        { c: "#ff6b6b", f: "#ffe4e6" }, // Đỏ san hô sáng
      ];
      const creatureTypes = [
        ...Array(8).fill("fish"),
        ...Array(10).fill("puffer"),
      ];
      const creatureScaleFactor = Math.min(1, Math.max(0.55, w / 680));
      seaCreatures = creatureTypes.map((type, idx) => {
        const pal = fishPalettes[idx % fishPalettes.length];
        return {
          type,
          orbitX: w * (isNarrow ? 0.34 + Math.random() * 0.08 : 0.24 + Math.random() * 0.22),
          orbitY: h * (0.10 + Math.random() * 0.18),
          centerY: h * (isNarrow ? 0.30 + Math.random() * 0.38 : 0.26 + Math.random() * 0.46),
          speed: 0.0028 + Math.random() * 0.0042,
          phase: (idx / creatureTypes.length) * Math.PI * 2 + Math.random() * 0.4,
          scale: (type === "puffer" ? 0.54 + Math.random() * 0.42 : 0.58 + Math.random() * 0.40) * creatureScaleFactor,
          color: pal.c,
          finColor: pal.f,
        };
      });
    }

    function drawParticleFish(x, y, dir, scale, color, finColor, phase) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(dir * scale, scale);
      const tailWag = Math.sin(time * 0.12 + phase) * 5;

      // Bật hào quang sáng cho thân cá
      ctx.shadowColor = color;
      ctx.shadowBlur = 12;

      for (let i = 0; i < 36; i++) {
        const t = (i / 36) * Math.PI * 2;
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.88 + Math.sin(time * 0.08 + i) * 0.12;
        ctx.beginPath();
        ctx.arc(Math.cos(t) * 20, Math.sin(t) * 11, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.shadowColor = finColor;
      ctx.shadowBlur = 10;
      for (let i = 0; i < 12; i++) {
        const ratio = i / 12;
        ctx.fillStyle = finColor;
        ctx.beginPath();
        ctx.arc(-20 - ratio * 12, (ratio - 0.5) * 18 + tailWag, 1.85, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.shadowBlur = 6;
      ctx.shadowColor = "#ffffff";
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(10, -3, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawParticlePuffer(x, y, dir, scale, color, finColor, phase) {
      ctx.save();
      ctx.translate(x, y);
      const puff = 1 + Math.sin(time * 0.04 + phase) * 0.12;
      ctx.scale(dir * scale * puff, scale * puff);
      const radius = 16;

      // Bật hào quang sáng cho cá nóc
      ctx.shadowColor = color;
      ctx.shadowBlur = 12;

      for (let i = 0; i < 40; i++) {
        const a = (i / 40) * Math.PI * 2;
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.88 + Math.sin(time * 0.08 + i) * 0.12;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * radius, Math.sin(a) * radius, 2.0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.shadowColor = finColor;
      ctx.shadowBlur = 10;
      ctx.fillStyle = finColor;
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * (radius + 5), Math.sin(a) * (radius + 5), 1.85, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(-radius - 6, Math.sin(time * 0.15 + phase) * 3, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.shadowBlur = 6;
      ctx.shadowColor = "#ffffff";
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(6.5, -3.5, 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(7.8, -3.5, 1.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawSeaCreatures() {
      const cx = w / 2;
      for (const c of seaCreatures) {
        const t = time * c.speed + c.phase;
        const x = cx + Math.sin(t) * c.orbitX;
        const y = c.centerY + Math.sin(t * 2) * c.orbitY * 0.45;
        const dir = Math.cos(t) >= 0 ? 1 : -1;
        if (c.type === "puffer") {
          drawParticlePuffer(x, y, dir, c.scale, c.color, c.finColor, c.phase);
        } else {
          drawParticleFish(x, y, dir, c.scale, c.color, c.finColor, c.phase);
        }
      }
    }

    // ==================== ÔNG GIÀ NOEL & TUẦN LỘC (TỰ CO GIÃN KHÔNG BỊ CẮT MÉP) ====================
    function drawFlyingSanta() {
      const t = time * 0.0046;
      const isNarrow = w < 640;
      const scale = Math.min(1.18, Math.max(0.48, w / 860));
      const rx = Math.max(40, w * (isNarrow ? 0.26 : 0.34));
      const ry = Math.max(25, h * (isNarrow ? 0.07 : 0.13));
      const sx = w / 2 + Math.sin(t) * rx;
      const sy = h * (isNarrow ? 0.27 : 0.22) + Math.sin(t * 2) * ry * 0.55;
      const dir = Math.cos(t) >= 0 ? 1 : -1;

      if (time % 2 === 0) {
        sleighTrail.push({
          x: sx - dir * 64 * scale,
          y: sy + 20 * scale + (Math.random() - 0.5) * 18 * scale,
          r: Math.random() * 3.2 + 1.2,
          life: 1,
          c: Math.random() < 0.5 ? "#fde047" : "#fef9c3",
        });
      }
      for (let i = sleighTrail.length - 1; i >= 0; i--) {
        const st = sleighTrail[i];
        st.life -= 0.018;
        if (st.life <= 0) { sleighTrail.splice(i, 1); continue; }
        ctx.fillStyle = st.c;
        ctx.globalAlpha = st.life;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const stride = Math.sin(time * 0.13) * 10;

      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(dir * scale, scale);
      ctx.rotate(Math.sin(t * 2) * -0.055);
      ctx.shadowColor = "rgba(250, 204, 21, 0.28)";
      ctx.shadowBlur = 12;

      ctx.strokeStyle = "#d97706";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(32, -8);
      ctx.bezierCurveTo(70, 14, 108, 12, 152, -4);
      ctx.stroke();

      const sleighGrad = ctx.createLinearGradient(0, -16, 0, 28);
      sleighGrad.addColorStop(0, "#dc2626");
      sleighGrad.addColorStop(0.55, "#991b1b");
      sleighGrad.addColorStop(1, "#450a0a");

      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 4.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-54, 38);
      ctx.lineTo(38, 38);
      ctx.bezierCurveTo(60, 38, 68, 18, 56, 10);
      ctx.stroke();
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-48, 36.5);
      ctx.lineTo(36, 36.5);
      ctx.stroke();

      ctx.strokeStyle = "#d97706";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-30, 22); ctx.lineTo(-34, 38);
      ctx.moveTo(20, 22); ctx.lineTo(24, 38);
      ctx.stroke();

      ctx.fillStyle = "#dc2626";
      ctx.fillRect(-38, -26, 14, 14);
      ctx.fillStyle = "#facc15";
      ctx.fillRect(-33, -26, 4, 14);
      const bagGrad = ctx.createRadialGradient(-28, -10, 4, -24, -2, 22);
      bagGrad.addColorStop(0, "#b45309");
      bagGrad.addColorStop(1, "#451a03");
      ctx.fillStyle = bagGrad;
      ctx.beginPath();
      ctx.ellipse(-24, -2, 21, 19, -0.25, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = sleighGrad;
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-50, -12);
      ctx.bezierCurveTo(-54, 18, -36, 28, -6, 28);
      ctx.lineTo(30, 28);
      ctx.bezierCurveTo(48, 28, 52, 12, 44, 0);
      ctx.lineTo(18, 0);
      ctx.bezierCurveTo(10, 10, -2, 10, -12, 0);
      ctx.lineTo(-28, -14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const coatGrad = ctx.createLinearGradient(-10, -18, 24, 12);
      coatGrad.addColorStop(0, "#ef4444");
      coatGrad.addColorStop(1, "#7f1d1d");
      ctx.fillStyle = coatGrad;
      ctx.beginPath();
      ctx.ellipse(6, -2, 18, 17, 0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 8.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(12, -8); ctx.lineTo(32, -8);
      ctx.stroke();
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.arc(34, -8, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.ellipse(8, -14, 13, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fed7aa";
      ctx.beginPath();
      ctx.arc(10, -24, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(14, -26, 2.8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(2, -22);
      ctx.bezierCurveTo(6, -2, 26, -6, 23, -22);
      ctx.bezierCurveTo(18, -16, 10, -16, 2, -22);
      ctx.fill();
      ctx.fillStyle = "#b91c1c";
      ctx.beginPath();
      ctx.moveTo(-1, -30);
      ctx.quadraticCurveTo(2, -48, -16, -42);
      ctx.quadraticCurveTo(12, -38, 21, -29);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(-3, -33, 25, 6.5, 3);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-16, -42, 4.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.translate(132, 2);

      ctx.strokeStyle = "#451a03";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-20, 12); ctx.lineTo(-34 - stride, 24); ctx.lineTo(-42 - stride, 36);
      ctx.moveTo(16, 10); ctx.lineTo(28 + stride, 22); ctx.lineTo(22 + stride, 34);
      ctx.stroke();

      const deerGrad = ctx.createRadialGradient(4, -2, 6, 4, 8, 38);
      deerGrad.addColorStop(0, "#b45309");
      deerGrad.addColorStop(0.65, "#78350f");
      deerGrad.addColorStop(1, "#451a03");
      ctx.fillStyle = deerGrad;
      ctx.beginPath();
      ctx.ellipse(2, 5, 36, 15.5, -0.06, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#78350f";
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(-12, 12); ctx.lineTo(-18 + stride, 26); ctx.lineTo(-28 + stride, 38);
      ctx.moveTo(22, 8); ctx.lineTo(36 - stride, 20); ctx.lineTo(44 - stride, 31);
      ctx.stroke();
      ctx.strokeStyle = "#1e293b";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-28 + stride, 38); ctx.lineTo(-31 + stride, 41);
      ctx.moveTo(44 - stride, 31); ctx.lineTo(47 - stride, 34);
      ctx.stroke();

      ctx.fillStyle = "#fef3c7";
      ctx.beginPath();
      ctx.ellipse(-34, 0, 7, 4.5, -0.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = deerGrad;
      ctx.beginPath();
      ctx.moveTo(16, -2);
      ctx.lineTo(34, -28);
      ctx.lineTo(46, -22);
      ctx.lineTo(32, 10);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#dc2626";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(24, -4); ctx.lineTo(42, 4);
      ctx.stroke();
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      ctx.arc(36, 7, 4.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#78350f";
      ctx.beginPath();
      ctx.ellipse(48, -26, 17, 10, 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#92400e";
      ctx.beginPath();
      ctx.ellipse(58, -23, 9, 6, 0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#78350f";
      ctx.beginPath();
      ctx.ellipse(34, -33, 9, 4, -0.65, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#d6d3d1";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(40, -34); ctx.quadraticCurveTo(32, -46, 26, -56);
      ctx.moveTo(35, -42); ctx.lineTo(24, -45);
      ctx.moveTo(44, -34); ctx.quadraticCurveTo(50, -48, 56, -58);
      ctx.moveTo(49, -44); ctx.lineTo(62, -46);
      ctx.stroke();
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(49, -28, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(50, -28.8, 0.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ef4444";
      ctx.shadowColor = "#ef4444";
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(66, -22, 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
      ctx.shadowBlur = 0;
    }

    function spawnBurst(x, y) {
      pulseBoost = 1;
      for (let i = 0; i < 45; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = Math.random() * 4.5 + 1.2;
        burstParticles.push({
          x, y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          life: 1,
          color: ["#fef08a", "#6ee7b7", "#f472b6", "#7dd3fc"][Math.floor(Math.random() * 4)],
          r: Math.random() * 3.2 + 1.2,
        });
      }
    }

    canvas.addEventListener("click", (e) => {
      spawnBurst(e.clientX, e.clientY);
      openWishModal();
    });

    function loop() {
      time += 1;
      if (pulseBoost > 0) pulseBoost *= 0.94;
      if (assembleProgress < 1) {
        assembleProgress = Math.min(1, assembleProgress + 0.011);
      }
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const baseBottom = h - (w < 640 ? 58 : 66);
      const rot = time * 0.0045;

      const glow = ctx.createRadialGradient(cx, h * 0.56, 20, cx, h * 0.56, Math.min(w, h) * 0.48);
      glow.addColorStop(0, `rgba(16, 185, 129, ${(0.24 + pulseBoost * 0.25) * assembleProgress})`);
      glow.addColorStop(0.5, `rgba(56, 189, 248, ${(0.06 + pulseBoost * 0.1) * assembleProgress})`);
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const projected = treeParticles3D.map((p) => {
        const a = p.angle + rot;
        const x3d = Math.cos(a) * p.radius;
        const z3d = Math.sin(a) * p.radius;
        const depth = 620 / (620 + z3d);
        const tx = cx + x3d * depth;
        const ty = baseBottom + p.yOffset * depth;
        const f = getEasedFactor(p.delay);
        return {
          sx: p.startX + (tx - p.startX) * f,
          sy: p.startY + (ty - p.startY) * f,
          z: z3d,
          depth,
          p,
        };
      });
      projected.sort((a, b) => b.z - a.z);

      for (const item of projected) {
        const { p, sx, sy, depth } = item;
        const twinkle = 0.55 + 0.45 * Math.abs(Math.sin(time * p.speed + p.phase));
        const aScale = p.alphaScale !== undefined ? p.alphaScale : 1;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.min(1, (twinkle * depth * 0.95 + pulseBoost * 0.35) * aScale);
        if (p.glow > 0) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = p.glow;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.beginPath();
        ctx.arc(sx, sy, p.size * depth * (p.glow > 8 ? 1 + pulseBoost * 0.3 : 1), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      if (assembleProgress > 0.35) {
        drawSeaCreatures();
        drawFlyingSanta();
      }

      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const bp = burstParticles[i];
        bp.x += bp.vx;
        bp.y += bp.vy;
        bp.vy += 0.04;
        bp.life -= 0.02;
        if (bp.life <= 0) { burstParticles.splice(i, 1); continue; }
        ctx.fillStyle = bp.color;
        ctx.globalAlpha = bp.life;
        ctx.beginPath();
        ctx.arc(bp.x, bp.y, bp.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (snowOn) {
        for (const s of snowFlakes) {
          s.phase += 0.015;
          s.x += s.vx + Math.sin(s.phase) * 0.35;
          s.y += s.vy;
          if (s.y > h) { s.y = -6; s.x = Math.random() * w; }
          if (s.x > w) s.x = 0;
          if (s.x < 0) s.x = w;
          ctx.fillStyle = `rgba(255, 255, 255, ${s.o})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      requestAnimationFrame(loop);
    }

    return {
      start(withAssemble = false) {
        if (!started) {
          started = true;
          window.addEventListener("resize", resize);
          resize();
          if (withAssemble) assembleProgress = 0;
          loop();
        } else if (withAssemble) {
          assembleProgress = 0;
        }
      },
      toggleSnow() {
        snowOn = !snowOn;
        return snowOn;
      },
    };
  })();

  // ==================== NHẠC NỀN TỪ FILE NOEL.MP4 ====================
  const musicPlayer = (() => {
    const audio = new Audio("https://raw.githubusercontent.com/PN06/noel_2026/main/noel.mp4");
    audio.loop = true;    // Tự động lặp lại khi hết bài
    audio.volume = 0.7;   // Âm lượng (0.0 -> 1.0)
    let isPlaying = false;

    return {
      play() {
        audio.currentTime = 0;
        audio
          .play()
          .then(() => {
            isPlaying = true;
          })
          .catch((err) => {
            console.log("Không phát được nhạc:", err);
          });
      },
      toggle() {
        if (!isPlaying) {
          audio.play().catch((err) => console.log("Lỗi phát nhạc:", err));
          isPlaying = true;
        } else {
          audio.pause();
          isPlaying = false;
        }
        return isPlaying;
      },
      stop() {
        audio.pause();
        audio.currentTime = 0;
        isPlaying = false;
      },
    };
  })();
})();
