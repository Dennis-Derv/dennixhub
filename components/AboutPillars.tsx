import Icon from "./Icon";

export default function AboutPillars() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20 w-full" id="about">
      <div className="flex flex-col gap-8 sm:gap-12">
        <div className="flex flex-col gap-1.5 sm:gap-2">
          <span className="font-label-code text-label-code text-secondary uppercase tracking-widest">
            04 / ABOUT DENNIXHUB
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            The 3-Pillar Operational Model
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
            We removed the divide between education and market delivery through a structured progression path.
          </p>
        </div>

        {/* Concise Who We Are Block */}
        <div className="p-5 sm:p-6 lg:p-8 rounded-2xl bg-surface-container-low flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 shadow-sm border border-outline-variant/20">
          <div className="flex flex-col gap-2 max-w-4xl">
            <div className="inline-flex items-center gap-2 self-start px-2.5 py-1 rounded-md bg-surface-container-high text-primary font-label-code text-xs uppercase tracking-wider">
              <Icon name="verified" className="w-3.5 h-3.5 text-primary" />
              <span>Who We Are</span>
            </div>
            <p className="font-body-lg text-body-lg text-on-surface">
              DennixHub Limited is a digital technology agency and practical tech academy. We engineer
              production software, media, and ICT infrastructure for organizations while training
              industry-ready talent through hands-on execution.
            </p>
          </div>
        </div>

        {/* Dedicated Mission and Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Mission Card */}
          <div className="p-5 sm:p-6 lg:p-8 rounded-2xl bg-surface-container flex flex-col gap-3 sm:gap-4 shadow-sm border border-outline-variant/20 hover:border-primary/40 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-container/20 flex items-center justify-center text-primary">
                <Icon name="flag" className="w-5 h-5 text-primary" />
              </div>
              <span className="font-label-caps text-label-caps uppercase text-primary tracking-wider">
                Our Mission
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface leading-relaxed">
              To deliver resilient, cutting-edge software and ICT solutions for modern enterprises while
              equipping emerging tech talent with practical, production-grade skills that drive measurable
              global impact.
            </p>
          </div>

          {/* Vision Card */}
          <div className="p-5 sm:p-6 lg:p-8 rounded-2xl bg-surface-container flex flex-col gap-3 sm:gap-4 shadow-sm border border-outline-variant/20 hover:border-secondary/40 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary-container/20 flex items-center justify-center text-secondary">
                <Icon name="visibility" className="w-5 h-5 text-secondary" />
              </div>
              <span className="font-label-caps text-label-caps uppercase text-secondary tracking-wider">
                Our Vision
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface leading-relaxed">
              To become Africa&apos;s premier dual-engine ecosystem where elite digital engineering and intensive tech
              education converge to build world-class digital economies.
            </p>
          </div>
        </div>

        {/* 3-Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {/* Pillar 01: Learn */}
          <div className="p-5 sm:p-6 lg:p-8 rounded-2xl bg-surface-container flex flex-col gap-4 sm:gap-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="font-label-code text-headline-sm text-secondary-container">01</span>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-high font-label-code text-label-code text-secondary">
                Foundations
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-headline-md text-headline-md text-on-surface">Learn</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Hands-on mastery of fundamental engineering architectures, cybersecurity practices, and multimedia
                production tools under senior practitioner supervision.
              </p>
            </div>
            <ul className="flex flex-col gap-2 pt-2 font-body-sm text-body-sm text-on-surface-variant">
              <li className="flex items-center gap-2">
                <Icon name="check" className="w-4 h-4 text-secondary shrink-0" />
                <span>Intensive technical curriculum</span>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="check" className="w-4 h-4 text-secondary shrink-0" />
                <span>Interactive coding &amp; lab sandboxes</span>
              </li>
            </ul>
          </div>

          {/* Pillar 02: Build */}
          <div className="p-5 sm:p-6 lg:p-8 rounded-2xl bg-surface-container flex flex-col gap-4 sm:gap-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="font-label-code text-headline-sm text-primary">02</span>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-high font-label-code text-label-code text-primary">
                Production
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-headline-md text-headline-md text-on-surface">Build</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Trainees and agency engineers collaborate on live production environments, client digital assets,
                network builds, and commercial codebases.
              </p>
            </div>
            <ul className="flex flex-col gap-2 pt-2 font-body-sm text-body-sm text-on-surface-variant">
              <li className="flex items-center gap-2">
                <Icon name="check" className="w-4 h-4 text-primary shrink-0" />
                <span>Real commercial client contracts</span>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="check" className="w-4 h-4 text-primary shrink-0" />
                <span>Code reviews &amp; production pipelines</span>
              </li>
            </ul>
          </div>

          {/* Pillar 03: Earn */}
          <div className="p-5 sm:p-6 lg:p-8 rounded-2xl bg-surface-container flex flex-col gap-4 sm:gap-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="font-label-code text-headline-sm text-tertiary">03</span>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-high font-label-code text-label-code text-tertiary">
                Market
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-headline-md text-headline-md text-on-surface">Earn</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Graduates deploy their skills into high-paying global remote roles, enterprise ICT consulting
                engagements, and direct freelance contracts.
              </p>
            </div>
            <ul className="flex flex-col gap-2 pt-2 font-body-sm text-body-sm text-on-surface-variant">
              <li className="flex items-center gap-2">
                <Icon name="check" className="w-4 h-4 text-tertiary shrink-0" />
                <span>Direct agency project placement</span>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="check" className="w-4 h-4 text-tertiary shrink-0" />
                <span>Global tech career readiness</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
