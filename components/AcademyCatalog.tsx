"use client";

import { useState } from "react";
import { COURSES, Course } from "@/data/courses";
import Icon from "./Icon";

interface AcademyCatalogProps {
  onViewSyllabus: (courseTitle: string) => void;
  onApplyCourse: (courseTitle: string) => void;
}

type CategoryType = "all" | "software" | "cybersecurity" | "data" | "office" | "professional";

const CATEGORIES: { label: string; value: CategoryType }[] = [
  { label: "All Programs", value: "all" },
  { label: "Software Development", value: "software" },
  { label: "Cybersecurity", value: "cybersecurity" },
  { label: "Data & Analytics", value: "data" },
  { label: "Office Productivity", value: "office" },
  { label: "Professional Skills", value: "professional" },
];

const ITEMS_PER_PAGE = 3;

export default function AcademyCatalog({
  onViewSyllabus,
  onApplyCourse,
}: AcademyCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryType>("office");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredCourses = COURSES.filter((course) => {
    if (activeCategory === "all") return true;
    return course.category === activeCategory;
  });

  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / ITEMS_PER_PAGE));
  const validPage = Math.min(currentPage, totalPages);
  const startIndex = (validPage - 1) * ITEMS_PER_PAGE;
  const currentCourses = filteredCourses.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleCategoryChange = (category: CategoryType) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  return (
    <section className="w-full bg-surface-container-lowest py-12 sm:py-16 lg:py-20" id="academy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-8 sm:gap-10">
        {/* Section Header & Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 pb-2 sm:pb-4">
          <div className="flex flex-col gap-1.5 sm:gap-2 max-w-2xl">
            <span className="font-label-code text-label-code text-secondary uppercase tracking-widest">
              INDUSTRY CURRICULUMS
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Specialized Engineering &amp; Professional Tracks
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Explore cohort programs structured with project sprints, active mentorship, and practical evaluations.
            </p>
          </div>

          {/* Category Filter Pill Bar */}
          <div
            className="flex flex-wrap items-center gap-1.5 sm:gap-2 p-2 sm:p-1.5 rounded-2xl lg:rounded-full bg-surface-container-low/90 backdrop-blur-md ring-1 ring-outline-variant/30 self-start lg:self-auto w-full lg:w-auto"
            id="course-filter-container"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  onClick={() => handleCategoryChange(cat.value)}
                  className={`course-filter-btn px-3 sm:px-4 py-1.5 rounded-full font-body-sm text-[11px] sm:text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#0b63f6] text-white shadow-md"
                      : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Complete Dedicated Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6" id="catalog-course-grid">
          {currentCourses.map((course: Course) => (
            <div
              key={course.id}
              className="academy-catalog-card group flex flex-col justify-between rounded-2xl bg-surface-container p-4 sm:p-6 ring-1 ring-outline-variant/30 hover:ring-secondary/40 transition-all duration-300 shadow-md hover:-translate-y-1"
            >
              <div className="flex flex-col">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={course.title}
                  className="w-full h-44 object-cover rounded-xl mb-4 group-hover:scale-[1.02] transition-transform duration-300 bg-surface-container-lowest"
                  referrerPolicy="no-referrer"
                  src={course.image}
                />
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`px-2.5 py-1 rounded-full font-label-caps text-label-caps uppercase tracking-wider ${course.badgeColorClass}`}
                  >
                    {course.categoryLabel}
                  </span>
                  <span className="font-label-code text-label-code text-on-surface-variant">
                    {course.duration}
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-secondary transition-colors">
                  {course.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-2 mb-4 leading-relaxed">
                  {course.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {course.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-surface-container-low text-on-surface-variant font-label-code text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex items-center gap-2 sm:gap-3 border-t border-outline-variant/30">
                <button
                  onClick={() => onViewSyllabus(course.title)}
                  className="syllabus-trigger flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-2.5 sm:px-3 rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface hover:text-secondary font-label-caps text-[10px] sm:text-label-caps uppercase transition-all ring-1 ring-outline-variant/40 cursor-pointer whitespace-nowrap"
                >
                  <Icon name="description" className="w-3.5 h-3.5 shrink-0" />
                  <span>View Syllabus</span>
                </button>
                <button
                  onClick={() => onApplyCourse(course.title)}
                  className="academy-trigger flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-2.5 sm:px-3 rounded-lg bg-primary-container text-on-primary-container font-label-caps text-[10px] sm:text-label-caps uppercase hover:bg-primary-container/85 transition-all shadow-md cursor-pointer whitespace-nowrap"
                >
                  <span>Apply for Course →</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Academy Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-2" id="academy-pagination">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={validPage === 1}
              className={`px-3.5 py-2 rounded-lg font-label-code text-label-code border border-outline-variant/40 transition-all flex items-center gap-1 ${
                validPage === 1
                  ? "bg-surface-container text-outline cursor-not-allowed opacity-50"
                  : "bg-surface-container-high text-on-surface hover:border-secondary-container hover:text-secondary cursor-pointer"
              }`}
            >
              <Icon name="chevron_left" className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-9 h-9 rounded-lg font-label-code text-label-code transition-all cursor-pointer ${
                  page === validPage
                    ? "bg-primary-container text-on-primary-container shadow-md"
                    : "bg-surface-container-high text-on-surface-variant border border-outline-variant/40 hover:text-on-surface hover:border-secondary-container"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={validPage === totalPages}
              className={`px-3.5 py-2 rounded-lg font-label-code text-label-code border border-outline-variant/40 transition-all flex items-center gap-1 ${
                validPage === totalPages
                  ? "bg-surface-container text-outline cursor-not-allowed opacity-50"
                  : "bg-surface-container-high text-on-surface hover:border-secondary-container hover:text-secondary cursor-pointer"
              }`}
            >
              <span>Next</span>
              <Icon name="chevron_right" className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
