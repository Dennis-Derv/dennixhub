"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

interface TestimonialQuote {
  name: string;
  role: string;
  company: string;
  website: string;
  type: string;
  quote: string;
  image?: string;
  initials?: string;
  badgeClass: string;
  initialsBgClass?: string;
}

interface VideoTestimonial {
  id: string;
  name: string;
  role: string;
  roleColor: string;
  duration: string;
  btnBg: string;
  image: string;
  videoUrl: string;
  quote?: string;
}

interface TestimonialsProps {
  onOpenAcademy?: () => void;
  onOpenQuote?: () => void;
}

const SLIDES: TestimonialQuote[][] = [
  // Slide 1 (Enterprise & Knowledge Platforms)
  [
    {
      name: "Chukwuemeka Aneke",
      role: "Chief of Staff to Senator Osita Ngwu",
      company: "Tropical Marketing & Investment Ltd",
      website: "https://www.cestropical.com/",
      type: "Agro & Investments",
      quote:
        "DennixHub engineered a high-performance corporate portal for Tropical Group that matches our international trade caliber. From showcasing our multi-sector agro-export logistics to streamlining institutional investor inquiries, their web architecture delivers unmatched reliability, speed, and regulatory compliance.",
      initials: "TG",
      badgeClass: "text-primary",
      initialsBgClass: "bg-primary-container/25 text-primary",
    },
    {
      name: "Engr. Prof. Umar B. Bindir",
      role: "Executive Founder",
      company: "Bindir Knowledge Centre (BKC)",
      website: "https://www.bindirknowledgecentre.com/",
      type: "Non-Profit & EdTech",
      quote:
        "DennixHub built our educational foundation portal with technical excellence and genuine passion. The platform seamlessly showcases our 60-workstation ICT lab, girl-child literacy outreaches, and educator training conferences, providing global development partners with complete transparency into our grassroots community impact.",
      initials: "BK",
      badgeClass: "text-secondary",
      initialsBgClass: "bg-secondary-container/20 text-secondary",
    },
    {
      name: "Chimaobi Okolo",
      role: "CEO",
      company: "Kuepass Ticketing",
      website: "https://kuepass.com",
      type: "Event Tech & AI",
      quote:
        "DennixHub delivered a high-throughput ticketing engine for Kuepass that effortlessly handles heavy concurrent surges during major concerts and conferences. Their encrypted anti-fraud QR validation, mobile checkout, and attendee access checkpoint flows transformed our live event operations.",
      initials: "KP",
      badgeClass: "text-tertiary",
      initialsBgClass: "bg-tertiary-container/30 text-tertiary",
    },
  ],
  // Slide 2 (Mobility & Consumer Applications)
  [
    {
      name: "Felix Iduh",
      role: "Founder",
      company: "Pacee (Routly Logistics)",
      website: "https://paceeride.com",
      type: "Mobility & Transit",
      quote:
        "DennixHub translated our complex multimodal ride-hailing logic into a sleek, lightning-fast digital platform. Our riders can easily navigate instant trip bookings, scheduled reservations, and corporate commute sharing with transparent upfront pricing and zero lag.",
      initials: "PR",
      badgeClass: "text-primary",
      initialsBgClass: "bg-primary-container/25 text-primary",
    },
    {
      name: "Chimaobi Okolo",
      role: "CEO",
      company: "CookEaze Culinary App",
      website: "https://cookeaze.app",
      type: "Culinary AI & Mobile",
      quote:
        "From interactive recipe discovery to onboarding flows for our AI sous-chef Zara, DennixHub crafted a world-class web platform that substantially boosted our app store conversion rates. Their attention to UX detail, responsive animations, and performance optimization is remarkable.",
      initials: "CE",
      badgeClass: "text-secondary",
      initialsBgClass: "bg-secondary-container/20 text-secondary",
    },
  ],
];

