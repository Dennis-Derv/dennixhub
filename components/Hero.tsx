import Icon from "./Icon";

interface HeroProps {
  onOpenQuote: () => void;
  onOpenAcademy: () => void;
}

export default function Hero({ onOpenQuote, onOpenAcademy }: HeroProps) {
  return (
    <div className="relative w-full overflow-hidden">
      {/* Top Ambient Glows */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[340px] bg-primary-container/15 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-64 right-10 w-[420px] h-[260px] bg-secondary-container/10 blur-[100px] pointer-events-none rounded-full" />

      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-5 sm:pt-8 pb-12 sm:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-8 lg:gap-12 items-center">
          {/* Left: Copy & CTAs */}
          <div className="md:col-span-6 flex flex-col gap-4 sm:gap-5 lg:gap-6 items-center md:items-start text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high shadow-sm border border-outline-variant/20">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-secondary-container animate-pulse shrink-0" />
              <span className="font-label-code text-[9.5px] sm:text-[11px] lg:text-label-code text-secondary tracking-wider sm:tracking-widest uppercase whitespace-nowrap">
                Digital Agency &amp; Tech Academy
              </span>
            </div>

            <div className="flex flex-col gap-2.5 sm:gap-3">
              <h1 className="font-headline-xl text-[28px] leading-[1.15] sm:text-4xl md:text-[34px] lg:text-[56px] lg:leading-[64px] font-bold text-on-surface tracking-tight">
                Digital Agency &amp; <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary-container to-secondary">
                  Tech Academy
                </span>
              </h1>
              <p className="font-body-lg text-[12.5px] leading-[1.55] sm:text-sm md:text-[13px] lg:text-[18px] lg:leading-[28px] text-on-surface-variant max-w-[330px] sm:max-w-xl">
                Engineering high-performance software, media, and ICT enterprise infrastructure — and training
                industry-ready tech talent.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 lg:gap-4 pt-1 w-full sm:w-auto max-w-[340px] sm:max-w-none">
              <a
                className="px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 lg:py-3.5 rounded-lg bg-primary-container text-on-primary-container font-label-caps text-[11px] font-bold uppercase tracking-wider hover:bg-primary-container/90 transition-all shadow-[0_0_24px_rgba(11,99,246,0.35)] flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto whitespace-nowrap"
                href="#services"
              >
                <span>Explore Services</span>
                <Icon name="arrow_forward" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenAcademy}
                className="px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 lg:py-3.5 rounded-lg bg-surface-container-high text-on-surface font-label-caps text-[11px] font-bold uppercase tracking-wider hover:bg-surface-bright transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto border border-outline-variant/20 whitespace-nowrap"
              >
                <span>Browse Academy</span>
                <Icon name="school" className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-tertiary" />
              </button>
              <button
                type="button"
                onClick={onOpenQuote}
                className="hidden"
                aria-hidden="true"
              />
            </div>

            {/* Minimal Metrics Bar */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-2 sm:pt-4 lg:pt-6 w-full max-w-[340px] sm:max-w-md">
              <div className="flex flex-col items-center md:items-start">
                <span className="font-headline-sm text-base sm:text-lg lg:text-headline-sm font-bold text-on-surface">
                  50+
                </span>
                <span className="font-label-code text-[8.5px] sm:text-[10px] lg:text-[11px] text-outline uppercase tracking-wider whitespace-nowrap">
                  Shipped Projects
                </span>
              </div>
              <div className="flex flex-col items-center md:items-start">
                <span className="font-headline-sm text-base sm:text-lg lg:text-headline-sm font-bold text-secondary-container">
                  1.2k+
                </span>
                <span className="font-label-code text-[8.5px] sm:text-[10px] lg:text-[11px] text-outline uppercase tracking-wider whitespace-nowrap">
                  Trained Alumni
                </span>
              </div>
              <div className="flex flex-col items-center md:items-start">
                <span className="font-headline-sm text-base sm:text-lg lg:text-headline-sm font-bold text-tertiary">
                  99.9%
                </span>
                <span className="font-label-code text-[8.5px] sm:text-[10px] lg:text-[11px] text-outline uppercase tracking-wider whitespace-nowrap">
                  Uptime Delivery
                </span>
              </div>
            </div>
          </div>

          {/* Right: Sleek Preview Photo (Workspace / Innovation Lab) */}
          <div className="md:col-span-6 w-full max-w-[360px] sm:max-w-none mx-auto">
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-surface-container shadow-2xl p-1.5 sm:p-2 lg:p-2.5 border border-outline-variant/20">
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-surface-container-lowest">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  alt="Modern high-tech software engineering agency workspace and academy tech lab. Programmers and students working together around modern wooden desks with dual ultrawide monitors showing code editor, ambient blue LED lighting accents, dark modern interior, corporate tech hub atmosphere."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyCnpHTfmkVAzCVAdLsgu7DJ9Db_Rafha9qqju81FISDRxsk0hh-sGF6BGx7RYNzbodF0_NmxiP4KWj5JcebtLKzM15pIO3ThIfZwZEul3fqUyocH-VfYzklz9tZsGc1toLtsnBU4ZVg7Xu5CFBLweU1rMUP70gQcu62zvPwBPk6rsvx_B1uG9-mpLe3Tchna8_ul918h5X5XpD0svmz9e2mhu9YE0j8ROJwgVNSg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 via-transparent to-transparent" />
                {/* Subtle status overlay on larger screens */}
                <div className="hidden lg:flex absolute bottom-4 left-4 right-4 items-center justify-between p-3 rounded-xl bg-surface-container-high/90 backdrop-blur-md shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary-container/20 flex items-center justify-center text-primary">
                      <Icon name="domain" className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-caps text-label-caps uppercase text-on-surface tracking-wider">
                        DennixHub Campus &amp; Studio
                      </span>
                      <span className="font-label-code text-label-code text-outline">
                        Collaborative Lab • Live Cohorts Active
                      </span>
                    </div>
                  </div>
                  <span className="font-label-code text-label-code text-secondary-container font-semibold">
                    HQ Operational
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
