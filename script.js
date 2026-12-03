/* Mustafa Alsaegh — Lightweight Portfolio Interactions (zero external dependencies) */
(function () {
  "use strict";

  // Footer copyright year
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme toggle (light / dark)
  var root = document.documentElement;
  var themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("ma-theme", next);
      } catch (e) {}
    });
  }

  // Mobile navigation drawer
  var menuToggle = document.getElementById("menuToggle");
  var siteNav = document.getElementById("siteNav");
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active nav highlighting on scroll
  var navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  var sections = navLinks
    .map(function (a) {
      return document.querySelector(a.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var targetHref = "#" + entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === targetHref);
          });
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  // Project category filtering
  var filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  var projectCards = Array.from(document.querySelectorAll("#projectsGrid .project-card"));

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      projectCards.forEach(function (card) {
        var categories = (card.getAttribute("data-category") || "").split(/\s+/);
        var visible = filter === "all" || categories.indexOf(filter) !== -1;
        card.classList.toggle("hidden", !visible);
      });
    });
  });

  // Résumé modal controls (lazy-mounted PDF iframe for fast load & clean GPU teardown)
  var modal = document.getElementById("resumeModal");
  var closeResume = document.getElementById("closeResume");
  var frameHost = document.getElementById("resumeFrameHost");

  function openResumeModal() {
    if (!modal || typeof modal.showModal !== "function") return;
    if (frameHost && !frameHost.querySelector("iframe")) {
      var iframe = document.createElement("iframe");
      iframe.id = "resumeFrame";
      iframe.src = frameHost.getAttribute("data-pdf") || "assets/resume.pdf";
      iframe.title = "Mustafa Alsaegh Résumé PDF";
      frameHost.appendChild(iframe);
    }
    modal.showModal();
  }

  function closeResumeModal() {
    if (frameHost) {
      frameHost.innerHTML = "";
    }
    if (modal && modal.open) {
      modal.close();
    }
  }

  ["openResumeNav", "openResumeHero"].forEach(function (id) {
    var trigger = document.getElementById(id);
    if (trigger) {
      trigger.addEventListener("click", openResumeModal);
    }
  });
  if (closeResume && modal) {
    closeResume.addEventListener("click", closeResumeModal);
    modal.addEventListener("cancel", function () {
      if (frameHost) frameHost.innerHTML = "";
    });
    modal.addEventListener("click", function (ev) {
      if (ev.target === modal) {
        closeResumeModal();
      }
    });
  }

  // Copy email convenience button
  var copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email") || "malsaegh1@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          var original = copyBtn.textContent;
          copyBtn.textContent = "Copied!";
          setTimeout(function () {
            copyBtn.textContent = original;
          }, 1800);
        });
      }
    });
  }
})();
