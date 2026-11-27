"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

interface AcademyModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCourse?: string;
}

const PROGRAM_OPTIONS = [
  { value: "Website Development", label: "Website Development (16 Weeks)" },
  { value: "Mobile App Development", label: "Mobile App Development (14 Weeks)" },
  { value: "Cybersecurity Fundamentals", label: "Cybersecurity Fundamentals (12 Weeks)" },
  { value: "Data Analysis & Business Intelligence", label: "Data Analysis & Business Intelligence (10 Weeks)" },
  { value: "Microsoft Word Mastery", label: "Microsoft Word Mastery (4 Weeks)" },
  { value: "Microsoft Excel & Data Modeling", label: "Microsoft Excel & Data Modeling (6 Weeks)" },
  { value: "PowerPoint & Pitch Deck Design", label: "PowerPoint & Pitch Deck Design (4 Weeks)" },
  { value: "Computer Basics & Digital Literacy", label: "Computer Basics & Digital Literacy (4 Weeks)" },
  { value: "Project Management & Agile", label: "Project Management & Agile (8 Weeks)" },
];

export default function AcademyModal({
  isOpen,
  onClose,
  defaultCourse,
}: AcademyModalProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [program, setProgram] = useState(defaultCourse || "Website Development");
  const [mode, setMode] = useState("Hybrid / On-Campus");
  const [experience, setExperience] = useState("Beginner");
  const [submitted, setSubmitted] = useState(false);
  const [cohortId, setCohortId] = useState("");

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

  const currentProgram = program || defaultCourse || "Website Development";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `ADM-2025-${Date.now().toString().slice(-4)}`;
    setCohortId(id);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      setFullName("");
      setEmail("");
      setPhone("");
      setCity("");
    }, 2500);
  };

  return (
    <div
      aria-modal="true"
      role="dialog"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-surface-container border border-outline-variant/40 rounded-2xl shadow-2xl p-6 sm:p-8 flex flex-col gap-6 transform scale-100 transition-transform duration-300 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 pb-2 border-b border-outline-variant/30">
          <div className="flex flex-col gap-1">
            <div className="inline-flex items-center gap-2 self-start px-2.5 py-0.5 rounded-full bg-tertiary-container/30 text-tertiary font-label-code text-xs uppercase tracking-wider">
              <span>Cohort Admissions</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface">Apply for DennixHub Academy</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Join our practical cohort training. Learn hands-on, build real projects, and accelerate your career.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface-variant hover:text-on-surface transition-colors flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Icon name="close" className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 rounded-xl bg-surface-container-high/60 border border-secondary/30 flex flex-col items-center justify-center text-center gap-3">
            <div className="w-14 h-14 rounded-full bg-secondary-container/20 text-secondary-container flex items-center justify-center">
              <Icon name="school" className="w-8 h-8 text-secondary" />
            </div>
            <h4 className="font-headline-sm text-on-surface">Application Submitted!</h4>
            <p className="font-body-md text-on-surface-variant max-w-md">
              Congratulations, {fullName || "Scholar"}! Your admission dossier for the <strong className="text-secondary">{currentProgram}</strong> track has been registered. Our Academic Admissions Committee will contact you via WhatsApp / email with orientation details.
            </p>
            <span className="font-label-code text-xs text-secondary-container mt-2">
              Cohort ID: {cohortId}
            </span>
          </div>
        ) : (
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-label-code text-label-code text-on-surface uppercase tracking-wider text-xs">
                  Full Name <span className="text-error">*</span>
                </label>
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-high text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-secondary-container font-body-sm"
                  placeholder="e.g. Sarah Williams"
                  type="text"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-label-code text-label-code text-on-surface uppercase tracking-wider text-xs">
                  Email Address <span className="text-error">*</span>
                </label>
                <input
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-high text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-secondary-container font-body-sm"
                  placeholder="sarah@example.com"
                  type="email"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-label-code text-label-code text-on-surface uppercase tracking-wider text-xs">
                  Phone Number / WhatsApp <span className="text-error">*</span>
                </label>
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-high text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-secondary-container font-body-sm"
                  placeholder="+234 810 000 0000"
                  type="tel"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-label-code text-label-code text-on-surface uppercase tracking-wider text-xs">
                  Location / City <span className="text-error">*</span>
                </label>
                <input
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-high text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-secondary-container font-body-sm"
                  placeholder="e.g. Lagos, Nigeria"
                  type="text"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-label-code text-label-code text-on-surface uppercase tracking-wider text-xs">
                Track / Program of Interest <span className="text-error">*</span>
              </label>
              <select
                required
                value={currentProgram}
                onChange={(e) => setProgram(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-high text-on-surface border border-outline-variant/40 focus:outline-none focus:border-secondary-container font-body-sm"
              >
                {PROGRAM_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="font-label-code text-label-code text-on-surface uppercase tracking-wider text-xs">
                  Learning Mode <span className="text-error">*</span>
                </label>
                <div className="flex items-center gap-4 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer font-body-sm text-sm text-on-surface-variant hover:text-on-surface">
                    <input
                      checked={mode === "Hybrid / On-Campus"}
                      onChange={() => setMode("Hybrid / On-Campus")}
                      className="accent-secondary-container"
                      name="learning_mode"
                      type="radio"
                      value="Hybrid / On-Campus"
                    />
                    <span>Hybrid / Campus</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer font-body-sm text-sm text-on-surface-variant hover:text-on-surface">
                    <input
                      checked={mode === "Virtual Live Cohort"}
                      onChange={() => setMode("Virtual Live Cohort")}
                      className="accent-secondary-container"
                      name="learning_mode"
                      type="radio"
                      value="Virtual Live Cohort"
                    />
                    <span>Virtual Live</span>
                  </label>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-code text-label-code text-on-surface uppercase tracking-wider text-xs">
                  Current Experience Level
                </label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-high text-on-surface border border-outline-variant/40 focus:outline-none focus:border-secondary-container font-body-sm"
                >
                  <option value="Beginner">Beginner (Zero / Limited Coding)</option>
                  <option value="Intermediate">Intermediate (Building Projects)</option>
                  <option value="Career Switcher">Career Switcher (Non-tech to Tech)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-outline-variant/30">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface font-label-caps text-label-caps uppercase transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-label-caps text-label-caps uppercase tracking-wider hover:bg-primary-container/85 transition-all shadow-[0_0_16px_rgba(11,99,246,0.35)] cursor-pointer"
              >
                Submit Application
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
