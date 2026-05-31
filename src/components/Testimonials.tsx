import React from 'react';
import { Quote } from 'lucide-react';
import { motion } from 'motion/react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const Testimonials: React.FC = () => {
  const reviews: Testimonial[] = [
    {
      quote:
        "Robin's collaboration skills during the project were exceptional. He communicated goals clearly, integrated code smoothly, and made our teamwork extremely productive.",
      author: 'Arjun ES',
      role: 'COLLABORATION TEAM MEMBER',
    },
    {
      quote:
        'Robin possesses a unique eye for technical UI design. He turned wireframes into a fully responsive, pixel-perfect user interface that represents our products beautifully.',
      author: 'vaishna prakash',
      role: 'Asst. Professor, ECR Group of Institutions',
    },
    {
      quote:
        "The quality of Robin's frontend development is stellar. He delivered a fast, clean codebase with responsive layout grids, solid modular React files, and super-smooth interactions.",
      author: 'Nishab P K',
      role: 'Founder, Yogra Naturals',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  };

  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto scroll-mt-20">
      {/* Header */}
      <div className="mb-16">
        <span className="font-mono-tech text-[10px] text-primary uppercase tracking-widest block mb-2">
          Endorsements
        </span>
        <h2 className="font-sans font-extrabold text-[36px] sm:text-[48px] text-foreground tracking-tight select-none">
          From clients & teams<span className="text-primary">.</span>
        </h2>
      </div>

      {/* Cards Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {reviews.map((review) => (
          <motion.div
            key={review.author}
            variants={itemVariants}
            className="glow-card flex flex-col justify-between bg-surface border-t-2 border-t-primary border-x border-b border-border/80 rounded-b-[8px] rounded-t-[2px] p-6 sm:p-8"
          >
            {/* Top quote icon & body quote */}
            <div>
              <div className="mb-4">
                <Quote className="w-5 h-5 text-primary/40 rotate-180" />
              </div>
              <p className="font-sans font-light text-[14px] text-[#a3a3a3] italic leading-relaxed mb-8">
                "{review.quote}"
              </p>
            </div>

            {/* Author info footer */}
            <div>
              <h4 className="font-sans font-bold text-[15px] text-foreground mb-1 select-none">
                {review.author}
              </h4>
              <span className="font-mono-tech text-[9px] text-[#6b6b6b] font-medium tracking-widest">
                {review.role}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
