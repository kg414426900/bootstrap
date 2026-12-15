/**
 * PROJECTVERSE — Shared Portfolio Data, Bootstrap UI Helpers, Toast & REST API Client
 */
(function () {
  const LOCAL_PROJECTS_KEY = "pv_projects_store";

  window.KAJAL_PORTFOLIO = {
    fullName: "Kajal Gupta",
    initials: "KG",
    title: "Software Developer & AI/ML Enthusiast",
    degree: "B.Tech in Computer Science and Artificial Intelligence & Machine Learning (CSAIML)",
    academicYear: "Second Year · Third Semester",
    university: "Jaypee University of Engineering and Technology (JUET), Guna, Madhya Pradesh",
    location: "Indore, Madhya Pradesh, India",
    status: "Open to Internship Opportunities",
    email: "kg414426@gmail.com",
    linkedin: "https://www.linkedin.com/in/kajal-gupta-7a48ba375",
    github: "https://github.com/kg414426900",
    aspirations: ["Google", "Microsoft", "Amazon"],
    bio: [
      "I am Kajal Gupta, a B.Tech student specializing in Computer Science and Artificial Intelligence & Machine Learning at Jaypee University of Engineering and Technology (JUET), Guna.",
      "I am passionate about software development, frontend technologies, and artificial intelligence — transforming creative concepts into practical projects.",
      "My long-term goal is to become a skilled software developer and contribute to innovative engineering teams at technology leaders like Google, Microsoft, and Amazon."
    ],
    pillars: [
      {
        title: "Frontend Engineering",
        icon: "bi-window-stack",
        badge: "Bootstrap 5 · React",
        description: "Crafting responsive, accessible, mobile-first web apps with clean component architecture and light/dark theming."
      },
      {
        title: "Software & CS Core",
        icon: "bi-braces-asterisk",
        badge: "C++ · Python · DSA",
        description: "Solving algorithmic challenges with structured data structures, OOP principles, and modular Express.js APIs."
      },
      {
        title: "AI/ML & Robotics",
        icon: "bi-robot",
        badge: "Arduino · AI Foundations",
        description: "Connecting software logic to physical sensors on Arduino hardware while building AI/ML foundations."
      }
    ],
    skills: [
      {
        category: "Frontend Development",
        icon: "bi-code-slash",
        color: "primary",
        proficiency: 90,
        items: [
          { name: "HTML5", note: "Semantic document structure, accessible landmarks, forms, and media." },
          { name: "CSS3 & Bootstrap 5", note: "Modern Grid, Flexbox, responsive UI components, theming, and animations." },
          { name: "JavaScript", note: "Interactive DOM behavior, REST API integration, and modular UI logic." },
          { name: "React.js", note: "Component-based UI thinking and reusable frontend patterns." },
          { name: "Responsive Web Design", note: "Mobile-first layouts engineered to adapt cleanly across viewports." }
        ]
      },
      {
        category: "Programming & CS Core",
        icon: "bi-terminal-fill",
        color: "info",
        proficiency: 82,
        items: [
          { name: "Python", note: "Core scripting, problem-solving, and AI/ML foundational exploration." },
          { name: "C++", note: "Object-oriented programming and data structures implementation." },
          { name: "Data Structures", note: "Arrays, linked structures, trees, and algorithmic efficiency." },
          { name: "OOP", note: "Modular design using classes, encapsulation, and abstraction." },
          { name: "Problem Solving", note: "Breaking down real-world challenges into clear, testable steps." }
        ]
      },
      {
        category: "AI/ML, Database & Tools",
        icon: "bi-cpu-fill",
        color: "success",
        proficiency: 78,
        items: [
          { name: "AI Fundamentals", note: "Core AI concepts, ethical considerations, and practical use cases." },
          { name: "ML Fundamentals", note: "Data-driven modeling principles and foundational ML workflows." },
          { name: "MySQL", note: "Relational tables, queries, and structured data fundamentals." },
          { name: "Git & GitHub", note: "Version control, branching, repositories, and collaborative workflows." },
          { name: "VS Code", note: "Primary development environment for web, Python, and C++." }
        ]
      }
    ],
    journey: [
      {
        period: "2025 – Present",
        title: "B.Tech in Computer Science (CSAIML)",
        org: "JUET, Guna · Second Year, 3rd Semester",
        details: "Focusing on Data Structures, OOP in C++, Python, Web Engineering, and AI/ML fundamentals."
      },
      {
        period: "December 2026",
        title: "AI for Beginners Certification",
        org: "HP LIFE – HP Foundation",
        details: "Completed foundational training covering AI concepts, data importance, and AI ethics."
      },
      {
        period: "November 2026",
        title: "Yuva AI for All",
        org: "NASSCOM / FutureSkills Prime (INDIAai)",
        details: "Participated in national AI literacy initiative under INDIAai & IT-ITeS SSC Nasscom."
      },
      {
        period: "2025 – 2026",
        title: "Arduino Line-Following Robot & Career Catalyst",
        org: "Hands-on Hardware & Web Projects",
        details: "Built and video-documented an autonomous line-following robot car and co-designed the Career Catalyst student portal."
      }
    ],
    faqs: [
      {
        q: "What roles is Kajal Gupta currently looking for?",
        a: "Kajal is open to Frontend Development, Software Engineering (SDE), and AI/ML internship opportunities as well as student hackathons and collaborative engineering teams."
      },
      {
        q: "How does PROJECTVERSE work as a full-stack Bootstrap application?",
        a: "The frontend uses Bootstrap 5.3.3 (Grid, Modals, Carousels, Nav Tabs, Accordions, Offcanvas, Toasts, and light/dark themes) connected to a Node.js + Express.js REST API with JWT authentication and JSON persistence."
      },
      {
        q: "Can visitors submit new projects or send messages?",
        a: "Yes! Visitors can publish projects on the Submit Project page, manage or edit them inside the Dashboard, and send inquiries directly via the Contact page."
      }
    ],
    certificates: [
      {
        id: "yuva-ai",
        title: "Yuva AI for All",
        issuer: "NASSCOM / FutureSkills Prime (INDIAai)",
        date: "07 November 2026",
        image: "images/certificate-yuva-ai.jpg",
        credentialId: "Verified Participation",
        description: "Certificate of Participation issued under INDIAai and IT-ITeS SSC Nasscom (FutureSkills Prime) for completing Yuva AI for All."
      },
      {
        id: "hp-ai",
        title: "AI for Beginners",
        issuer: "HP LIFE – HP Foundation",
        date: "11 December 2026",
        image: "images/certificate-hp-ai.jpg",
        credentialId: "270d88cb-7fc6-44ba-99e1-7dd58d192c04",
        description: "Certificate of Completion covering key AI concepts, applications, the importance of data in AI, and ethical implications."
      }
    ],
    seedProjects: [
      {
        id: "arduino-line-follower",
        title: "Arduino-Based Line-Following Robot Car",
        category: "Robotics & Hardware",
        status: "Hardware & Video Demo",
        author: "Kajal Gupta",
        role: "Project Build & Demonstration",
        featured: true,
        description: "An Arduino-based autonomous robotics project focused on a robotic car engineered for precise line-following functionality and hardware sensor testing.",
        techTags: ["Arduino", "Robotics", "Sensors", "Hardware Testing"],
        highlights: [
          "Designed and tested line-following sensor calibration on test tracks.",
          "Captured multi-angle hardware build photos and live demonstration clips."
        ],
        image: "images/robot-photo-1.jpg",
        gallery: ["images/robot-photo-1.jpg", "images/robot-photo-2.jpg"],
        videos: [
          { title: "Robotics Demo — Clip 1", src: "images/robot-video-1.mp4" },
          { title: "Robotics Demo — Clip 2", src: "images/robot-video-2.mp4" }
        ],
        githubUrl: "https://github.com/kg414426900",
        liveUrl: ""
      },
      {
        id: "career-catalyst",
        title: "Career Catalyst",
        category: "Web & AI/ML",
        status: "Collaborative Student Project",
        author: "Kajal Gupta",
        role: "Frontend Development & Chatbot Design",
        featured: true,
        description: "A collaborative academic-industry collaboration portal concept focused on skills mapping, internship discovery, and placement readiness for students.",
        techTags: ["HTML5", "CSS3", "JavaScript", "UI Design", "Chatbot Concept"],
        highlights: [
          "Collaborated as part of a student engineering team on an academic-industry portal concept.",
          "Built frontend interface layouts and student-facing chatbot guidance elements."
        ],
        image: "images/project-career-catalyst.svg",
        gallery: ["images/project-career-catalyst.svg"],
        videos: [],
        githubUrl: "https://github.com/kg414426900",
        liveUrl: ""
      },
      {
        id: "projectverse-platform",
        title: "PROJECTVERSE Showcase Portal",
        category: "Full Stack Web",
        status: "Live Architecture",
        author: "Kajal Gupta",
        role: "Full-Stack Developer",
        featured: true,
        description: "A modern Bootstrap 5 & Express.js student project hub where developers showcase builds, manage dashboards, and submit innovations.",
        techTags: ["Bootstrap 5", "JavaScript", "Node.js", "Express.js", "REST API"],
        highlights: [
          "Responsive light/dark Bootstrap UI with custom SVG illustrations and live media modal.",
          "Node.js + Express backend with modular routes, controllers, and auth middleware."
        ],
        image: "images/project-projectverse.svg",
        gallery: ["images/project-projectverse.svg"],
        videos: [],
        githubUrl: "https://github.com/kg414426900",
        liveUrl: "index.html"
      }
    ]
  };

  function getApiBase() {
    return window.PVAuth ? window.PVAuth.API_BASE : "/api";
  }

  function getProjectCover(project) {
    return (project && project.image && project.image.trim()) || "images/project-default.svg";
  }

  function getLocalProjects() {
    try {
      const raw = localStorage.getItem(LOCAL_PROJECTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    const seeded = [...window.KAJAL_PORTFOLIO.seedProjects];
    try {
      localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(seeded));
    } catch (_) {}
    return seeded;
  }

  function saveLocalProjects(list) {
    try {
      localStorage.setItem(LOCAL_PROJECTS_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  async function fetchProjects() {
    try {
      const res = await fetch(`${getApiBase()}/projects`);
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      if (Array.isArray(data.projects) && data.projects.length > 0) {
        saveLocalProjects(data.projects);
        return data.projects;
      }
    } catch (_) {}
    return getLocalProjects();
  }

  async function createProject(projectPayload) {
    const token = window.PVAuth ? window.PVAuth.getToken() : "";
    try {
      const res = await fetch(`${getApiBase()}/projects`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify(projectPayload)
      });
      const data = await res.json();
      if (res.ok && data.project) {
        const existing = getLocalProjects();
        saveLocalProjects([data.project, ...existing]);
        return { ok: true, project: data.project, mode: "server" };
      }
      return { ok: false, message: data.message || "Failed to submit project." };
    } catch (_) {
      const newProj = {
        id: `proj-${Date.now()}`,
        ...projectPayload,
        createdAt: new Date().toISOString()
      };
      const existing = getLocalProjects();
      saveLocalProjects([newProj, ...existing]);
      return { ok: true, project: newProj, mode: "local" };
    }
  }

  async function updateProject(id, payload) {
    const token = window.PVAuth ? window.PVAuth.getToken() : "";
    try {
      const res = await fetch(`${getApiBase()}/projects/${encodeURIComponent(id)}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data.project) {
        const updated = getLocalProjects().map((p) => (p.id === id ? data.project : p));
        saveLocalProjects(updated);
        return { ok: true, project: data.project };
      }
      return { ok: false, message: data.message || "Could not update project." };
    } catch (_) {
      const updatedList = getLocalProjects().map((p) => (p.id === id ? { ...p, ...payload } : p));
      saveLocalProjects(updatedList);
      return { ok: true, project: updatedList.find((p) => p.id === id) };
    }
  }

  async function deleteProject(id) {
    const token = window.PVAuth ? window.PVAuth.getToken() : "";
    try {
      const res = await fetch(`${getApiBase()}/projects/${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      if (res.ok) {
        const updated = getLocalProjects().filter((p) => p.id !== id);
        saveLocalProjects(updated);
        return { ok: true };
      }
    } catch (_) {}
    const updated = getLocalProjects().filter((p) => p.id !== id);
    saveLocalProjects(updated);
    return { ok: true };
  }

  async function fetchMessages() {
    const token = window.PVAuth ? window.PVAuth.getToken() : "";
    if (!token) return { ok: false, messages: [] };
    try {
      const res = await fetch(`${getApiBase()}/contact`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) return { ok: false, messages: [] };
      const data = await res.json();
      return { ok: true, messages: data.messages || [] };
    } catch (_) {
      return { ok: false, messages: [] };
    }
  }

  async function deleteMessage(id) {
    const token = window.PVAuth ? window.PVAuth.getToken() : "";
    if (!token) return { ok: false };
    try {
      const res = await fetch(`${getApiBase()}/contact/${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      return { ok: res.ok };
    } catch (_) {
      return { ok: false };
    }
  }

  // Sleek Midnight Blue, Electric Purple & Cyan SVG Assistant ("VerseBot")
  function getMascotSVG(className = "pv-mascot-inline") {
    return `
      <svg class="${className} pv-cartoon-float" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="pvBotGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#3b82f6" />
            <stop offset="52%" stop-color="#8b5cf6" />
            <stop offset="100%" stop-color="#22d3ee" />
          </linearGradient>
          <linearGradient id="pvBotAccent" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#8b5cf6" />
            <stop offset="100%" stop-color="#22d3ee" />
          </linearGradient>
        </defs>
        <ellipse cx="60" cy="108" rx="28" ry="5" fill="#22d3ee" opacity="0.22" />
        <line x1="60" y1="22" x2="60" y2="11" stroke="url(#pvBotGrad)" stroke-width="3.5" stroke-linecap="round" />
        <circle class="mascot-antenna" cx="60" cy="9" r="4.5" fill="#22d3ee" />
        <g class="mascot-wave">
          <path d="M28 66 C16 62, 13 48, 18 40" stroke="url(#pvBotGrad)" stroke-width="7" stroke-linecap="round" />
          <circle cx="18" cy="39" r="4.5" fill="#f8fafc" stroke="#8b5cf6" stroke-width="2" />
        </g>
        <path d="M92 66 C103 70, 104 82, 99 88" stroke="url(#pvBotGrad)" stroke-width="7" stroke-linecap="round" />
        <circle cx="99" cy="89" r="4.5" fill="#f8fafc" stroke="#22d3ee" stroke-width="2" />
        <rect x="28" y="22" width="64" height="44" rx="16" fill="#0d152e" stroke="url(#pvBotGrad)" stroke-width="3" />
        <rect x="35" y="30" width="50" height="24" rx="10" fill="#050917" />
        <g class="mascot-eyes">
          <circle cx="48" cy="41" r="4" fill="#22d3ee" />
          <circle cx="72" cy="41" r="4" fill="#a855f7" />
          <circle cx="49" cy="39.5" r="1.3" fill="#ffffff" />
          <circle cx="73" cy="39.5" r="1.3" fill="#ffffff" />
        </g>
        <path d="M53 48 Q60 53 67 48" stroke="#22d3ee" stroke-width="2.2" stroke-linecap="round" fill="none" />
        <rect x="33" y="68" width="54" height="32" rx="12" fill="#0d152e" stroke="url(#pvBotGrad)" stroke-width="3" />
        <circle cx="60" cy="84" r="8" fill="url(#pvBotAccent)" opacity="0.25" />
        <circle cx="60" cy="84" r="4" fill="url(#pvBotAccent)" />
      </svg>
    `;
  }

  function initScrollEffects() {
    const progressBar = document.getElementById("scrollProgressBar");
    const navbar = document.querySelector(".pv-navbar");

    function onScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar && docHeight > 0) {
        progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
      }
      if (navbar) {
        navbar.classList.toggle("is-scrolled", scrollTop > 16);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const revealEls = document.querySelectorAll(".reveal-on-scroll");
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      revealEls.forEach((el) => obs.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  function initCounters() {
    const counters = document.querySelectorAll("[data-count-to]");
    if (!counters.length) return;

    const animate = (el) => {
      const target = Number(el.getAttribute("data-count-to")) || 0;
      const suffix = el.getAttribute("data-count-suffix") || "";
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 24));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = `${target}${suffix}`;
          clearInterval(timer);
        } else {
          el.textContent = `${current}${suffix}`;
        }
      }, 26);
    };

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animate(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      counters.forEach((c) => obs.observe(c));
    } else {
      counters.forEach(animate);
    }
  }

  function initCornerMascot() {
    if (document.getElementById("pvCornerBot")) return;
    const tips = [
      "Hi! I'm VerseBot — welcome to Kajal Gupta's PROJECTVERSE!",
      "Kajal is pursuing B.Tech CSAIML at JUET, Guna & open to internships!",
      "Click any project card to inspect details, hardware photos, or demo videos.",
      "Want to add or edit a build? Check Submit Project or your Dashboard!"
    ];
    let tipIdx = 0;

    const widget = document.createElement("div");
    widget.id = "pvCornerBot";
    widget.className = "pv-corner-bot";
    widget.innerHTML = `
      <div class="pv-bot-bubble is-hidden" id="pvBotBubble" role="status" aria-live="polite">
        <div class="d-flex justify-content-between align-items-start gap-2">
          <span id="pvBotText">${tips[0]}</span>
          <button type="button" class="btn-close btn-sm" id="pvBotClose" aria-label="Close assistant tip" style="font-size:0.65rem;"></button>
        </div>
      </div>
      <button type="button" class="pv-bot-trigger" id="pvBotTrigger" aria-label="Toggle VerseBot guide">
        ${getMascotSVG("w-100 h-100")}
      </button>
    `;
    document.body.appendChild(widget);

    const bubble = document.getElementById("pvBotBubble");
    const textEl = document.getElementById("pvBotText");
    const trigger = document.getElementById("pvBotTrigger");
    const closeBtn = document.getElementById("pvBotClose");

    trigger.addEventListener("click", () => {
      if (bubble.classList.contains("is-hidden")) {
        bubble.classList.remove("is-hidden");
      } else {
        tipIdx = (tipIdx + 1) % tips.length;
        textEl.textContent = tips[tipIdx];
      }
    });

    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      bubble.classList.add("is-hidden");
    });
  }

  function showToast(message, variant = "primary") {
    if (typeof bootstrap === "undefined") return;
    let container = document.getElementById("pvToastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "pvToastContainer";
      container.className = "toast-container position-fixed top-0 end-0 p-3 mt-5";
      container.style.zIndex = "1090";
      document.body.appendChild(container);
    }

    const toastEl = document.createElement("div");
    toastEl.className = `toast align-items-center text-bg-${variant} border-0 rounded-3 shadow`;
    toastEl.setAttribute("role", "alert");
    toastEl.innerHTML = `
      <div class="d-flex">
        <div class="toast-body fw-medium">${escapeHtml(message)}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    `;
    container.appendChild(toastEl);
    const instance = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3200 });
    instance.show();
    toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
  }

  function openMediaModal({ title, subtitle, htmlBody }) {
    const modalEl = document.getElementById("pvMediaModal");
    if (!modalEl || typeof bootstrap === "undefined") return;
    document.getElementById("pvMediaModalTitle").textContent = title || "Preview";
    const subEl = document.getElementById("pvMediaModalSubtitle");
    if (subEl) subEl.textContent = subtitle || "";
    document.getElementById("pvMediaModalBody").innerHTML = htmlBody;
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
  }

  function openProjectModal(proj) {
    if (!proj) return;
    const cover = getProjectCover(proj);
    const gallery = Array.isArray(proj.gallery) && proj.gallery.length ? proj.gallery : [cover];
    const galleryHtml = `
      <div class="row g-2 mb-3">
        ${gallery
          .map(
            (g) =>
              `<div class="${gallery.length === 1 ? "col-12" : "col-md-6"}">
                <img src="${escapeHtml(g)}" class="img-fluid rounded-3 w-100 object-fit-cover" style="max-height:260px;" alt="${escapeHtml(proj.title)}">
              </div>`
          )
          .join("")}
      </div>`;

    const videosHtml = (proj.videos || []).length
      ? `<div class="row g-3 mb-3">
          ${proj.videos
            .map(
              (v) => `
              <div class="col-md-6">
                <div class="border rounded-3 p-2 bg-body-tertiary">
                  <video src="${escapeHtml(v.src)}" controls muted playsinline class="w-100 rounded-2" style="max-height:240px;"></video>
                  <small class="d-block mt-1 fw-semibold">${escapeHtml(v.title)}</small>
                </div>
              </div>`
            )
            .join("")}
        </div>`
      : "";

    const highlightsHtml = (proj.highlights || []).length
      ? `<h6 class="fw-bold mb-2">Key Highlights</h6>
         <ul class="small mb-3">${proj.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>`
      : "";

    const linksHtml = `
      <div class="d-flex flex-wrap gap-2 mt-3 pt-3 border-top">
        ${proj.githubUrl ? `<a href="${escapeHtml(proj.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-secondary btn-sm rounded-pill px-3"><i class="bi bi-github me-1"></i>View Repository</a>` : ""}
        ${proj.liveUrl ? `<a href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-pv-gradient btn-sm rounded-pill px-3"><i class="bi bi-box-arrow-up-right me-1"></i>Open Live Demo</a>` : ""}
      </div>`;

    openMediaModal({
      title: proj.title,
      subtitle: `${proj.category || "Project"} · By ${proj.author || "Kajal Gupta"} (${proj.role || "Developer"})`,
      htmlBody: `
        <p class="text-body-secondary">${escapeHtml(proj.description)}</p>
        ${highlightsHtml}
        ${galleryHtml}
        ${videosHtml}
        <div class="d-flex flex-wrap gap-2">
          ${(proj.techTags || []).map((t) => `<span class="pv-code-pill">${escapeHtml(t)}</span>`).join("")}
        </div>
        ${linksHtml}
      `
    });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function initTypewriter() {
    const els = document.querySelectorAll("[data-typewriter]");
    if (!els.length) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    els.forEach((el) => {
      let words = [];
      try {
        words = JSON.parse(el.getAttribute("data-typewriter") || "[]");
      } catch (_) {}
      if (!words.length) return;

      let wordIdx = 0;
      let charIdx = words[0].length;
      let deleting = false;

      const tick = () => {
        const current = words[wordIdx];
        if (deleting) {
          charIdx--;
          el.textContent = current.slice(0, charIdx);
          if (charIdx <= 0) {
            deleting = false;
            wordIdx = (wordIdx + 1) % words.length;
            setTimeout(tick, 320);
            return;
          }
          setTimeout(tick, 42);
        } else {
          charIdx++;
          el.textContent = current.slice(0, charIdx);
          if (charIdx >= current.length) {
            deleting = true;
            setTimeout(tick, 1900);
            return;
          }
          setTimeout(tick, 68);
        }
      };

      setTimeout(() => {
        deleting = true;
        tick();
      }, 1700);
    });
  }

  function initCardTilt() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) return;

    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".pv-card");
      document.querySelectorAll(".pv-card.is-tilting").forEach((c) => {
        if (c !== card) {
          c.classList.remove("is-tilting");
          c.style.transform = "";
        }
      });
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.classList.add("is-tilting");
      card.style.transform = `perspective(900px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-6px)`;
    });

    document.addEventListener("mouseleave", () => {
      document.querySelectorAll(".pv-card.is-tilting").forEach((c) => {
        c.classList.remove("is-tilting");
        c.style.transform = "";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initScrollEffects();
    initCounters();
    initCornerMascot();
    initTypewriter();
    initCardTilt();

    document.querySelectorAll("[data-mascot-slot]").forEach((slot) => {
      const size = slot.getAttribute("data-mascot-size") === "sm" ? "pv-mascot-sm" : "pv-mascot-inline";
      slot.innerHTML = getMascotSVG(size);
    });
  });

  window.PVApp = {
    fetchProjects,
    createProject,
    updateProject,
    deleteProject,
    fetchMessages,
    deleteMessage,
    getProjectCover,
    openMediaModal,
    openProjectModal,
    showToast,
    escapeHtml,
    getMascotSVG
  };
})();
