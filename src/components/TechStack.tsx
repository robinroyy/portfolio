import React from 'react';
import { motion } from 'motion/react';
import { 
  Code2, 
  Palette, 
  FileCode, 
  Atom, 
  Wind, 
  Server, 
  Cpu, 
  Database, 
  Table2, 
  HardDrive,
  GitFork,
  GitMerge,
  Terminal,
  PenTool,
  Image
} from 'lucide-react';

interface TechItem {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const TechStack: React.FC = () => {
  const frontendStack: TechItem[] = [
    { name: 'HTML', icon: Code2 },
    { name: 'CSS', icon: Palette },
    { name: 'JavaScript', icon: FileCode },
    { name: 'React', icon: Atom },
    { name: 'Tailwind CSS', icon: Wind },
  ];

  const backendStack: TechItem[] = [
    { name: 'Node.js', icon: Server },
    { name: 'Express.js', icon: Cpu },
    { name: 'MongoDB', icon: Database },
    { name: 'SQL', icon: Table2 },
    { name: 'SQLite', icon: HardDrive },
  ];

  const toolsStack: TechItem[] = [
    { name: 'Git', icon: GitMerge },
    { name: 'GitHub', icon: GitFork },
    { name: 'VS Code', icon: Terminal },
    { name: 'Figma', icon: PenTool },
    { name: 'Canva', icon: Image },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <section id="stack" className="py-24 bg-surface/50 border-y border-border scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <span className="font-mono-tech text-[10px] text-primary uppercase tracking-widest block mb-2">
            Skill Set
          </span>
          <h2 className="font-sans font-extrabold text-[36px] sm:text-[48px] text-foreground tracking-tight select-none">
            The stack<span className="text-primary">.</span>
          </h2>
        </div>

        {/* Categories container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Frontend Category */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="font-mono-tech text-[9px] text-[#6b6b6b] uppercase tracking-widest">
                01 // FRONTEND SKILLS
              </span>
              <span className="h-[1px] flex-1 bg-border/40" />
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3"
            >
              {frontendStack.map((tech) => (
                <motion.div
                  key={tech.name}
                  variants={itemVariants}
                  className="glow-card flex flex-col justify-between items-start bg-surface border border-border/80 rounded-[8px] p-4 aspect-[4/3] cursor-default"
                >
                  <div className="p-2 bg-background border border-border/60 rounded-[6px]">
                    <tech.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-mono-tech text-[11px] text-foreground font-medium tracking-tight">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Backend Category */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="font-mono-tech text-[9px] text-[#6b6b6b] uppercase tracking-widest">
                02 // BACKEND & DATABASE
              </span>
              <span className="h-[1px] flex-1 bg-border/40" />
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3"
            >
              {backendStack.map((tech) => (
                <motion.div
                  key={tech.name}
                  variants={itemVariants}
                  className="glow-card flex flex-col justify-between items-start bg-surface border border-border/80 rounded-[8px] p-4 aspect-[4/3] cursor-default"
                >
                  <div className="p-2 bg-background border border-border/60 rounded-[6px]">
                    <tech.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-mono-tech text-[11px] text-foreground font-medium tracking-tight">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Tools Category */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="font-mono-tech text-[9px] text-[#6b6b6b] uppercase tracking-widest">
                03 // WORKFLOW & TOOLS
              </span>
              <span className="h-[1px] flex-1 bg-border/40" />
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3"
            >
              {toolsStack.map((tech) => (
                <motion.div
                  key={tech.name}
                  variants={itemVariants}
                  className="glow-card flex flex-col justify-between items-start bg-surface border border-border/80 rounded-[8px] p-4 aspect-[4/3] cursor-default"
                >
                  <div className="p-2 bg-background border border-border/60 rounded-[6px]">
                    <tech.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-mono-tech text-[11px] text-foreground font-medium tracking-tight">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
