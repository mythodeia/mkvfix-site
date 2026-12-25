(() => {
  const config = window.MKVFIX_CONFIG || {};
  const root = document.documentElement;
  document.querySelectorAll("[data-price]").forEach(node => { node.textContent = config.price; });
  const storageKey = "mkvfix-theme";
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  // Theme: follow the system until the visitor picks one, then remember it.
  const storedTheme = () => {
    try { return localStorage.getItem(storageKey); } catch { return null; }
  };
  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      const next = theme === "dark" ? "light" : "dark";
      button.setAttribute("aria-label", `Switch to ${next} appearance`);
      button.setAttribute("title", `Switch to ${next} appearance`);
    });
  };
  applyTheme(storedTheme() || (systemDark.matches ? "dark" : "light"));
  systemDark.addEventListener("change", (event) => {
    if (!storedTheme()) applyTheme(event.matches ? "dark" : "light");
  });
  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.classList.add("theme-transition");
      applyTheme(next);
      try { localStorage.setItem(storageKey, next); } catch {}
      window.setTimeout(() => root.classList.remove("theme-transition"), 400);
    });
  });

  // Support email, from config.js.
  if (config.supportEmail) {
    document.querySelectorAll("[data-email]").forEach((link) => {
      const subject = link.dataset.emailSubject;
      link.href = `mailto:${config.supportEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
      if (!link.hasAttribute("data-email-keep-label")) link.textContent = config.supportEmail;
    });
  }

  // Mac App Store links, from config.js.
  document.querySelectorAll("[data-app-store]").forEach((link) => {
    const label = link.querySelector("[data-app-store-label]");
    if (config.appStoreLive && config.appStoreURL) {
      link.href = config.appStoreURL;
      link.target = "_blank"; link.rel = "noopener noreferrer";
      link.removeAttribute("aria-disabled");
      if (label) label.textContent = label.dataset.liveLabel || "Download on the Mac App Store";
    } else {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
      if (label) label.textContent = label.dataset.soonLabel || "Coming soon to the Mac App Store";
    }
  });

  document.querySelectorAll("[data-qr-caption]").forEach((node) => {
    node.textContent = config.appStoreLive ? "Scan to see it on the App Store" : "Scan to see it on the App Store at launch";
  });

  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  // Header gains a hairline once the page scrolls.
  const header = document.querySelector(".site-header");
  const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu.
  const menuButton = document.querySelector("[data-menu-toggle]");
  if (menuButton && header) {
    menuButton.addEventListener("click", () => {
      const open = header.classList.toggle("menu-open");
      menuButton.setAttribute("aria-expanded", String(open));
    });
    header.querySelectorAll(".site-nav a").forEach((link) =>
      link.addEventListener("click", () => {
        header.classList.remove("menu-open");
        menuButton.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Reveal sections as they scroll into view.
  const reveal = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("can-reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      // Start a full screen ahead, so even a quick flick finds no blank space.
      { rootMargin: "0px 0px 100% 0px" }
    );
    reveal.forEach((node) => observer.observe(node));
  }

  // Highlight the feature chip for the section in view.
  const chips = document.querySelectorAll(".feature-index a");
  // The current section is the last one whose top has passed a line a third of the way down,
  // so short sections such as Overview count once a chip scrolls them to the top.
  if (chips.length) {
    // On narrow screens the chips are one scrolling row: fade the sides that have more,
    // and keep the current chip in the middle.
    const row = document.querySelector(".feature-index");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateFades = () => {
      const end = row.scrollWidth - row.clientWidth;
      row.classList.toggle("has-before", row.scrollLeft > 4);
      row.classList.toggle("has-after", row.scrollLeft < end - 4);
    };
    const showChip = (chip) => {
      if (row.scrollWidth <= row.clientWidth) return;
      const box = chip?.getBoundingClientRect();
      const left = box
        ? row.scrollLeft + box.left - row.getBoundingClientRect().left - (row.clientWidth - box.width) / 2
        : 0;
      row.scrollTo({ left, behavior: reduceMotion.matches ? "auto" : "smooth" });
    };
    row.addEventListener("scroll", updateFades, { passive: true });
    window.addEventListener("resize", updateFades);
    updateFades();

    const targets = [...chips]
      .map((chip) => ({ chip, section: document.getElementById(chip.getAttribute("href").slice(1)) }))
      .filter((target) => target.section);
    let current = null;
    let queued = false;
    const update = () => {
      queued = false;
      const line = window.innerHeight / 3;
      let next = null;
      targets.forEach((target) => {
        if (target.section.getBoundingClientRect().top <= line) next = target.chip;
      });
      if (next === current) return;
      current?.classList.remove("is-current");
      next?.classList.add("is-current");
      current = next;
      showChip(next);
    };
    const queue = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    update();
  }
})();
