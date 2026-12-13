playground.personalize((name) => `Happy Easter, ${name}! 🐣`);

const lead = document.getElementById("lead");
const hint = document.getElementById("hint");
const LEAD_BEFORE = lead.textContent;
const LEAD_AFTER = "Happy Easter to";

const MAX = 10;
let taps = 0,
  done = false,
  cooldown = false;

const HINTS = [
  "Tap the egg! 🥚",
  "It's starting to crack…",
  "Keep going! 💪",
  "The egg is weakening!",
  "More cracks! 🔨",
  "You're halfway there!",
  "It's really breaking! 😮",
  "Almost done!",
  "Just one more tap!",
  "…",
];

const progressEl = document.getElementById("progress");
for (let i = 0; i < MAX; i++) {
  const d = document.createElement("div");
  d.className = "pdot";
  d.id = "pdot-" + i;
  progressEl.appendChild(d);
}

const egg = document.getElementById("egg");
let canReplay = false;

playground.onActivate(
  egg,
  () => {
    if (done) {
      if (canReplay) reset();
      return;
    }
    handleTap();
  },
  "pointerdown",
);

function handleTap() {
  if (done || cooldown) return;
  cooldown = true;
  setTimeout(() => {
    cooldown = false;
  }, 140);

  taps++;

  document.getElementById("pdot-" + (taps - 1))?.classList.add("lit");

  const crack = document.getElementById("c" + taps);
  if (crack) playground.restartAnimation(crack, "show");

  egg.classList.remove("wiggling");
  playground.restartAnimation(egg, "shake");

  hint.textContent = HINTS[taps - 1] ?? "";

  if (taps >= MAX) {
    done = true;
    setTimeout(breakEgg, 220);
  } else {
    setTimeout(() => {
      egg.classList.remove("shake");
      egg.classList.add("wiggling");
    }, 310);
  }
}

function breakEgg() {
  egg.classList.remove("wiggling", "shake");
  egg.classList.add("broken");
  document.body.classList.add("hatched");
  hint.textContent = "";

  setTimeout(() => {
    lead.textContent = LEAD_AFTER;

    const message = document.createElement("span");
    message.textContent = "Wishing you joy, love & chocolate 🍫";
    const again = document.createElement("span");
    again.className = "hint-sub";
    again.textContent = "Tap the chick for another egg";
    hint.replaceChildren(message, again);

    startConfetti();
  }, 950);

  setTimeout(() => {
    canReplay = true;
  }, 1600);
}

function reset() {
  taps = 0;
  done = false;
  cooldown = false;
  canReplay = false;
  stopConfetti();

  egg.classList.remove("broken", "shake");
  document.body.classList.remove("hatched");
  lead.textContent = LEAD_BEFORE;

  for (let i = 1; i <= MAX; i++) {
    const c = document.getElementById("c" + i);
    if (c) {
      c.classList.remove("show");
    }
  }
  for (let i = 0; i < MAX; i++) {
    document.getElementById("pdot-" + i)?.classList.remove("lit");
  }

  hint.textContent = HINTS[0];
  playground.restartAnimation(egg, "wiggling");
}

(function spawnFloaties() {
  const emojis = ["🌸", "🌷", "🌼", "🌺", "⭐", "🦋", "🌿"];
  const pastels = [
    "#f8bbd0",
    "#fff9c4",
    "#dcedc8",
    "#b3e5fc",
    "#e1bee7",
    "#ffe0b2",
  ];
  const style = document.createElement("style");
  style.textContent =
    "@keyframes f-rise{0%{transform:translateY(0)rotate(0);opacity:.55}100%{transform:translateY(-108vh)rotate(380deg);opacity:0}}";
  document.head.appendChild(style);

  for (let i = 0; i < 20; i++) {
    const el = document.createElement("div");
    el.className = "floatie";
    const size = playground.random(14, 40);
    const left = playground.random(0, 100);
    const del = playground.random(0, 12);
    const dur = playground.random(7, 16);

    if (Math.random() < 0.45) {
      el.style.cssText = `width:${size}px;height:${size}px;border-radius:50%;background:${playground.pick(pastels)};left:${left}vw;bottom:-40px;animation:f-rise ${dur}s ${del}s linear infinite;`;
    } else {
      el.textContent = playground.pick(emojis);
      el.style.cssText = `font-size:${size}px;left:${left}vw;bottom:-54px;animation:f-rise ${dur}s ${del}s linear infinite;`;
    }
    document.body.appendChild(el);
  }
})();

const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let particles = [],
  running = false,
  raf,
  spawnTick = 0;
const COLS = [
  "#f48fb1",
  "#fff176",
  "#a5d6a7",
  "#80deea",
  "#ce93d8",
  "#ffcc02",
  "#f06292",
  "#80cbc4",
  "#ff8a65",
  "#b3e5fc",
];

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
resize();
addEventListener("resize", resize);

function mkParticle() {
  return {
    x: playground.random(0, canvas.width),
    y: -20,
    vx: playground.random(-3, 3),
    vy: playground.random(2, 6),
    va: playground.random(-0.09, 0.09),
    a: playground.random(0, Math.PI * 2),
    w: playground.random(8, 22),
    h: playground.random(4, 12),
    color: playground.pick(COLS),
  };
}

function startConfetti() {
  running = true;
  spawnTick = 0;
  particles = [];
  for (let i = 0; i < 110; i++) particles.push(mkParticle());
  loop();
}

function loop() {
  if (!running) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  spawnTick++;
  if (spawnTick < 90) for (let i = 0; i < 3; i++) particles.push(mkParticle());
  particles = particles.filter((p) => p.y < canvas.height + 50);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.a += p.va;
    p.vy += 0.06;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.a);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  }
  raf = requestAnimationFrame(loop);
}

function stopConfetti() {
  running = false;
  cancelAnimationFrame(raf);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = [];
}
