"use client";

import { useParams } from "next/navigation";
import { useState, useMemo, useEffect, useRef } from "react";
import { courses } from "@/data/courses";
import Navbar from "@/components/Navbar";

export default function CourseDetailPage() {
  const { id } = useParams();
  const courseId = Number(id);

  const course = courses.find((c) => c.id === courseId);

  const [lessons, setLessons] = useState([
    { id: 1, title: "Introduction", completed: false },
    { id: 2, title: "Core Concepts", completed: false },
    { id: 3, title: "Practical Example", completed: false },
    { id: 4, title: "Final Quiz", completed: false },
  ]);

  // Custom cursor state
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");
  const cursorRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number | undefined>(undefined);
  const targetPosition = useRef({ x: 0, y: 0 });

  // Smooth cursor animation
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      targetPosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseEnterInteractive = () => setCursorVariant("hover");
    const handleMouseLeaveInteractive = () => setCursorVariant("default");

    // Add event listeners to interactive elements
    const interactiveElements = document.querySelectorAll(
      "a, button, input, .lesson-card, .progress-bar, .navbar-link"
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

  const toggleLesson = (lessonId: number) => {
    setLessons((prev) =>
      prev.map((lesson) =>
        lesson.id === lessonId
          ? { ...lesson, completed: !lesson.completed }
          : lesson
      )
    );
  };

  // Real-time progress calculation
  const progress = useMemo(() => {
    const completedLessons = lessons.filter(l => l.completed).length;
    return Math.round((completedLessons / lessons.length) * 100);
  }, [lessons]);

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-100 to-orange-100 dark:from-red-950 dark:to-orange-950 flex items-center justify-center">
        <div className="text-2xl text-red-600 dark:text-red-400 bg-white/30 dark:bg-gray-800/30 backdrop-blur-xl p-8 rounded-2xl border border-white/40 dark:border-gray-700/40">
          Course not found
        </div>
      </div>
    );
  }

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

      {/* Main container with gradient background */}
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 dark:from-gray-900 dark:via-indigo-950 dark:to-purple-950 transition-colors duration-500 overflow-hidden">
        
        <Navbar />

        <div className="p-8 max-w-3xl mx-auto relative z-10">
          {/* Course title with glass effect */}
          <div className="backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 border border-white/40 dark:border-gray-700/40 rounded-3xl p-8 mb-8 shadow-2xl animate-fadeIn">
            <h1 className="text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
              {course.title}
            </h1>
            <p className="text-gray-700 dark:text-gray-300">
              Track your progress through the lessons below
            </p>
          </div>

          {/* Progress Section with glass effect */}
          <div className="backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 border border-white/40 dark:border-gray-700/40 rounded-3xl p-8 mb-8 shadow-2xl animate-fadeIn animation-delay-100">
            <div className="flex justify-between mb-3 text-gray-700 dark:text-gray-300 font-medium">
              <span>Course Progress</span>
              <span className="bg-indigo-600/20 dark:bg-indigo-400/20 px-3 py-1 rounded-full text-indigo-700 dark:text-indigo-300">
                {progress}%
              </span>
            </div>

            <div className="w-full bg-gray-200/50 dark:bg-gray-700/50 h-4 rounded-full overflow-hidden backdrop-blur-sm">
              <div
                className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 h-4 rounded-full transition-all duration-700 ease-out relative progress-bar"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
              </div>
            </div>
          </div>

          {/* Lessons list */}
          <div className="space-y-4">
            {lessons.map((lesson, index) => (
              <div
                key={lesson.id}
                className="lesson-card backdrop-blur-xl bg-white/30 dark:bg-gray-800/30 border border-white/40 dark:border-gray-700/40 rounded-2xl p-6 shadow-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:border-indigo-300/50 dark:hover:border-indigo-700/50 animate-fadeIn"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-between items-center">
                  <span
                    className={`text-lg ${
                      lesson.completed
                        ? "line-through text-gray-500 dark:text-gray-400"
                        : "text-gray-800 dark:text-gray-200"
                    }`}
                  >
                    {lesson.title}
                  </span>

                  <button
                    onClick={() => toggleLesson(lesson.id)}
                    className={`relative px-6 py-2 rounded-xl font-medium transition-all duration-300 overflow-hidden group ${
                      lesson.completed
                        ? "bg-green-500/20 text-green-700 dark:text-green-300 hover:bg-green-500/30"
                        : "bg-indigo-600/20 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-600/30"
                    }`}
                  >
                    <span className="relative z-10">
                      {lesson.completed ? "Completed ✓" : "Mark Complete"}
                    </span>
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
        .animation-delay-100 {
          animation-delay: 0.1s;
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </>
  );
}