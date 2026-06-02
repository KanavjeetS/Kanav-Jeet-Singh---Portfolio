"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, MapPin, Calendar, CheckCircle2, Cpu } from "lucide-react";

export default function Experience() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const experienceData = [
    {
      role: "Freelance Applied AI Engineer",
      company: "Independent / Remote",
      duration: "Jan 2026 – Present",
      location: "Remote / India",
      accent: "#FF6B35",
      glowColor: "rgba(255, 107, 53, 0.12)",
      skills: ["LangGraph", "Twilio Voice AI", "Advanced RAG", "AWS", "Docker", "FastAPI"],
      bullets: [
        "Architected and deployed a production WhatsApp Agentic AI System end-to-end for enterprise clients, integrating LangGraph multi-agent orchestration, advanced multi-stage dense RAG, and CRM data flows to autonomously qualify B2B leads, execute follow-ups, and automate meetings.",
        "Engineered an autonomous Voice AI Calling Agent utilizing Twilio telephony streams, low-latency STT/TTS custom engines, and LLM logical objection-handlers, achieving sub-2s latency and natural dialog flows.",
        "Built a full-stack AI Operations Dashboard enabling non-technical client operators to configure campaigns, trigger bulk messaging lists, and monitor ongoing agent conversations.",
        "Designed and set up highly resilient backend infrastructure on AWS using EC2 Auto-scaling clusters, S3 storage, and SQS async background workers, securing high-performance horizontal scaling under load."
      ],
    },
    {
      role: "AI Research Intern — Multi-Agent RL Systems",
      company: "Eastern International University, Vietnam (Birkbeck Scholar)",
      duration: "May – July 2025",
      location: "EIU Campus, Vietnam",
      accent: "#4FC3F7",
      glowColor: "rgba(79, 195, 247, 0.12)",
      skills: ["PyTorch", "PPO", "TD3", "Multi-Agent RL", "Scientific Computing"],
      bullets: [
        "Designed and trained multi-agent reinforcement learning (MARL) cooperation frameworks using policy gradient algorithms (PPO and TD3) to benchmark cooperation behaviors under partial observability.",
        "Implemented high-performance PyTorch scientific computing training pipelines for reinforcement learning action spaces, enabling reproducible researcher baselines and comprehensive ablation evaluations.",
        "Collaborated with international scholars at Birkbeck University London to publish robust research benchmarks in multi-agent environments."
      ],
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 15,
        duration: 0.8,
      },
    },
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative min-h-screen py-24 bg-transparent overflow-hidden flex flex-col justify-center"
    >
      {/* Background Decorative Lighting */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#FF6B35]/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#4FC3F7]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        
        {/* Section Header */}
        <div className="mb-20 flex flex-col items-center text-center">
          <div className="text-[10px] tracking-[0.4em] text-[#FF6B35] uppercase font-bold mb-3 font-heading">
            03 / Professional Milestones
          </div>
          <h2 className="text-4xl md:text-5xl font-black uppercase text-[#F5F5F5] font-heading tracking-tight leading-none">
            Professional Experience
          </h2>
          <p className="max-w-xl text-xs sm:text-sm text-[#F5F5F5]/45 leading-relaxed font-medium mt-4">
            Production-grade applied artificial intelligence deployments, robust multi-agent orchestration frameworks, and advanced reinforcement learning research milestones.
          </p>
        </div>

        {/* Staggered Experience Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-12 w-full"
        >
          {experienceData.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              style={{
                background: "rgba(18, 15, 23, 0.75)",
                borderColor: "rgba(255, 255, 255, 0.04)",
                boxShadow: `0 10px 40px -10px ${exp.glowColor}`,
              }}
              className="relative p-8 md:p-10 rounded-[28px] border backdrop-blur-xl transition-all duration-300 group"
            >
              {/* Top Accent Color Bar */}
              <div 
                className="absolute top-0 left-0 right-0 h-[3px] rounded-t-[28px] transition-all duration-500 group-hover:scale-x-105"
                style={{ backgroundColor: exp.accent }}
              />

              {/* Flex Header */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div 
                      className="p-2.5 rounded-xl border flex items-center justify-center"
                      style={{ backgroundColor: `${exp.accent}15`, borderColor: `${exp.accent}30` }}
                    >
                      <Briefcase className="w-4 h-4" style={{ color: exp.accent }} />
                    </div>
                    <span 
                      className="text-[10px] tracking-[0.2em] uppercase font-black font-heading"
                      style={{ color: exp.accent }}
                    >
                      {exp.company}
                    </span>
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-black uppercase text-[#F5F5F5] font-heading tracking-tight leading-tight mt-1">
                    {exp.role}
                  </h3>
                </div>

                {/* Badges container */}
                <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2.5 shrink-0">
                  <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] font-bold text-[#F5F5F5]/70">
                    <Calendar className="w-3 h-3 text-[#FF6B35]" />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] font-bold text-[#F5F5F5]/70">
                    <MapPin className="w-3 h-3 text-sky-400" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Bullets List */}
              <div className="space-y-4 mb-8">
                {exp.bullets.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-4">
                    <CheckCircle2 
                      className="w-4.5 h-4.5 shrink-0 mt-0.5" 
                      style={{ color: exp.accent }} 
                    />
                    <p className="text-xs sm:text-[13px] text-[#F5F5F5]/70 font-medium leading-relaxed">
                      {bullet}
                    </p>
                  </div>
                ))}
              </div>

              {/* Technologies Used Footer */}
              <div className="border-t border-white/5 pt-6 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5 text-[9px] uppercase font-bold tracking-[0.1em] text-[#F5F5F5]/40 mr-1">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Stack Deployed:</span>
                </div>
                {exp.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1.5 bg-white border border-white/10 rounded-full text-[10px] text-neutral-900 font-bold hover:bg-[#FF6B35] hover:text-white transition-all duration-300 shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
