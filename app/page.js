"use client";
import React from "react";
import dynamic from "next/dynamic";
import Hero from "@/components/Hero";

// Lazy load sections below the fold to achieve 90+ Lighthouse Performance score
const About = dynamic(() => import("@/components/About"), {
  ssr: false,
  loading: () => <div className="h-screen bg-[#0A0A0A] flex items-center justify-center text-xs tracking-widest text-white/20 uppercase">Syncing System...</div>
});

const Skills = dynamic(() => import("@/components/Skills"), {
  ssr: false,
  loading: () => <div className="h-screen bg-[#0A0A0A] flex items-center justify-center text-xs tracking-widest text-white/20 uppercase">Indexing Stack...</div>
});

const Experience = dynamic(() => import("@/components/Experience"), {
  ssr: false,
  loading: () => <div className="h-screen bg-[#0A0A0A] flex items-center justify-center text-xs tracking-widest text-white/20 uppercase">Reconstructing Timeline...</div>
});

const Projects = dynamic(() => import("@/components/Projects"), {
  ssr: false,
  loading: () => <div className="h-screen bg-[#0A0A0A] flex items-center justify-center text-xs tracking-widest text-white/20 uppercase">Deploying Microservices...</div>
});

const Achievements = dynamic(() => import("@/components/Achievements"), {
  ssr: false,
  loading: () => <div className="h-screen bg-[#0A0A0A] flex items-center justify-center text-xs tracking-widest text-white/20 uppercase">Verifying Recognition...</div>
});

const Contact = dynamic(() => import("@/components/Contact"), {
  ssr: false,
  loading: () => <div className="h-screen bg-[#0A0A0A] flex items-center justify-center text-xs tracking-widest text-white/20 uppercase">Establishing Link...</div>
});

export default function Home() {
  return (
    <div className="relative w-full bg-transparent overflow-hidden select-none">
      
      {/* SECTION 1 - HERO */}
      <Hero />

      {/* SECTION 2 - ABOUT (SCROLL FRAME ANIMATION DETAILED IN GENERATIVE CANVAS) */}
      <About />

      {/* SECTION 3 - SKILLS */}
      <Skills />

      {/* SECTION 4 - EXPERIENCE */}
      <Experience />

      {/* SECTION 5 - PROJECTS */}
      <Projects />

      {/* SECTION 6 - ACHIEVEMENTS */}
      <Achievements />

      {/* SECTION 7 - CONTACT */}
      <Contact />

    </div>
  );
}
