// Render project cards from the project data file.
const projectGrid = document.querySelector("#project-grid");
const searchInput = document.querySelector("#project-search");
const filterButtons = document.querySelectorAll(".filter-button");
let activeFilter = "all";

function renderProjects() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = projects.filter(project => {
    const matchesCategory =
      activeFilter === "all" || project.category === activeFilter;
    const searchable =
      `${project.title} ${project.description} ${project.tools.join(" ")}`.toLowerCase();

    return matchesCategory && searchable.includes(query);
  });

  projectGrid.innerHTML = filtered.length
    ? filtered.map(project => `
        <article class="project-card">
          <div class="project-topline">
            <span>${project.type}</span>
            <span class="project-symbol">${project.symbol}</span>
          </div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="tag-list">
            ${project.tools.map(tool => `<span>${tool}</span>`).join("")}
          </div>
          <a
            class="project-link"
            href="${project.link}"
            target="_blank"
            rel="noreferrer"
          >View project on GitHub ↗</a>
        </article>
      `).join("")
    : `<p class="empty-state">No projects match your search. Try another keyword or category.</p>`;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    filterButtons.forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderProjects();
  });
});

searchInput.addEventListener("input", renderProjects);

// Mobile navigation opens and closes with the menu button.
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

renderProjects();
