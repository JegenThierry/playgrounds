const playground = {
  recipientName() {
    const name = new URLSearchParams(location.search).get("to") || "";
    return name.trim().slice(0, 40);
  },

  personalize(titleFor) {
    const name = playground.recipientName();
    if (!name) return;

    document.getElementById("name").textContent = name;
    document.title = titleFor(name);
  },

  restartAnimation(element, className) {
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
  },

  random(min, max) {
    return min + Math.random() * (max - min);
  },

  pick(items) {
    return items[Math.floor(Math.random() * items.length)];
  },

  onActivate(element, handler, pointerEvent = "click") {
    element.addEventListener(pointerEvent, (e) => {
      e.preventDefault();
      handler();
    });
    element.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      handler();
    });
  },
};
