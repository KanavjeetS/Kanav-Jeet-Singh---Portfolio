"use client";
import React, { useEffect, useRef, useState } from "react";

export default function MagneticCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const ringPosRef = useRef({ x: 0, y: 0 });
  const requestRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Check user preference for reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    setIsVisible(true);

    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      
      // Update global CSS variables for spotlight glow effect
      document.documentElement.style.setProperty("--cx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--cy", `${e.clientY}px`);
    };

    const handleMouseOver = (e) => {
      // If hover on an interactive element, shrink/highlight cursor
      const target = e.target.closest("a, button, [data-magnetic]");
      if (target) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // Magnetic physics tick
    const tick = () => {
      const mouse = mouseRef.current;
      
      // Lerp custom ring position
      const ringSpeed = 0.15;
      ringPosRef.current.x += (mouse.x - ringPosRef.current.x) * ringSpeed;
      ringPosRef.current.y += (mouse.y - ringPosRef.current.y) * ringSpeed;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPosRef.current.x}px, ${ringPosRef.current.y}px, 0)`;
      }

      // Compute magnetic attraction for all targets on screen
      const magneticElements = document.querySelectorAll("[data-magnetic]");
      magneticElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const elCenter = {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        };

        const dx = mouse.x - elCenter.x;
        const dy = mouse.y - elCenter.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        const magnetRadius = parseFloat(el.getAttribute("data-magnet-radius")) || 80;
        const strength = parseFloat(el.getAttribute("data-magnet-strength")) || 0.35;

        if (dist < magnetRadius) {
          // Formula: offset = (cursor - element_center) * strength * (1 - dist/radius)
          const factor = (1 - dist / magnetRadius) * strength;
          const offsetX = dx * factor;
          const offsetY = dy * factor;

          // Pull the element towards the mouse
          el.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
          
          // Snuggle cursor ring around the hovered element
          if (ringRef.current && dist < rect.width) {
            ringRef.current.style.width = `${rect.width + 12}px`;
            ringRef.current.style.height = `${rect.height + 12}px`;
            ringRef.current.style.borderRadius = window.getComputedStyle(el).borderRadius;
            ringPosRef.current.x += (elCenter.x - ringPosRef.current.x) * 0.2;
            ringPosRef.current.y += (elCenter.y - ringPosRef.current.y) * 0.2;
            ringRef.current.style.transform = `translate3d(${ringPosRef.current.x}px, ${ringPosRef.current.y}px, 0)`;
          }
        } else {
          // Smoothly snap back to original position
          el.style.transform = "translate3d(0, 0, 0)";
          if (ringRef.current) {
            ringRef.current.style.width = "40px";
            ringRef.current.style.height = "40px";
            ringRef.current.style.borderRadius = "50%";
          }
        }
      });

      requestRef.current = requestAnimationFrame(tick);
    };

    requestRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* 40px Outer ring trailing the custom browser SVG cursor */}
      <div
        ref={ringRef}
        style={{ width: "40px", height: "40px" }}
        className={`fixed top-0 left-0 -ml-5 -mt-5 border border-sky-400/50 rounded-full pointer-events-none z-[9998] transition-[width,height,border-color,background-color] duration-300 ease-out flex items-center justify-center ${
          isHovered ? "bg-sky-400/10 border-sky-400 scale-75" : ""
        }`}
      />
    </>
  );
}
