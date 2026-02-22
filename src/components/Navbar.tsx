"use client";

import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <div
      className="flex justify-between items-center px-6 py-4 
                 backdrop-blur-md bg-white/20 dark:bg-gray-800/30 
                 border-b border-white/20 dark:border-gray-700/40 
                 shadow-lg transition-all duration-300"
    >
      {/* Gradient title with subtle hover effect */}
      <h1
        className="text-xl font-bold bg-clip-text text-transparent 
                   bg-gradient-to-r from-indigo-600 to-purple-600 
                   dark:from-indigo-400 dark:to-purple-400 
                   hover:scale-105 transition-transform duration-300 cursor-default"
      >
        Course Dashboard
      </h1>

      {/* Theme toggle button wrapper for consistent glass styling */}
      <div className="backdrop-blur-sm bg-white/10 dark:bg-gray-800/20 rounded-lg p-1 border border-white/20 dark:border-gray-700/30">
        <ThemeToggle />
      </div>
    </div>
  );
}