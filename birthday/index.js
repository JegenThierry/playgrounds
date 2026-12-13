const CONFETTI_COUNT = 164;
const COLORS = ["#f2abe7", "#9fa3ec", "#86d2e1", "#fec31e"];

playground.personalize((name) => `Happy Birthday, ${name}`);

function createConfettiPiece() {
  const piece = document.createElement("div");
  const size = Math.floor(playground.random(5, 15));
  const color = playground.pick(COLORS);
  const horizontalPosition = playground.random(0, 100);

  Object.assign(piece.style, {
    position: "fixed",
    top: "-1rem",
    left: `${horizontalPosition}%`,
    width: `${size}px`,
    height: `${size}px`,
    backgroundColor: color,
    borderRadius: "2px",
    zIndex: "100",
    pointerEvents: "none",
  });

  return piece;
}

function animatePiece(piece) {
  const duration = playground.random(3000, 6000);
  const drift = playground.random(-100, 100);
  const rotation = playground.random(0, 720);

  const animation = piece.animate(
    [
      { transform: "translate3d(0, 0, 0) rotate(0deg)", opacity: 1 },
      {
        transform: `translate3d(${drift}px, 105vh, 0) rotate(${rotation}deg)`,
        opacity: 0,
      },
    ],
    {
      duration: duration,
      delay: playground.random(0, 1500),
      fill: "backwards",
    },
  );
  animation.onfinish = () => piece.remove();
}

function launchConfetti() {
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < CONFETTI_COUNT; i++) {
    const piece = createConfettiPiece();
    fragment.appendChild(piece);
    animatePiece(piece);
  }

  document.body.appendChild(fragment);
}

const cake = document.getElementById("cake");
const hint = document.getElementById("hint");

function toggleCandle() {
  const out = cake.classList.toggle("out");
  cake.setAttribute(
    "aria-label",
    out ? "Birthday cake, candle blown out" : "Birthday cake with a lit candle",
  );

  if (out) {
    hint.classList.add("gone");
    setTimeout(launchConfetti, 250);
  }
}

playground.onActivate(cake, toggleCandle);
