export function initBackgroundSystem() {
  const limited = navigator.connection?.saveData || navigator.deviceMemory <= 2 ||
    navigator.hardwareConcurrency <= 2;
  document.documentElement.classList.toggle("limited-motion", Boolean(limited));
}

export function initReveal() {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      observer.unobserve(element);
      element.style.setProperty("--delay", Math.min(order++ * 65, 195) + "ms");
      element.querySelectorAll(".badge, .skill-item-capsule, .project-stack li").forEach((badge, index) => {
        badge.style.setProperty("--item-delay", Math.min(index + 1, 8) * 65 + "ms");
      });
      element.classList.add("entering");
      setTimeout(() => element.classList.remove("entering"), 1200);
    }
  }, { rootMargin: "0px 0px -3%" });

  document.querySelectorAll([
    ".section-header", ".about-hero-grid > *", ".pillar-card", ".wib-card",
    ".timeline-entry", ".skill-category-card", ".project-card", ".grad-item",
    ".grad-actions", ".video-card", ".featured-graduation-card", ".certification-card",
    ".contact-grid > *"
  ].join(",")).forEach(node => observer.observe(node));
}
