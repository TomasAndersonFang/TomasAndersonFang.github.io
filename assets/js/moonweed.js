/* Side artwork behaviour: the scenery follows the cursor and the staff casts a flower spell when clicked. */
(function () {
  const scene = document.querySelector(".side-scene.left");
  const caster = scene && scene.querySelector(".caster");
  if (!caster || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const layers = document.querySelectorAll(".side-scene svg");
  const orb = caster.querySelector(".orb");
  let busy = false;

  /* The artwork sits behind the page, so hit-test by position instead of by event target. */
  const isOver = (event) => {
    const box = caster.getBoundingClientRect();
    if (!box.width || event.target.closest("a, button, .moonweed-hero, .navbar, .container")) return false;
    return event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
  };

  const cast = (count, speak) => {
    const from = orb.getBoundingClientRect();
    if (busy || !from.width || document.hidden) return;
    busy = true;
    scene.classList.add("casting");
    for (let i = 0; i < count; i++) {
      const petal = document.createElement("i");
      const angle = Math.random() * Math.PI * 2;
      const reach = 60 + Math.random() * 190;
      petal.className = "spell-petal";
      petal.style.left = from.left + from.width / 2 + "px";
      petal.style.top = from.top + from.height / 2 + "px";
      petal.style.setProperty("--dx", Math.cos(angle) * reach + "px");
      petal.style.setProperty("--dy", Math.sin(angle) * reach + "px");
      petal.style.setProperty("--rot", Math.random() * 720 - 360 + "deg");
      petal.addEventListener("animationend", () => petal.remove());
      document.body.appendChild(petal);
    }
    if (speak) {
      const box = caster.getBoundingClientRect();
      const bubble = document.createElement("div");
      bubble.className = "spell-bubble";
      bubble.setAttribute("aria-hidden", "true");
      bubble.textContent = "A spell that makes a field of flowers.";
      bubble.style.left = Math.max(8, box.left - 10) + "px";
      bubble.style.top = Math.max(70, box.top - 58) + "px";
      bubble.addEventListener("animationend", () => bubble.remove());
      document.body.appendChild(bubble);
    }
    setTimeout(() => {
      scene.classList.remove("casting");
      busy = false;
    }, 1600);
  };

  document.addEventListener(
    "mousemove",
    (event) => {
      const dx = (event.clientX / window.innerWidth - 0.5) * -14;
      layers.forEach((layer) => (layer.style.transform = "translateX(" + dx + "px)"));
      document.documentElement.style.cursor = isOver(event) ? "pointer" : "";
    },
    { passive: true }
  );
  document.addEventListener("click", (event) => isOver(event) && cast(26, true));
  setInterval(() => cast(9, false), 14000);
})();
