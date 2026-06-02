"use client";
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function About() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Mouse positions for interactive network pull
    let mouseX = null;
    let mouseY = null;

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseX = null;
      mouseY = null;
    };

    window.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // Background drifting grid particles
    const particles = [];
    const gridCount = 35;
    for (let i = 0; i < gridCount; i++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        size: 1 + Math.random() * 1.5,
        speed: 0.05 + Math.random() * 0.15,
        angle: Math.random() * Math.PI * 2,
      });
    }

    // Main Skill Nodes connected to the center
    const nodes = [
      { angle: 0, label: "Transformers", color: "#FF6B35" },
      { angle: Math.PI / 3, label: "LangGraph", color: "#4FC3F7" },
      { angle: (2 * Math.PI) / 3, label: "Advanced RAG", color: "#FFD21E" },
      { angle: Math.PI, label: "Multi-Agent Systems", color: "#00E676" },
      { angle: (4 * Math.PI) / 3, label: "GenAI & LLMs", color: "#F5F5F5" },
      { angle: (5 * Math.PI) / 3, label: "Voice AI Pipelines", color: "#D946EF" },
    ];

    // Helper to draw clean rounded rectangles/capsules on older browsers
    const drawCapsule = (c, x, y, width, height, radius) => {
      c.beginPath();
      c.moveTo(x + radius, y);
      c.lineTo(x + width - radius, y);
      c.quadraticCurveTo(x + width, y, x + width, y + radius);
      c.lineTo(x + width, y + height - radius);
      c.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
      c.lineTo(x + radius, y + height);
      c.quadraticCurveTo(x, y + height, x, y + height - radius);
      c.lineTo(x, y + radius);
      c.quadraticCurveTo(x, y, x + radius, y);
      c.closePath();
    };

    let animationFrameId;
    let elapsedTime = 0;

    const render = () => {
      elapsedTime += 0.015;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      // A. Draw Cybernetic Grid Lines
      ctx.strokeStyle = "rgba(79, 195, 247, 0.02)";
      ctx.lineWidth = 1;
      const gridSize = 70;
      for (let x = 0; x < w; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // B. Render background space particles
      ctx.fillStyle = "rgba(245, 245, 245, 0.15)";
      particles.forEach((pt) => {
        pt.angle += 0.001;
        const ptX = (pt.x * w + Math.cos(pt.angle) * 10) % w;
        const ptY = (pt.y * h + Math.sin(pt.angle) * 10) % h;
        ctx.beginPath();
        ctx.arc(ptX, ptY, pt.size, 0, Math.PI * 2);
        ctx.fill();
      });

      const centerX = w / 2;
      const centerY = h / 2;
      const isMobile = w < 768;
      
      // Radius of the skills node orbit
      const maxRadius = isMobile ? Math.min(w, h) * 0.42 : Math.min(w, h) * 0.32;

      // C. Draw Center Glowing Neural Hub
      const centerPulse = 18 + Math.sin(elapsedTime * 2.5) * 3;
      ctx.fillStyle = "rgba(10, 10, 10, 0.9)";
      ctx.strokeStyle = "rgba(255, 107, 53, 0.5)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(centerX, centerY, centerPulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Outer center blue glow
      ctx.strokeStyle = "rgba(79, 195, 247, 0.15)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(centerX, centerY, centerPulse + 10, 0, Math.PI * 2);
      ctx.stroke();

      // D. Draw Revolving Skill Nodes & Connections
      nodes.forEach((node) => {
        // Revolving orbital coordinates
        const baseAngle = node.angle + elapsedTime * 0.12;
        const baseNodeX = centerX + Math.cos(baseAngle) * maxRadius;
        const baseNodeY = centerY + Math.sin(baseAngle) * maxRadius;

        let nodeX = baseNodeX;
        let nodeY = baseNodeY;

        // Magnetic cursor pull
        if (mouseX !== null && mouseY !== null) {
          const dx = mouseX - baseNodeX;
          const dy = mouseY - baseNodeY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 220) {
            const pull = (1 - dist / 220) * 35; // Pull up to 35px towards cursor
            nodeX += (dx / dist) * pull;
            nodeY += (dy / dist) * pull;
          }
        }

        // 1. Draw glowing fiber-optic connection line to center hub
        ctx.strokeStyle = "rgba(79, 195, 247, 0.08)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(nodeX, nodeY);
        ctx.stroke();

        // 2. Draw traveling glowing data packets along the connection lines
        const packetProgress = (elapsedTime * 0.45 + node.angle) % 1.0;
        const packetX = centerX + (nodeX - centerX) * packetProgress;
        const packetY = centerY + (nodeY - centerY) * packetProgress;
        ctx.beginPath();
        ctx.arc(packetX, packetY, 3, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowColor = node.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow

        // 3. Draw core node joint
        ctx.fillStyle = "rgba(10, 10, 10, 0.95)";
        ctx.strokeStyle = node.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(nodeX, nodeY, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Pulsing halo outer ring
        ctx.strokeStyle = `${node.color}25`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(nodeX, nodeY, 14 + Math.sin(elapsedTime * 4 + node.angle) * 3, 0, Math.PI * 2);
        ctx.stroke();

        // 4. Draw premium glassified skill tag pills on top of nodes
        const tagText = node.label.toUpperCase();
        ctx.font = "bold 9px 'Space Grotesk', sans-serif";
        ctx.letterSpacing = "0.08em";
        const textWidth = ctx.measureText(tagText).width;
        
        const padX = 10;
        const padY = 5;
        const pillWidth = textWidth + padX * 2;
        const pillHeight = 18;
        
        // Position capsule slightly above node
        const pillX = nodeX - pillWidth / 2;
        const pillY = nodeY - 26;

        // Draw pill background (glassmorphism)
        ctx.fillStyle = "rgba(12, 12, 12, 0.82)";
        ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
        ctx.lineWidth = 1;
        drawCapsule(ctx, pillX, pillY, pillWidth, pillHeight, 9);
        ctx.fill();
        ctx.stroke();

        // Left accent indicator dot inside capsule
        ctx.fillStyle = node.color;
        ctx.beginPath();
        ctx.arc(pillX + 7, pillY + 9, 3, 0, Math.PI * 2);
        ctx.fill();

        // Text rendering
        ctx.fillStyle = "#F5F5F5";
        ctx.textAlign = "left";
        ctx.fillText(tagText, pillX + 14, pillY + 12);
      });

      // E. Draw system telemetry logs at base corners
      ctx.fillStyle = "rgba(79, 195, 247, 0.25)";
      ctx.font = "9px monospace";
      ctx.textAlign = "left";
      ctx.fillText(`NEURAL_HUB_LNK: 6/6 LINKED`, 30, h - 50);
      ctx.fillText(`CORE_SYS_LATENCY: 12ms`, 30, h - 35);
      
      ctx.textAlign = "right";
      ctx.fillText(`ORBIT_VEL: 0.12rad/s`, w - 30, h - 50);
      ctx.fillText(`TELEMETRY: ACTIVE`, w - 30, h - 35);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section 
      id="about" 
      ref={containerRef} 
      className="relative min-h-screen py-24 bg-transparent overflow-hidden flex items-center justify-center"
    >
      {/* Pinned full-bleed Canvas Background */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-90" 
      />

      {/* Cybernetic ambient monitors lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#0A0A0A_95%)] pointer-events-none z-1" />

      {/* Atmospheric border outlines */}
      <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-[#FF6B35]/15 via-transparent to-transparent" />
      <div className="absolute top-0 bottom-0 right-0 w-[1px] bg-gradient-to-b from-sky-400/15 via-transparent to-transparent" />

      {/* Centered High-Fidelity Text Card */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        
        {/* Section Telemetry Tag */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[10px] tracking-[0.45em] text-[#FF6B35] uppercase font-bold mb-6 font-heading"
        >
          01 / System Architecture
        </motion.div>

        {/* Premium Frosted Glass Text Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, cubicBezier: [0.23, 1, 0.32, 1] }}
          className="bg-[#0F0F0F]/35 border border-white/5 backdrop-blur-lg shadow-[0_20px_50px_rgba(0,0,0,0.85)] rounded-3xl p-8 md:p-12 relative overflow-hidden group cursor-pointer hover:border-[#FF6B35]/20 transition-all duration-500"
        >
          {/* Subtle hover accent light */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF6B35]/3 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl font-black uppercase text-[#FF6B35] font-heading tracking-tight leading-tight mb-6">
            Designing the Future <br /> of Intelligent Systems
          </h2>

          <div className="h-[2px] w-32 bg-gradient-to-r from-transparent via-[#4FC3F7]/50 to-transparent mx-auto mb-8" />

          {/* One-Liner Description */}
          <p className="max-w-xl mx-auto text-sm md:text-base text-[#F5F5F5]/70 leading-relaxed font-medium tracking-wide">
            AI Engineer and Innovator dedicated to creating powerful, scalable, and autonomous technologies that shape the next generation of human progress.
          </p>
        </motion.div>
        
      </div>
    </section>
  );
}
