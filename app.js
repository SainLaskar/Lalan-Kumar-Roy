// ==========================================
// LALAN KUMAR ROY PORTFOLIO
// MAIN JAVASCRIPT
// ==========================================

(function () {

  "use strict";


  // ========================================
  // LOAD DATA
  // ========================================

  const STORAGE_KEY = "lalan_portfolio_data";

  function getPortfolioData() {

    try {

      const saved =
        localStorage.getItem(STORAGE_KEY);

      if (saved) {

        return JSON.parse(saved);

      }

    } catch (error) {

      console.error(
        "Could not load saved portfolio data:",
        error
      );

    }

    return window.DEFAULT_PORTFOLIO_DATA;

  }


  const data = getPortfolioData();


  // ========================================
  // HELPER
  // ========================================

  function setText(id, value) {

    const element =
      document.getElementById(id);

    if (element && value !== undefined) {

      element.textContent = value;

    }

  }


  // ========================================
  // PROFILE
  // ========================================

  function renderProfile() {

    const profile =
      data.profile || {};

    setText(
      "heroName",
      profile.name
    );

    setText(
      "heroRole",
      profile.role
    );

    setText(
      "heroIntro",
      profile.intro
    );

    setText(
      "aboutText",
      profile.about
    );

    setText(
      "factRole",
      profile.role
    );

    setText(
      "factCompany",
      profile.company
    );

    setText(
      "factLocation",
      profile.location
    );


    // Initials

    if (profile.name) {

      const words =
        profile.name.trim().split(/\s+/);

      let initials = "";

      if (words.length >= 2) {

        initials =
          words[0].charAt(0) +
          words[words.length - 1].charAt(0);

      } else {

        initials =
          words[0].substring(0, 2);

      }

      setText(
        "avatar",
        initials.toUpperCase()
      );

    }


    // Phone

    if (profile.phone) {

      setText(
        "phoneText",
        profile.phone
      );

      const phoneLink =
        document.getElementById("phoneLink");

      if (phoneLink) {

        phoneLink.href =
          "tel:" +
          profile.phone.replace(
            /[^0-9+]/g,
            ""
          );

      }

    }


    // Email

    if (profile.email) {

      setText(
        "emailText",
        profile.email
      );

      const emailLink =
        document.getElementById("emailLink");

      if (emailLink) {

        emailLink.href =
          "mailto:" +
          profile.email;

      }

    }


    // Address / location

    setText(
      "addressText",
      profile.location
    );

  }


  // ========================================
  // EXPERIENCE
  // ========================================

  function renderExperience() {

    const container =
      document.getElementById(
        "experienceList"
      );

    if (!container) return;

    container.innerHTML = "";

    const experience =
      data.experience || [];

    if (experience.length === 0) {

      container.innerHTML = `
        <div class="timeline-item">
          <span class="dot"></span>
          <p>No experience added yet.</p>
        </div>
      `;

      return;

    }


    experience.forEach(function (item) {

      const element =
        document.createElement("article");

      element.className =
        "timeline-item reveal";

      element.innerHTML = `

        <span class="dot"></span>

        <div class="time">
          ${escapeHTML(item.period || "")}
        </div>

        <h3>
          ${escapeHTML(item.title || "")}
        </h3>

        <h4>
          ${escapeHTML(item.company || "")}
        </h4>

        <p>
          ${escapeHTML(item.description || "")}
        </p>

      `;

      container.appendChild(element);

    });

  }


  // ========================================
  // SKILLS
  // ========================================

  function renderSkills() {

    const container =
      document.getElementById(
        "skillsList"
      );

    if (!container) return;

    container.innerHTML = "";

    const skills =
      data.skills || [];

    setText(
      "skillCount",
      String(skills.length).padStart(2, "0") + "+"
    );


    skills.forEach(function (skill, index) {

      const element =
        document.createElement("div");

      element.className =
        "skill reveal";

      element.innerHTML = `

        <span>
          ${String(index + 1).padStart(2, "0")}
        </span>

        <b>
          ${escapeHTML(skill)}
        </b>

      `;

      container.appendChild(element);

    });

  }


  // ========================================
  // ACHIEVEMENTS
  // ========================================

  function renderAchievements() {

    const container =
      document.getElementById(
        "achievementList"
      );

    if (!container) return;

    container.innerHTML = "";

    const achievements =
      data.achievements || [];


    achievements.forEach(function (item) {

      const element =
        document.createElement("article");

      element.className =
        "achievement reveal";

      element.innerHTML = `

        <span>
          ✦
        </span>

        <h3>
          ${escapeHTML(item.title || "")}
        </h3>

        <p>
          ${escapeHTML(item.description || "")}
        </p>

      `;

      container.appendChild(element);

    });

  }


  // ========================================
  // HTML SECURITY
  // ========================================

  function escapeHTML(value) {

    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  }


  // ========================================
  // MOBILE MENU
  // ========================================

  function setupMenu() {

    const menuBtn =
      document.getElementById(
        "menuBtn"
      );

    const nav =
      document.getElementById(
        "navMenu"
      );

    if (!menuBtn || !nav) return;


    menuBtn.addEventListener(
      "click",
      function () {

        nav.classList.toggle("open");

      }
    );


    nav.querySelectorAll("a")
      .forEach(function (link) {

        link.addEventListener(
          "click",
          function () {

            nav.classList.remove(
              "open"
            );

          }
        );

      });

  }


  // ========================================
  // SCROLL ANIMATION
  // ========================================

  function setupRevealAnimation() {

    const elements =
      document.querySelectorAll(
        ".reveal"
      );

    if (
      !("IntersectionObserver" in window)
    ) {

      elements.forEach(function (element) {

        element.classList.add(
          "visible"
        );

      });

      return;

    }


    const observer =
      new IntersectionObserver(
        function (entries) {

          entries.forEach(
            function (entry) {

              if (
                entry.isIntersecting
              ) {

                entry.target.classList.add(
                  "visible"
                );

                observer.unobserve(
                  entry.target
                );

              }

            }
          );

        },
        {
          threshold: 0.12
        }
      );


    elements.forEach(
      function (element) {

        observer.observe(element);

      }
    );

  }


  // ========================================
  // YEAR
  // ========================================

  function setCurrentYear() {

    const year =
      document.getElementById(
        "year"
      );

    if (year) {

      year.textContent =
        new Date().getFullYear();

    }

  }


  // ========================================
  // UPDATE EXPERIENCE COUNT
  // ========================================

  function updateExperienceCount() {

    const count =
      data.experience
        ? data.experience.length
        : 0;

    setText(
      "experienceCount",
      String(count).padStart(2, "0") + "+"
    );

  }


  // ========================================
  // START WEBSITE
  // ========================================

  function init() {

    renderProfile();

    renderExperience();

    renderSkills();

    renderAchievements();

    updateExperienceCount();

    setCurrentYear();

    setupMenu();

    setupRevealAnimation();

  }


  // Start

  if (
    document.readyState === "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      init
    );

  } else {

    init();

  }

})();