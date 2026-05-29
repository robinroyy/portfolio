import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import urbanFixImg from '../assets/urban_fix.png';
import yograNaturalImg from '../assets/yogra_natural.png';
import portfolioPreviewImg from '../assets/portfolio_preview.png';

interface Project {
  id: number;
  name: string;
  tag: string;
  description: string;
  features: string[];
  techStack: string[];
  link: string;
  image: string;
}

export const FeaturedProjects: React.FC = () => {
  const projects: Project[] = [
    {
      id: 1,
      name: 'Urban Fix',
      tag: 'HTML · CSS · JAVASCRIPT · NODE.JS · SQLITE',
      description:
        'Urban Fix is a local service finder platform that helps users search and book trusted local service providers quickly and efficiently through a responsive and user-friendly website.',
      features: [
        'Fast service search',
        'Easy booking process',
        'Responsive design',
        'Mobile-friendly layouts',
        'Smooth user navigation',
      ],
      techStack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQLite', 'Responsive Layout'],
      link: '#',
      image: urbanFixImg,
    },
    {
      id: 2,
      name: 'YograNatural',
      tag: 'HTML · CSS · JAVASCRIPT',
      description:
        'A modern responsive website for a natural and organic products company showcasing essential oils and wellness products with a clean UI and SEO-friendly structure.',
      features: [
        'Responsive product showcase',
        'SEO-friendly pages',
        'Mobile compatibility',
        'Clean navigation',
        'Product-focused UI',
      ],
      techStack: ['HTML', 'CSS', 'JavaScript', 'Semantic UI', 'SEO Best Practices'],
      link: 'https://www.yogranatural.com/',
      image: yograNaturalImg,
    },
    {
      id: 3,
      name: 'Personal Developer Portfolio',
      tag: 'REACT · TYPESCRIPT · TAILWIND · MOTION',
      description:
        'A technical developer portfolio website featuring a dark editor-inspired aesthetic, custom neon-green glowing cards, blinking typography cursors, and fluid stagger animations.',
      features: [
        'Fully responsive design',
        'Dark code-editor aesthetic',
        'Performance-optimized builds',
        'Motion gesture triggers',
        'Compile-safe SVG setups',
      ],
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Lucide React'],
      link: '#',
      image: portfolioPreviewImg,
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 md:px-12 max-w-7xl mx-auto scroll-mt-20">
      <div className="mb-16">
        <span className="font-mono-tech text-[10px] text-primary uppercase tracking-widest block mb-2">
          Featured Work
        </span>
        <h2 className="font-sans font-extrabold text-[36px] sm:text-[48px] text-foreground tracking-tight select-none">
          Projects<span className="text-primary">.</span>
        </h2>
      </div>

      <div className="flex flex-col gap-12">
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: idx * 0.1, ease: 'easeOut' }}
            className="glow-card group bg-surface border border-border rounded-[12px] p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row gap-8 lg:gap-12 items-center"
          >
            {/* Left: Info */}
            <div className="flex-1 w-full flex flex-col order-2 lg:order-1">
              <span className="font-mono-tech text-[10px] text-primary font-semibold tracking-wider mb-2.5">
                {project.tag}
              </span>
              <h3 className="font-sans font-bold text-2xl sm:text-[26px] text-foreground tracking-tight mb-4 group-hover:text-primary transition-colors">
                {project.name}
              </h3>
              <p className="font-sans font-light text-[14px] sm:text-[15px] text-[#a3a3a3] leading-relaxed mb-5">
                {project.description}
              </p>

              {/* Bullet Features */}
              <div className="flex flex-col gap-2 mb-6">
                {project.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2 font-sans font-light text-[13px] text-[#a3a3a3]">
                    <Check className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Tech Chips */}
              <div className="flex flex-wrap gap-1.5 mb-8">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech text-[9px] text-[#a3a3a3] bg-surface-raised border border-border/80 px-2.5 py-1 rounded-[3px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* View Link */}
              <a
                href={project.link}
                target={project.link !== '#' ? '_blank' : undefined}
                rel={project.link !== '#' ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (project.link === '#') {
                    e.preventDefault();
                    alert(`Navigating to ${project.name}! (Demo action)`);
                  }
                }}
                className="flex items-center gap-1 font-sans font-bold text-xs text-primary hover:text-primary-dark transition-colors w-max group/btn"
              >
                View Project
                <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Right: Mockup Image */}
            <div className="flex-1 w-full order-1 lg:order-2 overflow-hidden rounded-[8px] border border-border/60 bg-surface-raised relative group/mockup">
              {/* Overlay shadow highlight */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent z-10 pointer-events-none" />
              
              <motion.img
                src={project.image}
                alt={project.name}
                className="w-full h-auto max-h-[300px] lg:max-h-[380px] object-cover transition-all duration-500 group-hover:scale-[1.03] group-hover:brightness-105"
              />

              {/* Technical indicators inside mockup border */}
              <div className="absolute top-3 right-3 z-20 font-mono-tech text-[9px] text-primary/80 bg-background/80 border border-primary/20 backdrop-blur-sm px-2 py-0.5 rounded-[4px]">
                DEMO PREVIEW
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
