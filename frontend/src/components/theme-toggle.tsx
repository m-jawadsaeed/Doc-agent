import { useThemeStore } from "../store/theme.store";

export function ThemeToggle() {
  const { darkMode, toggleTheme } = useThemeStore();

  return <button onClick={toggleTheme}>{darkMode ? "Light" : "Dark"}</button>;
}