const VIDEO_PAGES: VideoTestimonial[][] = [
  // Page 1 (Pair 1: Chioma & Esther/Vale)
  [
    {
      id: "chioma",
      name: "Eze Chioma Precious",
      role: "Mobile App Developer • Academy Graduate",
      roleColor: "text-secondary",
      duration: "01:42",
      btnBg: "bg-primary-container/90 text-on-primary-container",
      image: "/testimonials/mobile-track-tech.jpg",
      videoUrl: "/testimonials/chioma-vid.mp4",
      quote:
        "Dennixhub transformed my approach to building high-performance iOS and Android applications with clean Flutter architecture.",
    },
    {
      id: "vale",
      name: "Ibeto Chinenye Esther",
      role: "Fullstack Developer • Academy Graduate",
      roleColor: "text-tertiary",
      duration: "02:18",
      btnBg: "bg-secondary-container/90 text-on-secondary-container",
      image: "/testimonials/fullstack-track-tech.jpg",
      videoUrl: "/testimonials/vale-video.mp4",
      quote:
        "Dennixhub transformed how I architect end-to-end fullstack applications, robust backend microservices, and modern database structures.",
    },
  ],
  // Page 2 (Pair 2: Chinaza/Naza & Academy Spotlight)
  [
    {
      id: "naza",
      name: "Obi Chinaza",
      role: "Frontend Developer • Academy Graduate",
      roleColor: "text-secondary",
      duration: "01:15",
      btnBg: "bg-primary-container/90 text-on-primary-container",
      image: "/testimonials/frontend-track-tech.jpg",
      videoUrl: "/testimonials/naza-vid.mp4",
      quote:
        "Mastering modern React patterns, design systems, and responsive user experiences accelerated my software engineering career tremendously.",
    },
  ],
];

