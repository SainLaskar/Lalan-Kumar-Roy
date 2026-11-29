// ==========================================
// LALAN KUMAR ROY PORTFOLIO
// ADMIN PANEL
// ==========================================

"use strict";


// ==========================================
// SETTINGS
// ==========================================

// Change this PIN before publishing.
//
// IMPORTANT:
// This is only a browser-side PIN.
// It is NOT secure like a real backend login.

const ADMIN_PIN = "8823";


const STORAGE_KEY =
  "lalan_portfolio_data";


// ==========================================
// GLOBAL DATA
// ==========================================


let portfolioData = null;


// ==========================================
// ELEMENT HELPER
// ==========================================

function getElement(id) {

  return document.getElementById(id);

}


// ==========================================
// LOAD DATA
// ==========================================

function loadData() {

  try {

    const saved =
      localStorage.getItem(
        STORAGE_KEY
      );

    if (saved) {

      portfolioData =
        JSON.parse(saved);

    } else {

      portfolioData =
        JSON.parse(
          JSON.stringify(
            window.DEFAULT_PORTFOLIO_DATA
          )
        );

    }

  } catch (error) {

    console.error(error);

    portfolioData =
      JSON.parse(
        JSON.stringify(
          window.DEFAULT_PORTFOLIO_DATA
        )
      );

  }

}


// ==========================================
// LOGIN
// ==========================================

function setupLogin() {

  const loginBtn =
    getElement("loginBtn");

  const pinInput =
    getElement("adminPin");

  const message =
    getElement("loginMessage");


  if (!loginBtn || !pinInput) {
    return;
  }


  function login() {

    const enteredPin =
      pinInput.value.trim();


    if (enteredPin === ADMIN_PIN) {

      sessionStorage.setItem(
        "lalan_admin_logged_in",
        "true"
      );

      message.textContent = "";

      showDashboard();

    } else {

      message.textContent =
        "Incorrect PIN.";

    }

  }


  loginBtn.addEventListener(
    "click",
    login
  );


  pinInput.addEventListener(
    "keydown",
    function (event) {

      if (event.key === "Enter") {

        login();

      }

    }
  );

}


// ==========================================
// CHECK LOGIN
// ==========================================

function isLoggedIn() {

  return (
    sessionStorage.getItem(
      "lalan_admin_logged_in"
    ) === "true"
  );

}


// ==========================================
// SHOW DASHBOARD
// ==========================================

function showDashboard() {

  getElement(
    "loginSection"
  ).classList.add("hidden");


  getElement(
    "dashboard"
  ).classList.remove("hidden");


  renderProfileForm();

  renderExperienceEditor();

  renderSkillsEditor();

  renderAchievementsEditor();

}


// ==========================================
// LOGOUT
// ==========================================

function setupLogout() {

  const logoutBtn =
    getElement("logoutBtn");


  if (!logoutBtn) {
    return;
  }


  logoutBtn.addEventListener(
    "click",
    function () {

      sessionStorage.removeItem(
        "lalan_admin_logged_in"
      );

      location.reload();

    }
  );

}


// ==========================================
// PROFILE FORM
// ==========================================

function renderProfileForm() {

  const profile =
    portfolioData.profile || {};


  getElement(
    "profileName"
  ).value =
    profile.name || "";


  getElement(
    "profileRole"
  ).value =
    profile.role || "";


  getElement(
    "profileCompany"
  ).value =
    profile.company || "";


  getElement(
    "profileLocation"
  ).value =
    profile.location || "";


  getElement(
    "profilePhone"
  ).value =
    profile.phone || "";


  getElement(
    "profileEmail"
  ).value =
    profile.email || "";


  getElement(
    "profileIntro"
  ).value =
    profile.intro || "";


  getElement(
    "profileAbout"
  ).value =
    profile.about || "";

}


// ==========================================
// EXPERIENCE EDITOR
// ==========================================

function renderExperienceEditor() {

  const container =
    getElement(
      "experienceEditor"
    );


  container.innerHTML = "";


  const experience =
    portfolioData.experience || [];


  experience.forEach(
    function (item, index) {

      const row =
        document.createElement(
          "div"
        );

      row.className =
        "editor-row";


      row.innerHTML = `

        <div class="form-grid">

          <label>
            Job Title

            <input
              type="text"
              data-type="experience"
              data-index="${index}"
              data-field="title"
              value="${escapeAttribute(item.title || "")}"
            >

          </label>


          <label>
            Company

            <input
              type="text"
              data-type="experience"
              data-index="${index}"
              data-field="company"
              value="${escapeAttribute(item.company || "")}"
            >

          </label>


          <label>
            Period

            <input
              type="text"
              data-type="experience"
              data-index="${index}"
              data-field="period"
              value="${escapeAttribute(item.period || "")}"
            >

          </label>


          <label style="grid-column:1/-1;">

            Description

            <textarea
              rows="4"
              data-type="experience"
              data-index="${index}"
              data-field="description"
            >${escapeHTML(item.description || "")}</textarea>

          </label>

        </div>


        <button
          class="delete-btn"
          data-delete="experience"
          data-index="${index}"
        >
          Delete
        </button>

      `;


      container.appendChild(row);

    }
  );

}


