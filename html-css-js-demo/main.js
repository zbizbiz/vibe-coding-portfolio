document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("nav");
  const themeToggle = document.getElementById("themeToggle");
  const searchBtn = document.getElementById("searchBtn");
  const searchBar = document.getElementById("searchBar");
  const searchClose = document.getElementById("searchClose");
  const searchInput = document.getElementById("searchInput");
  const header = document.getElementById("header");
  const dropdownItems = document.querySelectorAll(".nav__item--dropdown");

  /* Mobile menu */
  hamburger?.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    nav.classList.toggle("open");
    document.body.style.overflow = nav.classList.contains("open") ? "hidden" : "";
  });

  /* Close mobile menu on link click */
  nav?.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", (e) => {
      const parent = link.closest(".nav__item--dropdown");
      if (parent && window.innerWidth <= 768) {
        e.preventDefault();
        parent.classList.toggle("open");
        return;
      }
      closeMobileMenu();
    });
  });

  nav?.querySelectorAll(".dropdown a").forEach((link) => {
    link.addEventListener("click", () => closeMobileMenu());
  });

  function closeMobileMenu() {
    hamburger?.classList.remove("active");
    nav?.classList.remove("open");
    document.body.style.overflow = "";
    dropdownItems.forEach((item) => item.classList.remove("open"));
  }

  /* Dropdown (mobile tap / desktop hover via CSS) */
  dropdownItems.forEach((item) => {
    const trigger = item.querySelector(".nav__link");
    trigger?.addEventListener("click", (e) => {
      if (window.innerWidth > 768) return;
      e.preventDefault();
      dropdownItems.forEach((other) => {
        if (other !== item) other.classList.remove("open");
      });
      item.classList.toggle("open");
    });
  });

  /* Theme toggle */
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    updateThemeIcon(true);
  }

  themeToggle?.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    updateThemeIcon(isDark);
  });

  function updateThemeIcon(isDark) {
    const icon = themeToggle?.querySelector("i");
    if (!icon) return;
    icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }

  /* Search */
  searchBtn?.addEventListener("click", () => {
    searchBar.classList.add("open");
    searchInput?.focus();
  });

  searchClose?.addEventListener("click", () => {
    searchBar.classList.remove("open");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      searchBar?.classList.remove("open");
      closeMobileMenu();
    }
  });

  /* Header shadow on scroll */
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.style.boxShadow = "0 2px 20px rgba(0,0,0,0.25)";
    } else {
      header.style.boxShadow = "none";
    }
  });

  /* Active nav link on scroll */
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY + 100;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      const link = document.querySelector(`.nav__link[href="#${id}"]`);
      if (!link) return;
      if (scrollY >= top && scrollY < top + height) {
        document.querySelectorAll(".nav__link").forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
      }
    });
  });

  /* Stats counter animation */
  const stats = document.querySelectorAll(".stat__number");
  let counted = false;

  function animateCount(el) {
    const target = +el.dataset.target;
    const duration = 1600;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }

    requestAnimationFrame(tick);
  }

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !counted) {
          counted = true;
          stats.forEach(animateCount);
        }
      });
    },
    { threshold: 0.4 }
  );

  const statsSection = document.querySelector(".stats");
  if (statsSection) statsObserver.observe(statsSection);

  /* Resize: reset mobile menu on desktop */
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMobileMenu();
  });
});
