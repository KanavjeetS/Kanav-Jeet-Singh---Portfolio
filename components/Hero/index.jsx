"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { animate } from "animejs";
import { Volume2, VolumeX } from "lucide-react";
import CinematicLayer from "../CinematicLayer";
import GradualBlur from "../GradualBlur";

import { useApp } from "../AppContext";

export default function Hero() {
  const { lenis } = useApp();
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true); // Muted by default to satisfy browser autoplay policies
  const [showSoundBadge, setShowSoundBadge] = useState(false);

  // Parallax scrolling elements
  const { scrollY } = useScroll();
  const videoScale = useTransform(scrollY, [0, 500], [1, 0.9]);
  const videoOpacity = useTransform(scrollY, [0, 500], [1, 0.2]);
  const textY = useTransform(scrollY, [0, 500], [0, 80]);

  // Entrance animations via Anime.js on mount
  useEffect(() => {
    // Attempt muted autoplay
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.play().catch(err => {
        console.log("Autoplay was prevented by browser policy, waiting for user click:", err);
      });
      setShowSoundBadge(true);
    }

    // Subtle slide-up animations for text overlays
    animate(".hero-line-1", {
      translateY: [30, 0],
      opacity: [0, 1],
      delay: 300,
      duration: 1000,
      ease: "out-expo"
    });

    animate(".hero-line-4", {
      translateY: [30, 0],
      opacity: [0, 1],
      delay: 500,
      duration: 1000,
      ease: "out-expo"
    });

    animate(".hero-cta", {
      translateY: [20, 0],
      opacity: [0, 1],
      delay: 700,
      duration: 1000,
      ease: "out-expo"
    });

    // Auto hide sound badge if shown
    const timer = setTimeout(() => {
      setShowSoundBadge(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleSoundToggle = (e) => {
    if (e) e.stopPropagation(); // Avoid triggering container click
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
      setShowSoundBadge(false);
    }
  };

  const handleHeroClick = () => {
    // Unmute on first body click as allowed by browsers
    if (isMuted && videoRef.current) {
      videoRef.current.muted = false;
      setIsMuted(false);
      setShowSoundBadge(false);
    }
  };

  const scrollToAbout = (e) => {
    e.stopPropagation();
    const aboutSec = document.getElementById("about");
    if (aboutSec) {
      if (lenis) {
        lenis.scrollTo(aboutSec, { duration: 1.2 });
      } else {
        aboutSec.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onClick={handleHeroClick}
      className="relative min-h-[100dvh] w-full bg-[#0A0A0A] flex items-center justify-center overflow-hidden cursor-pointer"
    >
      {/* 1. Ambient Blurred Video Layer (Rear Background) - loops softly */}
      <div className="absolute inset-0 w-full h-full pointer-events-none scale-110 opacity-20 blur-[80px] z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
      </div>

      {/* 2. Foreground main video - Shrunk slightly for cinematic borders (85vw, 85vh) */}
      <motion.div
        style={{ scale: videoScale, opacity: videoOpacity }}
        className="absolute inset-0 w-full h-full flex items-center justify-center z-1"
      >
        <div 
          className="relative w-[90vw] h-[85dvh] md:w-[85vw] md:h-[82vh] overflow-hidden rounded-2xl border border-white/5 shadow-[0_0_80px_rgba(10,10,10,0.95)] bg-[#0A0A0A]"
        >
          <video
            ref={videoRef}
            autoPlay
            muted={isMuted}
            playsInline
            className="w-full h-full object-cover select-none animate-fade-in"
            style={{
              imageRendering: "high-quality",
              // CSS filter matrices to maximize pixel sharpness, contrast, and visual deep tone saturation
              filter: "contrast(1.06) brightness(1.02) saturate(1.05)",
              WebkitFilter: "contrast(1.06) brightness(1.02) saturate(1.05)",
            }}
          >
            <source src="/hero-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Multi-layered cinematic vignette overlays to merge video edges organically with background */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(10,10,10,0.55)_75%,rgba(10,10,10,0.98)_100%)] pointer-events-none z-10" />
          <div className="absolute inset-0 pointer-events-none rounded-2xl shadow-[inset_0_0_120px_rgba(10,10,10,0.95),inset_0_0_60px_rgba(10,10,10,0.85),inset_0_0_20px_rgba(10,10,10,0.5)] z-10" />
        </div>
      </motion.div>

      {/* 3. Dark Gradient Overlay (Radial) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#0A0A0A_95%)] pointer-events-none z-2" />



      {/* 5. Blue + Orange Monitor Fill Lights */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-sky-400/5 to-transparent pointer-events-none z-3" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-500/5 to-transparent pointer-events-none z-3" />

      {/* 6. Text & CTA overlays - non-obstructive positioning */}
      <motion.div
        style={{ y: textY }}
        className="relative z-20 flex flex-col items-center justify-center text-center px-6 mt-[45dvh] pointer-events-none"
      >
        {/* Subtle Tag subtitle */}
        <p className="hero-line-1 opacity-0 tracking-[0.45em] text-[10px] sm:text-xs font-bold text-sky-400 uppercase mb-3 font-heading">
          Applied AI Engineer
        </p>

        {/* Medium tagline */}
        <p className="hero-line-4 opacity-0 max-w-xl text-xs sm:text-base text-[#F5F5F5]/70 mt-2 font-medium tracking-wide">
          Agentic Systems <span className="text-[#FF6B35]">·</span> GenAI <span className="text-sky-400">·</span> Multi-Agent Architectures
        </p>

        {/* CTA Button */}
        <div className="hero-cta opacity-0 mt-8 pointer-events-auto">
          <button
            onClick={scrollToAbout}
            data-magnetic
            data-magnet-radius="60"
            data-magnet-strength="0.4"
            className="px-8 py-3.5 bg-white/5 border border-white/10 hover:border-[#FF6B35] backdrop-blur-md rounded-full text-xs font-semibold tracking-wider text-[#F5F5F5] cursor-pointer hover:shadow-[0_0_30px_rgba(255,107,53,0.3)] transition-all duration-300 flex items-center gap-2 group"
          >
            Explore Systems
            <span className="group-hover:translate-y-1 transition-transform duration-300">↓</span>
          </button>
        </div>
      </motion.div>

      {/* 7. Sound controls (Bottom Right) */}
      <div className="absolute bottom-10 right-6 md:right-12 z-30 flex flex-col items-end gap-3">
        {showSoundBadge && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="px-4 py-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-lg text-[10px] font-semibold text-[#F5F5F5]"
          >
            Audio blocked by browser — Click to unmute 🔊
          </motion.div>
        )}
        <button
          onClick={handleSoundToggle}
          data-magnetic
          data-magnet-radius="30"
          className="p-4 bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 hover:border-[#FF6B35] rounded-full text-[#F5F5F5] cursor-pointer shadow-lg transition-all duration-300"
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 text-[#FF6B35]" />}
        </button>
      </div>

      {/* 8. Bottom Animated Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 opacity-70 pointer-events-none">
        <span className="text-[9px] uppercase tracking-[0.25em] text-[#F5F5F5]/30 font-heading">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-[#FF6B35] to-transparent relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-3 bg-white rounded-full animate-scroll-pulse" />
        </div>
      </div>

      {/* 9. Gradual Blur Transition Overlay */}
      <GradualBlur
        target="parent"
        position="bottom"
        height="12rem"
        strength={1.5}
        divCount={6}
        curve="bezier"
        opacity={0.8}
      />
      
    </section>
  );
}
