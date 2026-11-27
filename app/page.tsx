"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DualEngine from "@/components/DualEngine";
import AgencyCapabilities from "@/components/AgencyCapabilities";
import AcademyCatalog from "@/components/AcademyCatalog";
import AboutPillars from "@/components/AboutPillars";
import Testimonials from "@/components/Testimonials";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import AcademyModal from "@/components/AcademyModal";
import SyllabusModal from "@/components/SyllabusModal";

export default function Home() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);

  const [isAcademyOpen, setIsAcademyOpen] = useState(false);
  const [academyCourse, setAcademyCourse] = useState<string | undefined>(undefined);

  const [isSyllabusOpen, setIsSyllabusOpen] = useState(false);
  const [syllabusCourse, setSyllabusCourse] = useState<string>("Website Development");

  const handleOpenQuote = (service?: string) => {
    setQuoteService(service);
    setIsQuoteOpen(true);
  };

  const handleOpenAcademy = (course?: string) => {
    setAcademyCourse(course);
    setIsAcademyOpen(true);
  };

  const handleViewSyllabus = (courseTitle: string) => {
    setSyllabusCourse(courseTitle);
    setIsSyllabusOpen(true);
  };

  return (
    <>
      <Navbar
        onOpenQuote={() => handleOpenQuote()}
        onOpenAcademy={() => handleOpenAcademy()}
      />

      <main className="w-full pt-14 sm:pt-16 md:pt-20 bg-background min-h-screen">
        <div className="flex flex-col w-full">
          <Hero
            onOpenQuote={() => handleOpenQuote()}
            onOpenAcademy={() => handleOpenAcademy()}
          />

          <DualEngine
            onOpenQuote={() => handleOpenQuote()}
            onOpenAcademy={() => handleOpenAcademy()}
          />

          <AgencyCapabilities onOpenQuote={handleOpenQuote} />

          <AcademyCatalog
            onViewSyllabus={handleViewSyllabus}
            onApplyCourse={handleOpenAcademy}
          />

          <AboutPillars />

          <Testimonials
            onOpenAcademy={() => handleOpenAcademy()}
            onOpenQuote={() => handleOpenQuote()}
          />

          <CtaBanner
            onOpenQuote={() => handleOpenQuote()}
            onOpenAcademy={() => handleOpenAcademy()}
          />
        </div>
      </main>

      <Footer />

      {/* Interactive Modals */}
      <QuoteModal
        isOpen={isQuoteOpen}
        onClose={() => setIsQuoteOpen(false)}
        defaultService={quoteService}
      />

      <AcademyModal
        isOpen={isAcademyOpen}
        onClose={() => setIsAcademyOpen(false)}
        defaultCourse={academyCourse}
      />

      <SyllabusModal
        isOpen={isSyllabusOpen}
        onClose={() => setIsSyllabusOpen(false)}
        courseTitle={syllabusCourse}
        onApplyCourse={handleOpenAcademy}
      />
    </>
  );
}
