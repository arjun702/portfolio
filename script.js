const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear().toString();
}

// Theme toggle -------------------------------------------------------
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("theme-alt");
    localStorage.setItem(
      "arjun-theme",
      document.body.classList.contains("theme-alt") ? "alt" : "default"
    );
  });

  const savedTheme = localStorage.getItem("arjun-theme");
  if (savedTheme === "alt") {
    document.body.classList.add("theme-alt");
  }
}

// Projects -----------------------------------------------------------
const projects = [
  {
    id: "001",
    name: "Self-Healing Data Reliability Agent",
    repo: "Self-healing-data-reliability-RAG",
    description:
      "Agentic RAG pipeline that diagnoses Spark/Kafka failures, retrieves runbooks and post‑mortems, and proposes code fixes in a ReAct loop.",
    tags: ["Python", "RAG", "LangChain", "Kafka", "Spark"],
  },
  {
    id: "002",
    name: "Insurance Claims LLM Summarizer",
    repo: "claims-llm-summarization",
    description:
      "LLM-powered summarization layer that condenses long-form claim notes into structured, reviewer-friendly narratives with guardrails.",
    tags: ["LLMs", "Prompting", "RAG", "Python"],
  },
  {
    id: "003",
    name: "Hate Speech Detection Web App",
    repo: "HateSpeech-web-app",
    description:
      "Flask web app that surfaces tweets by keyword and classifies them for hate speech in real time with a trained NLP pipeline.",
    tags: ["Flask", "NLP", "scikit-learn", "HTML"],
  },
  {
    id: "004",
    name: "Twitter Hate Speech Classifier",
    repo: "NLP-hate-speech",
    description:
      "End-to-end notebook project for building, evaluating, and interpreting hate speech classifiers with traditional ML.",
    tags: ["Python", "NLP", "Pandas"],
  },
  {
    id: "005",
    name: "Yelp Review Sentiment Analysis",
    repo: "NLP-yelp-review",
    description:
      "Explores text preprocessing, feature engineering, and classic ML models for predicting Yelp review sentiment.",
    tags: ["Python", "NLP", "EDA"],
  },
  {
    id: "006",
    name: "VR Gameplay Prototype",
    repo: "Team14",
    description:
      "Unity-based VR project experimenting with immersive gameplay and interaction patterns.",
    tags: ["C#", "Unity", "VR"],
  },
];

const projectsGrid = document.getElementById("projectsGrid");

if (projectsGrid) {
  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";

    const inner = document.createElement("div");
    inner.className = "project-card__inner";

    inner.innerHTML = `
      <div class="project-card__label">PROJECT ${project.id}</div>
      <h3 class="project-card__title">${project.name}</h3>
      <p class="project-card__desc">${project.description}</p>
      <div class="project-card__meta">
        <div class="project-card__tags">
          ${project.tags.map((t) => `<span>${t}</span>`).join("")}
        </div>
        <a
          href="https://github.com/arjun702/${project.repo}"
          class="project-card__link"
          target="_blank"
          rel="noreferrer"
        >
          Repo ↗
        </a>
      </div>
    `;

    card.appendChild(inner);
    projectsGrid.appendChild(card);
  });
}

// Last commit label (static hint; could later be wired to GitHub API)
const lastCommitLabel = document.getElementById("lastCommitLabel");
if (lastCommitLabel) {
  lastCommitLabel.textContent = "Self-healing-data-reliability-RAG";
}

// Scroll reveal + nav highlighting -----------------------------------
const revealElements = document.querySelectorAll(".reveal, .section");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--visible");
        }
      });
    },
    {
      threshold: 0.12,
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav__link[href^='#']");

function onScroll() {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const offsetTop = rect.top + scrollY - 80;
    const offsetBottom = offsetTop + rect.height;
    const id = section.getAttribute("id");

    if (scrollY >= offsetTop && scrollY < offsetBottom && id) {
      navLinks.forEach((link) => {
        link.classList.toggle(
          "nav__link--active",
          link.getAttribute("href") === `#${id}`
        );
      });
    }
  });
}

window.addEventListener("scroll", onScroll);
onScroll();

