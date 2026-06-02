"use client";
import React, { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import ScrollStack, { ScrollStackItem } from "../ScrollStack";

export default function Projects() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  const projectsData = [
    {
      title: "WhatsApp Agentic AI System",
      category: "Agentic Systems",
      stack: ["LangGraph", "Dense RAG", "WhatsApp API", "PostgreSQL"],
      impact: "Replaced a 3-person SDR workflow with 5+ specialized agents.",
      fullDetails: [
        "Orchestrated 5+ specialized LangGraph agents (intake, qualification, scheduler, follow-up, reporter) to autonomously qualify leads, schedule appointments, and coordinate responses.",
        "Implemented advanced multi-stage dense RAG pipelines with custom hybrid vector retrieval, contextual windowing, and memory summarizers.",
        "Created custom administrative panel with bulk outbound campaign capabilities and live human escalation overrides.",
      ],
      color: "from-amber-500/20 to-orange-500/20",
      accent: "#FF6B35",
      image: "/images/whatsapp_agent.png"
    },
    {
      title: "AI Voice Calling Agent System",
      category: "Voice AI",
      stack: ["Twilio", "FastAPI", "STT/TTS Stream", "Claude / GPT-4o"],
      impact: "Sub-2s latency outbound voice calls qualifying sales leads.",
      fullDetails: [
        "Architected real-time VoIP audio streaming pipeline coupling Twilio websockets directly with low-latency speech-to-text streams.",
        "Programmed intelligent interruption handling, back-channel noise detection, and graceful escalation protocols.",
        "Achieved a dialogue flow with customizable pitch modules and speech cadence generators.",
      ],
      color: "from-sky-400/20 to-blue-500/20",
      accent: "#4FC3F7",
      image: "/images/voice_agent.png"
    },
    {
      title: "Data Analytics & Prediction System",
      category: "Predictive ML",
      stack: ["Python", "FastAPI", "PostgreSQL", "PyTorch ML"],
      impact: "Lead scoring + churn prediction with measurable uplift.",
      fullDetails: [
        "Built automatic batch ingestion pipelines parsing daily chat records, logs, and interaction triggers.",
        "Trained predictive classifier models delivering high accuracy for scoring lead conversions and spotting account churn vectors.",
        "Integrated client dashboard analytics surfaces highlighting optimization targets and intent signals.",
      ],
      color: "from-amber-500/20 to-orange-500/20",
      accent: "#FF6B35",
      image: "/images/analytics_prediction.png"
    },
    {
      title: "Scalable AWS & DevOps Infrastructure",
      category: "DevOps & Cloud",
      stack: ["AWS EC2/S3", "Docker", "FastAPI", "Async SQS Queues"],
      impact: "99%+ uptime across multi-tenant production AI services.",
      fullDetails: [
        "Designed microservices architecture leveraging AWS Auto-scaling groups to dynamically spin worker nodes.",
        "Implemented SQS-backed background job tasks to handle qualification workloads without blocking client dashboards.",
        "Shipped automated zero-downtime container updates with system health alerts and logs.",
      ],
      color: "from-sky-400/20 to-blue-500/20",
      accent: "#4FC3F7",
      image: "/images/devops_infrastructure.png"
    },
  ];

  return (
    <section id="projects" ref={containerRef} className="relative min-h-screen py-24 bg-transparent overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-[10px] tracking-[0.4em] text-[#FF6B35] uppercase font-bold mb-3 font-heading">
              04 / AI Deployments
            </div>
            <h2 className="text-4xl md:text-5xl font-black uppercase text-[#F5F5F5] font-heading tracking-tight leading-none">
              Flagship Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#F5F5F5]/50 leading-relaxed font-medium">
            Deploying resilient agentic pipelines and highly scalable custom computational models.
          </p>
        </div>

        {/* Scroll Stack Container */}
        <div className="relative mt-8">
          <ScrollStack
            useWindowScroll={true}
            itemDistance={60}
            itemScale={0.02}
            itemStackDistance={36}
            stackPosition="12%"
            scaleEndPosition="6%"
            baseScale={0.9}
            rotationAmount={0}
            blurAmount={0}
          >
            {projectsData.map((project, idx) => (
              <ScrollStackItem key={idx}>
                {/* Visual Accent wash */}
                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${project.color} rounded-full blur-[80px] pointer-events-none z-0`} />
                <div
                  style={{ borderColor: project.accent }}
                  className="absolute inset-0 border border-white/5 rounded-[32px] pointer-events-none z-0"
                />

                <div className="relative z-10 w-full flex flex-col lg:flex-row gap-8 lg:gap-12 items-center justify-between h-full">
                  {/* Left content panel */}
                  <div className="flex-1 flex flex-col justify-between h-full">
                    <div>
                      {/* Category tag */}
                      <span
                        className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] uppercase font-bold tracking-[0.2em] font-heading"
                        style={{ color: project.accent }}
                      >
                        {project.category}
                      </span>
                      
                      {/* Title */}
                      <h3 className="font-heading text-2xl md:text-4xl font-black uppercase text-[#F5F5F5] mt-4 mb-4 tracking-tight leading-none">
                        {project.title}
                      </h3>
                      
                      {/* Tech stack tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.stack.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] font-bold text-[#F5F5F5]/70"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Implementation features bullets */}
                      <div className="space-y-3 mb-6">
                        {project.fullDetails.map((bullet, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-3 text-xs md:text-sm text-[#F5F5F5]/60 font-medium leading-relaxed">
                            <span
                              className="inline-block w-1.5 h-1.5 rounded-full mt-2 shrink-0 animate-pulse"
                              style={{ backgroundColor: project.accent }}
                            />
                            <span>{bullet}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Impact Stat Card */}
                    <div 
                      className="p-4 bg-white/[0.01] border-l-2 rounded-r-xl border-white/5 flex items-center justify-between"
                      style={{ borderLeftColor: project.accent }}
                    >
                      <div>
                        <div className="text-[9px] uppercase font-bold tracking-[0.1em] text-[#F5F5F5]/40 mb-0.5">Key Impact Metric</div>
                        <div className="text-xs md:text-sm font-semibold text-[#F5F5F5]">{project.impact}</div>
                      </div>
                    </div>
                  </div>

                  {/* Right visual mockup image panel */}
                  <div className="flex-1 w-full lg:max-w-[45%] flex items-center justify-center relative group">
                    <div className="relative w-full aspect-video sm:aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.6)] bg-neutral-950">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 select-none pointer-events-none"
                        loading="lazy"
                        draggable={false}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>

      </div>
    </section>
  );
}
