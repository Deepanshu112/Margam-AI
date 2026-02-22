"use client";

export default function LoadingCourseDetail() {
  return (
    <div className="min-h-screen 
    bg-gray-50 dark:bg-gray-950 p-8 max-w-3xl mx-auto space-y-6">

      <div className="h-8 w-1/2 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>

      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded animate-pulse"></div>

      {[1,2,3,4].map((item) => (
        <div
          key={item}
          className="h-16 bg-white dark:bg-gray-800 
          rounded-lg shadow animate-pulse"
        ></div>
      ))}
    </div>
  );
}