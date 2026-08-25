(function () {
  const site = window.SITE;
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("mobileMenu");
  const progress = document.getElementById("scrollProgress");
  const intro = document.getElementById("intro");
  const cursorLight = document.getElementById("cursorLight");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  document.querySelectorAll("[data-tel]").forEach(function (el) {
    el.href = site.phoneTel;
  });
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    const key = el.getAttribute("data-wa");
    el.href = key && site.whatsappTopics[key] ? site.whatsappTopics[key] : site.whatsappUrl;
  });
  document.querySelectorAll("[data-maps]").forEach(function (el) {
    el.href = el.getAttribute("data-maps") === "search" ? site.mapsSearchUrl : site.mapsUrl;
  });

  function runIntro() {
    if (!intro) return;
    const seen = sessionStorage.getItem("af-intro-seen");
    if (reduceMotion || seen) {
      intro.remove();
      document.body.classList.remove("intro-active");
      return;
    }
    document.body.classList.add("intro-active");
    intro.classList.add("is-playing");
    window.setTimeout(function () {
      intro.classList.add("is-done");
      document.body.classList.remove("intro-active");
      sessionStorage.setItem("af-intro-seen", "1");
      window.setTimeout(function () {
        intro.remove();
      }, 280);
    }, 1100);
  }
  runIntro();

  function onScroll() {
    const y = window.scrollY || 0;
    header.classList.toggle("scrolled", y > 12);
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? (y / max) * 100 : 0;
    progress.style.width = pct + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
  }
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenu(false);
  });

  const navLinks = document.querySelectorAll(".nav-desktop a, .mobile-menu nav a");
  const sections = ["home", "about", "products", "location", "contact"]
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  function setActiveNav() {
    let current = "home";
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top - 120 < 0) current = section.id;
    });
    navLinks.forEach(function (link) {
      const href = link.getAttribute("href") || "";
      link.classList.toggle("is-active", href === "#" + current);
    });
  }
  window.addEventListener("scroll", setActiveNav, { passive: true });
  setActiveNav();

  document.querySelectorAll(".look-card").forEach(function (card) {
    card.addEventListener("click", function (event) {
      if (event.target.closest("a")) return;
      if (window.matchMedia("(hover: hover)").matches) return;
      document.querySelectorAll(".look-card.is-open").forEach(function (other) {
        if (other !== card) other.classList.remove("is-open");
      });
      card.classList.toggle("is-open");
    });
  });

  if (!reduceMotion && finePointer && cursorLight) {
    document.addEventListener(
      "pointermove",
      function (event) {
        cursorLight.style.transform =
          "translate(" + event.clientX + "px, " + event.clientY + "px)";
      },
      { passive: true }
    );
    const hero = document.querySelector(".hero");
    if (hero) {
      const layers = hero.querySelectorAll(".hero-aura, .hero-blob, .hero-waves");
      hero.addEventListener("mousemove", function (event) {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        layers.forEach(function (el, index) {
          el.style.translate = x * (index + 1) * 10 + "px " + y * (index + 1) * 8 + "px";
        });
      });
    }
  } else if (cursorLight) {
    cursorLight.hidden = true;
  }

  const reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) {
      el.classList.add("in");
    });
    return;
  }

  requestAnimationFrame(function () {
    reveals.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add("in");
    });
  });

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  reveals.forEach(function (el) {
    observer.observe(el);
  });
})();
