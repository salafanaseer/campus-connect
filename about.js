/* Page 2 – About Us Page | Assigned to: Salafa */
document.addEventListener("DOMContentLoaded", () => {
  const counters = {
    "#about-events": DataAPI.events().length,
    "#about-societies": DataAPI.societies().length,
    "#about-pages": 18
  };
  // Simple count-up animation
  Object.entries(counters).forEach(([sel, target]) => {
    const el = $(sel);
    if (!el) return;
    let n = 0;
    const step = Math.max(1, Math.ceil(target / 25));
    const timer = setInterval(() => {
      n = Math.min(target, n + step);
      el.textContent = n;
      if (n >= target) clearInterval(timer);
    }, 30);
  });
});
