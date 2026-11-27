"use client";

import { useState } from "react";
import Icon from "./Icon";

interface NavbarProps {
  onOpenQuote: () => void;
  onOpenAcademy: (courseName?: string) => void;
}

export default function Navbar({ onOpenQuote, onOpenAcademy }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface-container-lowest/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.4)]">
      <div className="h-14 sm:h-16 md:h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <a href="#" className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="p-0.5 sm:p-1 rounded-full bg-surface-container-high/60 backdrop-blur-md ring-1 ring-secondary-container/30 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="DennixHub Limited Logo"
              className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full object-contain"
              src="/logo.png"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-headline-sm text-[15px] sm:text-base md:text-headline-sm font-bold text-on-surface tracking-tight leading-none">
              DennixHub Limited
            </span>
          </div>
        </a>

        {/* Desktop Navigation without dropdowns */}
        <nav className="hidden xl:flex items-center gap-8">
          <a
            className="px-3 py-2 rounded-lg font-body-sm text-body-sm text-on-surface-variant hover:bg-surface-bright hover:text-on-surface transition-all"
            href="#"
          >
            Home
          </a>
          <a
            className="px-3 py-2 rounded-lg font-body-sm text-body-sm text-on-surface-variant hover:bg-surface-bright hover:text-on-surface transition-all"
            href="#services"
          >
            Services
          </a>
          <a
            className="px-3 py-2 rounded-lg font-body-sm text-body-sm text-on-surface-variant hover:bg-surface-bright hover:text-on-surface transition-all"
            href="#academy"
          >
            Academy
          </a>
          <a
            className="px-3 py-2 rounded-lg font-body-sm text-body-sm text-on-surface-variant hover:bg-surface-bright hover:text-on-surface transition-all"
            href="#about"
          >
            About Us
          </a>
          <a
            className="px-3 py-2 rounded-lg font-body-sm text-body-sm text-on-surface-variant hover:bg-surface-bright hover:text-on-surface transition-all"
            href="#contact"
          >
            Contact
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            className="hidden sm:inline-flex items-center px-3 md:px-4 py-1.5 md:py-2 rounded-lg bg-tertiary-container/30 text-tertiary-fixed hover:bg-tertiary-container/60 hover:text-on-tertiary-container transition-all ring-1 ring-tertiary/30 font-label-caps text-[10px] md:text-label-caps uppercase tracking-wider"
            href="#testimonials"
          >
            Testimonial
          </a>
          <button
            onClick={onOpenQuote}
            className="quote-trigger hidden sm:inline-flex items-center px-3 md:px-4 py-1.5 md:py-2 rounded-lg bg-primary-container text-on-primary-container hover:bg-primary-container/80 transition-all shadow-[0_0_16px_rgba(11,99,246,0.35)] font-label-caps text-[10px] md:text-label-caps uppercase tracking-wider cursor-pointer"
          >
            Get a Quote
          </button>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="xl:hidden w-9 h-9 rounded-lg hover:bg-surface-container-high flex items-center justify-center text-on-surface cursor-pointer transition-colors"
          >
            <Icon name={mobileMenuOpen ? "close" : "menu"} className="w-5 h-5 text-on-surface" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-low border-b border-outline-variant/30 px-6 py-6 flex flex-col gap-4">
          <a
            onClick={() => setMobileMenuOpen(false)}
            href="#"
            className="py-2 text-on-surface font-body-md"
          >
            Home
          </a>
          <a
            onClick={() => setMobileMenuOpen(false)}
            href="#services"
            className="py-2 text-on-surface-variant hover:text-on-surface font-body-md"
          >
            Services
          </a>
          <a
            onClick={() => setMobileMenuOpen(false)}
            href="#academy"
            className="py-2 text-on-surface-variant hover:text-on-surface font-body-md"
          >
            Academy
          </a>
          <a
            onClick={() => setMobileMenuOpen(false)}
            href="#about"
            className="py-2 text-on-surface-variant hover:text-on-surface font-body-md"
          >
            About Us
          </a>
          <a
            onClick={() => setMobileMenuOpen(false)}
            href="#testimonials"
            className="py-2 text-on-surface-variant hover:text-on-surface font-body-md"
          >
            Testimonials
          </a>
          <a
            onClick={() => setMobileMenuOpen(false)}
            href="#contact"
            className="py-2 text-on-surface-variant hover:text-on-surface font-body-md"
          >
            Contact
          </a>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAcademy();
              }}
              className="w-full py-3 rounded-lg bg-surface-container-high text-on-surface font-label-caps text-label-caps uppercase tracking-wider cursor-pointer"
            >
              Apply for Academy
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="w-full py-3 rounded-lg bg-primary-container text-on-primary-container font-label-caps text-label-caps uppercase tracking-wider shadow-md cursor-pointer"
            >
              Request Project Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
