"use client";
import React, { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import { animate, stagger } from "animejs";
import { Bot, Cpu, Layers, MessageSquare, Database, Cloud, Terminal, GitBranch } from "lucide-react";
import LogoLoop from "../LogoLoop";
import MagicBento from "../MagicBento";
import {
  SiPython,
  SiTypescript,
  SiFastapi,
  SiPytorch,
  SiDocker,
  SiNextdotjs,
  SiPostgresql,
  SiTwilio,
  SiReact,
  SiOpenai,
  SiHuggingface,
  SiGooglecloud,
  SiTailwindcss,
  SiJavascript,
  SiLangchain,
  SiLanggraph,
  SiClaude,
  SiTensorflow,
  SiWhatsapp
} from "react-icons/si";
import { FaAws } from "react-icons/fa6";

const techLogos = [
  { node: <SiPython className="text-[#3776AB] hover:scale-110 transition-transform duration-300" title="Python" /> },
  { node: <SiTypescript className="text-[#3178C6] hover:scale-110 transition-transform duration-300" title="TypeScript" /> },
  { node: <SiFastapi className="text-[#009688] hover:scale-110 transition-transform duration-300" title="FastAPI" /> },
  { node: <SiPytorch className="text-[#EE4C2C] hover:scale-110 transition-transform duration-300" title="PyTorch" /> },
  { node: <FaAws className="text-[#FF9900] hover:scale-110 transition-transform duration-300" title="AWS" /> },
  { node: <SiDocker className="text-[#2496ED] hover:scale-110 transition-transform duration-300" title="Docker" /> },
  { node: <SiNextdotjs className="text-white hover:scale-110 transition-transform duration-300" title="Next.js" /> },
  { node: <SiPostgresql className="text-[#4169E1] hover:scale-110 transition-transform duration-300" title="PostgreSQL" /> },
  { node: <SiTwilio className="text-[#F22F46] hover:scale-110 transition-transform duration-300" title="Twilio" /> },
  { node: <SiReact className="text-[#61DAFB] hover:scale-110 transition-transform duration-300" title="React" /> },
  { node: <SiOpenai className="text-[#10A37F] hover:scale-110 transition-transform duration-300" title="OpenAI" /> },
  { node: <SiHuggingface className="text-[#FFD21E] hover:scale-110 transition-transform duration-300" title="Hugging Face" /> },
  { node: <SiGooglecloud className="text-[#4285F4] hover:scale-110 transition-transform duration-300" title="Google Cloud" /> },
  { node: <SiTailwindcss className="text-[#06B6D4] hover:scale-110 transition-transform duration-300" title="Tailwind CSS" /> },
  { node: <SiJavascript className="text-[#F7DF1E] hover:scale-110 transition-transform duration-300" title="JavaScript" /> },
  { node: <SiLangchain className="text-[#1C3C3A] hover:scale-110 transition-transform duration-300" title="LangChain" /> },
  { node: <SiLanggraph className="text-[#FF5733] hover:scale-110 transition-transform duration-300" title="LangGraph" /> },
  { node: <SiClaude className="text-[#CC9900] hover:scale-110 transition-transform duration-300" title="Claude" /> },
  { node: <SiTensorflow className="text-[#FF6F00] hover:scale-110 transition-transform duration-300" title="TensorFlow" /> },
  { node: <SiWhatsapp className="text-[#25D366] hover:scale-110 transition-transform duration-300" title="WhatsApp API" /> }
];

export default function Skills() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  const skillCategories = [
    {
      title: "Agentic AI",
      icon: Bot,
      glow: "hover:shadow-[0_0_30px_rgba(255,107,53,0.25)] hover:border-[#FF6B35]/40",
      accent: "#FF6B35",
      gridClass: "md:col-span-2 md:row-span-1",
      skills: ["LangChain", "LangGraph", "Multi-Agent Orchestration", "Tool-Use Agents", "Autonomous Workflows"],
      rating: 95,
    },
    {
      title: "GenAI & LLMs",
      icon: MessageSquare,
      glow: "hover:shadow-[0_0_30px_rgba(79,195,247,0.25)] hover:border-sky-400/40",
      accent: "#4FC3F7",
      gridClass: "md:col-span-1 md:row-span-1",
      skills: ["GPT-4o", "Claude", "Prompt Engineering", "Advanced RAG", "LLMOps"],
      rating: 92,
    },
    {
      title: "ML / DL Core",
      icon: Cpu,
      glow: "hover:shadow-[0_0_30px_rgba(255,107,53,0.25)] hover:border-[#FF6B35]/40",
      accent: "#FF6B35",
      gridClass: "md:col-span-1 md:row-span-2",
      skills: ["PyTorch", "TensorFlow", "Transformers", "Reinforcement Learning (PPO, TD3)", "Predictive Pipelines"],
      rating: 88,
    },
    {
      title: "Backend Engine",
      icon: Layers,
      glow: "hover:shadow-[0_0_30px_rgba(79,195,247,0.25)] hover:border-sky-400/40",
      accent: "#4FC3F7",
      gridClass: "md:col-span-1 md:row-span-1",
      skills: ["FastAPI", "Node.js", "REST APIs", "Async Processing", "Background Workers"],
      rating: 90,
    },
    {
      title: "Voice & Comms",
      icon: GitBranch,
      glow: "hover:shadow-[0_0_30px_rgba(255,107,53,0.25)] hover:border-[#FF6B35]/40",
      accent: "#FF6B35",
      gridClass: "md:col-span-2 md:row-span-1",
      skills: ["Twilio Telephony", "Custom STT/TTS Pipelines", "WhatsApp Business API", "Webhook Automation"],
      rating: 94,
    },
    {
      title: "Data & Storage",
      icon: Database,
      glow: "hover:shadow-[0_0_30px_rgba(79,195,247,0.25)] hover:border-sky-400/40",
      accent: "#4FC3F7",
      gridClass: "md:col-span-1 md:row-span-1",
      skills: ["PostgreSQL", "FAISS", "Pinecone", "Vector Databases", "Analytics Pipelines"],
      rating: 85,
    },
    {
      title: "Cloud & DevOps",
      icon: Cloud,
      glow: "hover:shadow-[0_0_30px_rgba(255,107,53,0.25)] hover:border-[#FF6B35]/40",
      accent: "#FF6B35",
      gridClass: "md:col-span-2 md:row-span-1",
      skills: ["AWS (EC2, S3, Lambda)", "Docker Containers", "CI/CD Pipelines", "System Reliability", "Scalable Architecture"],
      rating: 87,
    },
    {
      title: "Languages",
      icon: Terminal,
      glow: "hover:shadow-[0_0_30px_rgba(79,195,247,0.25)] hover:border-sky-400/40",
      accent: "#4FC3F7",
      gridClass: "md:col-span-1 md:row-span-1",
      skills: ["Python (primary)", "JavaScript / TypeScript", "SQL Queries", "Bash Scripting"],
      rating: 90,
    },
  ];

  // Grid entry animation on view using Anime.js v4
  useEffect(() => {
    if (isInView) {
      animate(".bento-card", {
        translateY: [40, 0],
        opacity: [0, 1],
        delay: stagger(100, { grid: [3, 3], from: "center" }),
        ease: "out-expo",
        duration: 1000,
      });

      // Circular arc animation
      animate(".skill-circle-arc", {
        strokeDashoffset: [251.2, (el) => 251.2 - (251.2 * parseFloat(el.getAttribute("data-rating"))) / 100],
        ease: "in-out-quad",
        duration: 1500,
        delay: 500,
      });
    }
  }, [isInView]);

  return (
    <section id="skills" ref={containerRef} className="relative min-h-screen py-24 bg-transparent overflow-hidden">
      
      {/* Light accent lines */}
      <div className="absolute top-1/4 left-10 w-48 h-48 bg-[#FF6B35]/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-sky-400/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-[10px] tracking-[0.4em] text-[#FF6B35] uppercase font-bold mb-3 font-heading">
              02 / Stack Intelligence
            </div>
            <h2 className="text-4xl md:text-5xl font-black uppercase text-[#F5F5F5] font-heading tracking-tight leading-none">
              My Expert Skills
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#F5F5F5]/50 leading-relaxed font-medium">
            Architecting production-grade computational models, multi-agent frameworks, and high-performance server logic.
          </p>
        </div>

        {/* Magic Bento Grid layout */}
        <MagicBento 
          textAutoHide={true}
          enableStars={true}
          enableSpotlight={true}
          enableBorderGlow={true}
          enableTilt={true}
          enableMagnetism={true}
          clickEffect={true}
          spotlightRadius={580}
          particleCount={12}
          glowColor="79, 195, 247"
          disableAnimations={false}
        />

      </div>

      {/* Infinite Tech Stack Showcase Loop (Full-Screen Breakout) */}
      <div className="mt-20 border-t border-white/5 pt-8 relative overflow-hidden w-full">
        <div className="text-[10px] tracking-[0.4em] text-[#4FC3F7] uppercase font-bold mb-6 font-heading text-center">
          Infinite Stack Showcase
        </div>
        <div className="relative h-32 w-full overflow-hidden flex items-center">
          <LogoLoop
            logos={techLogos}
            speed={40}
            direction="left"
            logoHeight={90}
            gap={60}
            hoverSpeed={0}
            scaleOnHover
            fadeOut
            fadeOutColor="#0A0A0A"
            ariaLabel="Tech Stack Showcase"
          />
        </div>
      </div>
    </section>
  );
}
