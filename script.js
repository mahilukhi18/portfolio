// Small interactions for the portfolio: theme, mobile navigation, resume, and contact.
const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function setTheme(theme) {
  root.dataset.theme = theme;
  const isLight = theme === "light";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  themeToggle.innerHTML = isLight
    ? '<svg class="theme-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 15.1A8.4 8.4 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    : '<svg class="theme-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.7"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
}

try {
  const savedTheme = localStorage.getItem("mahi-portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
} catch (error) {
  // The page still works when browser storage is unavailable.
}

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
  setTheme(nextTheme);
  try {
    localStorage.setItem("mahi-portfolio-theme", nextTheme);
  } catch (error) {
    // Theme switching remains available for the current page view.
  }
});

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => {
  if (window.innerWidth > 700) closeMenu();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

document.querySelector("#download-resume").addEventListener("click", () => {
  const resume = [
    "MAHI ARVINDBHAI LUKHI",
    "Aspiring Web Developer | Creative Learner",
    "Gujarat, India",
    "Email: mahilukhi18@gmail.com",
    "Phone: 7359504021",
    "",
    "PROFILE",
    "Student at Shree Swaminarayan College with an interest in web development and technology.",
    "",
    "EDUCATION",
    "Shree Swaminarayan College",
    "Course / degree: Add details",
    "Academic year and dates: Add details",
    "",
    "SKILLS",
    "HTML, CSS, JavaScript, C, C++, Python",
    "Communication, teamwork, problem-solving",
    "",
    "PROJECTS, CERTIFICATES & ACHIEVEMENTS",
    "Add verified details before using this resume for applications.",
    "",
    "ONLINE PROFILES",
    "GitHub: Add profile URL",
    "LinkedIn: Add profile URL",
  ].join("\r\n");
  const blob = new Blob([resume], { type: "text/plain;charset=utf-8" });
  const downloadUrl = URL.createObjectURL(blob);
  const downloadLink = document.createElement("a");
  downloadLink.href = downloadUrl;
  downloadLink.download = "Mahi-Lukhi-Resume-Draft.txt";
  document.body.append(downloadLink);
  downloadLink.click();
  downloadLink.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const subject = encodeURIComponent(formData.get("subject").trim());
  const body = encodeURIComponent(
    `Name: ${formData.get("name").trim()}\nEmail: ${formData.get("email").trim()}\n\n${formData.get("message").trim()}`
  );
  document.querySelector("#form-note").textContent = "Your email app should open with the message ready to send.";
  window.location.href = `mailto:mahilukhi18@gmail.com?subject=${subject}&body=${body}`;
});
