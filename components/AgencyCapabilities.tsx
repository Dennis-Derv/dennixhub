import Icon from "./Icon";

interface AgencyCapabilitiesProps {
  onOpenQuote: (service?: string) => void;
}

export default function AgencyCapabilities({ onOpenQuote }: AgencyCapabilitiesProps) {
  return (
    <section id="services" className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 py-14 sm:py-20 w-full">
      <div className="flex flex-col gap-8 sm:gap-12">
        <div className="flex flex-col gap-2">
          <span className="font-label-code text-label-code text-secondary uppercase tracking-widest">
            02 / CORE SOLUTIONS
          </span>
          <h2 className="font-headline-lg text-2xl sm:text-headline-lg text-on-surface">Agency Capabilities</h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            Straight-to-the-point digital execution for growing companies and public institutions.
          </p>
        </div>

        {/* Bento-style 5 Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {/* 1. Website Dev */}
          <div
            onClick={() => onOpenQuote("Website Development")}
            className="group flex flex-col rounded-2xl bg-surface-container overflow-hidden hover:bg-surface-container-high transition-all shadow-md cursor-pointer"
          >
            <div className="relative w-full h-48 bg-surface-container-lowest overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
                alt="Software engineer desk setup with wide curved screen displaying clean modern code editor with HTML CSS React code, sleek mechanical keyboard, subtle blue bias lighting, minimal tech aesthetic."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkaZ2MF-_uWG10NUSv7lGlz9CMIUMgv_RL2fCLTonCRmTAdZWMeheXGo2ZvFzvisBzp2jYgoDm7l-SXNszscATyuYnSJa0z-ELL0Bu2B7n5Db4BfwUP9UqG4iI2vh6dLeA2g6-TuXTgMqQbgjzIWkBmqFNf8peG-ettrWzykzXwF0yxPjYaQs3cOa8LL4SxhnTuV5NcO2OyQBLukD3RxUTG9Yv2m1zLUxU1LilDpQ"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-surface-container-lowest/80 backdrop-blur-md text-primary font-label-code text-label-code">
                01
              </span>
            </div>
            <div className="p-6 flex flex-col gap-2 flex-grow justify-between">
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-secondary-container transition-colors">
                  Website Development
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Modern responsive web applications, secure APIs, content platforms, and e-commerce architectures.
                </p>
              </div>
              <div className="pt-4 flex items-center justify-between text-outline group-hover:text-on-surface transition-colors">
                <span className="font-label-code text-label-code">React • Next.js • Node</span>
                <Icon name="arrow_outward" className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* 2. Mobile App Development */}
          <div
            onClick={() => onOpenQuote("Mobile App Development")}
            className="group flex flex-col rounded-2xl bg-surface-container overflow-hidden hover:bg-surface-container-high transition-all shadow-md cursor-pointer"
          >
            <div className="relative w-full h-48 bg-surface-container-lowest overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
                alt="Modern smartphone and tablet on sleek stand displaying clean wireframe user interface app dashboard with ambient cyan and cobalt blue studio lighting."
                src="/mobile-tablet-showcase.jpg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-surface-container-lowest/80 backdrop-blur-md text-primary font-label-code text-label-code">
                02
              </span>
            </div>
            <div className="p-6 flex flex-col gap-2 flex-grow justify-between">
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-secondary-container transition-colors">
                  Mobile App Development
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Cross-platform iOS and Android applications with offline sync, biometric security, and clean UX flows.
                </p>
              </div>
              <div className="pt-4 flex items-center justify-between text-outline group-hover:text-on-surface transition-colors">
                <span className="font-label-code text-label-code">Flutter • React Native • Swift</span>
                <Icon name="arrow_outward" className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* 3. Video Editing & 3D Media */}
          <div
            onClick={() => onOpenQuote("Video & Media Production")}
            className="group flex flex-col rounded-2xl bg-surface-container overflow-hidden hover:bg-surface-container-high transition-all shadow-md cursor-pointer"
          >
            <div className="relative w-full h-48 bg-surface-container-lowest overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
                alt="Professional video editor with headphones color grading footage on dual monitors with DaVinci Resolve color grading console, audio interface, and cinematic blue studio lighting."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYYYYMTZClwGAygNHbU9dFYxchOy72vskExSvGnqwkvHCYye1zLCFY4FSUTe1yE2_EhUQYwPt3XTACEv3ZXY8A5X7lGKM2EbKrMYx5x6sQwl29GwfA4Ul0N0yBXpanP06XzPzBkUguNz-i-7d1GLriKyifnSFIrWjeb8LVyVmpfGxrdSEhtDOH5vm9-HKBMcUuFGsE4PqdMFoZMlFfQmK-a6hEBoTK8QCLTbxUVdM"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-surface-container-lowest/80 backdrop-blur-md text-primary font-label-code text-label-code">
                03
              </span>
            </div>
            <div className="p-6 flex flex-col gap-2 flex-grow justify-between">
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-secondary-container transition-colors">
                  Video &amp; Media Production
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  High-fidelity corporate promos, product commercial videos, color mastering, and multi-track audio
                  engineering.
                </p>
              </div>
              <div className="pt-4 flex items-center justify-between text-outline group-hover:text-on-surface transition-colors">
                <span className="font-label-code text-label-code">Premiere • DaVinci • VFX</span>
                <Icon name="arrow_outward" className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* 4. ICT Enterprise Services */}
          <div
            onClick={() => onOpenQuote("ICT Enterprise Infrastructure")}
            className="group flex flex-col rounded-2xl bg-surface-container overflow-hidden hover:bg-surface-container-high transition-all shadow-md cursor-pointer"
          >
            <div className="relative w-full h-48 bg-surface-container-lowest overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
                alt="Enterprise high-density server room datacenter corridor with rack mounted servers, clean structured blue ethernet cabling looms, status LEDs glowing green and amber in high-tech facility."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbRZoOZ_khmfwn3tJdBii2fKZzBBrd1VCh1VB88UjblzT2wJSQ1uZbZPcM7yNBP8cjA980_UJ5kdxfmx_POcntxiRaIkK2-UVU1pIg_XlZrgJc0iGOOIwZI9GdzOQVhkeAPtv-nxt3G2zPGN80wO49pPlrDCooVO-XuZ0za7pL9_Ty6q1Q62aPhOOFGzN1_Nuh9XJ1SIDjoGmd17bmBwMF_C9LXulOaGC_4VOTTmw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-surface-container-lowest/80 backdrop-blur-md text-primary font-label-code text-label-code">
                04
              </span>
            </div>
            <div className="p-6 flex flex-col gap-2 flex-grow justify-between">
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-secondary-container transition-colors">
                  ICT Enterprise Infrastructure
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Datacenter installation, structured network cabling, secure VoIP telephony, firewalls, and cloud
                  migrations.
                </p>
              </div>
              <div className="pt-4 flex items-center justify-between text-outline group-hover:text-on-surface transition-colors">
                <span className="font-label-code text-label-code">Cisco • Mikrotik • Azure Cloud</span>
                <Icon name="arrow_outward" className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* 5. AI Animation & Advertising */}
          <div
            onClick={() => onOpenQuote("AI Animation & Procedural VFX")}
            className="group flex flex-col md:col-span-2 lg:col-span-2 rounded-2xl bg-surface-container overflow-hidden hover:bg-surface-container-high transition-all shadow-md cursor-pointer"
          >
            <div className="relative w-full h-48 bg-surface-container-lowest overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
                alt="Futuristic 3D motion graphics and AI animation workstation thumbnail, procedural generative VFX rendering on screen, 3D particle simulation, Blender 3D and Unreal Engine workspace, sleek dark tech studio with electric blue and neon cyan accents, clean high-tech composition"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiReotP9MjmZm819I8NzxKhIqAVi3Fy-2huSloQrSSV2HhVcaT4sBVZC5avZmYLSdkDWLhABsyIewiAHx-Jc_u3__HSXRoY9YTWHqTrbjdpphRPMKO6-bn1El8HuJruXppjGzszcBRdWsOBAxjrD_d8NMHCFF6dRgbL3--2FRkD44IuDhcz6rYiCYYzw_tn_8HL9KjtsKN8x5oV0jLUGDLi5_dsUct2e0wZ8vaArg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-surface-container-lowest/80 backdrop-blur-md text-primary font-label-code text-label-code">
                05
              </span>
            </div>
            <div className="p-6 flex flex-col justify-between flex-grow gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-secondary-container transition-colors">
                  AI Animation &amp; Procedural VFX
                </h3>
                <span className="font-label-code text-label-code text-tertiary">
                  Next-Gen Media Asset Pipeline
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Procedural 3D motion graphics, automated advertising cuts, generative rendering, and dynamic brand visuals
                calibrated for high-conversion web &amp; broadcast distribution.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-md bg-surface-container-low text-on-surface-variant font-label-code text-label-code">
                    Blender 3D
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-surface-container-low text-on-surface-variant font-label-code text-label-code">
                    Unreal Engine
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-surface-container-low text-on-surface-variant font-label-code text-label-code">
                    AI Generative Video
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-label-caps text-label-caps text-secondary-container uppercase tracking-wider">
                  <span>Explore Media Specs</span>
                  <Icon name="arrow_forward" className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
