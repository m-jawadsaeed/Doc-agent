import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "../store/theme.store";

export function ThemeToggle() {
  const { darkMode, toggleTheme } = useThemeStore();

  return (
    <button
      onClick={toggleTheme}
      className="h-10 w-10 rounded-xl bg-zinc-800 flex items-center justify-center"
    >
      {darkMode ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
