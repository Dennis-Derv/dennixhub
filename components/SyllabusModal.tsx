"use client";

import { useEffect } from "react";
import { SYLLABUS_DATA } from "@/data/courses";
import Icon from "./Icon";

interface SyllabusModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseTitle: string;
  onApplyCourse: (courseTitle: string) => void;
}

export default function SyllabusModal({
  isOpen,
  onClose,
  courseTitle,
  onApplyCourse,
}: SyllabusModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const data = SYLLABUS_DATA[courseTitle] || SYLLABUS_DATA["Website Development"];

  return (
    <div
      aria-modal="true"
      role="dialog"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md transition-opacity duration-300"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-surface-container border border-outline-variant/40 rounded-2xl shadow-2xl p-6 sm:p-8 flex flex-col gap-6 transform transition-transform duration-300 max-h-[92vh] overflow-y-auto scale-100"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant/30">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`px-2.5 py-0.5 rounded-full font-label-caps text-label-caps uppercase tracking-wider ${data.badgeClass}`}
              >
                {data.badge}
              </span>
              <span className="inline-flex items-center gap-1 font-label-code text-label-code text-on-surface-variant">
                <Icon name="schedule" className="w-3.5 h-3.5" />
                <span>{data.duration}</span>
              </span>
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface">{courseTitle}</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close syllabus modal"
            className="w-9 h-9 rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface-variant hover:text-on-surface transition-colors flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex flex-col gap-6">
          {/* Overview & Format */}
          <div className="flex flex-col gap-2">
            <span className="font-label-caps text-label-caps uppercase tracking-wider text-secondary">
              Course Overview
            </span>
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              {data.desc}
            </p>
          </div>

          {/* Key Competencies & Outcomes */}
          <div className="flex flex-col gap-3 p-4 sm:p-5 rounded-xl bg-surface-container-low border border-outline-variant/20">
            <span className="font-label-caps text-label-caps uppercase tracking-wider text-primary flex items-center gap-1.5">
              <Icon name="stars" className="w-4 h-4 text-primary" />
              <span>Key Competencies &amp; Outcomes</span>
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-body-sm text-body-sm text-on-surface">
              {data.outcomes.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <Icon name="check_circle" className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span className="text-on-surface-variant">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Curriculum Breakdown (Modules) */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-secondary flex items-center gap-1.5">
                <Icon name="menu_book" className="w-4 h-4 text-secondary" />
                <span>Syllabus Modules &amp; Sprints</span>
              </span>
              <span className="font-label-code text-xs text-outline">Hands-on Lab Curriculum</span>
            </div>
            <div className="flex flex-col gap-2.5">
              {data.modules.map((mod, index) => (
                <div
                  key={index}
                  className="p-3.5 rounded-xl bg-surface-container-high/40 border border-outline-variant/30 hover:border-secondary/30 transition-all flex flex-col gap-1"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-secondary-container/20 text-secondary font-label-code text-xs flex items-center justify-center font-bold shrink-0">
                      {index + 1}
                    </span>
                    <span className="font-headline-sm text-sm font-semibold text-on-surface">
                      {mod.title}
                    </span>
                  </div>
                  <p className="font-body-sm text-xs text-on-surface-variant pl-7">{mod.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Prerequisites & Tools */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="p-3.5 rounded-xl bg-surface-container-high/60 border border-outline-variant/30 flex flex-col gap-1.5">
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-outline">
                Prerequisites
              </span>
              <p className="font-body-sm text-body-sm text-on-surface-variant">{data.prereq}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-surface-container-high/60 border border-outline-variant/30 flex flex-col gap-1.5">
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-outline">
                Tooling &amp; Environment
              </span>
              <p className="font-body-sm text-body-sm text-on-surface-variant">{data.tools}</p>
            </div>
          </div>
        </div>

        {/* Modal Footer / Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-outline-variant/30">
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="modal-close-syllabus flex-1 sm:flex-initial px-4 py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface font-label-caps text-label-caps uppercase transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onApplyCourse(courseTitle);
              }}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-label-caps text-label-caps uppercase tracking-wider hover:bg-primary-container/85 transition-all shadow-[0_0_16px_rgba(11,99,246,0.35)] cursor-pointer"
            >
              <span>Apply for This Course</span>
              <Icon name="arrow_forward" className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