// ==========================================
// SKILLS EDITOR
// ==========================================

function renderSkillsEditor() {

  const container =
    getElement(
      "skillsEditor"
    );


  container.innerHTML = "";


  const skills =
    portfolioData.skills || [];


  skills.forEach(
    function (skill, index) {

      const row =
        document.createElement(
          "div"
        );

      row.className =
        "inline-row";


      row.innerHTML = `

        <input
          type="text"
          value="${escapeAttribute(skill)}"
          data-type="skill"
          data-index="${index}"
        >

        <button
          class="delete-btn"
          style="position:static;"
          data-delete="skill"
          data-index="${index}"
        >
          Delete
        </button>

      `;


      container.appendChild(row);

    }
  );

}


// ==========================================
// ACHIEVEMENTS EDITOR
// ==========================================

function renderAchievementsEditor() {

  const container =
    getElement(
      "achievementEditor"
    );


  container.innerHTML = "";


  const achievements =
    portfolioData.achievements || [];


  achievements.forEach(
    function (item, index) {

      const row =
        document.createElement(
          "div"
        );

      row.className =
        "editor-row";


      row.innerHTML = `

        <div class="form-grid">

          <label>
            Achievement Title

            <input
              type="text"
              data-type="achievement"
              data-index="${index}"
              data-field="title"
              value="${escapeAttribute(item.title || "")}"
            >

          </label>


          <label style="grid-column:1/-1;">

            Description

            <textarea
              rows="4"
              data-type="achievement"
              data-index="${index}"
              data-field="description"
            >${escapeHTML(item.description || "")}</textarea>

          </label>

        </div>


        <button
          class="delete-btn"
          data-delete="achievement"
          data-index="${index}"
        >
          Delete
        </button>

      `;


      container.appendChild(row);

    }
  );

}


// ==========================================
// ADD EXPERIENCE
// ==========================================

function addExperience() {

  portfolioData.experience.push({

    title: "New Position",

    company: "Company Name",

    period: "2026",

    description:
      "Add your experience description here."

  });


  renderExperienceEditor();

}


// ==========================================
// ADD SKILL
// ==========================================

function addSkill() {

  portfolioData.skills.push(
    "New Skill"
  );


  renderSkillsEditor();

}


// ==========================================
// ADD ACHIEVEMENT
// ==========================================

function addAchievement() {

  portfolioData.achievements.push({

    title:
      "New Achievement",

    description:
      "Add achievement details here."

  });


  renderAchievementsEditor();

}


// ==========================================
// DELETE ITEM
// ==========================================

function deleteItem(
  type,
  index
) {

  if (
    !confirm(
      "Are you sure you want to delete this item?"
    )
  ) {

    return;

  }


  if (type === "experience") {

    portfolioData.experience.splice(
      index,
      1
    );

    renderExperienceEditor();

  }


  else if (type === "skill") {

    portfolioData.skills.splice(
      index,
      1
    );

    renderSkillsEditor();

  }


  else if (type === "achievement") {

    portfolioData.achievements.splice(
      index,
      1
    );

    renderAchievementsEditor();

  }

}


// ==========================================
// READ FORM DATA
// ==========================================

function collectFormData() {

  portfolioData.profile = {

    name:
      getElement(
        "profileName"
      ).value.trim(),

    role:
      getElement(
        "profileRole"
      ).value.trim(),

    company:
      getElement(
        "profileCompany"
      ).value.trim(),

    location:
      getElement(
        "profileLocation"
      ).value.trim(),

    phone:
      getElement(
        "profilePhone"
      ).value.trim(),

    email:
      getElement(
        "profileEmail"
      ).value.trim(),

    intro:
      getElement(
        "profileIntro"
      ).value.trim(),

    about:
      getElement(
        "profileAbout"
      ).value.trim()

  };


  // EXPERIENCE

  document
    .querySelectorAll(
      '[data-type="experience"]'
    )
    .forEach(
      function (input) {

        const index =
          Number(
            input.dataset.index
          );

        const field =
          input.dataset.field;


        if (
          portfolioData
            .experience[index]
        ) {

          portfolioData
            .experience[index][field] =
            input.value.trim();

        }

      }
    );


  // SKILLS

  document
    .querySelectorAll(
      '[data-type="skill"]'
    )
    .forEach(
      function (input) {

        const index =
          Number(
            input.dataset.index
          );

        portfolioData
          .skills[index] =
          input.value.trim();

      }
    );


  // ACHIEVEMENTS

  document
    .querySelectorAll(
      '[data-type="achievement"]'
    )
    .forEach(
      function (input) {

        const index =
          Number(
            input.dataset.index
          );

        const field =
          input.dataset.field;


        if (
          portfolioData
            .achievements[index]
        ) {

          portfolioData
            .achievements[index][field] =
            input.value.trim();

        }

      }
    );

}


