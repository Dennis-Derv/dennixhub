"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail("");
        setSubscribed(false);
      }, 4000);
    }
  };

  return (
    <footer className="w-full bg-surface-container-lowest relative z-10 pt-12 pb-8 sm:pt-16 sm:pb-12 shadow-[0_-1px_12px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-8 sm:pb-12">
          {/* Company Bio */}
          <div className="lg:col-span-4 flex flex-col gap-3.5 sm:gap-4">
            <div className="flex items-center gap-3">
              <div className="p-1 rounded-full bg-surface-container-high/60 ring-1 ring-secondary-container/30 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="DennixHub Logo"
                  className="w-6 h-6 rounded-full object-contain"
                  src="/logo.png"
                />
              </div>
              <span className="font-headline-sm text-base sm:text-headline-sm text-on-surface tracking-tight font-bold">
                DennixHub Limited
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">
              Pioneering high-velocity software engineering, digital transformation, and specialized hands-on
              technological skill mastery through our global dual-engine agency &amp; academy.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-secondary font-label-code text-[11px] sm:text-label-code ring-1 ring-secondary/20">
                ISO 9001:2015
              </span>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-primary font-label-code text-[11px] sm:text-label-code ring-1 ring-primary/20">
                Accredited Agency
              </span>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-tertiary font-label-code text-[11px] sm:text-label-code ring-1 ring-tertiary/20">
                Global Tech Partner
              </span>
            </div>
          </div>

          {/* Mobile 2-Column Links Grid (Services & Academy) */}
          <div className="grid grid-cols-2 gap-6 lg:col-span-4 lg:grid-cols-2">
            {/* Services Links */}
            <div className="flex flex-col gap-2.5 sm:gap-3">
              <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">
                Services
              </span>
              <div className="flex flex-col gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <a className="hover:text-on-surface transition-colors" href="#services">
                  Website Dev
                </a>
                <a className="hover:text-on-surface transition-colors" href="#services">
                  Mobile Apps
                </a>
                <a className="hover:text-on-surface transition-colors" href="#services">
                  Video Production
                </a>
                <a className="hover:text-on-surface transition-colors" href="#services">
                  ICT Infrastructure
                </a>
                <a className="hover:text-on-surface transition-colors" href="#services">
                  AI Animation
                </a>
              </div>
            </div>

            {/* Academy Links */}
            <div className="flex flex-col gap-2.5 sm:gap-3">
              <span className="font-label-caps text-label-caps text-tertiary uppercase tracking-widest">
                Academy
              </span>
              <div className="flex flex-col gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <a className="hover:text-on-surface transition-colors" href="#academy">
                  Software Engineering
                </a>
                <a className="hover:text-on-surface transition-colors" href="#academy">
                  Cybersecurity Defense
                </a>
                <a className="hover:text-on-surface transition-colors" href="#academy">
                  Data Analytics
                </a>
                <a className="hover:text-on-surface transition-colors" href="#academy">
                  Office Productivity
                </a>
                <a className="hover:text-on-surface transition-colors" href="#academy">
                  Professional Certs
                </a>
              </div>
            </div>
          </div>

          {/* Enterprise Newsletter */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <span className="font-label-caps text-label-caps text-primary uppercase tracking-widest">
              Enterprise Intelligence
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Subscribe to our quarterly research dispatches on software architectures, AI workflows, and tech career
              roadmaps.
            </p>
            {subscribed ? (
              <div className="p-3 rounded-lg bg-surface-container-high text-secondary flex items-center gap-2 font-body-sm">
                <Icon name="check_circle" className="w-4 h-4 text-secondary shrink-0" />
                <span>Thank you! You are now subscribed to Enterprise Intelligence.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-lg bg-surface-container-high/80 text-on-surface font-body-sm text-body-sm placeholder:text-outline focus:outline-none ring-1 ring-outline-variant focus:ring-secondary-container"
                  placeholder="engineer@domain.com"
                  type="email"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-secondary-container text-on-secondary-container font-label-caps text-label-caps uppercase hover:bg-secondary-fixed transition-colors shrink-0 cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-surface-bright transition-all"
              >
                <Icon name="code" className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-surface-bright transition-all"
              >
                <Icon name="terminal" className="w-4 h-4" />
              </a>
              <a
                href="#about"
                className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-surface-bright transition-all"
              >
                <Icon name="hub" className="w-4 h-4" />
              </a>
              <a
                href="mailto:contact@dennixhub.com"
                className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-surface-bright transition-all"
              >
                <Icon name="mail" className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Legal & Copyright */}
        <div className="pt-6 sm:pt-8 mt-2 sm:mt-4 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 font-label-code text-[11px] sm:text-label-code text-outline border-t border-outline-variant/20 text-center md:text-left">
          <p>© 2025 DennixHub Limited. All engineering rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a className="hover:text-on-surface transition-colors" href="#">
              Privacy Policy
            </a>
            <a className="hover:text-on-surface transition-colors" href="#">
              Service Terms
            </a>
            <a className="hover:text-on-surface transition-colors" href="#">
              Security Protocol
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
