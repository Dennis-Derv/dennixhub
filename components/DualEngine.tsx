import Icon from "./Icon";

interface DualEngineProps {
  onOpenQuote: () => void;
  onOpenAcademy: () => void;
}

export default function DualEngine({ onOpenQuote, onOpenAcademy }: DualEngineProps) {
  return (
    <section className="w-full bg-surface-container-lowest py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-8 sm:gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
          <div className="flex flex-col gap-1.5 sm:gap-2">
            <div className="flex items-center gap-2">
              <span className="font-label-code text-label-code text-secondary uppercase tracking-widest">
                01 / DUAL ENGINE
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Integrated Tech Ecosystem</h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            A synchronized operational model where agency production directly informs curriculum, and academy
            graduates reinforce client delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
          {/* Engine Card 1: Agency */}
          <div className="group flex flex-col justify-between p-5 sm:p-6 lg:p-8 rounded-2xl bg-surface-container hover:bg-surface-container-high transition-all shadow-md">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-primary-container/20 flex items-center justify-center text-primary">
                  <Icon name="terminal" className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full bg-surface-container-highest text-primary font-label-code text-label-code uppercase tracking-wider">
                  Enterprise Build
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors">
                  Digital Technology Agency
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Full-lifecycle engineering for digital systems. We architect responsive web platforms, cross-platform
                  mobile apps, mission-critical ICT infrastructure, and high-impact media animations.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-2.5 py-1 rounded-md bg-surface-container-low text-on-surface-variant font-label-code text-label-code">
                  Web Applications
                </span>
                <span className="px-2.5 py-1 rounded-md bg-surface-container-low text-on-surface-variant font-label-code text-label-code">
                  iOS &amp; Android
                </span>
                <span className="px-2.5 py-1 rounded-md bg-surface-container-low text-on-surface-variant font-label-code text-label-code">
                  ICT Networks
                </span>
                <span className="px-2.5 py-1 rounded-md bg-surface-container-low text-on-surface-variant font-label-code text-label-code">
                  AI &amp; 3D Video
                </span>
              </div>
            </div>
            <div className="pt-6 sm:pt-8 flex flex-wrap items-center justify-between gap-3">
              <a
                className="inline-flex items-center gap-2 font-label-caps text-label-caps text-secondary-container hover:text-secondary uppercase tracking-wider cursor-pointer"
                href="#services"
              >
                <span>View Services &amp; Capabilities</span>
                <Icon name="arrow_forward" className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenQuote}
                className="font-label-code text-xs text-outline hover:text-primary transition-colors cursor-pointer"
              >
                Quote Project
              </button>
            </div>
          </div>

          {/* Engine Card 2: Academy */}
          <div className="group flex flex-col justify-between p-5 sm:p-6 lg:p-8 rounded-2xl bg-surface-container hover:bg-surface-container-high transition-all shadow-md">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-tertiary-container/30 flex items-center justify-center text-tertiary">
                  <Icon name="school" className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full bg-surface-container-highest text-tertiary font-label-code text-label-code uppercase tracking-wider">
                  Career Acceleration
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-tertiary transition-colors">
                  Technology Academy
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Intensive, outcome-driven tech schooling. Students master production stacks under direct mentorship,
                  ship real-world software, and transition directly into enterprise contracts and tech careers.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-2.5 py-1 rounded-md bg-surface-container-low text-on-surface-variant font-label-code text-label-code">
                  Full-Stack Dev
                </span>
                <span className="px-2.5 py-1 rounded-md bg-surface-container-low text-on-surface-variant font-label-code text-label-code">
                  Cyber Defense
                </span>
                <span className="px-2.5 py-1 rounded-md bg-surface-container-low text-on-surface-variant font-label-code text-label-code">
                  Data Analytics
                </span>
                <span className="px-2.5 py-1 rounded-md bg-surface-container-low text-on-surface-variant font-label-code text-label-code">
                  Workplace Exec
                </span>
              </div>
            </div>
            <div className="pt-8 flex items-center justify-between">
              <a
                className="inline-flex items-center gap-2 font-label-caps text-label-caps text-tertiary hover:text-tertiary-fixed uppercase tracking-wider cursor-pointer"
                href="#academy"
              >
                <span>View Academy Curriculum</span>
                <Icon name="arrow_forward" className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenAcademy}
                className="font-label-code text-xs text-outline hover:text-tertiary transition-colors cursor-pointer"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
