import { projects } from "../data/projects.js?v=7";

const illustrations = {
  fleet: `
    <rect x="196" y="30" width="106" height="109" rx="14" fill="var(--surface)"/>
    <path d="M196 59h106M220 22v16m58-16v16"/>
    <path d="M218 79h7m13 0h7m13 0h7m13 0h4m-64 20h7m13 0h7" stroke-width="6"/>
    <g stroke="var(--detail)">
      <circle cx="282" cy="126" r="27" fill="var(--surface)"/>
      <path d="m270 126 8 8 16-17"/>
    </g>
    <path d="M46 156V85q0-9 9-9h99v80Z" fill="var(--tint)"/>
    <path d="M154 96h36l28 33v27h-64Z" fill="var(--surface)"/>
    <path d="M166 106h20l17 21h-37ZM34 156h192M66 99h61m-61 14h40" stroke="var(--detail)"/>
    <g fill="var(--surface)" stroke-width="5">
      <circle cx="79" cy="157" r="17"/><circle cx="183" cy="157" r="17"/>
    </g>
    <path d="M79 157h.1m104 0h.1" stroke-width="9"/> `,
  vision: `
    <rect x="74" y="34" width="126" height="132" rx="16" fill="var(--surface)"/>
    <path d="M88 50h.1M186 50h.1M88 150h.1M186 150h.1" stroke-width="6"/>
    <rect x="99" y="54" width="76" height="74" rx="12" fill="var(--tint)"/>
    <circle cx="137" cy="91" r="26"/><circle cx="137" cy="91" r="14" stroke="var(--detail)"/>
    <path d="M141 83l3 3M112 145h50M62 65v71m150-71v71" stroke-width="5"/>
    <g stroke="var(--detail)">
      <path d="M233 67q28-26 56 0m-46 11q18-17 36 0m-26 11q8-8 16 0"/>
      <rect x="236" y="109" width="55" height="39" rx="5"/>
      <path d="M246 122h32m-32 12h18"/>
    </g>`,
  attendance: `
    <path d="M52 74V45h29m69 0h29v29M52 126v29h29m69 0h29v-29"/>
    <path d="M78 141c4-29 71-29 75 0" fill="var(--tint)"/>
    <circle cx="115" cy="87" r="26" fill="var(--surface)"/>
    <path d="M104 84h.1m22 0h.1" stroke-width="5"/>
    <path d="M108 96q7 6 14 0M38 89h154" stroke="var(--detail)"/>
    <rect x="212" y="51" width="89" height="101" rx="11" fill="var(--surface)"/>
    <path d="M255 77h29m-29 24h29m-29 24h29"/>
    <path d="m226 76 5 5 10-11m-15 30 5 5 10-11m-15 30 5 5 10-11" stroke="var(--detail)"/>`
};

export function projectCards() {
  return projects.map((project, index) => `
    <article class="project-card" data-project="${project.id}">
      <div class="project-art" aria-hidden="true">
        <svg viewBox="0 0 340 200" fill="none" stroke="currentColor" stroke-width="3"
             stroke-linecap="round" stroke-linejoin="round">${illustrations[project.id]}</svg>
      </div>
      <div class="project-body">
        <p class="project-category"><span>0${index + 1}</span> ${project.category}</p>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <ul class="project-stack" aria-label="Technology stack">
          ${project.stack.map(item => `<li>${item}</li>`).join("")}
        </ul>
        ${project.research ? `<span class="research-tag">${project.research.event}</span>` : ""}
        <details>
          <summary>View Details<span class="sr-only"> for ${project.title}</span></summary>
          <ul>${project.features.map(item => `<li>${item}</li>`).join("")}</ul>
          ${project.research ? `<p><cite>${project.research.title}</cite></p>` : ""}
        </details>
        ${project.demo ? `<button type="button" hidden class="btn btn-primary" data-open-project-demo aria-haspopup="dialog">
          Watch demo <span aria-hidden="true">&rarr;</span>
        </button>` : ""}
      </div>
    </article>`).join("");
}

export function renderProjects(root = document) {
  const grid = root.getElementById("projects-grid");
  if (!grid) return;
  // Retain the pre-rendered cards and any details opened during page startup.
  const template = root.createElement("template");
  template.innerHTML = projectCards();
  if (grid.innerHTML.trim() !== template.innerHTML.trim()) {
    grid.replaceChildren(template.content);
  }
}
