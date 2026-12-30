document.addEventListener("DOMContentLoaded", function () {
  // =========================
  // ELEMENTS
  // =========================

  const copyButtons = document.querySelectorAll(".copy-button");

  const searchInput = document.getElementById("searchInput");

  const urlItems = document.querySelectorAll(".url-item");

  const noResults = document.getElementById("noResults");

  const totalLinks = document.getElementById("totalLinks");

  const toast = document.getElementById("copyToast");

  let toastTimer;

  // =========================
  // TOTAL URL COUNT
  // =========================

  function updateTotal() {
    totalLinks.textContent = String(urlItems.length).padStart(2, "0");
  }

  updateTotal();

  // =========================
  // COPY URL
  // =========================

  copyButtons.forEach((button) => {
    button.addEventListener("click", async function () {
      const url = this.dataset.url;

      try {
        await navigator.clipboard.writeText(url);

        showToast();
      } catch (error) {
        // Fallback for unsupported clipboard environments

        const textarea = document.createElement("textarea");

        textarea.value = url;

        textarea.style.position = "fixed";
        textarea.style.opacity = "0";

        document.body.appendChild(textarea);

        textarea.select();

        const success = document.execCommand("copy");

        textarea.remove();

        if (success) {
          showToast();
        } else {
          alert("Unable to copy URL. Please copy it manually.");
        }
      }
    });
  });

  // =========================
  // TOAST NOTIFICATION
  // =========================

  function showToast() {
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2500);
  }

  // =========================
  // LIVE SEARCH
  // =========================

  searchInput.addEventListener("input", function () {
    const searchValue = this.value.toLowerCase().trim();

    let visibleCount = 0;

    urlItems.forEach((item) => {
      const cardText = item.textContent.toLowerCase();

      const isMatch = cardText.includes(searchValue);

      item.classList.toggle("d-none", !isMatch);

      if (isMatch) {
        visibleCount++;
      }
    });

    noResults.classList.toggle("d-none", visibleCount !== 0);
  });

  // =========================
  // SIDEBAR NAVIGATION
  // =========================

  const categoryLinks = document.querySelectorAll(".category-link");

  categoryLinks.forEach((link) => {
    link.addEventListener("click", function (event) {
      const targetId = this.getAttribute("href");

      const targetElement = document.querySelector(targetId);

      if (!targetElement) return;

      event.preventDefault();

      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      categoryLinks.forEach((item) => {
        item.classList.remove("active");
      });

      this.classList.add("active");
    });
  });
});
