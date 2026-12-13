playground.personalize((name) => `A little sunshine for ${name}`);

const sun = document.querySelector(".sun");
const bee = document.querySelector(".bee");
const hint = document.getElementById("hint");

sun.addEventListener("click", () => {
  playground.restartAnimation(sun, "beam");
  document.body.classList.toggle("sunny");
  hint.textContent = "Say hi to the bee";
});

bee.addEventListener("click", () => {
  playground.restartAnimation(bee, "boop");
  hint.classList.add("gone");

  const rect = bee.getBoundingClientRect();
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.style.left = `${rect.left + rect.width / 2 - 8}px`;
  heart.style.top = `${rect.top - 10}px`;
  heart.addEventListener("animationend", () => heart.remove());
  document.body.appendChild(heart);
});
