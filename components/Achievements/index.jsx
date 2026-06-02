"use client";
import React, { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";
import { Trophy, Award, GraduationCap, MapPin } from "lucide-react";

export default function Achievements() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const [completeList, setCompleteList] = useState({});

  const achievementsData = [
    {
      title: "Winner",
      metric: "SIH",
      targetVal: 2024,
      desc: "Smart India Hackathon — National Level Technology hackathon. Recognized for agentic AI system architecture.",
      icon: Trophy,
      accent: "#FF6B35",
      isYear: true,
    },
    {
      title: "Winner",
      metric: "MKAI",
      targetVal: 2025,
      desc: "MahaKumbh AI Challenge — Awarded for applied AI engineering scalability and commercial viability.",
      icon: Award,
      accent: "#4FC3F7",
      isYear: true,
    },
    {
      title: "International Scholar",
      metric: "BBK",
      targetVal: 2024,
      desc: "Birkbeck University, London — Competitively selected for global AI research engagement.",
      icon: MapPin,
      accent: "#FF6B35",
      isYear: true,
    },
    {
      title: "B.Tech Graduation",
      metric: "GPA",
      targetVal: 7.5,
      suffix: "/10.0",
      desc: "Amity University B.Tech in Artificial Intelligence & Machine Learning (2022–2026).",
      icon: GraduationCap,
      accent: "#4FC3F7",
      decimals: 1,
    },
  ];

  useEffect(() => {
    if (isInView) {
      achievementsData.forEach((item, idx) => {
        // Framer Motion animate function counts up from 0 to target value smoothly
        const controls = animate(0, item.targetVal, {
          duration: 2,
          ease: "easeOut",
          delay: idx * 0.2,
          onUpdate: (value) => {
            const el = document.getElementById(`metric-val-${idx}`);
            if (el) {
              el.innerText = item.decimals 
                ? value.toFixed(item.decimals) 
                : Math.floor(value).toString();
            }
          },
          onComplete: () => {
            // Trigger particle flash
            setCompleteList((prev) => ({ ...prev, [idx]: true }));
            
            // Pulse element scale using standard CSS animate triggers or Framer Motion properties
            const container = document.getElementById(`metric-container-${idx}`);
            if (container) {
              container.classList.add("scale-105");
              setTimeout(() => {
                container.classList.remove("scale-105");
              }, 400);
            }
          },
        });
      });
    }
  }, [isInView]);

  return (
    <section id="achievements" ref={containerRef} className="relative py-24 bg-transparent overflow-hidden">
      
      {/* Dynamic ambient backgrounds */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,107,53,0.02),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-20 text-center">
          <div className="text-[10px] tracking-[0.4em] text-[#FF6B35] uppercase font-bold mb-3 font-heading">
            05 / High Recognition
          </div>
          <h2 className="text-4xl md:text-5xl font-black uppercase text-[#F5F5F5] font-heading tracking-tight leading-none">
            Honors & Accolades
          </h2>
        </div>

        {/* Counter Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {achievementsData.map((item, idx) => {
            const IconComponent = item.icon;
            const isCompleted = completeList[idx];

            return (
              <div
                key={idx}
                id={`metric-container-${idx}`}
                className="bg-white/[0.01] border border-white/5 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center text-center justify-between min-h-[300px] hover:border-white/10 transition-all duration-500 relative group"
              >
                {/* Completion spark */}
                {isCompleted && (
                  <div
                    style={{ backgroundColor: item.accent }}
                    className="absolute top-2 w-1.5 h-1.5 rounded-full blur-[2px] animate-ping"
                  />
                )}

                <div className="flex flex-col items-center">
                  {/* Category icon */}
                  <div
                    style={{ backgroundColor: `${item.accent}15` }}
                    className="p-3 rounded-full border border-white/5 mb-6 text-[#F5F5F5]"
                  >
                    <IconComponent className="w-5 h-5" style={{ color: item.accent }} />
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5F5F5]/40 font-heading">
                    {item.title}
                  </span>

                  {/* Dynamic Metric Counter */}
                  <div className="flex items-baseline mt-4 font-heading font-black text-5xl md:text-6xl text-[#F5F5F5] leading-none select-none tracking-tighter">
                    <span id={`metric-val-${idx}`}>0</span>
                    {item.suffix && <span className="text-xl text-[#F5F5F5]/40 ml-1">{item.suffix}</span>}
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-xs text-[#F5F5F5]/60 font-semibold leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Card footer indicator border */}
                <div
                  style={{ backgroundColor: item.accent }}
                  className="h-[1px] w-12 mt-6 rounded-full opacity-40 group-hover:w-24 group-hover:opacity-100 transition-all duration-500"
                />

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
