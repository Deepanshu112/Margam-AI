"use client";
import Link from "next/link";

interface Props {
  id: number;
  title: string;
  progress: number;
}

export default function CourseCard({ id, title, progress }: Props) {
  return (
    <Link href={`/course/${id}`} className="block group">
      <div
        className="relative p-6 rounded-2xl backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 
                   border border-white/40 dark:border-gray-700/40 shadow-xl 
                   transition-all duration-300 ease-out 
                   hover:scale-[1.02] hover:shadow-2xl hover:border-indigo-300/50 dark:hover:border-indigo-700/50
                   overflow-hidden"
      >
        {/* Inner glow overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent dark:from-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Title with gradient text */}
        <h2 className="text-xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-purple-700 dark:from-indigo-300 dark:to-purple-300">
          {title}
        </h2>

        {/* Progress bar with glass background */}
        <div className="w-full h-3 rounded-full bg-gray-200/50 dark:bg-gray-700/50 backdrop-blur-sm overflow-hidden">
          <div
            className="h-3 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Percentage text */}
        <p className="text-sm mt-3 text-gray-700 dark:text-gray-300 font-medium">
          {progress}% Completed
        </p>

        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-bl-full pointer-events-none" />
      </div>
    </Link>
  );
}