/* ============================================================
   MY BEAUTIFUL MALAK — Interactions & Effects
   ============================================================ */

const CORRECT_PASSWORD = "4122008";

/* ---------------- UTIL ---------------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const rand = (min, max) => Math.random() * (max - min) + min;

/* ============================================================
   1. LOADING SCREEN
   ============================================================ */
window.addEventListener("load", () => {
  spawnLoaderSparkles();
  setTimeout(() => {
    $("#loading-screen").classList.add("hidden");
    $("#login-screen").classList.remove("hidden");
  }, 2200);
});

function spawnLoaderSparkles() {
  const layer = $(".loader-sparkles");
  for (let i = 0; i < 18; i++) {
    const s = document.createElement("div");
    s.textContent = "✦";
    s.style.position = "absolute";
    s.style.left = rand(10, 90) + "%";
    s.style.top = rand(10, 90) + "%";
    s.style.fontSize = rand(8, 16) + "px";
    s.style.color = "#ff9fc7";
    s.style.opacity = rand(0.3, 0.9);
    s.style.animation = `heartBeat ${rand(1.4, 2.6)}s ease-in-out infinite`;
    s.style.animationDelay = rand(0, 1.5) + "s";
    layer.appendChild(s);
  }
}

/* ============================================================
   2. LOGIN LOGIC
   ============================================================ */
const loginForm = $("#login-form");
const passwordInput = $("#password-input");
const loginBtn = $("#login-btn");
const loginCard = $(".login-card");
const errorMsg = $("#error-msg");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = passwordInput.value.trim();

  if (value === CORRECT_PASSWORD) {
    handleLoginSuccess();
  } else {
    handleLoginError();
  }
});

function handleLoginError() {
  loginCard.classList.remove("shake");
  void loginCard.offsetWidth; // reflow to restart animation
  loginCard.classList.add("shake");
  errorMsg.classList.add("show");
  passwordInput.style.borderColor = "#ff6f9c";
  setTimeout(() => errorMsg.classList.remove("show"), 2400);
}

function handleLoginSuccess() {
  loginBtn.classList.add("success");
  loginCard.classList.add("unlocked");
  errorMsg.classList.remove("show");

  // brighten background + more particles right away
  boostAmbientParticles();

  setTimeout(() => {
    playCinematicTransition();
  }, 900);
}

/* ============================================================
   3. CINEMATIC TRANSITION
   ============================================================ */
function playCinematicTransition() {
  const overlay = $("#transition-overlay");
  const heartsLayer = $("#transitionHearts");
  overlay.classList.add("active");

  // fade out login
  $("#login-screen").style.transition = "opacity .7s ease, transform .7s ease";
  $("#login-screen").style.transform = "scale(1.05)";
  $("#login-screen").style.opacity = "0";

  // flood hearts
  for (let i = 0; i < 40; i++) {
    const h = document.createElement("div");
    h.innerHTML = "❤";
    h.style.position = "absolute";
    h.style.left = rand(0, 100) + "%";
    h.style.bottom = "-10%";
    h.style.fontSize = rand(14, 34) + "px";
    h.style.color = `hsl(${rand(330, 350)}, 90%, ${rand(65, 80)}%)`;
    h.style.opacity = "0";
    h.style.animation = `floatUp ${rand(2, 3.2)}s ease-in forwards`;
    h.style.animationDelay = rand(0, 0.6) + "s";
    h.style.setProperty("--drift", rand(-60, 60) + "px");
    heartsLayer.appendChild(h);
  }

  setTimeout(() => overlay.classList.add("flash-on"), 900);

  setTimeout(() => {
    $("#login-screen").classList.add("hidden");
    $("#main-site").classList.remove("hidden");
    document.body.style.cursor = document.body.style.cursor; // no-op keep custom cursor
    startMainSiteExperience();
  }, 1500);

  setTimeout(() => {
    overlay.classList.remove("active", "flash-on");
    heartsLayer.innerHTML = "";
  }, 2600);
}

/* ============================================================
   4. MAIN SITE INIT
   ============================================================ */
function startMainSiteExperience() {
  typeTitle();
  initScrollReveal();
  initMusic();
  initForgiveButton();
}

/* ---------------- Typing title ---------------- */
function typeTitle() {
  const el = $(".hero-title");
  const text = el.dataset.text;
  el.textContent = "";
  let i = 0;
  const interval = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(interval);
  }, 70);
}

