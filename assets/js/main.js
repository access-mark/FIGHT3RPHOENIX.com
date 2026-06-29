
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = "2026";
  });

  const emberField = document.querySelector(".ember-field");
  if (emberField) {
    for (let i = 0; i < 46; i += 1) {
      const ember = document.createElement("span");
      ember.style.left = `${Math.random() * 100}%`;
      ember.style.animationDuration = `${8 + Math.random() * 12}s`;
      ember.style.animationDelay = `${Math.random() * 10}s`;
      ember.style.opacity = `${0.15 + Math.random() * 0.45}`;
      ember.style.width = `${2 + Math.random() * 4}px`;
      ember.style.height = ember.style.width;
      emberField.appendChild(ember);
    }
  }

  const revealNodes = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealNodes.forEach((node) => observer.observe(node));

  const detail = document.querySelector("[data-node-detail]");
  document.querySelectorAll("[data-node]").forEach((node) => {
    node.addEventListener("mouseenter", () => {
      if (!detail) return;
      detail.innerHTML = `<strong>${node.textContent}</strong><span>${node.dataset.node}</span>`;
    });
    node.addEventListener("focus", () => {
      if (!detail) return;
      detail.innerHTML = `<strong>${node.textContent}</strong><span>${node.dataset.node}</span>`;
    });
  });

  const title = document.querySelector("[data-profile-title]");
  const copy = document.querySelector("[data-profile-copy]");
  document.querySelectorAll(".choice").forEach((choice) => {
    choice.addEventListener("click", () => {
      document.querySelectorAll(".choice").forEach((item) => item.classList.remove("active"));
      choice.classList.add("active");
      if (title) title.textContent = choice.dataset.profile || choice.textContent;
      if (copy) copy.textContent = choice.dataset.outcome || "";
    });
  });

  const form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = document.querySelector("[data-form-message]");
      if (message) {
        message.textContent = "Build request captured. We'll respond shortly.";
      }
      form.reset();
    });
  }
});



// V5 Portfolio asset navigation polish
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = "2026";
  });

  const assetLinks = document.querySelectorAll(".asset-nav a");
  const assetSections = [...document.querySelectorAll(".asset-reveal[id]")];

  if (assetLinks.length && assetSections.length) {
    const setActiveAsset = () => {
      let current = assetSections[0]?.id;
      assetSections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 220) current = section.id;
      });

      assetLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${current}`;
        link.style.borderColor = isActive ? "rgba(255,106,0,.62)" : "";
        link.style.color = isActive ? "var(--text)" : "";
        link.style.background = isActive ? "rgba(255,106,0,.12)" : "";
      });
    };

    window.addEventListener("scroll", setActiveAsset, { passive: true });
    setActiveAsset();
  }
});



// V6 Contact build selector
document.addEventListener("DOMContentLoaded", () => {
  const buildTiles = document.querySelectorAll(".build-tile");
  const buildOutput = document.querySelector("[data-build-output]");

  buildTiles.forEach((tile) => {
    tile.addEventListener("click", () => {
      buildTiles.forEach((item) => item.classList.remove("active"));
      tile.classList.add("active");
      if (buildOutput) buildOutput.value = tile.dataset.build || tile.textContent.trim();
    });
  });
});



// V6.1 active navigation state
document.addEventListener("DOMContentLoaded", () => {
  const path = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = (link.getAttribute("href") || "").toLowerCase();
    if (!href) return;
    const normalized = href.split("#")[0];
    if (normalized === path || (path === "" && normalized === "index.html")) {
      link.classList.add("is-active");
    }
    if (path === "solutions.html" && normalized === "solutions.html") {
      link.classList.add("is-active");
    }
  });
});



// V6.3 layered ember atmosphere
document.addEventListener("DOMContentLoaded", () => {
  const emberField = document.querySelector(".ember-field");
  if (!emberField) return;

  // Clear older generated embers if any scripts already inserted them.
  emberField.innerHTML = "";

  const isMobile = window.matchMedia("(max-width: 700px)").matches;
  const isTablet = window.matchMedia("(max-width: 1024px)").matches;
  const total = isMobile ? 26 : (isTablet ? 52 : 88);

  for (let i = 0; i < total; i += 1) {
    const ember = document.createElement("span");
    const isAsh = i % 4 === 0;
    const isSpark = !isMobile && i % 29 === 0;

    if (isAsh) ember.classList.add("ash");
    if (isSpark) ember.classList.add("spark");

    const size = isAsh ? (1 + Math.random() * 2.2) : (2 + Math.random() * 5.5);
    ember.style.left = `${Math.random() * 100}%`;
    ember.style.width = `${size}px`;
    ember.style.height = `${size}px`;
    ember.style.animationDuration = `${isSpark ? 16 + Math.random() * 11 : 10 + Math.random() * 18}s`;
    ember.style.animationDelay = `${Math.random() * 18}s`;
    ember.style.setProperty("--ember-sway", `${-45 + Math.random() * 90}px`);
    ember.style.setProperty("--ember-opacity", `${isAsh ? 0.10 + Math.random() * 0.14 : 0.22 + Math.random() * 0.38}`);
    emberField.appendChild(ember);
  }
});
