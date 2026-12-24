(() => {
  const CORRECT_PIN = "24122512"; // Hiển thị dạng 2412-2512

    const WISH_PARAGRAPHS = [
    "🎄 MERRY CHRISTMAS – GIÁNG SINH AN LÀNH ❤️",
    "Nếu bạn đang đọc những dòng này, mong rằng mùa Giáng sinh năm nay sẽ mang đến cho bạn thật nhiều niềm vui, sức khỏe và bình an.",
    "Nếu bạn đang hạnh phúc, chúc bạn luôn giữ được nụ cười rạng rỡ. Nếu bạn đang gặp khó khăn, mong bạn sớm tìm thấy hy vọng. Nếu đôi lúc thấy cô đơn, hãy nhớ rằng bạn vẫn luôn xứng đáng được yêu thương; và những nỗ lực âm thầm của bạn rồi sẽ gặt hái thành quả xứng đáng.",
    "Mong mọi muộn phiền trong bạn được xoa dịu, mọi khoảng cách dần thu hẹp và những điều tử tế sẽ luôn tìm đến bên bạn.",
    "Dù hành trình riêng của bạn đang đi qua những ngày nắng hay mưa, hy vọng bạn vẫn luôn giữ vững ánh sáng, niềm tin và những điều đáng trân trọng.",
    "Chúc riêng bạn một mùa Giáng sinh ấm áp, một trái tim an yên và một cuộc đời ngập tràn yêu thương.",
    "✨ Merry Christmas 🎄 & Mùa đông không lạnh",
    "Gửi tặng bạn 🎁",

    "\nGood Luck!!",
  ];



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
  const wishCard = wishModal ? wishModal.querySelector(".wish-card") : null;
  const wishBody = document.getElementById("wishBody");
  const closeWishBtn = document.getElementById("closeWishBtn");

  // Tự động gắn dây đèn nhiều sắc màu & 4 góc trang trí vào khung thông điệp cuối
  if (wishCard && !wishCard.querySelector(".wish-lights")) {
    const lights = document.createElement("div");
    lights.className = "wish-lights";
    for (let i = 0; i < 12; i++) {
      lights.appendChild(document.createElement("span"));
    }
    wishCard.appendChild(lights);

    const corners = [
      { cls: "tl", icon: "❄️" },
      { cls: "tr", icon: "🎄" },
      { cls: "bl", icon: "🏠" },
      { cls: "br", icon: "🎁" },
    ];
    corners.forEach((c) => {
      const el = document.createElement("div");
      el.className = `wish-corner ${c.cls}`;
      el.textContent = c.icon;
      wishCard.appendChild(el);
    });
  }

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
      flakes = Array.from({ length: 72 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.5 + 0.8,
        vy: Math.random() * 0.8 + 0.25,
        vx: (Math.random() - 0.5) * 0.35,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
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

  // ==================== BƯỚC 2: HỘP QUÀ -> BẬT NHẠC & HIỆN CÂY THÔNG ====================
  let isOpening = false;
  giftBox.addEventListener("click", () => {
    if (isOpening) return;
    isOpening = true;
    giftBox.classList.add("opening");

    setTimeout(() => {
      showScreen(screenScene);
      sceneApp.start(true);

      musicPlayer.play();
      toggleMusicBtn.textContent = "Nhạc: Bật";

      isOpening = false;
    }, 980);
  });

  // ==================== BƯỚC 3: MODAL LỜI CHÚC (CHẠY TỪ TRÁI SANG PHẢI, KHÔNG VỠ EMOJI) ====================
  let typeTimer = null;

    function openWishModal() {
    wishModal.classList.add("open");
    wishBody.innerHTML = "";
    clearInterval(typeTimer);

    let pIdx = 0;
    let cIdx = 0;
    let currentP = document.createElement("p");
    let currentChars = Array.from(WISH_PARAGRAPHS[0]);
    wishBody.appendChild(currentP);

    typeTimer = setInterval(() => {
      currentP.textContent += currentChars[cIdx++];
      wishBody.scrollTop = wishBody.scrollHeight;

      if (cIdx >= currentChars.length) {
        pIdx++;
        if (pIdx >= WISH_PARAGRAPHS.length) {
          clearInterval(typeTimer);
          return;
        }
        cIdx = 0;
        currentP = document.createElement("p");
        currentChars = Array.from(WISH_PARAGRAPHS[pIdx]);
        wishBody.appendChild(currentP);
      }
    }, 22);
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

  // ==================== CANVAS: CÂY THÔNG + PHÁO BÔNG + 7 HIỆU ỨNG MA THUẬT + ÔNG GIÀ NOEL ====================
  const sceneApp = (() => {
    const canvas = document.getElementById("sceneCanvas");
    const ctx = canvas.getContext("2d");

    let w = 0, h = 0;
    let treeHGlobal = 420;
    let maxRGlobal = 200;

    let treeParticles3D = [];
    let snowFlakes = [];
    let bokehOrbs = [];
    let skyStars = [];
    let goldenMotes = [];
    let magicSpiral = [];
    let burstParticles = [];
    let fireworksRockets = [];
    let fireworkSparks = [];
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
      const isNarrow = w < 640;
      const treeH = Math.min(h * (isNarrow ? 0.54 : 0.65), w * 1.15, 500);
      const maxR = Math.min(treeH * 0.52, w * (isNarrow ? 0.36 : 0.32));
      treeHGlobal = treeH;
      maxRGlobal = maxR;

      // 1. THÂN TRỤ GỖ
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
          isTreeLight: false,
          ...randomStart(),
        });
      }

      // 2. 5 TẦNG LÁ TAM GIÁC + ĐÈN CÂY THÔNG PHÁT SÁNG LUÂN PHIÊN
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
      const alternatingLightColors = ["#fef08a", "#fb7185", "#6ee7b7", "#38bdf8", "#fde047"];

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
            glow = 12;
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
            isTreeLight: isOrnament,
            lightGroup: (tIdx + i) % 4,
            ...randomStart(),
          });
        }

        // Viền đèn cây thông phát sáng luân phiên
        const rimCount = 30 + tIdx * 10;
        for (let j = 0; j < rimCount; j++) {
          const angle = (j / rimCount) * Math.PI * 2;
          const branchWave = 0.90 + 0.14 * Math.abs(Math.cos(angle * tier.branches * 0.5));
          treeParticles3D.push({
            radius: tier.maxR * branchWave * 1.02,
            angle,
            yOffset: tier.bottomY + Math.sin(j * 0.8) * 3.5,
            color: alternatingLightColors[(j + tIdx) % alternatingLightColors.length],
            size: 2.9,
            alphaScale: 1.0,
            phase: j * 0.4 + tIdx * 0.7,
            speed: 0.055,
            glow: 14,
            isTreeLight: true,
            lightGroup: j % 4,
            ...randomStart(),
          });
        }
      });

      // 3. Ngôi sao đỉnh cây rực sáng
      const starY = -treeH - 16;
      for (let i = 0; i < 130; i++) {
        const a = Math.random() * Math.PI * 2;
        const spike = i % 2 === 0 ? 30 : 12;
        const r = Math.random() * spike;
        treeParticles3D.push({
          radius: Math.abs(Math.cos(a * 5) * r * 0.85),
          angle: a,
          yOffset: starY + Math.sin(a * 5) * r * 0.85,
          color: Math.random() < 0.65 ? "#fef9c3" : "#facc15",
          size: Math.random() * 2.8 + 1.5,
          alphaScale: 1.0,
          phase: Math.random() * Math.PI * 2,
          speed: 0.055,
          glow: 16,
          isTreeLight: false,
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
            glow: 6,
            isTreeLight: false,
            ...randomStart(),
          });
        }
      });

      // 5. BOKEH: Quầng sáng mờ ảo phía sau
      const bokehColors = [
        "rgba(253, 224, 71, 0.14)",
        "rgba(110, 231, 183, 0.12)",
        "rgba(244, 114, 182, 0.10)",
        "rgba(125, 211, 252, 0.12)",
        "rgba(196, 181, 253, 0.10)",
      ];
      bokehOrbs = Array.from({ length: isNarrow ? 14 : 22 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.88,
        r: (isNarrow ? 28 : 42) + Math.random() * (isNarrow ? 45 : 75),
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.18,
        phase: Math.random() * Math.PI * 2,
        color: bokehColors[Math.floor(Math.random() * bokehColors.length)],
      }));

      // 6. NGÔI SAO: Nhấp nháy ngẫu nhiên
      skyStars = Array.from({ length: isNarrow ? 42 : 70 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.72,
        r: Math.random() * 2.2 + 0.8,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.045,
        isCross: Math.random() < 0.35,
        color: Math.random() < 0.6 ? "#ffffff" : "#fef08a",
      }));

      // 7. HẠT VÀNG: Bay lên xung quanh cây
      goldenMotes = Array.from({ length: isNarrow ? 34 : 52 }, () => ({
        xOffset: (Math.random() - 0.5) * (maxR * 2.9),
        y: h - 55 - Math.random() * (treeH * 1.15),
        r: Math.random() * 2.4 + 0.9,
        vy: 0.35 + Math.random() * 0.65,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 0.35 + Math.random() * 0.7,
        alpha: 0.4 + Math.random() * 0.6,
        twinkleSpeed: 0.04 + Math.random() * 0.05,
      }));

      // 8. ÁNH SÁNG PHÉP THUẬT: 2 dải xoắn ốc xoay vòng quanh cây
      magicSpiral = [];
      for (let s = 0; s < 2; s++) {
        for (let i = 0; i < 42; i++) {
          magicSpiral.push({
            strand: s,
            t: i / 42,
            size: i % 5 === 0 ? 3.2 : 1.7,
            color: s === 0 ? "#fef08a" : "#6ee7b7",
            glow: s === 0 ? "#facc15" : "#2dd4bf",
            phase: i * 0.35 + s * Math.PI,
          });
        }
      }

      // 9. TUYẾT RƠI: Tăng mật độ rơi nhiều hơn một chút
      snowFlakes = Array.from({ length: 220 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 3.0 + 0.8,
        vy: Math.random() * 1.05 + 0.32,
        vx: (Math.random() - 0.5) * 0.5,
        phase: Math.random() * Math.PI * 2,
        o: Math.random() * 0.68 + 0.28,
      }));
    }

    // ==================== HIỆU ỨNG PHÁO BÔNG TỰ ĐỘNG TRÊN BẦU TRỜI ====================
    const fireworkPalettes = [
      ["#fde047", "#fef9c3", "#f59e0b"],
      ["#fb7185", "#fda4af", "#fef08a"],
      ["#38bdf8", "#bae6fd", "#6ee7b7"],
      ["#c084fc", "#f5d0fe", "#fde047"],
      ["#4ade80", "#a7f3d0", "#ffffff"],
    ];

    function launchFirework() {
      const sideMargin = Math.max(40, w * 0.12);
      const targetX = sideMargin + Math.random() * (w - sideMargin * 2);
      const targetY = h * (0.14 + Math.random() * 0.28);
      const palette = fireworkPalettes[Math.floor(Math.random() * fireworkPalettes.length)];
      fireworksRockets.push({
        x: targetX + (Math.random() - 0.5) * 60,
        y: h - 30,
        vx: (targetX - (targetX + (Math.random() - 0.5) * 60)) * 0.015,
        vy: -(5.6 + Math.random() * 2.2),
        targetY,
        color: palette[0],
        palette,
      });
    }

    function explodeFirework(x, y, palette) {
      const count = w < 640 ? 34 : 52;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.14;
        const speed = 1.6 + Math.random() * 3.0;
        fireworkSparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.012 + Math.random() * 0.012,
          color: palette[i % palette.length],
          r: 1.6 + Math.random() * 1.6,
        });
      }
    }

    function drawFireworks() {
      // Bắn định kỳ ~1.6 giây một quả (chỉ bắn khi cây đã tụ hình)
      if (assembleProgress > 0.65 && time % 95 === 0) {
        launchFirework();
      }
      if (assembleProgress > 0.85 && time % 150 === 45) {
        launchFirework();
      }

      ctx.save();
      for (let i = fireworksRockets.length - 1; i >= 0; i--) {
        const r = fireworksRockets[i];
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.055;

        ctx.fillStyle = r.color;
        ctx.shadowColor = r.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.3) {
          explodeFirework(r.x, r.y, r.palette);
          fireworksRockets.splice(i, 1);
        }
      }

      for (let i = fireworkSparks.length - 1; i >= 0; i--) {
        const sp = fireworkSparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.985;
        sp.vy = sp.vy * 0.985 + 0.032;
        sp.life -= sp.decay;

        if (sp.life <= 0) {
          fireworkSparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = sp.life;
        ctx.fillStyle = sp.color;
        ctx.shadowColor = sp.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r * sp.life + 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // ==================== VẼ BOKEH MỜ ẢO PHÍA SAU ====================
    function drawBokeh() {
      for (const b of bokehOrbs) {
        b.x += b.vx;
        b.y += b.vy;
        b.phase += 0.008;
        if (b.x < -b.r) b.x = w + b.r;
        if (b.x > w + b.r) b.x = -b.r;
        if (b.y < -b.r) b.y = h * 0.85;
        if (b.y > h * 0.95) b.y = -b.r;

        const alphaMod = 0.72 + 0.28 * Math.sin(b.phase);
        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        grad.addColorStop(0, b.color);
        grad.addColorStop(0.65, b.color.replace(/[\d.]+\)$/, "0.04)"));
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.save();
        ctx.globalAlpha = alphaMod * assembleProgress;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // ==================== VẼ NGÔI SAO NHẤP NHÁY NGẪU NHIÊN ====================
    function drawSkyStars() {
      ctx.save();
      for (const st of skyStars) {
        const tw = 0.2 + 0.8 * Math.pow(Math.abs(Math.sin(time * st.speed + st.phase)), 2);
        ctx.globalAlpha = tw * assembleProgress;
        ctx.fillStyle = st.color;
        ctx.shadowColor = st.color;
        ctx.shadowBlur = 8;

        if (st.isCross) {
          const len = st.r * (2.2 + tw * 1.4);
          ctx.beginPath();
          ctx.moveTo(st.x, st.y - len);
          ctx.quadraticCurveTo(st.x, st.y, st.x + len, st.y);
          ctx.quadraticCurveTo(st.x, st.y, st.x, st.y + len);
          ctx.quadraticCurveTo(st.x, st.y, st.x - len, st.y);
          ctx.quadraticCurveTo(st.x, st.y, st.x, st.y - len);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r * (0.75 + tw * 0.45), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    // ==================== VẼ HẠT VÀNG BAY LÊN XUNG QUANH CÂY ====================
    function drawGoldenMotes(cx, baseBottom) {
      ctx.save();
      for (const m of goldenMotes) {
        m.y -= m.vy;
        m.swayPhase += 0.025;
        const x = cx + m.xOffset + Math.sin(m.swayPhase) * 14 * m.swayAmp;

        if (m.y < baseBottom - treeHGlobal - 70) {
          m.y = baseBottom + 10 + Math.random() * 25;
          m.xOffset = (Math.random() - 0.5) * (maxRGlobal * 2.9);
        }

        const heightRatio = Math.max(0, Math.min(1, (baseBottom - m.y) / (treeHGlobal + 60)));
        const fade = Math.sin(heightRatio * Math.PI);
        const twinkle = 0.55 + 0.45 * Math.sin(time * m.twinkleSpeed + m.swayPhase);

        ctx.globalAlpha = fade * twinkle * m.alpha * assembleProgress;
        ctx.fillStyle = "#fef08a";
        ctx.shadowColor = "#facc15";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // ==================== VẼ ÁNH SÁNG PHÉP THUẬT XOAY VÒNG QUANH CÂY ====================
    function drawMagicSpiral(cx, baseBottom, isFront) {
      ctx.save();
      const spiralSpeed = time * 0.026;
      for (const p of magicSpiral) {
        const angle = spiralSpeed + p.t * Math.PI * 5.2 + p.strand * Math.PI;
        const sinA = Math.sin(angle);
        if (isFront ? sinA < 0 : sinA >= 0) continue;

        const coneR = (1 - p.t * 0.92) * (maxRGlobal * 1.18) + 14;
        const x = cx + Math.cos(angle) * coneR;
        const y = baseBottom - 16 - p.t * (treeHGlobal + 8);
        const depthAlpha = isFront ? 0.9 : 0.38;
        const pulse = 0.75 + 0.35 * Math.sin(time * 0.08 + p.phase);

        ctx.globalAlpha = depthAlpha * pulse * assembleProgress;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.glow;
        ctx.shadowBlur = isFront ? 14 : 6;
        ctx.beginPath();
        ctx.arc(x, y, p.size * (isFront ? 1.1 : 0.75), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // ==================== ÔNG GIÀ NOEL & TUẦN LỘC ====================
    function drawFlyingSanta() {
      const t = time * 0.0046;
      const isNarrow = w < 640;
      const scale = Math.min(1.18, Math.max(0.48, w / 860));
      const rx = Math.max(40, w * (isNarrow ? 0.26 : 0.34));
      const ry = Math.max(25, h * (isNarrow ? 0.07 : 0.13));
      const sx = w / 2 + Math.sin(t) * rx;
      const sy = h * (isNarrow ? 0.26 : 0.21) + Math.sin(t * 2) * ry * 0.55;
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
      for (let i = 0; i < 48; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = Math.random() * 4.8 + 1.2;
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

      // 1. Bokeh mờ ảo phía sau
      drawBokeh();

      // 2. Ngôi sao nhấp nháy ngẫu nhiên
      drawSkyStars();

      // 3. Pháo bông tự động trên bầu trời
      drawFireworks();

      // 4. Hào quang tỏa sáng nhẹ phía sau cây & ngôi sao
      const auraBreath = 0.86 + 0.14 * Math.sin(time * 0.025);
      const glow = ctx.createRadialGradient(
        cx, baseBottom - treeHGlobal * 0.48, 18,
        cx, baseBottom - treeHGlobal * 0.48, Math.min(w, h) * 0.50
      );
      glow.addColorStop(0, `rgba(16, 185, 129, ${(0.28 * auraBreath + pulseBoost * 0.25) * assembleProgress})`);
      glow.addColorStop(0.45, `rgba(250, 204, 21, ${(0.09 * auraBreath + pulseBoost * 0.12) * assembleProgress})`);
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // 5. Ánh sáng phép thuật xoay vòng (nửa sau cây)
      if (assembleProgress > 0.35) {
        drawMagicSpiral(cx, baseBottom, false);
      }

      // 6. Cây thông + Đèn cây thông phát sáng luân phiên
      const activeLightGroup = Math.floor(time / 24) % 4;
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
        let twinkle = 0.55 + 0.45 * Math.abs(Math.sin(time * p.speed + p.phase));
        let sizeBoost = 1;
        let glowBlur = p.glow;

        if (p.isTreeLight) {
          const isOn = p.lightGroup === activeLightGroup || p.lightGroup === (activeLightGroup + 2) % 4;
          twinkle = isOn ? 1.0 : 0.32;
          sizeBoost = isOn ? 1.28 : 0.85;
          glowBlur = isOn ? 18 : 4;
        }

        const aScale = p.alphaScale !== undefined ? p.alphaScale : 1;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.min(1, (twinkle * depth * 0.95 + pulseBoost * 0.35) * aScale);
        if (glowBlur > 0) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = glowBlur;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.beginPath();
        ctx.arc(sx, sy, p.size * depth * sizeBoost * (p.glow > 8 ? 1 + pulseBoost * 0.25 : 1), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      // 7. Ánh sáng phép thuật xoay vòng (nửa trước cây) + Hạt vàng bay lên + Ông già Noel
      if (assembleProgress > 0.35) {
        drawMagicSpiral(cx, baseBottom, true);
        drawGoldenMotes(cx, baseBottom);
        drawFlyingSanta();
      }

      // 8. Hạt pháo hoa khi bấm vào màn hình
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

      // 9. Tuyết rơi liên tục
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
    audio.loop = true;
    audio.volume = 0.7;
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
