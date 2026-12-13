playground.personalize((name) => `A flower for ${name}`);

const rose = document.getElementById("rose");
const roseArt = document.getElementById("rose-art");
const hint = document.getElementById("hint");

const PETALS_PER_TAP = 5;
const SECONDS_BETWEEN_LONE_PETALS = 9;
const BLOOM_HEIGHT_IN_DRAWING = 100 / 400;

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function bloomPosition() {
  const art = roseArt.getBoundingClientRect();
  return {
    x:
      art.left +
      art.width / 2 +
      randomBetween(-art.width * 0.2, art.width * 0.2),
    y: art.top + art.height * BLOOM_HEIGHT_IN_DRAWING + randomBetween(-10, 10),
  };
}

function dropPetal() {
  const start = bloomPosition();
  const driftX = randomBetween(-innerWidth * 0.35, innerWidth * 0.35);
  const fallY = randomBetween(innerHeight * 0.4, innerHeight * 0.65);
  const sway = randomBetween(40, 110) * (Math.random() < 0.5 ? -1 : 1);
  const spin = randomBetween(200, 520);

  const petal = document.createElement("div");
  petal.className = "petal";
  petal.style.left = `${start.x}px`;
  petal.style.top = `${start.y}px`;
  document.body.appendChild(petal);

  const fall = petal.animate(
    [
      { transform: "translate(0, 0) rotate(0deg)", opacity: 0 },
      {
        transform: `translate(${driftX * 0.25 + sway}px, ${fallY * 0.3}px) rotate(${spin * 0.3}deg)`,
        opacity: 1,
        offset: 0.2,
      },
      {
        transform: `translate(${driftX * 0.6 - sway}px, ${fallY * 0.65}px) rotate(${spin * 0.65}deg)`,
        opacity: 0.8,
        offset: 0.6,
      },
      {
        transform: `translate(${driftX}px, ${fallY}px) rotate(${spin}deg)`,
        opacity: 0,
      },
    ],
    {
      duration: randomBetween(4000, 5600),
      easing: "ease-in-out",
    },
  );

  fall.onfinish = () => petal.remove();
}

function scatterPetals() {
  for (let i = 0; i < PETALS_PER_TAP; i++) {
    setTimeout(dropPetal, i * 120);
  }
}

rose.addEventListener("click", () => {
  playground.restartAnimation(rose, "shiver");
  scatterPetals();
  hint.classList.add("gone");
});

setInterval(dropPetal, SECONDS_BETWEEN_LONE_PETALS * 1000);
