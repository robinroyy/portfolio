import React from 'react';
import { motion } from 'motion/react';
import portraitImg from '../assets/robin-profile.png';

interface StatChip {
  number: string;
  label: string;
}

export const About: React.FC = () => {
  const stats: StatChip[] = [
    { number: 'BCA AI', label: 'STUDENT CREDENTIAL' },
    { number: 'Frontend', label: 'PRIMARY ROLE' },
    { number: 'Responsive', label: 'WEB ARCHITECTURE' },
    { number: 'Open', label: 'TO OPPORTUNITIES' },
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-12 max-w-7xl mx-auto scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 flex flex-col"
        >
          <span className="font-mono-tech text-[10px] text-primary uppercase tracking-widest block mb-2">
            My Biography
          </span>
          <h2 className="font-sans font-extrabold text-[36px] sm:text-[48px] text-foreground tracking-tight mb-8 select-none">
            About Me<span className="text-primary">.</span>
          </h2>

          <div className="space-y-6 font-sans font-light text-[15px] text-[#a3a3a3] leading-relaxed mb-10">
            <p>
              I am a BCA student specializing in Artificial Intelligence, passionate about frontend development, responsive layouts, and building modern, user-friendly web experiences.
            </p>
            <p>
              My focus is centered on clean UI development, responsive website layouts, javascript application scripting, frontend loading optimization, and modern user experiences.
            </p>
            <p>
              I am always keen to contribute my skills to real-world web projects, grow as a full-stack engineer, and learn new technical standards in the modern web landscape.
            </p>
          </div>

          {/* Stat Chips Grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-surface border border-border/80 rounded-[8px] p-5 glow-card"
              >
                <div className="font-sans font-extrabold text-xl sm:text-2xl text-primary tracking-tight mb-1">
                  {stat.number}
                </div>
                <div className="font-mono-tech text-[10px] text-[#6b6b6b] font-medium tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Portrait Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-5 flex justify-center items-center relative w-full"
        >
          {/* Custom graphic borders styling */}
          <div className="relative group/portrait max-w-[360px] w-full">
            {/* Top right design corner */}
            <div className="absolute -top-3 -right-3 w-8 h-8 border-t-2 border-r-2 border-primary/40 pointer-events-none group-hover/portrait:-translate-x-1 group-hover/portrait:translate-y-1 transition-transform" />
            {/* Bottom left design corner */}
            <div className="absolute -bottom-3 -left-3 w-8 h-8 border-b-2 border-l-2 border-primary/40 pointer-events-none group-hover/portrait:translate-x-1 group-hover/portrait:-translate-y-1 transition-transform" />
            
            {/* Main Portrait Wrapper */}
            <div className="overflow-hidden rounded-[12px] border border-border bg-surface shadow-2xl relative">
              {/* Overlay glow on hover */}
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover/portrait:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <img
                src={portraitImg}
                alt="Robin Roy portrait"
                className="w-full h-auto object-cover grayscale contrast-[1.05] brightness-90 hover:grayscale-0 transition-all duration-700"
              />

              {/* Monospaced metadata overlay */}
              <div className="absolute bottom-4 left-4 right-4 z-20 font-mono-tech text-[9px] text-[#6b6b6b] bg-background/90 border border-border/80 backdrop-blur-sm px-3 py-2 rounded-[4px] flex items-center justify-between">
                <span>ROBIN_ROY_2026 // BCA AI</span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  ACTIVE
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
