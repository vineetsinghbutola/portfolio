(() => {
  "use strict";

  const root = document.documentElement;
  const header = document.getElementById("site-header");
  const nav = document.getElementById("site-nav");
  const menuBtn = document.querySelector(".menu-toggle");
  const themeBtn = document.querySelector(".theme-toggle");
  const themeColor = document.querySelector('meta[name="theme-color"]');

  /* ---- Theme Toggle (persisted per browser) ---- */
  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
      themeBtn.setAttribute("title", theme === "dark" ? "Light mode" : "Dark mode");
    }
    if (themeColor) {
      themeColor.content = theme === "dark" ? "#0D1613" : "#F2F4EF";
    }
  }

  applyTheme(root.dataset.theme === "dark" ? "dark" : "light");

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* Storage unavailable; theme still switches for this session. */
      }
    });
  }

  /* ---- Header scroll elevation ---- */
  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  /* ---- Mobile navigation menu ---- */
  function setMenu(open) {
    if (!header || !menuBtn) return;
    header.dataset.open = String(open);
    menuBtn.setAttribute("aria-expanded", String(open));
    const label = menuBtn.querySelector(".menu-label");
    if (label) label.textContent = open ? "Close" : "Menu";
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => setMenu(header.dataset.open !== "true"));
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("click", (e) => {
      if (
        header.dataset.open === "true" &&
        !header.contains(e.target)
      ) {
        setMenu(false);
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && header.dataset.open === "true") {
        setMenu(false);
        menuBtn.focus();
      }
    });
  }

  /* ---- Scroll spy: highlight exactly one active nav link ---- */
  if (nav) {
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const sections = links
      .map((a) => ({
        link: a,
        el: document.querySelector(a.getAttribute("href"))
      }))
      .filter((item) => item.el);

    function updateActiveNav() {
      const marker = window.scrollY + Math.min(window.innerHeight * 0.32, 260);
      let activeId = "";

      sections.forEach(({ el }) => {
        if (el.offsetTop <= marker) activeId = el.id;
      });

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom && sections.length) {
        activeId = sections[sections.length - 1].el.id;
      }

      sections.forEach(({ link, el }) => {
        if (activeId && el.id === activeId) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    updateActiveNav();
    window.addEventListener("scroll", updateActiveNav, { passive: true });
    window.addEventListener("resize", updateActiveNav, { passive: true });
  }

  /* ---- Subtle scroll reveals ---- */
  const revealItems = [...document.querySelectorAll("[data-reveal]")];
  if (revealItems.length) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      revealItems.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ---- Project category filter ---- */
  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const projectCards = [...document.querySelectorAll(".project-card")];
  const projectsCount = document.getElementById("projects-count");

  function applyFilter(filter) {
    let visible = 0;
    projectCards.forEach((card) => {
      const cats = (card.dataset.category || "").split(/\s+/);
      const show = filter === "all" || cats.includes(filter);
      card.hidden = !show;
      if (show) visible += 1;
    });

    filterButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.filter === filter));
    });

    if (projectsCount) {
      projectsCount.textContent =
        visible === 1 ? "Showing 1 project" : `Showing ${visible} projects`;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.filter || "all"));
  });

  /* ---- Accessible Project Case Study Modal (<dialog>) ---- */
  const modal = document.getElementById("project-modal");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalImage = document.getElementById("modal-image");
  const modalProblem = document.getElementById("modal-problem");
  const modalSolution = document.getElementById("modal-solution");
  const modalFeatures = document.getElementById("modal-features");
  const modalRole = document.getElementById("modal-role");
  const modalTech = document.getElementById("modal-tech");
  const modalNote = document.getElementById("modal-note");
  const modalStatusNote = document.getElementById("modal-status-note");
  const modalRepoLink = document.getElementById("modal-repo-link");
  const modalCloseBtn = document.getElementById("modal-close");
  let lastTrigger = null;

  function openProjectModal(projectId, trigger) {
    const data = window.PORTFOLIO_PROJECTS && window.PORTFOLIO_PROJECTS[projectId];
    if (!modal || !data) return;

    lastTrigger = trigger || document.activeElement;
    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalImage.src = data.image;
    modalImage.alt = data.imageAlt;
    modalProblem.textContent = data.problem;
    modalSolution.textContent = data.solution;
    modalRole.textContent = data.role;
    modalNote.textContent = data.note;
    modalStatusNote.textContent = data.statusNote;

    modalFeatures.replaceChildren(
      ...data.features.map((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        return li;
      })
    );

    modalTech.replaceChildren(
      ...data.tech.map((item) => {
        const span = document.createElement("span");
        span.className = "tag tag-mono";
        span.textContent = item;
        return span;
      })
    );

    if (data.repoUrl) {
      modalRepoLink.href = data.repoUrl;
      modalRepoLink.textContent = data.repoLabel || "View Source on GitHub";
      modalRepoLink.hidden = false;
    } else {
      modalRepoLink.hidden = true;
      modalRepoLink.removeAttribute("href");
    }

    document.body.classList.add("modal-open");
    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
    const scroller = modal.querySelector(".modal-scroll");
    if (scroller) scroller.scrollTop = 0;
  }

  function closeProjectModal() {
    if (!modal) return;
    if (typeof modal.close === "function" && modal.open) {
      modal.close();
    } else {
      modal.removeAttribute("open");
      document.body.classList.remove("modal-open");
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
    }
  }

  document.querySelectorAll("[data-project-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.dataset.projectOpen, btn);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  /* ---- Copy email / phone buttons ---- */
  const copyStatus = document.getElementById("copy-status");
  let copyTimer;

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      const label = btn.dataset.copyLabel || "Value";
      const original = btn.textContent;
      let ok = false;

      try {
        await navigator.clipboard.writeText(value);
        ok = true;
      } catch (e) {
        try {
          const area = document.createElement("textarea");
          area.value = value;
          area.setAttribute("readonly", "");
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          ok = document.execCommand("copy");
          document.body.removeChild(area);
        } catch (fallbackErr) {
          ok = false;
        }
      }

      if (ok) {
        btn.classList.add("is-copied");
        btn.textContent = "Copied";
        if (copyStatus) copyStatus.textContent = `${label} copied to clipboard.`;
      } else if (copyStatus) {
        copyStatus.textContent = `Could not copy automatically. Please copy: ${value}`;
      }

      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        btn.classList.remove("is-copied");
        btn.textContent = original;
        if (copyStatus) copyStatus.textContent = "";
      }, 2800);
    });
  });

  /* ---- Client-side Contact Form (opens pre-filled mailto draft) ---- */
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      const senderEmail = form.elements.email.value.trim();
      const subjectInput = form.elements.subject.value.trim();
      const message = form.elements.message.value.trim();

      if (!name || !senderEmail || !message) {
        if (feedback) {
          feedback.className = "form-feedback is-error";
          feedback.textContent = "Please fill in your name, email, and message.";
        }
        return;
      }

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail);
      if (!emailOk) {
        if (feedback) {
          feedback.className = "form-feedback is-error";
          feedback.textContent = "Please enter a valid email address.";
        }
        return;
      }

      const subject = subjectInput || `Portfolio inquiry from ${name}`;
      const body = `${message}\n\n—\n${name}\n${senderEmail}`;
      const mailto =
        `mailto:vineetsinghbutola@gmail.com` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

      if (feedback) {
        feedback.className = "form-feedback is-success";
        feedback.textContent =
          "Opening your email client with the message pre-filled. You can also copy vineetsinghbutola@gmail.com directly.";
      }
      window.location.href = mailto;
    });
  }

  /* ---- Start contour drawing once painted ---- */
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add("ready")));
})();
