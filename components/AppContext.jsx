"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import Lenis from "lenis";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [activeSection, setActiveSection] = useState("hero");
  const [cursorMagnetic, setCursorMagnetic] = useState(null); // Ref or coordinate mapping
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [lenis, setLenis] = useState(null);

  // Initialize global Lenis smooth scroll
  useEffect(() => {
    if (typeof window === "undefined") return;

    const lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
      infinite: false,
      wheelMultiplier: 1.0,
      lerp: 0.1,
    });

    setLenis(lenisInstance);

    let rafId;
    const raf = (time) => {
      lenisInstance.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenisInstance.destroy();
    };
  }, []);

  // Monitor scroll for active navigation tracking
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "skills", "experience", "projects", "achievements", "contact"];
      const scrollPos = window.scrollY + 200; // Offset

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AppContext.Provider
      value={{
        activeSection,
        setActiveSection,
        cursorMagnetic,
        setCursorMagnetic,
        soundEnabled,
        setSoundEnabled,
        lenis,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
