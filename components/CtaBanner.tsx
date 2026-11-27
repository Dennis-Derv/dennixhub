import Icon from "./Icon";

interface CtaBannerProps {
  onOpenQuote: () => void;
  onOpenAcademy: () => void;
}

export default function CtaBanner({ onOpenQuote, onOpenAcademy }: CtaBannerProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pb-14 sm:pb-24 pt-6 sm:pt-12 w-full" id="contact">
      <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-surface-container via-surface-container-high to-surface-container-low p-5 sm:p-8 lg:p-14 shadow-2xl relative overflow-hidden">
        {/* Subtle Decorative SVG Sparkline/Circuit */}
        <div className="absolute -right-20 -bottom-20 w-64 h-64 sm:w-96 sm:h-96 opacity-10 pointer-events-none text-primary">
          <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="80" strokeDasharray="6 6" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="50" strokeWidth="1.5" />
            <path d="M 20 100 H 180 M 100 20 V 180" strokeWidth="1" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-10">
          <div className="flex flex-col gap-3 sm:gap-4 max-w-xl">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-surface-container-highest text-secondary font-label-code text-label-code uppercase tracking-wider">
              <span>Direct Engagements</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Ready to work with us or enroll in training?
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Reach our engineering team for enterprise project scoping or speak with an academic admissions advisor today.
            </p>

            {/* Contact details snippet */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-6 pt-1 sm:pt-2 font-label-code text-label-code text-on-surface">
              <a
                href="tel:+2348000336649"
                className="flex items-center gap-2 hover:text-secondary transition-colors"
              >
                <Icon name="call" className="w-4 h-4 text-secondary" />
                <span>+234 (0) 800-DENNIX</span>
              </a>
              <a
                href="mailto:contact@dennixhub.com"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Icon name="mail" className="w-4 h-4 text-primary" />
                <span>contact@dennixhub.com</span>
              </a>
            </div>
          </div>

          {/* Action Button Stack */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full lg:w-auto">
            <button
              onClick={onOpenQuote}
              className="quote-trigger w-full sm:w-auto px-5 py-3 sm:px-8 sm:py-4 rounded-xl bg-primary-container text-on-primary-container font-label-caps text-label-caps uppercase tracking-wider hover:bg-primary-container/90 transition-all text-center shadow-[0_0_20px_rgba(11,99,246,0.3)] cursor-pointer"
            >
              Request Project Quote
            </button>
            <button
              onClick={onOpenAcademy}
              className="academy-trigger w-full sm:w-auto px-5 py-3 sm:px-8 sm:py-4 rounded-xl bg-surface-container-lowest text-on-surface font-label-caps text-label-caps uppercase tracking-wider hover:bg-surface-bright transition-all text-center shadow-sm cursor-pointer"
            >
              Apply for Academy
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
