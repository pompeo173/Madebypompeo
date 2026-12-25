"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const revealItems = document.querySelectorAll("[data-reveal]");

  if (revealItems.length > 0 && !reducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const switches = document.querySelectorAll("[data-liquid-switch]");

  switches.forEach((switchBox) => {
    const indicator = switchBox.querySelector(".liquid-indicator");
    const buttons = switchBox.querySelectorAll(".switch-btn");

    const moveIndicator = (targetBtn) => {
      if (!indicator || !targetBtn) return;
      indicator.style.width = `${targetBtn.offsetWidth}px`;
      indicator.style.transform = `translateX(${targetBtn.offsetLeft - 4}px)`;
    };

    const initialActive = switchBox.querySelector(".switch-btn.is-active");
    if (initialActive) {
      moveIndicator(initialActive);
      window.addEventListener("resize", () => moveIndicator(switchBox.querySelector(".switch-btn.is-active")));
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.classList.contains("is-active")) return;

        buttons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });

        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        moveIndicator(btn);

        const targetName = btn.dataset.tabTarget;
        document.querySelectorAll("[data-tab-panel]").forEach((panel) => {
          panel.hidden = panel.dataset.tabPanel !== targetName;
        });
      });
    });
  });

  if (reducedMotion) return;

  const tiltCards = document.querySelectorAll("[data-tilt]");

  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    });
  });

  const magneticItems = document.querySelectorAll("[data-magnetic]");

  magneticItems.forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
      const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.22;

      el.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "translate3d(0px, 0px, 0)";
    });
  });

  const sceneBox = document.querySelector("[data-3d-scene]");
  const scene3d = sceneBox ? sceneBox.querySelector(".scene-3d") : null;

  if (sceneBox && scene3d) {
    sceneBox.addEventListener("mousemove", (e) => {
      const rect = sceneBox.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / rect.width - 0.5;
      const normY = (e.clientY - rect.top) / rect.height - 0.5;

      const rotY = -12 + normX * 24;
      const rotX = 8 - normY * 20;

      scene3d.style.transform = `rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
    });

    sceneBox.addEventListener("mouseleave", () => {
      scene3d.style.transform = "rotateY(-12deg) rotateX(8deg)";
    });
  }
});