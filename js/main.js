import { initReveal, initBackgroundSystem } from "./animations.js?v=9";
import { initContact } from "./contact.js";
import { initGraduation } from "./graduation.js?v=3";
import { initNavigation } from "./navigation.js";
import { initHeroMotion } from "./hero-motion.js?v=5";

/* Project demo */
import { initFloatingProject } from "./floating-project.js?v=7";

import { applyProfile } from "./profile.js?v=8";
import { renderProjects } from "./projects.js?v=7";

import {
  renderAbout,
  renderCertifications,
  renderExperience,
  renderSkills
} from "./skills.js?v=9";


/* =========================================================
   COMPONENTS / PARTIALS
========================================================= */

const SHOW_LIFE_VIDEO = false;

const PARTIALS = [
  ["slot-navbar", "components/navbar.html"],
  ["slot-hero", "components/hero.html"],
  ["slot-about", "components/about.html"],
  ["slot-what-i-build", "components/what-i-build.html"],
  ["slot-experience", "components/experience.html"],
  ["slot-skills", "components/skills.html"],
  ["slot-projects", "components/projects.html"],
  ["slot-graduation", "components/graduation.html"],
  ...(SHOW_LIFE_VIDEO ? [["slot-life-video", "components/life-video.html"]] : []),
  ["slot-certifications", "components/certifications.html?v=7"],
  ["slot-contact", "components/contact.html"],
  ["slot-footer", "components/footer.html"],
  ["slot-floating-project", "components/floating-project.html"]
];


/* =========================================================
   LOAD HTML PARTIALS
========================================================= */

async function loadPartials() {

  await Promise.all(
    PARTIALS.map(async ([id, path]) => {

      const host = document.getElementById(id);

      if (!host) {
        console.warn(`Slot not found: ${id}`);
        return;
      }

      // Fast render optimization: if already pre-rendered in HTML, skip network fetch!
      if (host.children.length > 0) {
        return;
      }

      try {

        const res = await fetch(path);

        if (!res.ok) {
          console.error(
            `Failed to load ${path}. Status: ${res.status}`
          );
          return;
        }

        host.innerHTML = await res.text();

      } catch (error) {

        console.error(
          `Error loading component ${path}:`,
          error
        );

      }

    })
  );

}


/* =========================================================
   THEME
========================================================= */

function initTheme() {
  const key = "portfolio-theme";
  const btns = document.querySelectorAll(".theme-toggle");

  function apply(theme) {
    const selectedTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", selectedTheme);
    try { localStorage.setItem(key, selectedTheme); } catch { /* Session only */ }
    btns.forEach((btn) => {
      const isDark = selectedTheme === "dark";
      btn.setAttribute("aria-label", isDark ? "Switch to mint day theme" : "Switch to forest night theme");
      btn.setAttribute("title", isDark ? "Switch to mint day theme" : "Switch to forest night theme");
    });
  }

  apply(document.documentElement.dataset.theme);

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        document.startViewTransition(() => apply(nextTheme));
      } else {
        apply(nextTheme);
      }
      const url = new URL(location.href);
      if (url.searchParams.has("theme")) {
        url.searchParams.set("theme", nextTheme);
        history.replaceState(history.state, "", url);
      }
    });
  });
}


/* =========================================================
   SAFE FUNCTION RUNNER
========================================================= */

function runSafely(name, callback) {

  try {

    callback();

  } catch (error) {

    console.error(
      `Error in ${name}:`,
      error
    );

  }

}


/* =========================================================
   APPLICATION BOOT
========================================================= */

async function boot() {

  /* =====================================================
     LOAD ALL HTML COMPONENTS FIRST
  ===================================================== */

  if (SHOW_LIFE_VIDEO) {
    const styles = document.querySelector("[data-life-styles]");
    styles.href = styles.dataset.lifeStyles;
  }
  await loadPartials();

  const urlParams = new URLSearchParams(window.location.search);
  const scrollParam = urlParams.get("scroll");
  if (scrollParam !== null) {
    const s = parseFloat(scrollParam) || 0;
    window.scrollTo(0, s);
  }


  /* =====================================================
     PROFILE
  ===================================================== */

  runSafely(
    "applyProfile",
    () => applyProfile(document)
  );


  /* =====================================================
     PAGE CONTENT
  ===================================================== */

  runSafely(
    "renderAbout",
    () => renderAbout(document)
  );


  runSafely(
    "renderExperience",
    () => renderExperience(document)
  );


  runSafely(
    "renderSkills",
    () => renderSkills(document)
  );


  runSafely(
    "renderProjects",
    () => renderProjects(document)
  );


  /* =====================================================
     INTERACTIVE SECTIONS
  ===================================================== */

  runSafely(
    "initGraduation",
    () => initGraduation()
  );


  if (SHOW_LIFE_VIDEO) {
    import("./life-video.js")
      .then(({ initLifeVideo }) => initLifeVideo())
      .catch(error => console.error("Life video unavailable", error));
  }


  /* =====================================================
     PROJECT DEMO
  ===================================================== */

  runSafely(
    "initFloatingProject",
    () => initFloatingProject()
  );


  /* =====================================================
     CERTIFICATIONS
  ===================================================== */

  runSafely(
    "renderCertifications",
    () => renderCertifications(document)
  );


  /* =====================================================
     SITE FEATURES
  ===================================================== */

  runSafely(
    "initTheme",
    () => initTheme()
  );


  runSafely(
    "initNavigation",
    () => initNavigation()
  );


  runSafely(
    "initReveal",
    () => initReveal()
  );


  runSafely(
    "initContact",
    () => initContact()
  );


  runSafely(
    "initHeroMotion",
    () => initHeroMotion()
  );

  runSafely(
    "initBackgroundSystem",
    () => initBackgroundSystem()
  );


  /* =====================================================
     FOOTER YEAR
  ===================================================== */

  const year =
    document.getElementById("year");


  if (year) {

    year.textContent =
      String(
        new Date().getFullYear()
      );

  }


  /* =====================================================
     OPEN SECTION FROM URL HASH
  ===================================================== */

  if (window.location.hash) {

    try {

      const target =
        document.getElementById(window.location.hash.slice(1).split("?")[0]);


      if (target) {

        target.scrollIntoView({
          behavior: "auto",
          block: "start"
        });

      }

    } catch (error) {

      console.error(
        "Error opening URL hash:",
        error
      );

    }

  }


  console.log(
    "Portfolio loaded successfully."
  );

}


/* =========================================================
   START APPLICATION
========================================================= */

boot().catch((error) => {

  console.error(
    "Portfolio startup error:",
    error
  );

});