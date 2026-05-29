import React from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden border-t border-border scroll-mt-20">
      {/* Background Radial Glow */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-100"
        style={{
          background: 'radial-gradient(circle at center, hsla(142, 72%, 50%, 0.06) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Availability Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-primary/10 border border-primary/20 rounded-[4px] font-mono-tech text-[11px] text-primary font-medium w-max mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span>CURRENTLY SEEKING INTERNSHIPS · 2026</span>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-sans font-black text-[40px] sm:text-[56px] md:text-[64px] text-foreground tracking-tighter mb-6 leading-[0.95]"
        >
          Let's build something
          <br />
          together<span className="text-primary">.</span>
        </motion.h2>

        {/* Short Text */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-sans font-light text-[15px] sm:text-base text-[#a3a3a3] max-w-[520px] mx-auto leading-relaxed mb-10"
        >
          Currently available for internships, freelance projects, and frontend development opportunities. Let's start a conversation about your requirements.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
        >
          <a
            href="mailto:robinroyy64@gmail.com"
            className="flex items-center gap-1.5 font-sans font-semibold text-[13px] text-background bg-primary hover:bg-primary-dark transition-all duration-200 px-7 py-3.5 rounded-[6px] w-full sm:w-max justify-center shadow-lg shadow-primary/5 group glow-card"
          >
            Start a Conversation
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a
            href="mailto:robinroyy64@gmail.com"
            className="flex items-center gap-2 font-sans font-semibold text-[13px] text-foreground hover:text-primary bg-surface/80 hover:bg-surface border border-border hover:border-primary transition-all duration-200 px-7 py-3.5 rounded-[6px] w-full sm:w-max justify-center"
          >
            <Mail className="w-4 h-4" />
            Email Me
          </a>
        </motion.div>

        {/* Response Note */}
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="font-mono-tech text-[10px] text-[#6b6b6b] tracking-wider uppercase block"
        >
          // Average response time: &lt; 24 hours //
        </motion.span>
      </div>
    </section>
  );
};
