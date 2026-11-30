"use client";

import { useState } from "react";
import {
  COURSE_CATEGORIES,
  type Course,
  type CourseCategory,
} from "@/data/academyData";
import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  ClockIcon,
  StarIcon,
} from "./Icons";
import type { AuthMode } from "./Navbar";

interface CourseShowcaseProps {
  courses: Course[];
  onOpenAuth: (mode: AuthMode) => void;
}

export default function CourseShowcase({
  courses,
  onOpenAuth,
}: CourseShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>("All");
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  const filteredCourses =
    activeCategory === "All"
      ? courses
      : courses.filter((course) => course.category === activeCategory);

  return (
    <section
      id="courses"
      className="bg-[#FAF9F6] py-20 text-[#071326] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A68216]">
              Curated Curriculum
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#071326] sm:text-5xl">
              Signature Speaking Courses
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Focused, high-impact courses designed to sharpen your voice,
              structure your ideas, and elevate your presence.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter courses by category"
            className="flex flex-wrap gap-2"
          >
            {COURSE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition sm:text-sm ${
                    isActive
                      ? "bg-[#071326] text-[#E2C15A] shadow-sm"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-[#C9A227]/60 hover:text-[#071326]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => {
            const isPreviewed = selectedCourseId === course.id;
            return (
              <article
                key={course.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A227]/60 hover:shadow-xl hover:shadow-[#071326]/5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#071326] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E2C15A]">
                      {course.category}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium text-slate-700">
                      {course.level}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#071326] transition-colors group-hover:text-[#0B1D3A]">
                    {course.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {course.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4 border-y border-slate-100 py-3 text-xs font-medium text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <ClockIcon className="h-3.5 w-3.5 text-[#A68216]" />
                      {course.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpenIcon className="h-3.5 w-3.5 text-[#A68216]" />
                      {course.lessons} Lessons
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#A68216]">
                      <StarIcon className="h-3.5 w-3.5" />
                      <span className="font-semibold text-[#071326]">
                        {course.rating}
                      </span>
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {course.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-700"
                      >
                        <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A68216]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4">
                  <div className="mb-4 flex items-end justify-between">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                        Lead Coach
                      </p>
                      <p className="text-sm font-semibold text-[#071326]">
                        {course.instructor}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                        Tuition
                      </p>
                      <p className="font-serif text-2xl font-bold text-[#071326]">
                        {course.price}
                      </p>
                    </div>
                  </div>

                  {isPreviewed ? (
                    <div className="rounded-xl border border-[#C9A227]/45 bg-[#FAF9F6] p-3 text-center">
                      <p className="text-xs font-medium text-[#071326]">
                        Demo syllabus selected ({course.format}).
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenAuth("register")}
                        className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#071326] py-2 text-xs font-semibold text-[#E2C15A] transition hover:bg-[#132B52]"
                      >
                        Reserve Seat in Demo Portal
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedCourseId(course.id)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#071326]/15 bg-[#071326] py-2.5 text-sm font-semibold text-white transition hover:bg-[#132B52] hover:text-[#E2C15A]"
                    >
                      Enroll in Course
                      <ArrowRightIcon className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
