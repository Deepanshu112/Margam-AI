"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDarkMode(!darkMode);
  };

  return (
    <button
      onClick={toggleTheme}
      className="group relative flex items-center gap-2 px-4 py-2 rounded-xl
                 backdrop-blur-md bg-white/20 dark:bg-gray-800/30
                 border border-white/30 dark:border-gray-700/40
                 shadow-lg hover:shadow-xl
                 transition-all duration-300
                 hover:scale-105 active:scale-95
                 overflow-hidden"
      aria-label="Toggle theme"
    >
      {/* Icon with rotation animation */}
      <span
        className="text-xl transition-transform duration-500 ease-in-out
                   group-hover:rotate-12"
        style={{
          transform: darkMode ? "rotate(180deg)" : "rotate(0deg)",
        }}
      >
        {darkMode ? "🌙" : "☀️"}
      </span>

      {/* Text with gradient */}
      <span
        className="font-medium bg-clip-text text-transparent
                   bg-gradient-to-r from-indigo-600 to-purple-600
                   dark:from-indigo-400 dark:to-purple-400"
      >
        {darkMode ? "Dark" : "Light"}
      </span>

      {/* Shimmer overlay on hover */}
      <span
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent
                   -translate-x-full group-hover:translate-x-full transition-transform duration-700"
      />

      {/* Glow effect on hover */}
      <span
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100
                   bg-indigo-500/10 dark:bg-indigo-400/10 blur-xl transition-opacity duration-300"
      />
    </button>
  );
}