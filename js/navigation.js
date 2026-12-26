function initNavigation() {
  const header = document.getElementById("site-header");
  const nav = document.getElementById("site-nav");
  const toggle = document.getElementById("nav-toggle");
  const links = document.querySelectorAll('.nav-links a, a[href^="#"]');

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    nav.addEventListener("keydown", event => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        toggle.click();
        toggle.focus();
      }
    });

    // Close on click outside
    document.addEventListener("click", (e) => {
      if (nav.classList.contains("open") && !nav.contains(e.target)) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      }
    });
  }

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href") || "";
      if (!href.startsWith("#") || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "auto", block: "start" });
      if (nav) nav.classList.remove("open");
      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      }
    });
  });

  const navLinks = document.querySelectorAll(".nav-links a");

  const onScroll = () => {
    const y = window.scrollY;

    if (header) {
      header.classList.toggle("is-scrolled", y > 30);
    }

    const sections = document.querySelectorAll("section[id]");
    let current = "";

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      // Section is active if its top is near top of viewport or taking up upper middle screen
      if (rect.top <= 200 && rect.bottom >= 150) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      const active = Boolean(current) && link.hash === "#" + current;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

export { initNavigation };

