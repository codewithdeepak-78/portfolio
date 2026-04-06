"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function ShowstopperHero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Track mouse movement for the spotlight effect
  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener("mousemove", updateMousePosition);
    return () => window.removeEventListener("mousemove", updateMousePosition);
  }, []);

  return (
    <section className="theme-section relative flex min-h-[92svh] w-full flex-col justify-center overflow-hidden font-sans selection:bg-cyan-500 selection:text-white sm:min-h-screen">
      
      {/* Dynamic Interactive Spotlight Background */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 opacity-60 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(34,211,238,0.15), transparent 40%)`
        }}
      />
      
      {/* A colorful glowing orb that tightly follows the mouse when hovering over main text */}
      <div 
        className={`pointer-events-none absolute z-0 h-64 w-64 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 blur-[80px] transition-all duration-500 ease-out will-change-transform ${isHovered ? 'scale-150 opacity-40' : 'scale-50 opacity-0'}`}
        style={{
          transform: `translate(${mousePosition.x - 128}px, ${mousePosition.y - 128}px)`
        }}
      />

      {/* Grid Pattern Overlay */}
      <div className="theme-grid-overlay absolute inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-12">
        
        {/* Top Status */}
        <div className="animate-fade-in-up mb-8 flex items-center gap-3 sm:mb-10">
          <div className="theme-card flex h-9 items-center justify-center rounded-full border px-3.5 backdrop-blur-md sm:h-10 sm:px-4">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="theme-text-muted text-xs font-medium uppercase tracking-[0.2em] sm:text-sm sm:tracking-wide">Available for Hire</span>
          </div>
        </div>

        {/* Massive Interactive Headline */}
        <div 
          className="relative max-w-5xl"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <h1 className="animate-fade-in-up text-[2.9rem] font-extrabold leading-[0.98] tracking-tighter [animation-delay:100ms] sm:text-7xl md:text-8xl lg:text-[7rem]">
            HI I AM  <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 via-zinc-400 to-zinc-600">
              DEEPAK
            </span>
          </h1>
        </div>

        {/* Subtitle & Value Proposition */}
        <div className="animate-fade-in-up mt-8 grid gap-6 [animation-delay:200ms] md:mt-10 md:grid-cols-2 md:items-end md:gap-8">
          <p className="theme-text-muted max-w-lg text-base font-light leading-7 sm:text-lg md:text-xl">
            Hi, I&apos;m <strong className="theme-text-heading font-medium">Deepak</strong> I build scalable, high-performance web applications that solve real-world problems. As a Full Stack Developer, I specialize in creating seamless user experiences, secure backend systems, and modern React-based interfaces that deliver real business value.
          </p>
          
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4 md:justify-end">
            <Link 
              href="#skills" 
              className="group relative flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-6 py-3.5 text-sm font-bold text-black transition-transform hover:scale-105 sm:px-8 sm:py-4"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-300 to-blue-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
              <span className="relative z-10 transition-colors group-hover:text-black">Start a Project</span>
              <svg className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
            
            <Link 
              href="#projects" 
              className="theme-card theme-text-heading flex min-h-12 items-center justify-center rounded-full border px-6 py-3.5 text-sm font-medium backdrop-blur-md transition-colors hover:bg-white/10 sm:px-8 sm:py-4"
            >
              View Portfolio
            </Link>
          </div>
        </div>

        {/* Bottom Tech Stack Ticker (Subtle) */}
        <div className="animate-fade-in-up mt-14 border-t border-white/10 pb-2 pt-6 [animation-delay:400ms] sm:mt-24 sm:pb-4 sm:pt-8">
          <p className="theme-text-muted mb-4 text-[0.7rem] font-mono uppercase tracking-[0.22em] sm:mb-6 sm:text-xs">Specialized In</p>
          <div className="theme-text-muted grid gap-3 text-sm font-medium sm:flex sm:flex-wrap sm:items-center sm:gap-x-12 sm:gap-y-6 sm:text-base">
            <span className="hover:text-cyan-400 transition-colors cursor-default">React.js & Next.js</span>
            <span className="hover:text-cyan-400 transition-colors cursor-default">E-Commerce Architecture</span>
            {/* <span className="hover:text-cyan-400 transition-colors cursor-default">UPI & EMI Integration</span> */}
            <span className="hover:text-cyan-400 transition-colors cursor-default">GSAP 3D Animations</span>
            <span className="hover:text-cyan-400 transition-colors cursor-default">Full-Stack Logistics</span>
          </div>
        </div>

      </div>
    </section>
  );
}
