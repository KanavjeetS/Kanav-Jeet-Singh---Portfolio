"use client";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useApp } from "../AppContext";

// Dynamic import of GooeyNav to prevent server-side canvas/ ResizeObserver compilation warnings
const GooeyNav = dynamic(() => import("../GooeyNav"), {
  ssr: false,
});

export default function Navigation() {
  const { activeSection, lenis } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  const handleLinkClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      if (lenis) {
        lenis.scrollTo(el, { duration: 1.2 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  // Convert string activeSection to corresponding index for controlled GooeyNav
  const activeIndex = navLinks.findIndex((link) => link.id === activeSection);
  const safeActiveIndex = activeIndex === -1 ? 0 : activeIndex;

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] transition-all duration-500 py-4 md:py-6 pointer-events-none">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between pointer-events-none">
        
        {/* Branding Logo (Far Left) */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          data-magnetic
          data-magnet-radius="40"
          className="text-2xl font-bold tracking-tight text-[#F5F5F5] cursor-pointer font-heading hover:text-[#FF6B35] transition-colors duration-300 pointer-events-auto select-none"
        >
          KJS
        </div>

        {/* Center Floating Glass Pill with Gooey Navigation */}
        <div 
          className={`pointer-events-auto flex items-center justify-center transition-all duration-500 ${
            isScrolled 
              ? "bg-[#0F0F0F]/35 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl py-1.5 px-3 rounded-full"
              : "bg-[#0F0F0F]/15 border border-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.3)] backdrop-blur-xl py-1.5 px-3 rounded-full"
          }`}
        >
          <GooeyNav
            items={navLinks}
            activeIndex={safeActiveIndex}
            onItemClick={handleLinkClick}
            animationTime={500}
            particleCount={12}
            particleDistances={[85, 12]}
            particleR={90}
          />
        </div>

        {/* Hire Me CTA Button (Far Right) */}
        <button
          onClick={() => handleLinkClick("contact")}
          data-magnetic
          data-magnet-radius="50"
          data-magnet-strength="0.4"
          className="px-5 py-2 text-xs font-semibold uppercase tracking-wider bg-transparent border border-[#FF6B35] text-[#FF6B35] rounded-full cursor-pointer hover:bg-[#FF6B35] hover:text-[#0A0A0A] hover:shadow-[0_0_20px_rgba(255,107,53,0.4)] transition-all duration-300 pointer-events-auto"
        >
          Hire Me
        </button>
        
      </div>
    </header>
  );
}
