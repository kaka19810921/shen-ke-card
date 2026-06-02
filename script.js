const STORAGE_KEY = "sk-card-theme";
const DEFAULT_THEME = "clarity";
const buttons = Array.from(document.querySelectorAll("[data-theme-option]"));

function readSavedTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Theme switching should still work when storage is blocked.
  }
}

function applyTheme(theme) {
  const selected = buttons.some((button) => button.dataset.themeOption === theme)
    ? theme
    : DEFAULT_THEME;

  document.body.dataset.theme = selected;

  buttons.forEach((button) => {
    const isActive = button.dataset.themeOption === selected;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const theme = button.dataset.themeOption;
    saveTheme(theme);
    applyTheme(theme);
  });
});

applyTheme(readSavedTheme() || DEFAULT_THEME);
