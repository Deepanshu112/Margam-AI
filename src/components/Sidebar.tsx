"use client";

export default function Sidebar() {
  return (
    <div
      className="w-64 min-h-screen p-6 
                 backdrop-blur-md bg-white/10 dark:bg-gray-800/20 
                 border-r border-white/20 dark:border-gray-700/40 
                 shadow-xl transition-all duration-300"
    >
      {/* Sidebar header with gradient text */}
      <h2 className="text-xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
        Menu
      </h2>

      <ul className="space-y-3">
        {[
          { name: "Dashboard", icon: "📊" },
          { name: "My Courses", icon: "📚" },
          { name: "Settings", icon: "⚙️" },
        ].map((item) => (
          <li key={item.name}>
            <a
              href="#"
              className="group flex items-center gap-3 px-4 py-3 rounded-xl
                         backdrop-blur-sm bg-white/20 dark:bg-gray-700/20
                         border border-white/30 dark:border-gray-600/30
                         text-gray-800 dark:text-gray-200
                         transition-all duration-300
                         hover:bg-white/40 dark:hover:bg-gray-700/40
                         hover:scale-[1.02] hover:shadow-lg
                         hover:border-indigo-300/50 dark:hover:border-indigo-700/50
                         relative overflow-hidden"
              // Prevent default link behavior (just for demo)
              onClick={(e) => e.preventDefault()}
            >
              {/* Icon with slight glow */}
              <span className="text-xl filter drop-shadow-md">{item.icon}</span>
              <span className="font-medium">{item.name}</span>

              {/* Shimmer overlay on hover */}
              <span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
                           -translate-x-full group-hover:translate-x-full transition-transform duration-700"
              />
            </a>
          </li>
        ))}
      </ul>

      {/* Optional footer decoration */}
      <div className="absolute bottom-6 left-6 right-6 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
    </div>
  );
}