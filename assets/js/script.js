document.addEventListener("DOMContentLoaded", function () {
  // ========== 1. Initialize AOS ==========
  if (window.AOS) {
    AOS.init({
      duration: 900,
      offset: 100,
      easing: "ease-in-out",
      once: true,
    });
  }

  // ========== 2. Navbar Scroll Effect & Active Link ==========
  const navbar = document.querySelector(".navbar");
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  function handleScroll() {
    const scrollY = window.scrollY;

    // Navbar scrolled state
    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 50);
    }

    // Active nav link highlight
    let current = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 200;
      if (scrollY >= top) {
        current = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${current}`,
      );
    });
  }

  window.addEventListener("scroll", handleScroll);
  handleScroll();

  // ========== 3. Smooth Scrolling & Mobile Navbar Auto-Close ==========
  const navbarToggler = document.querySelector(".navbar-toggler");
  const navbarCollapse = document.querySelector("#navbarNav");

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });

        // Close mobile menu after clicking a link
        if (
          navbarToggler &&
          navbarCollapse &&
          navbarCollapse.classList.contains("show")
        ) {
          navbarToggler.click();
        }
      }
    });
  });

  // ========== 4. Dark / Light Mode Toggle ==========
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = themeToggle ? themeToggle.querySelector("i") : null;

  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    if (themeIcon) {
      themeIcon.classList.replace("fa-moon", "fa-sun");
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const isDark = document.body.classList.toggle("dark-mode");
      localStorage.setItem("theme", isDark ? "dark" : "light");

      if (themeIcon) {
        themeIcon.classList.toggle("fa-moon", !isDark);
        themeIcon.classList.toggle("fa-sun", isDark);
      }
    });
  }

  // ========== 5. Stats Counter Animation ==========
  let countersStarted = false;

  function startCounters() {
    if (countersStarted) return;
    countersStarted = true;

    document.querySelectorAll(".stat-number").forEach((el) => {
      const raw = el.dataset.target || el.textContent.replace("+", "").trim();
      const target = parseInt(raw, 10) || 0;
      let current = 0;
      const step = Math.max(1, Math.round(target / 30));

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = `${target}+`;
          clearInterval(timer);
        } else {
          el.textContent = `${current}+`;
        }
      }, 30);
    });
  }

  const aboutSection = document.getElementById("about");
  if (aboutSection && window.IntersectionObserver) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startCounters();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 },
    );
    observer.observe(aboutSection);
  }

  // ========== 6. FancyBox Gallery & PDF Viewer ==========
  if (window.jQuery && jQuery.fancybox) {
    $("[data-fancybox]").fancybox({
      buttons: [
        "slideShow",
        "fullScreen",
        "share",
        "download",
        "zoom",
        "close",
      ],
      protect: true,
    });
  }

  // ========== 7. Lazy Load Portfolio Images ==========
  document.querySelectorAll("#portfolio img").forEach((img) => {
    img.setAttribute("loading", "lazy");
  });
});
