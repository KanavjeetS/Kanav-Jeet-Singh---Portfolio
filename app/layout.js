import { Inter, Space_Grotesk } from "next/font/google";
import { AppProvider } from "@/components/AppContext";
import Navigation from "@/components/Navigation";
import MagneticCursor from "@/components/MagneticCursor";
import CursorWrapper from "@/components/CursorWrapper";
import CinematicLayer from "@/components/CinematicLayer";
import CornerScrollAnimation from "@/components/CornerScrollAnimation";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata = {
  title: "Kanav Jeet Singh — Cinematic AI Engineer Portfolio",
  description:
    "Production-grade agentic systems, LangGraph, Advanced RAG, Twilio Voice AI, and highly scalable AWS/Docker infrastructures engineered by Kanav Jeet Singh.",
  openGraph: {
    title: "Kanav Jeet Singh — Applied AI Engineer",
    description: "Multi-agent frameworks, Voice calling agents, and Lead Scoring prediction engines.",
    type: "website",
    locale: "en_US",
    url: "https://kanavjeets.com",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
      style={{ scrollBehavior: "auto" }}
    >
      <body className="bg-[#0A0A0A] text-[#F5F5F5] font-body min-h-full flex flex-col relative select-none">
        
        {/* Global state container */}
        <AppProvider>
          {/* Ambient WebGL drifting particles fixed in background behind all sections */}
          <CinematicLayer />

          {/* Butter-smooth responsive widescreen bottom-corner scroll animation */}
          <CornerScrollAnimation />

          {/* WebGL Fluid ripple cursor simulation */}
          <CursorWrapper />

          {/* Custom magnetic cursor tracking */}
          <MagneticCursor />

          {/* Sticky navigation header */}
          <Navigation />

          {/* Core App Spotlight Cursor Follow Layer */}
          <div className="spotlight" />

          {/* Sub-page elements */}
          <main className="flex-grow z-10">{children}</main>
        </AppProvider>

      </body>
    </html>
  );
}
