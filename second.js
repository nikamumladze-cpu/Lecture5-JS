const themeToggle = document.getElementById("theme-toggle");
const body = document.body;
const THEME_KEY = "themePreference";

const themes = {
  light: {
    bodyBg: "#FFF",
    bodyText: "#212529",
    buttonBg: "#212529",
    buttonText: "#FFF",
    toggleText: "Dark Mode",
  },
  dark: {
    bodyBg: "#212529",
    bodyText: "#FFF",
    buttonBg: "#FFF",
    buttonText: "#212529",
    toggleText: "Light Mode",
  },
};

function applyTheme(themeName) {
  const theme = themes[themeName];

  body.style.backgroundColor = theme.bodyBg;
  body.style.color = theme.bodyText;

  themeToggle.style.backgroundColor = theme.buttonBg;
  themeToggle.style.color = theme.buttonText;
  themeToggle.textContent = theme.toggleText;

  saveTheme(themeName);
}

function saveTheme(themeName) {
  localStorage.setItem(THEME_KEY, themeName);
}

function toggleTheme() {
  const isDark = themeToggle.textContent === "Light Mode";
  const newTheme = isDark ? "light" : "dark";
  applyTheme(newTheme);
}

function initializeTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);

  if (savedTheme) {
    applyTheme(savedTheme);
  } else {
    applyTheme("light");
  }
}

themeToggle.addEventListener("click", toggleTheme);

document.addEventListener("DOMContentLoaded", initializeTheme);