/* ---------------- Scroll reveal ---------------- */
function initScrollReveal() {
  const items = $$(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.style.getPropertyValue("--delay") || "0s";
          entry.target.style.transitionDelay = delay;
          entry.target.classList.add("in-view");
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((item) => observer.observe(item));
}

/* ---------------- Background music ---------------- */
function initMusic() {
  const music = $("#bg-music");
  const toggle = $("#music-toggle");
  music.volume = 0.35;

  const tryPlay = () => {
    music.play().catch(() => {
      /* autoplay blocked — will start on first interaction */
      document.addEventListener("pointerdown", () => music.play().catch(() => {}), { once: true });
    });
  };
  tryPlay();

  toggle.addEventListener("click", () => {
    if (music.paused) {
      music.play().catch(() => {});
      toggle.classList.remove("muted");
    } else {
      music.pause();
      toggle.classList.add("muted");
    }
  });
}

/* ============================================================
   5. FORGIVE BUTTON + CELEBRATION
   ============================================================ */
function initForgiveButton() {
  const btn = $("#forgive-btn");
  const overlay = $("#celebration-overlay");

  btn.addEventListener("click", () => {
    btn.classList.add("pressed");
    overlay.classList.add("active");
    launchConfetti();
    launchFlyingHearts();
    launchBalloons();
    burstHeartsAtElement(btn);
  });
}

function launchConfetti() {
  const layer = $("#confetti-layer");
  const colors = ["#ff9fc7", "#c9a8ff", "#ffddc2", "#e3d4ff", "#ff6fa5", "#fff2f7"];
  for (let i = 0; i < 90; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    const size = rand(6, 12);
    piece.style.width = size + "px";
    piece.style.height = size * rand(0.4, 1) + "px";
    piece.style.background = colors[Math.floor(rand(0, colors.length))];
    piece.style.left = rand(0, 100) + "%";
    piece.style.top = "-5%";
    piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    piece.style.opacity = rand(0.7, 1);
    const fall = rand(2.2, 4.2);
    piece.style.animation = `petalFall ${fall}s ease-in forwards`;
    piece.style.animationDelay = rand(0, 1.2) + "s";
    piece.style.setProperty("--drift", rand(-120, 120) + "px");
    layer.appendChild(piece);
  }
  setTimeout(() => (layer.innerHTML = ""), 6000);
}

function launchFlyingHearts() {
  const layer = $("#flying-hearts-layer");
  const emojis = ["❤️", "💗", "💕", "💖"];
  for (let i = 0; i < 34; i++) {
    const h = document.createElement("div");
    h.className = "flying-heart";
    h.textContent = emojis[Math.floor(rand(0, emojis.length))];
    h.style.left = rand(0, 100) + "%";
    h.style.bottom = "-8%";
    h.style.fontSize = rand(16, 30) + "px";
    h.style.animation = `floatUp ${rand(2.6, 4.4)}s ease-in forwards`;
    h.style.animationDelay = rand(0, 1.4) + "s";
    h.style.setProperty("--drift", rand(-70, 70) + "px");
    layer.appendChild(h);
  }
  // butterflies too
  for (let i = 0; i < 10; i++) {
    const b = document.createElement("div");
    b.className = "flying-heart";
    b.textContent = "🦋";
    b.style.left = rand(0, 100) + "%";
    b.style.bottom = "-8%";
    b.style.fontSize = rand(18, 26) + "px";
    b.style.animation = `floatUp ${rand(3.4, 5.2)}s ease-in forwards`;
    b.style.animationDelay = rand(0, 1.6) + "s";
    b.style.setProperty("--drift", rand(-100, 100) + "px");
    layer.appendChild(b);
  }
  setTimeout(() => (layer.innerHTML = ""), 7000);
}

function launchBalloons() {
  const layer = $("#balloons-layer");
  const colors = ["#ff9fc7", "#c9a8ff", "#ffddc2", "#ff6fa5"];
  for (let i = 0; i < 12; i++) {
    const b = document.createElement("div");
    b.className = "balloon";
    b.textContent = "🎈";
    b.style.left = rand(4, 96) + "%";
    b.style.bottom = "-15%";
    b.style.fontSize = rand(30, 48) + "px";
    b.style.filter = `hue-rotate(${rand(0, 60)}deg)`;
    b.style.animation = `floatUp ${rand(4.5, 7)}s ease-in forwards`;
    b.style.animationDelay = rand(0, 2) + "s";
    b.style.setProperty("--drift", rand(-50, 50) + "px");
    layer.appendChild(b);
  }
  setTimeout(() => (layer.innerHTML = ""), 9000);
}

function burstHeartsAtElement(el) {
  const rect = el.getBoundingClientRect();
  for (let i = 0; i < 16; i++) {
    spawnClickHeart(rect.left + rect.width / 2, rect.top + rect.height / 2);
  }
}

/* ============================================================
   6. AMBIENT FLOATING BACKGROUND (hearts, teddy, butterflies, petals, sparkles, clouds, stars, ribbons)
   ============================================================ */
const floatersLayer = $("#floaters");
const AMBIENT_ITEMS = ["❤️", "💗", "🦋", "✦", "🌸", "☁️", "🎀", "⭐"];
let ambientCount = 26;

function spawnAmbient() {
  floatersLayer.innerHTML = "";
  for (let i = 0; i < ambientCount; i++) {
    createAmbientPiece();
  }
}

function createAmbientPiece() {
  const el = document.createElement("div");
  el.className = "floater";
  const icon = AMBIENT_ITEMS[Math.floor(rand(0, AMBIENT_ITEMS.length))];
  el.textContent = icon;
  const size = rand(12, 30);
  el.style.fontSize = size + "px";
  el.style.left = rand(0, 100) + "%";

  const isFalling = icon === "🌸" || icon === "✦";
  const duration = rand(10, 22);
  el.style.setProperty("--drift", rand(-80, 80) + "px");

  if (isFalling) {
    el.style.top = "-5%";
    el.style.animation = `petalFall ${duration}s linear infinite`;
  } else {
    el.style.top = "105%";
    el.style.animation = `floatUp ${duration}s linear infinite`;
  }
  el.style.animationDelay = rand(0, 18) + "s";
  el.style.opacity = rand(0.4, 0.85);
  floatersLayer.appendChild(el);
}

function boostAmbientParticles() {
  ambientCount = 40;
  spawnAmbient();
}

spawnAmbient();

/* ============================================================
   7. CANVAS BOKEH / GLOW PARTICLES
   ============================================================ */
const canvas = $("#bg-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createParticles(count) {
  particles = [];
  const colors = ["255,182,213", "216,180,254", "255,214,179", "255,255,255"];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: rand(0, canvas.width),
      y: rand(0, canvas.height),
      r: rand(20, 70),
      dx: rand(-0.15, 0.15),
      dy: rand(-0.1, 0.1),
      color: colors[Math.floor(rand(0, colors.length))],
      alpha: rand(0.05, 0.16),
    });
  }
}
createParticles(16);

function animateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < -100) p.x = canvas.width + 100;
    if (p.x > canvas.width + 100) p.x = -100;
    if (p.y < -100) p.y = canvas.height + 100;
    if (p.y > canvas.height + 100) p.y = -100;

    const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
    gradient.addColorStop(0, `rgba(${p.color},${p.alpha})`);
    gradient.addColorStop(1, `rgba(${p.color},0)`);
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(animateCanvas);
}
animateCanvas();

/* ============================================================
   8. CUSTOM CURSOR + CLICK HEARTS
   ============================================================ */
const cursorHeart = $("#cursorHeart");
let mouseX = window.innerWidth / 2,
  mouseY = window.innerHeight / 2;

window.addEventListener("pointermove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorHeart.style.left = mouseX + "px";
  cursorHeart.style.top = mouseY + "px";
});

window.addEventListener("pointerdown", (e) => {
  spawnClickHeart(e.clientX, e.clientY);
});

function spawnClickHeart(x, y) {
  const h = document.createElement("div");
  h.className = "click-heart";
  h.textContent = "❤";
  h.style.left = x + rand(-10, 10) + "px";
  h.style.top = y + "px";
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 1000);
}

cursorHeart.innerHTML = `<svg viewBox="0 0 32 29"><path d="M16 29 C-8 14 -2 -3 12 1 C14 1.6 15.3 3 16 5 C16.7 3 18 1.6 20 1 C34 -3 40 14 16 29 Z"/></svg>`;
