"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export default function QuoteModal({ isOpen, onClose, defaultService }: QuoteModalProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService || "Website Development");
  const [budget, setBudget] = useState("");
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");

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

  const currentService = service || defaultService || "Website Development";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomTicket = `DH-${Date.now().toString().slice(-6)}`;
    setTicketId(randomTicket);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      setFullName("");
      setEmail("");
      setCompany("");
      setPhone("");
      setBudget("");
      setBrief("");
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
            <div className="inline-flex items-center gap-2 self-start px-2.5 py-0.5 rounded-full bg-primary-container/20 text-primary font-label-code text-xs uppercase tracking-wider">
              <span>Enterprise Engagements</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface">Request a Project Quote</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Tell us about your technical requirements and business goals.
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
              <Icon name="verified" className="w-8 h-8 text-secondary" />
            </div>
            <h4 className="font-headline-sm text-on-surface">Quote Request Received!</h4>
            <p className="font-body-md text-on-surface-variant max-w-md">
              Thank you, {fullName || "Partner"}. Our engineering solutions team has received your project parameters and will dispatch a preliminary technical estimate within 24 hours.
            </p>
            <span className="font-label-code text-xs text-secondary-container mt-2">
              Reference Ticket: {ticketId}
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
                  placeholder="e.g. Alex Morgan"
                  type="text"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-label-code text-label-code text-on-surface uppercase tracking-wider text-xs">
                  Work Email <span className="text-error">*</span>
                </label>
                <input
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-high text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-secondary-container font-body-sm"
                  placeholder="alex@company.com"
                  type="email"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-label-code text-label-code text-on-surface uppercase tracking-wider text-xs">
                  Company / Organization
                </label>
                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-high text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-secondary-container font-body-sm"
                  placeholder="e.g. Sterling Ventures"
                  type="text"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-label-code text-label-code text-on-surface uppercase tracking-wider text-xs">
                  Phone Number (+234 format)
                </label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-high text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-secondary-container font-body-sm"
                  placeholder="+234 800 000 0000"
                  type="tel"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-label-code text-label-code text-on-surface uppercase tracking-wider text-xs">
                  Service Needed <span className="text-error">*</span>
                </label>
                <select
                  required
                  value={currentService}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-high text-on-surface border border-outline-variant/40 focus:outline-none focus:border-secondary-container font-body-sm"
                >
                  <option value="Website Development">Website Development</option>
                  <option value="Mobile App Development">Mobile App Development</option>
                  <option value="Video & Media Production">Video &amp; Media Production</option>
                  <option value="ICT Enterprise Infrastructure">ICT Enterprise Infrastructure</option>
                  <option value="AI Animation & Procedural VFX">AI Animation &amp; Procedural VFX</option>
                  <option value="Custom Solution">Custom Enterprise Solution</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="font-label-code text-label-code text-on-surface uppercase tracking-wider text-xs">
                  Estimated Budget / Timeline
                </label>
                <input
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-high text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-secondary-container font-body-sm"
                  placeholder="e.g. $5k - $15k / 6 Weeks"
                  type="text"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-label-code text-label-code text-on-surface uppercase tracking-wider text-xs">
                Project Brief / Details <span className="text-error">*</span>
              </label>
              <textarea
                required
                rows={3}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-high text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:border-secondary-container font-body-sm resize-none"
                placeholder="Provide a summary of goals, scope, and technical requirements..."
              />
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
                Submit Quote Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
