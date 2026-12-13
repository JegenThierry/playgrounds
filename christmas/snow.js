(function letItSnow() {
  const snow = document.getElementById("snow");
  for (let i = 0; i < 50; i++) {
    const flake = document.createElement("span");
    flake.className = "flake";
    const size = playground.random(2, 6);
    const duration = playground.random(9, 21);
    flake.style.cssText = `
      left:${playground.random(0, 100)}%;
      width:${size}px;height:${size}px;
      opacity:${playground.random(0.35, 0.85)};
      filter:blur(${size > 4.5 ? 1 : 0}px);
      --drift:${playground.random(-40, 40)}px;
      animation-duration:${duration}s;
      animation-delay:${-playground.random(0, duration)}s;`;
    snow.appendChild(flake);
  }
})();
