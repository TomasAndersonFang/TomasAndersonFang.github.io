// Homepage visitor counter. Each browser is counted once (remembered in
// localStorage); later visits, local previews and automated browsers only read.
(async () => {
  const box = document.getElementById("visitor-counter");
  if (!box) return;

  const seenKey = "visitor-counted";
  let isNew = false;
  try {
    isNew = !localStorage.getItem(seenKey);
  } catch {
    // Storage is blocked: read only, so reloads are not counted repeatedly.
  }
  const count = isNew && location.hostname === box.dataset.host && !navigator.webdriver;

  try {
    const response = await fetch(`https://abacus.jasoncameron.dev/${count ? "hit" : "get"}/${box.dataset.key}/visitors`, {
      cache: "no-store",
      referrerPolicy: "no-referrer",
    });
    if (!response.ok) return;
    const { value } = await response.json();
    if (!Number.isFinite(value)) return;
    if (count) localStorage.setItem(seenKey, "1");

    box.querySelector(".visitor-count").textContent = value.toLocaleString("en-US");
    box.querySelector(".visitor-label").textContent = value === 1 ? "traveler has passed through here" : "travelers have passed through here";
    box.hidden = false;
  } catch {
    // Service unavailable: leave the counter hidden.
  }
})();
