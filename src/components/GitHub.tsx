import React from 'react';
import { Star, GitFork, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

interface GitHubStat {
  value: string;
  label: string;
}

interface Repository {
  name: string;
  description: string;
  stars: number;
  forks: number;
  language: string;
  langColor: string;
  url: string;
}

export const GitHub: React.FC = () => {
  const stats: GitHubStat[] = [
    { value: '15', label: 'PROJECTS BUILT' },
    { value: '24', label: 'GITHUB REPOSITORIES' },
    { value: '12', label: 'TECHNOLOGIES LEARNED' },
  ];

  const repositories: Repository[] = [
    {
      name: 'urban-fix',
      description: 'A local service finder platform that helps users search and book trusted local service providers quickly and efficiently through a responsive website.',
      stars: 18,
      forks: 3,
      language: 'JavaScript',
      langColor: '#f1e05a',
      url: 'https://github.com/robinroyy/urban-fix',
    },
    {
      name: 'yogra-natural',
      description: 'A responsive website showcasing organic essential oils and wellness products with a clean navigation and a product-focused user interface.',
      stars: 12,
      forks: 2,
      language: 'HTML',
      langColor: '#e34c26',
      url: 'https://github.com/robinroyy/yogra-natural',
    },
    {
      name: 'portfolio-website',
      description: 'Robin Roy\'s personal developer portfolio featuring a dark codebase design system, glowing cursor prompts, and structured stack chips.',
      stars: 8,
      forks: 1,
      language: 'TypeScript',
      langColor: '#3178c6',
      url: 'https://github.com/robinroyy/portfolio-website',
    },
  ];

  return (
    <section className="py-20 bg-surface/30 border-y border-border scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono-tech text-[10px] text-primary uppercase tracking-widest block mb-2">
            Open Source Contribution
          </span>
          <h2 className="font-sans font-extrabold text-[36px] sm:text-[40px] text-foreground tracking-tight select-none">
            Open source<span className="text-primary">.</span>
          </h2>
        </div>

        {/* GitHub Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {stats.map((stat, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              key={stat.label}
              className="bg-surface border border-border/80 rounded-[8px] p-6 text-center glow-card"
            >
              <div className="font-sans font-extrabold text-3xl sm:text-4xl text-primary tracking-tight mb-2">
                {stat.value}
              </div>
              <div className="font-mono-tech text-[10px] text-[#6b6b6b] font-medium tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Repositories Subheading */}
        <div className="flex items-center gap-3 mb-8">
          <BookOpen className="w-4 h-4 text-primary" />
          <span className="font-mono-tech text-[11px] text-[#a3a3a3] uppercase tracking-wider font-semibold">
            Featured Repositories
          </span>
          <span className="h-[1px] flex-1 bg-border/40" />
        </div>

        {/* Repositories Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {repositories.map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target={repo.url !== '#' ? '_blank' : undefined}
              rel={repo.url !== '#' ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                if (repo.url === '#') {
                  e.preventDefault();
                  alert(`Redirecting to github.com/robinroyy/${repo.name}! (Demo)`);
                }
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glow-card flex flex-col justify-between bg-surface border border-border/80 rounded-[8px] p-6 cursor-pointer"
            >
              <div>
                {/* Repo title */}
                <h3 className="font-mono-tech text-[14px] text-foreground font-bold hover:text-primary transition-colors tracking-tight mb-3">
                  {repo.name}
                </h3>
                {/* Repo description */}
                <p className="font-sans font-light text-[13px] text-[#a3a3a3] leading-relaxed mb-6">
                  {repo.description}
                </p>
              </div>

              {/* Repo footer metadata */}
              <div className="flex items-center justify-between border-t border-border/60 pt-4 font-mono-tech text-[10px]">
                {/* Language Info */}
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: repo.langColor }}
                  />
                  <span className="text-[#6b6b6b]">{repo.language}</span>
                </div>

                {/* Stars & Forks */}
                <div className="flex items-center gap-3 text-[#6b6b6b]">
                  <span className="flex items-center gap-1 hover:text-primary transition-colors">
                    <Star className="w-3.5 h-3.5 text-primary/80" />
                    {repo.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5" />
                    {repo.forks}
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Connection Notice */}
        <div className="text-center mt-10">
          <span className="font-mono-tech text-[9px] text-[#6b6b6b] uppercase tracking-widest">
            // Wired via custom REST requests // Live stats syncing mock-active
          </span>
        </div>
      </div>
    </section>
  );
};