export default function Testimonials({ onOpenAcademy, onOpenQuote }: TestimonialsProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentVideoSlide, setCurrentVideoSlide] = useState(0);
  const [activeVideo, setActiveVideo] = useState<VideoTestimonial | null>(null);

  const totalVideoPages = VIDEO_PAGES.length;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeVideo) {
        setActiveVideo(null);
      }
    };
    if (activeVideo) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeVideo]);

  return (
    <section className="w-full bg-surface-container-lowest py-12 sm:py-16 lg:py-20" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-8 sm:gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
          <div className="flex flex-col gap-1.5 sm:gap-2">
            <span className="font-label-code text-label-code text-secondary uppercase tracking-widest">
              05 / TESTIMONIALS
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Client &amp; Student Stories</h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            Verified outcomes from enterprise partners and academy graduates building in the field.
          </p>
        </div>

        {/* Written Testimonials Carousel */}
        <div className="relative flex flex-col gap-6" id="written-testimonials-carousel">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {SLIDES.map((slide, slideIdx) => (
                <div key={slideIdx} className="w-full shrink-0 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                  {slide.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="p-4 sm:p-6 rounded-2xl bg-surface-container flex flex-col justify-between gap-5 sm:gap-6 shadow-sm border border-outline-variant/20 hover:border-outline-variant/40 transition-colors"
                    >
                      <div className="flex flex-col gap-3 sm:gap-4">
                        {/* Top Bar: Sector Tag on Left, View Live Website on Right */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-md bg-surface-container-high ${item.badgeClass} font-label-code text-[10px] sm:text-xs`}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
                            <span>{item.type}</span>
                          </span>

                          {item.website && (
                            <a
                              href={item.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-md bg-secondary-container/15 hover:bg-secondary-container/30 text-secondary text-[10px] sm:text-xs font-label-code transition-all border border-secondary/30 hover:border-secondary shrink-0 group cursor-pointer"
                              title={`Visit live website: ${item.company}`}
                            >
                              <span>View Live Website</span>
                              <Icon
                                name="arrow_outward"
                                className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-secondary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                              />
                            </a>
                          )}
                        </div>

                        {/* Rating & Company Label */}
                        <div className="flex items-center gap-2">
                          <div aria-label="5 stars rating" className="flex items-center gap-0.5 text-[#f59e0b] text-sm">
                            <span>★</span>
                            <span>★</span>
                            <span>★</span>
                            <span>★</span>
                            <span>★</span>
                          </div>
                          <span className="text-outline text-xs">•</span>
                          <span className="font-label-code text-xs text-secondary-container font-medium line-clamp-1">
                            {item.company}
                          </span>
                        </div>

                        {/* Testimonial Quote */}
                        <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                          &ldquo;{item.quote}&rdquo;
                        </p>
                      </div>

                      {/* Redesigned Bottom Author Section: Avatar + Name + Role with Full Space */}
                      <div className="flex items-center gap-3 pt-4 border-t border-outline-variant/30">
                        {item.image ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            alt={item.name}
                            className="w-11 h-11 rounded-full object-cover ring-1 ring-outline-variant/40 shrink-0"
                            referrerPolicy="no-referrer"
                            src={item.image}
                          />
                        ) : (
                          <div
                            className={`w-11 h-11 rounded-full ${item.initialsBgClass} font-label-code flex items-center justify-center ring-1 ring-outline-variant/40 shrink-0 font-bold text-sm`}
                          >
                            {item.initials}
                          </div>
                        )}
                        <div className="flex flex-col min-w-0">
                          <span className="font-headline-sm text-base text-on-surface font-semibold tracking-tight truncate">
                            {item.name}
                          </span>
                          <span className="font-label-code text-xs text-outline truncate">
                            {item.role}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Complementary Agency Spotlight Card on Slide 2 */}
                  {slideIdx === 1 && (
                    <div className="group relative rounded-2xl bg-gradient-to-br from-surface-container via-surface-container-high to-surface-container-low overflow-hidden shadow-md border border-outline-variant/30 flex flex-col justify-between p-6 sm:p-8">
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container/20 text-primary font-label-caps text-label-caps uppercase tracking-wider">
                            <Icon name="terminal" className="w-3.5 h-3.5 text-primary" />
                            <span>DennixHub Agency</span>
                          </span>
                          <span className="font-label-code text-xs text-secondary-container">
                            Enterprise Delivery
                          </span>
                        </div>
                        <h3 className="font-headline-md text-headline-md text-on-surface mt-1">
                          Build Your Next Big Idea
                        </h3>
                        <p className="font-body-md text-body-md text-on-surface-variant">
                          Partner with our elite engineering team to architect custom web applications, cross-platform mobile apps, or mission-critical enterprise systems.
                        </p>
                      </div>

                      <div className="pt-6 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => {
                            if (onOpenQuote) {
                              onOpenQuote();
                            } else {
                              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                            }
                          }}
                          className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-label-caps text-label-caps uppercase tracking-wider hover:bg-primary-container/85 transition-all shadow-md flex items-center gap-2 cursor-pointer active:scale-95"
                        >
                          <span>Request a Quote</span>
                          <Icon name="arrow_forward" className="w-4 h-4" />
                        </button>

                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2">
              {SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Testimonial slide ${idx + 1}`}
                  onClick={() => setCurrentSlide(idx)}
                  className={`testimonial-dot transition-all cursor-pointer ${
                    idx === currentSlide
                      ? "w-6 h-2 rounded-full bg-secondary-container"
                      : "w-2 h-2 rounded-full bg-outline-variant/60 hover:bg-on-surface-variant"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-3">
              <button
                aria-label="Previous testimonials"
                onClick={() => setCurrentSlide((s) => (s === 0 ? SLIDES.length - 1 : s - 1))}
                className="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant/40 text-on-surface hover:border-secondary-container hover:text-secondary transition-all flex items-center justify-center cursor-pointer"
              >
                <Icon name="arrow_back" className="w-5 h-5" />
              </button>
              <button
                aria-label="Next testimonials"
                onClick={() => setCurrentSlide((s) => (s === SLIDES.length - 1 ? 0 : s + 1))}
                className="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant/40 text-on-surface hover:border-secondary-container hover:text-secondary transition-all flex items-center justify-center cursor-pointer"
              >
                <Icon name="arrow_forward" className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Video Testimonials Subsection (Two per view pagination) */}
        <div className="flex flex-col gap-6 pt-6" id="video-testimonials-section">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon name="smart_display" className="w-5 h-5 text-secondary" />
              <span className="font-label-code text-label-code text-secondary tracking-widest uppercase">
                Spotlight Video Stories
              </span>
            </div>
            <span className="font-label-code text-label-code text-outline" id="video-page-counter">
              Page {currentVideoSlide + 1} of {totalVideoPages}
            </span>
          </div>

          {/* Video Slides Track (2 per view) */}
          <div className="relative overflow-hidden w-full">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentVideoSlide * 100}%)` }}
            >
              {/* Page 1 (2 Videos: Chioma & Esther/Vale) */}
              <div className="w-full shrink-0 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {VIDEO_PAGES[0].map((video) => (
                  <div
                    key={video.id}
                    onClick={() => setActiveVideo(video)}
                    className="group flex flex-col rounded-2xl bg-surface-container overflow-hidden shadow-md cursor-pointer border border-outline-variant/20 hover:border-secondary/40 transition-all hover:-translate-y-1"
                  >
                    <div className="relative w-full aspect-video bg-surface-container-lowest overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        alt={`Video testimonial from ${video.name}`}
                        className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                        src={video.image}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/70 via-transparent to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div
                          className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full ${video.btnBg} flex items-center justify-center shadow-[0_0_24px_rgba(11,99,246,0.5)] group-hover:scale-110 transition-transform`}
                        >
                          <Icon name="play_arrow" className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                        </div>
                      </div>
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-surface-container-lowest/85 backdrop-blur-md font-label-code text-[11px] text-on-surface border border-outline-variant/20">
                        {video.duration}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-headline-sm text-base sm:text-headline-sm text-on-surface font-semibold group-hover:text-secondary transition-colors">
                          {video.name}
                        </h4>
                        <span className="inline-flex items-center gap-1 font-label-code text-[11px] text-secondary shrink-0">
                          <span>Watch</span>
                          <Icon name="arrow_forward" className="w-3 h-3" />
                        </span>
                      </div>
                      <span className={`font-label-code text-[11px] sm:text-xs ${video.roleColor}`}>
                        {video.role}
                      </span>
                      {video.quote && (
                        <p className="font-body-sm text-xs sm:text-body-sm text-on-surface-variant line-clamp-2 pt-1">
                          &ldquo;{video.quote}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Page 2 (Chinaza/Naza Video + Cohort Spotlight Card) */}
              <div className="w-full shrink-0 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {VIDEO_PAGES[1].map((video) => (
                  <div
                    key={video.id}
                    onClick={() => setActiveVideo(video)}
                    className="group flex flex-col rounded-2xl bg-surface-container overflow-hidden shadow-md cursor-pointer border border-outline-variant/20 hover:border-secondary/40 transition-all hover:-translate-y-1"
                  >
                    <div className="relative w-full aspect-video bg-surface-container-lowest overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        alt={`Video testimonial from ${video.name}`}
                        className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                        src={video.image}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/70 via-transparent to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div
                          className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full ${video.btnBg} flex items-center justify-center shadow-[0_0_24px_rgba(11,99,246,0.5)] group-hover:scale-110 transition-transform`}
                        >
                          <Icon name="play_arrow" className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                        </div>
                      </div>
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-surface-container-lowest/85 backdrop-blur-md font-label-code text-[11px] text-on-surface border border-outline-variant/20">
                        {video.duration}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-headline-sm text-base sm:text-headline-sm text-on-surface font-semibold group-hover:text-secondary transition-colors">
                          {video.name}
                        </h4>
                        <span className="inline-flex items-center gap-1 font-label-code text-[11px] text-secondary shrink-0">
                          <span>Watch</span>
                          <Icon name="arrow_forward" className="w-3 h-3" />
                        </span>
                      </div>
                      <span className={`font-label-code text-[11px] sm:text-xs ${video.roleColor}`}>
                        {video.role}
                      </span>
                      {video.quote && (
                        <p className="font-body-sm text-xs sm:text-body-sm text-on-surface-variant line-clamp-2 pt-1">
                          &ldquo;{video.quote}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>
                ))}

                {/* Complementary Academy Spotlight Card on Page 2 */}
                <div className="group relative rounded-2xl bg-gradient-to-br from-surface-container via-surface-container-high to-surface-container-low overflow-hidden shadow-md border border-outline-variant/30 flex flex-col justify-between p-5 sm:p-6 lg:p-8">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container/20 text-secondary font-label-caps text-label-caps uppercase tracking-wider">
                        <Icon name="school" className="w-3.5 h-3.5" />
                        <span>DennixHub Academy</span>
                      </span>
                      <span className="font-label-code text-xs text-outline">Live Cohorts</span>
                    </div>
                    <h3 className="font-headline-md text-headline-md text-on-surface mt-1">
                      Your Story Could Be Next
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Join hundreds of engineers, analysts, and founders building production systems. Apply now to reserve your cohort seat.
                    </p>
                  </div>

                  <div className="pt-6 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        if (onOpenAcademy) {
                          onOpenAcademy();
                        } else {
                          document.getElementById("academy")?.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="px-4 sm:px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-label-caps text-label-caps uppercase tracking-wider hover:bg-primary-container/85 transition-all shadow-md flex items-center gap-2 cursor-pointer active:scale-95"
                    >
                      <span>Apply for Academy</span>
                      <Icon name="arrow_forward" className="w-4 h-4" />
                    </button>
                    <span className="font-label-code text-xs text-secondary-container">
                      100% Practical Labs
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Video Pagination Controls */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2" id="video-dots">
              {Array.from({ length: totalVideoPages }).map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Video slide ${idx + 1}`}
                  onClick={() => setCurrentVideoSlide(idx)}
                  className={`video-dot transition-all cursor-pointer ${
                    idx === currentVideoSlide
                      ? "w-6 h-2 rounded-full bg-secondary-container"
                      : "w-2 h-2 rounded-full bg-outline-variant/60 hover:bg-on-surface-variant"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-3">
              <button
                id="video-prev"
                aria-label="Previous video testimonials"
                onClick={() => setCurrentVideoSlide((s) => (s === 0 ? totalVideoPages - 1 : s - 1))}
                className="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant/40 text-on-surface hover:border-secondary-container hover:text-secondary transition-all flex items-center justify-center cursor-pointer"
              >
                <Icon name="arrow_back" className="w-5 h-5" />
              </button>
              <button
                id="video-next"
                aria-label="Next video testimonials"
                onClick={() => setCurrentVideoSlide((s) => (s === totalVideoPages - 1 ? 0 : s + 1))}
                className="w-10 h-10 rounded-full bg-surface-container-high border border-outline-variant/40 text-on-surface hover:border-secondary-container hover:text-secondary transition-all flex items-center justify-center cursor-pointer"
              >
                <Icon name="arrow_forward" className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Actual Video Playback Lightbox Modal */}
      {activeVideo && (
        <div
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md transition-opacity duration-300"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-surface-container border border-outline-variant/40 rounded-2xl shadow-2xl p-4 sm:p-6 flex flex-col gap-4 max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-2 border-b border-outline-variant/30">
              <div className="flex flex-col">
                <h4 className="font-headline-sm text-on-surface">{activeVideo.name}</h4>
                <p className="font-label-code text-xs text-secondary">{activeVideo.role}</p>
              </div>
              <button
                onClick={() => setActiveVideo(null)}
                aria-label="Close video modal"
                className="w-9 h-9 rounded-lg bg-surface-container-high hover:bg-surface-bright flex items-center justify-center text-on-surface transition-colors cursor-pointer"
              >
                <Icon name="close" className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player */}
            <div className="relative aspect-video rounded-xl bg-black overflow-hidden flex items-center justify-center shadow-lg">
              <video
                src={activeVideo.videoUrl}
                controls
                autoPlay
                className="w-full h-full object-contain"
              >
                Your browser does not support the video tag.
              </video>
            </div>

            {activeVideo.quote && (
              <p className="font-body-sm text-body-sm text-on-surface-variant italic px-1">
                &ldquo;{activeVideo.quote}&rdquo;
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
