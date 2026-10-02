import './fonts.css';
import asset0 from "./assets/lp-21-app.png";

import React from "react";
import { ArrowRight, Cloud, PenTool, Sparkles, LayoutGrid } from "lucide-react";

export default function Lp21() {
  return (
    <div
      style={{ width: "100%", height: "100%" }}
      className="relative overflow-hidden bg-[#FAF9F6] text-[#2C2C2A] flex flex-col font-['Inter']"
    >
      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '64px 64px' }}></div>
      </div>
      
      <div className="absolute left-[80px] top-0 bottom-0 w-[1px] bg-[#2C2C2A]/10 pointer-events-none" />
      <div className="absolute right-[80px] top-0 bottom-0 w-[1px] bg-[#2C2C2A]/10 pointer-events-none" />

      {/* Header */}
      <header className="relative w-full h-[100px] flex items-center justify-between px-[80px] border-b border-[#2C2C2A]/10 z-10 bg-[#FAF9F6]/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-[#2C2C2A] flex items-center justify-center">
            <Cloud className="w-4 h-4 text-[#2C2C2A]" />
          </div>
          <span className="font-['Playfair_Display'] text-xl font-bold tracking-tight">Nimbus</span>
        </div>
        
        <nav className="flex items-center gap-10">
          <a href="#" className="text-sm font-medium hover:opacity-60 transition-opacity">Features</a>
          <a href="#" className="text-sm font-medium hover:opacity-60 transition-opacity">Methodology</a>
          <a href="#" className="text-sm font-medium hover:opacity-60 transition-opacity">Manifesto</a>
          <a href="#" className="text-sm font-medium hover:opacity-60 transition-opacity">Pricing</a>
        </nav>

        <div className="flex items-center gap-6">
          <a href="#" className="text-sm font-medium hover:opacity-60 transition-opacity">Log in</a>
          <button className="px-6 py-2.5 bg-[#2C2C2A] text-[#FAF9F6] text-sm font-medium rounded-full hover:bg-black transition-colors">
            Start Writing
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative flex z-10">
        
        {/* Left Column: Copy */}
        <div className="w-[55%] flex flex-col justify-center px-[80px] pb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#2C2C2A]/20 mb-8 w-fit">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="text-xs font-semibold uppercase tracking-wider">Nimbus 2.0 is here</span>
          </div>

          <h1 className="font-['Playfair_Display'] text-[5.5rem] leading-[1.05] font-medium tracking-tight mb-8">
            A quiet place <br />
            <span className="text-[#6B6A65]">for complex</span><br />
            thoughts.
          </h1>

          <p className="text-[1.125rem] leading-relaxed text-[#6B6A65] max-w-[480px] mb-12">
            Nimbus is a cloud knowledge environment designed for deep work. No artificial urgency, no distracting widgets. Just your mind, structured.
          </p>

          <div className="flex items-center gap-5">
            <button className="h-14 px-8 bg-[#2C2C2A] text-[#FAF9F6] text-base font-medium rounded-full hover:bg-black transition-all flex items-center gap-2 group">
              Open your workspace
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="h-14 px-8 bg-transparent text-[#2C2C2A] text-base font-medium rounded-full border border-[#2C2C2A]/20 hover:bg-[#2C2C2A]/5 transition-all">
              Read the manifesto
            </button>
          </div>

          <div className="mt-16 flex items-center gap-10 border-t border-[#2C2C2A]/10 pt-8 w-max">
            <div>
              <p className="text-3xl font-['Playfair_Display'] font-medium">100k+</p>
              <p className="text-xs font-medium text-[#6B6A65] uppercase tracking-widest mt-1">Thinkers</p>
            </div>
            <div className="w-[1px] h-10 bg-[#2C2C2A]/10" />
            <div>
              <p className="text-3xl font-['Playfair_Display'] font-medium">Zero</p>
              <p className="text-xs font-medium text-[#6B6A65] uppercase tracking-widest mt-1">Distractions</p>
            </div>
          </div>
        </div>

        {/* Right Column: UI Preview */}
        <div className="w-[45%] relative">
          <div className="absolute top-[80px] -right-[120px] w-[800px] h-[640px] rounded-2xl shadow-2xl overflow-hidden border border-white/40 ring-1 ring-black/5 z-20">
            <img 
              src={asset0} 
              alt="Nimbus App Interface" 
              className="w-full h-full object-cover object-left-top"
            />
          </div>

          {/* Decorative floating elements */}
          <div className="absolute top-[320px] -left-[40px] z-30 bg-white p-4 rounded-xl shadow-xl border border-black/5 flex items-start gap-4 w-[240px]">
             <div className="w-8 h-8 rounded-lg bg-[#FAF9F6] border border-black/5 flex items-center justify-center shrink-0">
               <PenTool className="w-4 h-4 text-[#2C2C2A]" />
             </div>
             <div>
               <p className="text-sm font-semibold text-[#2C2C2A]">Frictionless entry</p>
               <p className="text-xs text-[#6B6A65] mt-1 leading-snug">Capture ideas at the speed of thought.</p>
             </div>
          </div>

          <div className="absolute top-[520px] left-[60px] z-30 bg-white p-4 rounded-xl shadow-xl border border-black/5 flex items-start gap-4 w-[240px]">
             <div className="w-8 h-8 rounded-lg bg-[#FAF9F6] border border-black/5 flex items-center justify-center shrink-0">
               <LayoutGrid className="w-4 h-4 text-[#2C2C2A]" />
             </div>
             <div>
               <p className="text-sm font-semibold text-[#2C2C2A]">Fluid structure</p>
               <p className="text-xs text-[#6B6A65] mt-1 leading-snug">Organize organically as your knowledge grows.</p>
             </div>
          </div>
        </div>

      </main>
    </div>
  );
}

// Default export required for some dynamic imports in mockup environments
