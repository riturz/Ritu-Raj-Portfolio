export function initHeroMotion() {
  const hero = document.querySelector(".hero");
  if (!hero || !("IntersectionObserver" in window)) return;
  // Pause the repeating portrait effects when the hero leaves the viewport.
  const observer = new IntersectionObserver(([entry]) => {
    hero.classList.toggle("offscreen", !entry.isIntersecting);
  });
  observer.observe(hero);
}
