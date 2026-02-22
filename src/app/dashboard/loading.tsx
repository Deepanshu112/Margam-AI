"use client";

export default function LoadingDashboard() {
  return (
    <div className="flex min-h-screen 
    bg-gray-50 dark:bg-gray-950 p-8 gap-6">

      {/* Sidebar Skeleton */}
      <div className="w-60 space-y-4">
        <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
        <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
        <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
      </div>

      {/* Main Content Skeleton */}
      <div className="flex-1 space-y-6">
        <div className="h-10 w-1/3 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map((item) => (
            <div
              key={item}
              className="p-5 rounded-xl shadow-md 
              bg-white dark:bg-gray-800 space-y-4"
            >
              <div className="h-5 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
              <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>
              <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded animate-pulse w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}