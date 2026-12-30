"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  const [scrollStage, setScrollStage] = useState(0);
  const [isCallCenterVisible, setIsCallCenterVisible] = useState(false);
  const globeRef = useRef<HTMLDivElement>(null);
  const callCenterRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 100) {
        setScrollStage(0);
      } else if (scrollY < 400) {
        setScrollStage(1);
      } else {
        setScrollStage(2);
      }
    };

    const observerOptions: IntersectionObserverInit = {
      threshold: 0.2,
      rootMargin: "-100px",
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        if (entry.target === callCenterRef.current) {
          setIsCallCenterVisible(entry.isIntersecting);
        }
      });
    };

    const observer = new IntersectionObserver(
      handleIntersection,
      observerOptions
    );

    if (callCenterRef.current) {
      observer.observe(callCenterRef.current);
    }

    window.addEventListener("scroll", handleScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Main container */}
      <div className="relative">
        {/* Video Hero Section with safe clearance below fixed header */}
        <section
          ref={heroRef}
          className="relative w-full min-h-[75vh] pt-28 pb-16 flex items-center text-white overflow-hidden bg-[#002966]"
          style={{ zIndex: 1 }}
        >
          {/* Background Video */}
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          >
            <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Contrast Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#001f4d]/75 via-[#002966]/55 to-[#001f4d]/40 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-6 py-8 relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div className="text-center lg:text-left">
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                  Assessments in Secure Centers
                </h1>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all shadow-md"
                >
                  Get Started
                </Link>
              </div>

              {/* Globe Image positioned cleanly to the right of the text */}
              <div ref={globeRef} className="flex justify-center items-center">
                <Image
                  src="/images/homepage/home_globe.gif"
                  alt="SkillKwiz assessment platform"
                  width={600}
                  height={400}
                  priority
                  className="w-full max-w-md h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Call Center Banner - Clean flow below hero, never overlapping header */}
        <div
          ref={callCenterRef}
          className="relative w-full bg-white py-6 md:py-8"
          style={{ zIndex: 2 }}
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="relative w-full overflow-hidden rounded-2xl shadow-lg aspect-[16/7] min-h-[220px] max-h-[480px]">
              <Image
                src="/images/homepage/call-center.png"
                alt="Call center agents with headsets"
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* SkillKwiz Tag & 4-Slide Banner Carousel */}
        <div className="relative pt-4 pb-8 bg-white" style={{ zIndex: 3 }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="bg-[#f6c648] text-[#00418d] py-3.5 px-7 inline-block transform -skew-x-6 rounded-sm shadow-sm">
              <div className="transform skew-x-6">
                <h2 className="text-lg md:text-xl font-bold">
                  SkillKwiz – Verified Skills, Simplified Hiring
                </h2>
              </div>
            </div>
          </div>

          {/* Letter Carousel */}
          <div className="mt-8 mb-12">
            <LetterCarousel />
          </div>
        </div>
      </div>

      {/* Rest of the content */}
      <div className="bg-white relative" style={{ zIndex: 3 }}>
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
