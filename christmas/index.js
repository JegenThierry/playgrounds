playground.personalize((name) => `A present for ${name} 🎁`);

const lead = document.getElementById("lead");
const hint = document.getElementById("hint");
const present = document.getElementById("present");
const card = document.getElementById("voucher");
const LEAD_BEFORE = lead.textContent;
const LEAD_AFTER = "Merry Christmas,";

const data = voucher.fromLocation();
if (data?.gift) document.getElementById("gift").textContent = data.gift;
if (data?.from) {
  const from = document.getElementById("from");
  from.textContent = `from ${data.from}`;
  from.hidden = false;
}

const HINTS = [
  "Tap the present",
  "Something rustles inside…",
  "The ribbon is loosening",
  "Almost there…",
  "One more!",
];
const MAX = HINTS.length;

let taps = 0,
  opened = false,
  cooldown = false,
  canReplay = false;

present.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  activate();
});

present.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  e.preventDefault();
  activate();
});

function activate() {
  if (opened) {
    if (canReplay) wrapAgain();
    return;
  }
  tap();
}

function tap() {
  if (cooldown) return;
  cooldown = true;
  setTimeout(() => {
    cooldown = false;
  }, 150);

  taps++;
  present.style.setProperty("--loosen", taps / MAX);
  present.classList.remove("wiggling");
  playground.restartAnimation(present, "shake");

  if (taps >= MAX) {
    setTimeout(open, 250);
    return;
  }

  hint.textContent = HINTS[taps];
  setTimeout(() => {
    present.classList.remove("shake");
    present.classList.add("wiggling");
  }, 320);
}

function open() {
  opened = true;
  present.classList.remove("wiggling", "shake");
  present.classList.add("opened");
  document.body.classList.add("opened");
  present.setAttribute("aria-label", "Your voucher");
  hint.classList.add("gone");
  sparkle();

  setTimeout(() => {
    lead.textContent = LEAD_AFTER;

    const message = document.createElement("span");
    message.textContent = "Enjoy your present 🎄";
    const again = document.createElement("span");
    again.className = "hint-sub";
    again.textContent = "Tap the card to wrap it up again";
    hint.replaceChildren(message, again);
    hint.classList.remove("gone");
  }, 1300);

  card.addEventListener("animationend", () => card.classList.add("float"), {
    once: true,
  });
  setTimeout(() => {
    canReplay = true;
  }, 1800);
}

function wrapAgain() {
  taps = 0;
  opened = false;
  canReplay = false;
  present.style.setProperty("--loosen", 0);
  card.classList.remove("float");
  present.classList.remove("opened");
  document.body.classList.remove("opened");
  present.setAttribute("aria-label", "A wrapped present");
  lead.textContent = LEAD_BEFORE;
  hint.textContent = HINTS[0];
  playground.restartAnimation(present, "wiggling");
}

function sparkle() {
  const rect = present.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.bottom - 130;

  for (let i = 0; i < 18; i++) {
    const angle = (i / 18) * Math.PI * 2 + Math.random() * 0.3;
    const dist = 70 + Math.random() * 70;
    const s = document.createElement("span");
    s.className = "sparkle";
    s.style.left = `${x - 3}px`;
    s.style.top = `${y - 3}px`;
    s.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    s.style.setProperty("--dy", `${Math.sin(angle) * dist - 30}px`);
    s.style.animationDelay = `${Math.random() * 0.15}s`;
    s.addEventListener("animationend", () => s.remove());
    document.body.appendChild(s);
  }
}