// ==========================================
// SAVE DATA
// ==========================================

function saveData() {

  collectFormData();


  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(
      portfolioData
    )
  );


  const message =
    getElement(
      "saveMessage"
    );


  message.textContent =
    "✓ Changes saved successfully in this browser.";


  setTimeout(
    function () {

      message.textContent =
        "";

    },
    3500
  );

}


// ==========================================
// EXPORT DATA
// ==========================================

function exportData() {

  collectFormData();


  const json =
    JSON.stringify(
      portfolioData,
      null,
      2
    );


  const blob =
    new Blob(
      [json],
      {
        type:
          "application/json"
      }
    );


  const url =
    URL.createObjectURL(
      blob
    );


  const link =
    document.createElement(
      "a"
    );


  link.href =
    url;


  link.download =
    "lalan-portfolio-data.json";


  document.body.appendChild(
    link
  );


  link.click();


  link.remove();


  URL.revokeObjectURL(
    url
  );

}


// ==========================================
// IMPORT DATA
// ==========================================

function importData(event) {

  const file =
    event.target.files[0];


  if (!file) {
    return;
  }


  const reader =
    new FileReader();


  reader.onload =
    function (e) {

      try {

        const imported =
          JSON.parse(
            e.target.result
          );


        if (
          !imported.profile ||
          !Array.isArray(
            imported.experience
          ) ||
          !Array.isArray(
            imported.skills
          ) ||
          !Array.isArray(
            imported.achievements
          )
        ) {

          throw new Error(
            "Invalid portfolio file."
          );

        }


        portfolioData =
          imported;


        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(
            portfolioData
          )
        );


        renderProfileForm();

        renderExperienceEditor();

        renderSkillsEditor();

        renderAchievementsEditor();


        getElement(
          "saveMessage"
        ).textContent =
          "✓ Data imported successfully.";

      }

      catch (error) {

        alert(
          "Could not import this file. Please select a valid portfolio JSON file."
        );

        console.error(error);

      }

    };


  reader.readAsText(file);


  event.target.value =
    "";

}


// ==========================================
// RESET DEFAULTS
// ==========================================

function resetDefaults() {

  const confirmed =
    confirm(
      "Reset the portfolio to the original default data?"
    );


  if (!confirmed) {
    return;
  }


  portfolioData =
    JSON.parse(
      JSON.stringify(
        window.DEFAULT_PORTFOLIO_DATA
      )
    );


  localStorage.removeItem(
    STORAGE_KEY
  );


  renderProfileForm();

  renderExperienceEditor();

  renderSkillsEditor();

  renderAchievementsEditor();


  getElement(
    "saveMessage"
  ).textContent =
    "✓ Portfolio reset to default data.";

}


// ==========================================
// EVENT LISTENERS
// ==========================================

function setupEvents() {

  getElement(
    "addExperienceBtn"
  ).addEventListener(
    "click",
    addExperience
  );


  getElement(
    "addSkillBtn"
  ).addEventListener(
    "click",
    addSkill
  );


  getElement(
    "addAchievementBtn"
  ).addEventListener(
    "click",
    addAchievement
  );


  getElement(
    "saveBtn"
  ).addEventListener(
    "click",
    saveData
  );


  getElement(
    "exportBtn"
  ).addEventListener(
    "click",
    exportData
  );


  getElement(
    "importFile"
  ).addEventListener(
    "change",
    importData
  );


  getElement(
    "resetBtn"
  ).addEventListener(
    "click",
    resetDefaults
  );


  // Delete buttons

  document.addEventListener(
    "click",
    function (event) {

      const button =
        event.target.closest(
          "[data-delete]"
        );


      if (!button) {
        return;
      }


      const type =
        button.dataset.delete;


      const index =
        Number(
          button.dataset.index
        );


      deleteItem(
        type,
        index
      );

    }
  );

}


// ==========================================
// HTML ESCAPING
// ==========================================

function escapeHTML(value) {

  return String(value)
    .replace(
      /&/g,
      "&amp;"
    )
    .replace(
      /</g,
      "&lt;"
    )
    .replace(
      />/g,
      "&gt;"
    )
    .replace(
      /"/g,
      "&quot;"
    )
    .replace(
      /'/g,
      "&#039;"
    );

}


function escapeAttribute(value) {

  return escapeHTML(value);

}


// ==========================================
// INITIALIZE
// ==========================================

function initAdmin() {

  loadData();

  setupLogin();

  setupLogout();

  setupEvents();


  if (isLoggedIn()) {

    showDashboard();

  }

}


if (
  document.readyState === "loading"
) {

  document.addEventListener(
    "DOMContentLoaded",
    initAdmin
  );

} else {

  initAdmin();

}
