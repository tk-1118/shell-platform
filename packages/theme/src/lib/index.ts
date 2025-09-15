import "./tokens.scss";
import "./element-override.scss";
import "./admin-theme.scss";

export type ThemeMode = "light" | "dark" | "admin";

export function applyInitialTheme() {
  const mode = (localStorage.getItem("theme-mode") || "light") as ThemeMode;
  document.documentElement.setAttribute("data-theme", mode);
}

export function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") as ThemeMode || "light";
  const next = current === "light" ? "dark" : current === "dark" ? "admin" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme-mode", next);
  return next;
}

export function getCurrentTheme(): ThemeMode {
  return (document.documentElement.getAttribute("data-theme") as ThemeMode) || "light";
}

export function setTheme(theme: ThemeMode) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme-mode", theme);
}

export function setAdminTheme() {
  setTheme("admin");
}

export function isAdminTheme(): boolean {
  return getCurrentTheme() === "admin";
}

// Vue 3 Composable for theme management
import { ref, onMounted } from "vue";
export function useTheme() {
  const theme = ref<ThemeMode>("light");
  
  const toggle = () => {
    theme.value = toggleTheme();
  };
  
  const setCurrentTheme = (newTheme: ThemeMode) => {
    theme.value = newTheme;
    setTheme(newTheme);
  };
  
  const switchToAdmin = () => {
    setCurrentTheme("admin");
  };
  
  const switchToLight = () => {
    setCurrentTheme("light");
  };
  
  const switchToDark = () => {
    setCurrentTheme("dark");
  };
  
  onMounted(() => {
    theme.value = getCurrentTheme();
  });
  
  return {
    theme,
    toggle,
    setTheme: setCurrentTheme,
    switchToAdmin,
    switchToLight,
    switchToDark,
    isAdmin: () => theme.value === "admin"
  };
}
