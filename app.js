(() => {
  "use strict";

  const GITHUB_USER = "josesuarezfel";

  const I18N = {
    en: {
      "nav.projects": "Projects",
      "nav.experience": "Experience",
      "nav.stack": "Tech Stack",
      "nav.contact": "Contact",
      "hero.badge": "Open to work · Spain or Remote",
      "hero.greeting": "Hi, I'm",
      "hero.lead":
        'Computer Engineer focused on <strong>Full-Stack (Java, Spring Boot, Angular, React) &amp; Cloud</strong> development. Based in Las Palmas de Gran Canaria, Spain, studying an MSc in Cloud Development &amp; Operations, interning at Cloud Canary Services, and maintaining <strong>House of Decks</strong> in production.',
      "hero.ctaProjects": "Explore Projects",
      "hero.ctaRepos": "GitHub Repositories ↗",
      "projects.eyebrow": "Selected Work",
      "projects.title": "Featured Projects",
      "projects.allGithub": "View all on GitHub →",
      "projects.liveBadge": "Live in Production",
      "projects.hodDesc":
        "Real-time multiplayer card game platform with <strong>10 playable games</strong> running in production on a self-managed Linux VPS.",
      "projects.hodF1": "Server-authoritative gameplay over WebSockets (Socket.io)",
      "projects.hodF2": "Node.js & Express backend with shared game engine, bots & versioned migrations",
      "projects.hodF3": "Responsive bilingual React + TypeScript frontend & custom OAuth / session auth",
      "projects.hodF4": "Containerized with Docker & automated CI/CD on a self-managed Linux VPS",
      "projects.cpBadge": "Cloud & DevOps Flagship",
      "projects.cpDesc":
        "Multi-cloud (Azure + AWS) <strong>Governance, FinOps &amp; Terraform Drift</strong> control plane with JWT/RBAC, Teams/Slack webhook alerts, Prometheus/Grafana observability, and 43 automated tests.",
      "projects.cpF1": "Pluggable Azure & AWS connectors + 7 Policy-as-Code compliance rules",
      "projects.cpF2": "FinOps Z-score anomaly detection, right-sizing & CSV/HTML executive reports",
      "projects.cpF3": "Reusable Azure Container Apps + AWS ECS Fargate Terraform modules (dev/prod)",
      "projects.cpF4": "Kubernetes HPA, Checkov IaC security CI, OpenAPI 3.1 spec & 5 ADRs",
      "projects.thesisBadge": "BSc Thesis · 8.8 / 10",
      "projects.swdDesc":
        "Clinical operations KPI dashboard designed to monitor, analyze, and prioritize hospital surgical waiting lists.",
      "projects.swdF1": "Interactive clinical KPIs & priority scoring views",
      "projects.swdF2": "Realistic synthetic hospital datasets generated with the OpenAI API",
      "projects.swdF3": "Structured around real ICD-10-ES diagnosis & procedure codes",
      "projects.moreTitle": "More Open-Source & Academic Projects",
      "projects.filterAll": "All",
      "projects.filterSystems": "Apps & Platforms",
      "exp.eyebrow": "Background",
      "exp.title": "Experience & Education",
      "exp.ccsDate": "Oct 2026 - Present",
      "exp.ccsTitle": "Cloud Development & Operations Intern",
      "exp.ccsDesc":
        "Working across the Microsoft Azure ecosystem: managing identities, devices, and tenants with Microsoft Entra ID, Microsoft Intune, and the Admin Center, while building serverless automations (Azure Functions, Power Automate) and internal apps and tools for the Operations team.",
      "exp.mscDate": "2026 - Present",
      "exp.typeEdu": "Education",
      "exp.typeWork": "Experience",
      "exp.mscTitle": "MSc in Cloud Development & Operations",
      "exp.mscDesc":
        "Focused on cloud reference architectures (DNS, CDN, load balancing, caching, async queues), Infrastructure as Code (IaC & Terraform), Multi-AZ high availability, CI/CD & progressive delivery (Blue-Green, Canary), FinOps, Cloud Governance, DORA/CALMS, and Agile (Scrum, Kanban, Lean).",
      "exp.atosDate": "2026 · Tenerife",
      "exp.atosTitle": "Software Engineering Intern",
      "exp.atosDesc":
        "Built RESTful APIs with Spring Boot, Spring Data, and Hibernate over JPA with JWT authentication and authorization. Worked on relational persistence (MySQL, H2), Angular components, Docker deployments, and Git team workflows.",
      "exp.bscTitle": "BSc in Computer Engineering",
      "exp.bscDesc":
        "Solid foundation in algorithms, software architecture, databases, and distributed systems. Final thesis graded 8.8/10.",
      "stack.eyebrow": "Capabilities",
      "stack.title": "Tech Stack",
      "stack.backend": "Backend & Architecture",
      "stack.frontend": "Frontend",
      "stack.data": "Databases & Languages",
      "stack.cloud": "Cloud & DevOps",
      "stack.langEs": "Spanish (Native)",
      "stack.langEn": "English C1 (Cambridge B2 Grade A)",
      "contact.eyebrow": "Get in Touch",
      "contact.title": "Let's build something great together",
      "contact.lead":
        'I\'m actively looking for <strong>Junior Backend, Full-Stack, or Cloud / DevOps</strong> opportunities, in Spain or remote.',
      "contact.email": "josesuarezfel04@gmail.com",
      "contact.repos": "GitHub Repositories ↗",
      "footer.made": "Las Palmas de Gran Canaria, Canary Islands",
    },
    es: {
      "nav.projects": "Proyectos",
      "nav.experience": "Experiencia",
      "nav.stack": "Tecnologías",
      "nav.contact": "Contacto",
      "hero.badge": "Disponible · España o Remoto",
      "hero.greeting": "Hola, soy",
      "hero.lead":
        'Ingeniero Informático centrado en desarrollo <strong>Full-Stack (Java, Spring Boot, Angular, React) y Cloud</strong>. Desde Las Palmas de Gran Canaria, España, cursando el Máster en Desarrollo y Operaciones en la Nube, en prácticas en Cloud Canary Services y manteniendo <strong>House of Decks</strong> en producción.',
      "hero.ctaProjects": "Ver Proyectos",
      "hero.ctaRepos": "Repositorios en GitHub ↗",
      "projects.eyebrow": "Trabajo Destacado",
      "projects.title": "Proyectos Principales",
      "projects.allGithub": "Ver todos en GitHub →",
      "projects.liveBadge": "En Producción",
      "projects.hodDesc":
        "Plataforma multijugador de juegos de cartas en tiempo real con <strong>10 juegos</strong> desplegada en un VPS Linux propio.",
      "projects.hodF1": "Lógica autoritativa en servidor sobre WebSockets (Socket.io)",
      "projects.hodF2": "Backend en Node.js y Express con motor de juego compartido, bots y migraciones versionadas",
      "projects.hodF3": "Frontend responsive y bilingüe en React + TypeScript y autenticación propia (OAuth y sesiones)",
      "projects.hodF4": "Despliegue con Docker e integración continua en un VPS Linux propio",
      "projects.cpBadge": "Proyecto Cloud y DevOps",
      "projects.cpDesc":
        "Plataforma multi-cloud (Azure + AWS) de <strong>Gobernanza, FinOps y Drift de Terraform</strong> con JWT/RBAC, alertas webhook (Teams/Slack), observabilidad Prometheus/Grafana y 43 tests automatizados.",
      "projects.cpF1": "Conectores enchufables Azure y AWS + 7 reglas Policy-as-Code de cumplimiento",
      "projects.cpF2": "Detección de anomalías FinOps (Z-score), right-sizing y reportes CSV/HTML",
      "projects.cpF3": "Módulos Terraform reutilizables para Azure Container Apps y AWS ECS Fargate (dev/prod)",
      "projects.cpF4": "Kubernetes HPA, Checkov IaC security CI, especificación OpenAPI 3.1 y 5 ADRs",
      "projects.thesisBadge": "TFG · 8.8 / 10",
      "projects.swdDesc":
        "Dashboard de KPIs clínicos para monitorizar, analizar y priorizar listas de espera quirúrgicas hospitalarias.",
      "projects.swdF1": "Indicadores clínicos interactivos y vistas de priorización",
      "projects.swdF2": "Datos hospitalarios sintéticos realistas generados con la API de OpenAI",
      "projects.swdF3": "Basado en códigos reales de diagnóstico y procedimientos CIE-10-ES",
      "projects.moreTitle": "Más Proyectos Open-Source y Académicos",
      "projects.filterAll": "Todos",
      "projects.filterSystems": "Apps y Plataformas",
      "exp.eyebrow": "Trayectoria",
      "exp.title": "Experiencia y Formación",
      "exp.ccsDate": "Oct 2026 - Actualidad",
      "exp.ccsTitle": "Prácticas en Desarrollo y Operaciones Cloud",
      "exp.ccsDesc":
        "Trabajo en el ecosistema Microsoft Azure: gestión de identidades, dispositivos y tenants con Microsoft Entra ID, Microsoft Intune y el Centro de Administración, además de automatizaciones serverless (Azure Functions, Power Automate) y desarrollo de aplicaciones y soluciones internas para el equipo de Operaciones.",
      "exp.mscDate": "2026 - Actualidad",
      "exp.typeEdu": "Formación",
      "exp.typeWork": "Experiencia",
      "exp.mscTitle": "Máster en Desarrollo y Operaciones en la Nube",
      "exp.mscDesc":
        "Enfocado en arquitecturas cloud de referencia (DNS, CDN, balanceo de carga, caché, colas asíncronas), Infraestructura como Código (IaC y Terraform), alta disponibilidad Multi-AZ, CI/CD y despliegue progresivo (Blue-Green, Canary), FinOps, Gobernanza Cloud, DORA/CALMS y metodologías ágiles (Scrum, Kanban, Lean).",
      "exp.atosDate": "2026 · Tenerife",
      "exp.atosTitle": "Prácticas de Ingeniería de Software",
      "exp.atosDesc":
        "Desarrollo de APIs RESTful con Spring Boot, Spring Data e Hibernate sobre JPA, con autenticación y autorización mediante JWT. Persistencia relacional (MySQL y H2), componentes en Angular, despliegues con Docker y control de versiones con Git en equipo.",
      "exp.bscTitle": "Grado en Ingeniería Informática",
      "exp.bscDesc":
        "Base sólida en algoritmos, arquitectura de software, bases de datos y sistemas distribuidos. TFG calificado con 8.8/10.",
      "stack.eyebrow": "Habilidades",
      "stack.title": "Stack Tecnológico",
      "stack.backend": "Backend y Arquitectura",
      "stack.frontend": "Frontend",
      "stack.data": "Bases de Datos e Idiomas",
      "stack.cloud": "Cloud y DevOps",
      "stack.langEs": "Español (Nativo)",
      "stack.langEn": "Inglés C1 (Cambridge B2 Grado A)",
      "contact.eyebrow": "Contacto",
      "contact.title": "Construyamos algo grande juntos",
      "contact.lead":
        'Busco activamente oportunidades como <strong>Junior Backend, Full-Stack o Cloud / DevOps</strong>, en España o en remoto.',
      "contact.email": "josesuarezfel04@gmail.com",
      "contact.repos": "Repositorios en GitHub ↗",
      "footer.made": "Las Palmas de Gran Canaria, Islas Canarias",
    },
  };

  // Curated fallback metadata for Jose's public repositories (enriched live from GitHub API)
  const FALLBACK_REPOS = [
    {
      name: "cloudpulse-platform",
      title: "CloudPulse Platform",
      description:
        "Multi-cloud Governance, FinOps anomaly detection, Terraform drift analyzer & Multi-AZ SLA platform with Azure/AWS IaC, K8s & Prometheus.",
      language: "Python / Terraform",
      category: "python",
      url: "https://github.com/josesuarezfel/cloudpulse-platform",
    },
    {
      name: "azure-terraform-ops-automation",
      title: "Azure Terraform Ops Automation",
      description:
        "Reusable Terraform modules (dev/prod), GitHub Actions OIDC CI/CD, and serverless Python Azure Functions for FinOps & cloud compliance.",
      language: "Terraform / Python",
      category: "python",
      url: "https://github.com/josesuarezfel/azure-terraform-ops-automation",
    },
    {
      name: "cuaderno-del-profesor",
      title: "Cuaderno del Profesor",
      description:
        "Modern desktop application for managing student grades, evaluations, and automated Excel reports.",
      language: "Python",
      category: "python",
      url: "https://github.com/josesuarezfel/cuaderno-del-profesor",
    },
    {
      name: "Chess-Royale",
      title: "Chess Royale",
      description:
        "Interactive chess game project focused on clean game state management and rules enforcement.",
      language: "Game Dev",
      category: "systems",
      url: "https://github.com/josesuarezfel/Chess-Royale",
    },
    {
      name: "recommender-systems",
      title: "Recommender Systems",
      description:
        "Implementation and evaluation of collaborative filtering and content-based recommendation models.",
      language: "Python / Data",
      category: "python",
      url: "https://github.com/josesuarezfel/recommender-systems",
    },
    {
      name: "gas-station-management",
      title: "Gas Station Management",
      description:
        "Management software system for fuel operations, inventory tracking, and station workflows.",
      language: "Software Eng",
      category: "systems",
      url: "https://github.com/josesuarezfel/gas-station-management",
    },
    {
      name: "tutoring-platform",
      title: "Tutoring Platform",
      description:
        "Web application connecting students and tutors with scheduling and session management.",
      language: "Full-Stack",
      category: "systems",
      url: "https://github.com/josesuarezfel/tutoring-platform",
    },
  ];

  const SKIP_REPOS = new Set(["josesuarezfel", "josesuarezfel.github.io", "surgical-waitlist-dashboard", "cloudpulse-platform"]);
  let repos = [...FALLBACK_REPOS];
  let activeFilter = "all";
  let currentLang = localStorage.getItem("portfolio_lang") || "en";

  const repoGrid = document.getElementById("repoGrid");
  const filterBar = document.getElementById("projectFilters");
  const langToggle = document.getElementById("langToggle");
  const themeToggle = document.getElementById("themeToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  // Year
  document.getElementById("year").textContent = String(new Date().getFullYear());

  // Theme
  const savedTheme = localStorage.getItem("portfolio_theme") || "dark";
  applyTheme(savedTheme);

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
    localStorage.setItem("portfolio_theme", theme);
  }

  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // Language
  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem("portfolio_lang", lang);
    document.documentElement.lang = lang;
    langToggle.textContent = lang === "en" ? "ES" : "EN";
    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.innerHTML = dict[key];
    });
  }

  langToggle.addEventListener("click", () => {
    applyLang(currentLang === "en" ? "es" : "en");
  });

  // Mobile Menu
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );

  // Render Repos
  function renderRepos() {
    const filtered =
      activeFilter === "all"
        ? repos
        : repos.filter((r) => r.category === activeFilter);

    repoGrid.innerHTML = filtered
      .map(
        (repo) => `
        <a class="repo-card" href="${repo.url}" target="_blank" rel="noopener noreferrer">
          <h4>
            <span>${escapeHtml(repo.title)}</span>
            <span style="color: var(--accent-2); font-size: 13px;">↗</span>
          </h4>
          <p>${escapeHtml(repo.description)}</p>
          <div class="repo-meta">
            <span>${escapeHtml(repo.language)}</span>
            ${repo.stars ? `<span>★ ${repo.stars}</span>` : `<span>GitHub</span>`}
          </div>
        </a>
      `
      )
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.getAttribute("data-filter") || "all";
    renderRepos();
  });

  // Live GitHub public repo sync (merges any new public repos automatically)
  async function syncGitHubRepos() {
    try {
      const res = await fetch(
        `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=20`
      );
      if (!res.ok) return;
      const live = await res.json();
      if (!Array.isArray(live)) return;

      const byName = new Map(FALLBACK_REPOS.map((r) => [r.name.toLowerCase(), r]));
      const merged = [];

      for (const item of live) {
        if (item.fork || SKIP_REPOS.has(item.name)) continue;
        const fallback = byName.get(item.name.toLowerCase());
        const lang = item.language || fallback?.language || "Code";
        const isPython = lang.toLowerCase().includes("python") || fallback?.category === "python";
        merged.push({
          name: item.name,
          title: fallback?.title || item.name.replace(/[-_]+/g, " "),
          description:
            item.description ||
            fallback?.description ||
            "Open-source project on GitHub.",
          language: lang,
          category: isPython ? "python" : "systems",
          url: item.html_url,
          stars: item.stargazers_count || 0,
        });
      }

      if (merged.length) {
        repos = merged;
        renderRepos();
      }
    } catch {
      // Gracefully keep curated fallback repos when offline
    }
  }

  // Scroll Reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Init
  applyLang(currentLang);
  renderRepos();
  syncGitHubRepos();
})();
