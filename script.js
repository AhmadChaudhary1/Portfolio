// Each block checks that its elements exist, so every page can use this file.
document.documentElement.classList.add("js");

// 1. Mobile menu
const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
}
if (menuButton) {
  menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", event => { if (event.target.tagName === "A") setMenu(false); });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.classList.contains("open")) { setMenu(false); menuButton.focus(); }
  });
}

// 2. Light and dark theme, saved for next visit
const themeButton = document.getElementById("theme-button");
function showTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeButton.textContent = dark ? "Light mode" : "Dark mode";
  themeButton.setAttribute("aria-pressed", dark);
}
if (themeButton) {
  showTheme();
  themeButton.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked: theme still changes */ }
    showTheme();
  });
}

// 3. Back-to-top button (the current page is marked in the HTML with aria-current)
const toTop = document.getElementById("to-top");
function onScroll() {
  if (toTop) toTop.hidden = window.scrollY < 300;
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 4. Skill level chart
const levelData = document.getElementById("level-data");
if (levelData) {
  const levels = JSON.parse(levelData.textContent);
  const buttons = document.querySelectorAll("#level-chart button");
  buttons.forEach(button => button.addEventListener("click", () => {
    buttons.forEach(b => b.setAttribute("aria-pressed", b === button));
    const names = levels[button.dataset.level];
    document.getElementById("level-list").textContent = names.length
      ? names.join(", ")
      : "No skills at this level yet.";
  }));
}

// 5. Project filters
const filterButtons = document.querySelectorAll("[data-filter]");
function filterProjects(filter) {
  let count = 0;
  document.querySelectorAll(".card").forEach(card => {
    const show = filter === "all" || card.dataset.tags.split(" ").includes(filter);
    card.hidden = !show;
    if (show) count++;
  });
  filterButtons.forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === filter));
  document.getElementById("no-projects").hidden = count > 0;
  document.getElementById("filter-status").textContent = "Showing " + count + (count === 1 ? " project." : " projects.");
}
filterButtons.forEach(b => b.addEventListener("click", () => filterProjects(b.dataset.filter)));
const resetFilter = document.getElementById("reset-filter");
if (resetFilter) resetFilter.addEventListener("click", () => filterProjects("all"));

// 6. Contact form validation (demonstration only, nothing is sent)
const form = document.getElementById("contact-form");
function errorFor(field) {
  const value = field.value.trim();
  if (value === "") return "Enter your " + field.name + ".";
  if (field.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter an email like name@example.com.";
  return "";
}
function checkField(field) {
  const message = errorFor(field);
  document.getElementById(field.id + "-error").textContent = message;
  field.setAttribute("aria-invalid", message !== "");
  return message === "";
}
if (form) {
  const fields = [...form.querySelectorAll("input, textarea")];
  const result = document.getElementById("form-result");
  fields.forEach(field => field.addEventListener("input", () => {
    result.textContent = "";
    if (field.getAttribute("aria-invalid") === "true") checkField(field);
  }));
  form.addEventListener("submit", event => {
    event.preventDefault();            // stay on the page and keep what was typed
    const invalid = fields.filter(field => !checkField(field));
    result.textContent = "";
    if (invalid.length) { invalid[0].focus(); return; }
    const data = Object.fromEntries(new FormData(form));
    const link = document.createElement("a");
    link.href = "mailto:mian.ahmad6547@gmail.com?subject=" + encodeURIComponent(data.subject) +
      "&body=" + encodeURIComponent(data.message + "\n\nFrom: " + data.name + " (" + data.email + ")");
    link.textContent = "Open it in your email app";
    const note = document.createElement("p");
    note.className = "note";
    note.append("Your details are filled in correctly, but nothing has been sent because this is a demonstration form. ", link, " to send it yourself.");
    result.appendChild(note);
  });
}
