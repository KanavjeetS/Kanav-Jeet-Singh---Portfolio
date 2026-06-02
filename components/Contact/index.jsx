"use client";
import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { animate, stagger } from "animejs";
import { Mail, Globe, Copy, Check } from "lucide-react";

export default function Contact() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });
  const [copied, setCopied] = useState(false);

  const headingText = "Let's Build Something";
  
  // Stagger letter entry on view
  useEffect(() => {
    if (isInView) {
      animate(".contact-char", {
        opacity: [0, 1],
        filter: ["blur(15px)", "blur(0px)"],
        translateY: [30, 0],
        delay: stagger(40),
        ease: "out-expo",
        duration: 1000,
      });

      animate(".contact-fade", {
        opacity: [0, 1],
        translateY: [20, 0],
        delay: stagger(150, { start: 600 }),
        ease: "out-expo",
        duration: 800,
      });
    }
  }, [isInView]);

  const copyEmail = () => {
    navigator.clipboard.writeText("kanavjeets@gmail.com");
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  const socialLinks = [
    {
      label: "GitHub",
      url: "https://github.com/KanavjeetS",
      icon: () => (
        <svg className="w-4 h-4 fill-current text-[#FF6B35]" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/kanav-jeet-singh-0091bb252",
      icon: () => (
        <svg className="w-4 h-4 fill-current text-sky-400" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      label: "Portfolio",
      url: "#",
      icon: () => <Globe className="w-4 h-4 text-[#FF6B35]" />,
    },
  ];

  return (
    <section id="contact" ref={containerRef} className="relative py-28 bg-transparent overflow-hidden flex flex-col justify-center items-center">
      
      {/* 1. Atmospheric Ambient Radial Glow */}
      <div className="absolute inset-0 bg-radial-glow pointer-events-none opacity-40 z-0 animate-radial-pulse" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        
        {/* Section Indicator */}
        <div className="contact-fade opacity-0 text-[10px] tracking-[0.4em] text-[#FF6B35] uppercase font-bold mb-6 font-heading">
          06 / Connect & Collaborate
        </div>

        {/* Cinematic Heading - Stagger Letter Drawing */}
        <h2 className="text-5xl md:text-8xl font-black uppercase text-[#F5F5F5] font-heading tracking-tight leading-none mb-6 select-none flex flex-wrap justify-center">
          {headingText.split("").map((char, index) => (
            <span
              key={index}
              className="contact-char opacity-0 inline-block"
              style={{ whiteSpace: char === " " ? "pre" : "normal" }}
            >
              {char}
            </span>
          ))}
        </h2>

        {/* Subtext */}
        <p className="contact-fade opacity-0 text-sm md:text-lg text-[#F5F5F5]/60 max-w-xl mx-auto mt-6 leading-relaxed font-medium mb-12">
          Open to freelance contracts, specialized agent development, full-time engineering roles, and AI research collaborations. Let's engineer something autonomous.
        </p>

        {/* 2. Interactive Magnetic Email Copy Container */}
        <div className="contact-fade opacity-0 flex flex-col items-center justify-center gap-4 mb-16">
          <div
            onClick={copyEmail}
            data-magnetic
            data-magnet-radius="70"
            data-magnet-strength="0.25"
            className="flex items-center gap-4 px-6 py-4 bg-white/5 border border-white/5 hover:border-[#FF6B35]/40 backdrop-blur-md rounded-full cursor-pointer hover:bg-white/[0.04] transition-all duration-300 relative group max-w-sm sm:max-w-none"
          >
            <div className="p-2.5 rounded-full bg-[#FF6B35]/15 border border-[#FF6B35]/20 text-[#FF6B35] group-hover:scale-110 transition-transform duration-300">
              <Mail className="w-5 h-5" />
            </div>
            
            <span className="font-heading text-base md:text-xl font-bold tracking-wide text-[#F5F5F5] select-all">
              kanavjeets@gmail.com
            </span>
            
            <div className="p-2 text-[#F5F5F5]/50 group-hover:text-[#FF6B35] transition-colors duration-300">
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </div>

            {/* Float notification */}
            {copied && (
              <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-[#0F0F0F] border border-white/10 rounded-lg text-xs font-bold text-[#F5F5F5] shadow-lg animate-float-in">
                Copied to Clipboard! 📋
              </span>
            )}
          </div>
        </div>

        {/* 3. Magnetic Social Links row */}
        <div className="contact-fade opacity-0 flex items-center justify-center gap-6">
          {socialLinks.map((link, idx) => {
            const IconComponent = link.icon;
            return (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic
                data-magnet-radius="40"
                className="flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/5 hover:border-white/20 rounded-full text-xs font-semibold text-[#F5F5F5]/70 hover:text-[#F5F5F5] cursor-pointer hover:bg-white/[0.02] transition-all duration-300"
              >
                <IconComponent />
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>

      </div>

      {/* Footer copyright */}
      <div className="contact-fade opacity-0 mt-24 text-[10px] uppercase tracking-[0.25em] text-[#F5F5F5]/20 font-heading">
        © 2026 Kanav Jeet Singh. Engineered with Cinematic Precision.
      </div>
      
    </section>
  );
}
