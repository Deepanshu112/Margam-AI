"use client";

import { useState, useEffect, useRef } from "react";
import { courses } from "@/data/courses";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import CourseCard from "@/components/CourseCard";

export default function Dashboard() {
    
  const [search, setSearch] = useState("");


  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");
  const cursorRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number | undefined>(undefined);
  const targetPosition = useRef({ x: 0, y: 0 });

 
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      targetPosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseEnterInteractive = () => setCursorVariant("hover");
    const handleMouseLeaveInteractive = () => setCursorVariant("default");

    // Add event listeners to interactive elements
    const interactiveElements = document.querySelectorAll(
      "a, button, input, .course-card, .sidebar-item, .navbar-link"
    );
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnterInteractive);
      el.addEventListener("mouseleave", handleMouseLeaveInteractive);
    });

    window.addEventListener("mousemove", handleMouseMove);

    const animateCursor = () => {
      if (cursorRef.current) {
        const { x, y } = targetPosition.current;
        setMousePosition((prev) => ({
          x: prev.x + (x - prev.x) * 0.15,
          y: prev.y + (y - prev.y) * 0.15,
        }));
      }
      requestRef.current = requestAnimationFrame(animateCursor);
    };
    requestRef.current = requestAnimationFrame(animateCursor);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnterInteractive);
        el.removeEventListener("mouseleave", handleMouseLeaveInteractive);
      });
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  // Update cursor position style
  useEffect(() => {
    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${mousePosition.x}px, ${mousePosition.y}px, 0) translate(-50%, -50%)`;
    }
  }, [mousePosition]);

  // Hide default cursor on mount
  useEffect(() => {
    document.body.style.cursor = "none";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Custom cursor */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 w-6 h-6 pointer-events-none z-50 transition-all duration-300 ease-out mix-blend-difference ${
          cursorVariant === "hover" ? "scale-150 bg-white" : "scale-100 bg-white/70"
        } rounded-full backdrop-blur-sm border border-white/30 shadow-lg`}
        style={{
          transform: `translate3d(${mousePosition.x}px, ${mousePosition.y}px, 0) translate(-50%, -50%)`,
        }}
      />

      {/* Main container with static gradient background */}
      <div className="relative flex min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 dark:from-gray-900 dark:via-indigo-950 dark:to-purple-950 transition-colors duration-500 overflow-hidden">
        
        {/* Sidebar with glass effect */}
        <div className="relative z-10 backdrop-blur-sm bg-white/10 dark:bg-gray-800/20 border-r border-white/20 dark:border-gray-700/20">
          <Sidebar />
        </div>

        {/* Main content */}
        <div className="flex-1 relative z-10">
          <Navbar />

          <div className="p-8">
            {/* Search bar with glass effect */}
            <div className="mb-8 relative">
              <input
                type="text"
                placeholder="Search courses..."
                className="w-full md:w-1/2 lg:w-1/3 p-4 pl-12 rounded-2xl backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 border border-white/40 dark:border-gray-700/40 text-gray-900 dark:text-white placeholder-gray-600 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all duration-300 hover:bg-white/40 dark:hover:bg-gray-800/40 shadow-lg"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {/* Search icon */}
              <svg
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500 dark:text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            {/* Course grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="course-card transform transition-all duration-300 hover:scale-105 hover:rotate-1"
                >
                  <CourseCard
                    id={course.id}
                    title={course.title}
                    progress={course.progress}
                  />
                </div>
              ))}
            </div>

            {filteredCourses.length === 0 && (
              <div className="text-center text-gray-600 dark:text-gray-400 mt-12 text-lg">
                No courses found. Try a different search.
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}