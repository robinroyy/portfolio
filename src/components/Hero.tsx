import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onViewProjects: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onViewProjects }) => {
  const techPills = ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'SQL'];

  return (
    <section className="min-h-screen relative flex items-center justify-center pt-24 pb-16 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      {/* Background glow overlay */}
      <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-[250px] h-[250px] rounded-full bg-primary/3 blur-[80px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
        {/* Left Column: Hero Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-[4px] font-mono-tech text-[11px] text-primary w-max mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
            <span>AVAILABLE FOR INTERNSHIP · 2026</span>
          </div>

          {/* Heading */}
          <h1 className="font-sans font-extrabold text-[44px] sm:text-[58px] md:text-[72px] lg:text-[76px] xl:text-[84px] leading-[0.92] text-foreground tracking-tighter mb-6 select-none">
            Building websites
            <br />
            people actually use
            <span className="text-primary cursor-blink ml-1">|</span>
          </h1>

          {/* Subtitle */}
          <p className="font-sans font-light text-[15px] sm:text-base text-[#a3a3a3] max-w-[480px] leading-relaxed mb-8">
            Frontend developer passionate about responsive web applications, clean UI design, and modern web technologies using React, JavaScript, and Node.js.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <button
              onClick={onViewProjects}
              className="flex items-center gap-1.5 font-sans font-semibold text-[13px] text-background bg-primary hover:bg-primary-dark transition-all duration-200 px-6 py-3 rounded-[6px] group shadow-lg shadow-primary/10 glow-card"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="#resume"
              onClick={(e) => {
                e.preventDefault();
                alert("Resume download triggered! (Demo mockup)");
              }}
              className="flex items-center gap-2 font-sans font-semibold text-[13px] text-foreground hover:text-primary bg-transparent hover:bg-surface-raised border border-border hover:border-primary transition-all duration-200 px-6 py-3 rounded-[6px]"
            >
              <FileText className="w-4 h-4" />
              Download Resume
            </a>
          </div>

          {/* Tech Pills */}
          <div>
            <span className="font-mono-tech text-[9px] text-[#6b6b6b] uppercase tracking-wider block mb-3">
              Core Stack
            </span>
            <div className="flex flex-wrap gap-2">
              {techPills.map((pill) => (
                <span
                  key={pill}
                  className="font-mono-tech text-[10px] text-primary bg-surface border border-border px-3 py-1.5 rounded-[4px] font-medium"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Floating Terminal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 flex justify-center items-center relative w-full"
        >
          {/* Floating animated block wrapper */}
          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-full max-w-[420px] aspect-[4/3] rounded-[8px] bg-surface border border-border p-6 shadow-2xl relative select-none"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              filter: 'drop-shadow(0 0 40px hsla(142, 72%, 50%, 0.15))',
            }}
          >
            {/* Window bar top decoration */}
            <div className="flex items-center justify-between pb-4 border-b border-border/60 mb-4">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#eab308]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e]/80" />
              </div>
              <span className="text-[10px] text-[#6b6b6b] font-mono-tech">robin.config.ts</span>
              <div className="w-8 h-1" />
            </div>

            {/* Code snippets with syntax highlighting */}
            <div className="leading-6 font-mono-tech select-all">
              <span className="text-[#6b6b6b] block font-light">// building responsive experiences</span>
              <div>
                <span className="text-primary font-medium">const </span>
                <span className="text-foreground">robin </span>
                <span className="text-[#a3a3a3]">= </span>
                <span className="text-foreground">{'{'}</span>
              </div>
              <div className="pl-4">
                <span className="text-[#a3a3a3]">role: </span>
                <span className="text-primary">"Frontend Developer"</span>
                <span className="text-foreground">,</span>
              </div>
              <div className="pl-4">
                <span className="text-[#a3a3a3]">stack: </span>
                <span className="text-foreground">[</span>
                <span className="text-primary">"React"</span>
                <span className="text-foreground">, </span>
                <span className="text-primary">"Node.js"</span>
                <span className="text-foreground">, </span>
                <span className="text-primary">"TypeScript"</span>
                <span className="text-foreground">]</span>
                <span className="text-foreground">,</span>
              </div>
              <div className="pl-4">
                <span className="text-[#a3a3a3]">learning: </span>
                <span className="text-primary">true</span>
              </div>
              <div>
                <span className="text-foreground">{'}'}</span>
              </div>
            </div>

            {/* Subtle mock IDE indicator */}
            <div className="absolute bottom-4 right-5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span className="text-[9px] text-[#6b6b6b] font-mono-tech">TS v5.3.3</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
