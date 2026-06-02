"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [activeSection, setActiveSection] = useState("hero");
  const [cursorMagnetic, setCursorMagnetic] = useState(null); // Ref or coordinate mapping
  const [soundEnabled, setSoundEnabled] = useState(false);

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
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
