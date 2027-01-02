const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menu" : "Fechar menu");
    siteNav.classList.toggle("is-open", !isExpanded);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menu");
      siteNav.classList.remove("is-open");
    });
  });
}

const year = document.querySelector("#current-year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const differentialButtons = document.querySelectorAll("[data-differential-select]");

differentialButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const isSelected = button.getAttribute("aria-pressed") === "true";

    differentialButtons.forEach((option) => {
      option.setAttribute("aria-pressed", "false");
      option.closest("tr").classList.remove("is-selected");
    });

    if (!isSelected) {
      button.setAttribute("aria-pressed", "true");
      button.closest("tr").classList.add("is-selected");
    }
  });
});

const processGrids = document.querySelectorAll(".process-grid");

if (window.matchMedia("(hover: hover)").matches) {
  processGrids.forEach((grid) => {
    const steps = Array.from(grid.querySelectorAll(".process-step"));

    grid.addEventListener("pointerover", (event) => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const step = event.target.closest(".process-step");
      const index = steps.indexOf(step);
      if (index < 0) {
        return;
      }

      const progress = steps.length > 1 ? index / (steps.length - 1) : 1;
      grid.style.setProperty("--timeline-progress", String(progress));
    });

    grid.addEventListener("pointerleave", () => {
      grid.style.setProperty("--timeline-progress", "1");
    });
  });
}

// No celular, as etapas da linha do tempo se conectam conforme a rolagem da tela.
const timelineOnMobile = window.matchMedia("(max-width: 650px)");
const timelineReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (processGrids.length > 0) {
  let updateQueued = false;

  const updateTimelines = () => {
    updateQueued = false;
    const isActive = timelineOnMobile.matches && !timelineReducedMotion.matches;
    const trigger = window.innerHeight * 0.7;

    processGrids.forEach((grid) => {
      const steps = Array.from(grid.querySelectorAll(".process-step"));
      const tops = steps.map((step) => step.getBoundingClientRect().top);
      grid.classList.toggle("is-scroll-linked", isActive);

      steps.forEach((step, index) => {
        if (!isActive) {
          step.style.removeProperty("--connect");
          step.classList.remove("is-reached");
          return;
        }

        const distance = index < steps.length - 1 ? tops[index + 1] - tops[index] : 1;
        const progress = Math.min(Math.max((trigger - tops[index]) / distance, 0), 1);
        step.style.setProperty("--connect", progress.toFixed(3));
        step.classList.toggle("is-reached", trigger >= tops[index]);
      });
    });
  };

  const queueTimelineUpdate = () => {
    if (!updateQueued) {
      updateQueued = true;
      window.requestAnimationFrame(updateTimelines);
    }
  };

  window.addEventListener("scroll", queueTimelineUpdate, { passive: true });
  window.addEventListener("resize", queueTimelineUpdate);
  timelineReducedMotion.addEventListener("change", queueTimelineUpdate);
  updateTimelines();
}

const revealTargets = document.querySelectorAll("main > section, main > section article");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion && revealTargets.length > 0) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );
  let articleParent = null;
  let articleIndex = 0;

  document.documentElement.classList.add("has-scroll-reveal");

  revealTargets.forEach((target) => {
    target.classList.add("scroll-reveal");

    if (target.matches("article")) {
      if (target.parentElement !== articleParent) {
        articleParent = target.parentElement;
        articleIndex = 0;
      }

      target.style.setProperty("--reveal-delay", `${Math.min(articleIndex, 3) * 80}ms`);
      articleIndex += 1;
    } else {
      articleParent = null;
      articleIndex = 0;
    }

    revealObserver.observe(target);
  });
}
