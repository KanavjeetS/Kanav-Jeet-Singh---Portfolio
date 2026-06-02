"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";

export default function CornerScrollAnimation() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const imagesRef = useRef([]);
  const [isVisible, setIsVisible] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isPreloaded, setIsPreloaded] = useState(false);

  const totalFrames = 300;
  const frameWidth = 1280;
  const frameHeight = 720;

  // Preload all 300 high-quality frames on mount
  useEffect(() => {
    let loaded = 0;
    const imagesArray = [];

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const frameNum = String(i).padStart(3, "0");
      
      img.onload = () => {
        loaded++;
        setLoadedCount(loaded);
        if (loaded === totalFrames) {
          setIsPreloaded(true);
        }
      };

      img.onerror = () => {
        // Fallback or count error as loaded to not block state
        loaded++;
        setLoadedCount(loaded);
        if (loaded === totalFrames) {
          setIsPreloaded(true);
        }
      };

      img.src = `/scroll-animation/ezgif-frame-${frameNum}.png`;
      imagesArray.push(img);
    }

    imagesRef.current = imagesArray;

    return () => {
      // Clean up references
      imagesRef.current = [];
    };
  }, []);

  // Frame drawing logic
  const drawFrame = useCallback((frameIndex) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[frameIndex - 1];
    if (img && img.complete) {
      ctx.clearRect(0, 0, frameWidth, frameHeight);
      ctx.drawImage(img, 0, 0, frameWidth, frameHeight);
    }
  }, []);

  // Track scroll and trigger frame updates
  useEffect(() => {
    if (!isPreloaded) return;

    const handleScroll = () => {
      const aboutElement = document.getElementById("about");
      if (!aboutElement) return;

      const rect = aboutElement.getBoundingClientRect();
      const scrollTop = window.scrollY;
      const aboutTop = rect.top + scrollTop;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

      // Only show after scroll reaches 100px before About section top
      const triggerThreshold = aboutTop - 150;
      const visible = scrollTop >= triggerThreshold;
      setIsVisible(visible);

      if (!visible) {
        drawFrame(1);
        return;
      }

      // Calculate active scroll percentage from About section top to page bottom
      const activeRange = maxScroll - aboutTop;
      if (activeRange <= 0) return;

      const currentScroll = Math.max(0, scrollTop - aboutTop);
      const scrollPercent = Math.min(1, currentScroll / activeRange);

      // Interpolate frame index between [1, 300]
      const frameIndex = Math.min(
        totalFrames,
        Math.max(1, Math.round(1 + scrollPercent * (totalFrames - 1)))
      );

      // Execute requestAnimationFrame for butter-smooth visual drawing
      requestAnimationFrame(() => {
        drawFrame(frameIndex);
      });
    };

    // Draw first frame initially
    drawFrame(1);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isPreloaded, drawFrame]);

  return (
    <div
      ref={containerRef}
      style={{
        transition: "opacity 1.0s cubic-bezier(0.16, 1, 0.3, 1)",
        opacity: isVisible && isPreloaded ? 0.55 : 0,
      }}
      className="fixed inset-0 z-[1] pointer-events-none w-screen h-screen overflow-hidden bg-transparent border-none shadow-none rounded-none"
    >
      <canvas
        ref={canvasRef}
        width={frameWidth}
        height={frameHeight}
        className="w-full h-full object-cover select-none"
      />
      
      {/* Loading micro-bar (glowing line) shown until completely preloaded */}
      {!isPreloaded && (
        <div className="absolute bottom-6 left-6 z-20 flex flex-col items-start p-2 pointer-events-none">
          <div className="w-12 h-0.5 bg-white/5 rounded-full overflow-hidden relative">
            <div 
              style={{ width: `${(loadedCount / totalFrames) * 100}%` }}
              className="h-full bg-[#FF6B35] transition-all duration-300 shadow-[0_0_8px_#FF6B35]"
            />
          </div>
          <span className="text-[6px] tracking-[0.25em] uppercase text-[#F5F5F5]/40 font-bold mt-1.5">
            Syncing Frames...
          </span>
        </div>
      )}
    </div>
  );
}
