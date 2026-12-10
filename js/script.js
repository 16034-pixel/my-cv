// Find the theme button and restore the saved theme, if available.
const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("cv-theme");

document.body.classList.toggle("dark-theme", savedTheme === "dark");

// Keep the button label in sync with the current theme.
function updateThemeButtonLabel() {
  const isDarkTheme = document.body.classList.contains("dark-theme");
  themeToggle.textContent = isDarkTheme ? "Switch to light mode" : "Switch to dark mode";
}

updateThemeButtonLabel();

// Toggle the theme and save the user's choice for the next visit.
themeToggle.addEventListener("click", () => {
  const isDarkTheme = document.body.classList.toggle("dark-theme");
  localStorage.setItem("cv-theme", isDarkTheme ? "dark" : "light");
  updateThemeButtonLabel();
});