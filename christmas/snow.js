(function letItSnow() {
  const snow = document.getElementById("snow");
  for (let i = 0; i < 50; i++) {
    const flake = document.createElement("span");
    flake.className = "flake";
    const size = 2 + Math.random() * 4;
    const duration = 9 + Math.random() * 12;
    flake.style.cssText = `
      left:${Math.random() * 100}%;
      width:${size}px;height:${size}px;
      opacity:${0.35 + Math.random() * 0.5};
      filter:blur(${size > 4.5 ? 1 : 0}px);
      --drift:${(Math.random() - 0.5) * 80}px;
      animation-duration:${duration}s;
      animation-delay:${-Math.random() * duration}s;`;
    snow.appendChild(flake);
  }
})();
