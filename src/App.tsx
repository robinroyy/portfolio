import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProjects } from './components/FeaturedProjects';
import { TechStack } from './components/TechStack';
import { About } from './components/About';
import { GitHub } from './components/GitHub';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const handleNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary">
      {/* Dynamic Header / Navigation */}
      <Navbar onNavClick={handleNavClick} />

      {/* Main Sections Wrapper */}
      <main className="relative">
        {/* Decorative Grid Lines or Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(142,72,50,0.05),rgba(255,255,255,0))] pointer-events-none" />

        {/* 1. Hero Section */}
        <Hero onViewProjects={() => handleNavClick('projects')} />

        {/* 2. Projects Section */}
        <FeaturedProjects />

        {/* 3. Skills & Technology Grid */}
        <TechStack />

        {/* 4. Biographical Info */}
        <About />

        {/* 5. GitHub Contributions */}
        <GitHub />

        {/* 6. Client Endorsements */}
        <Testimonials />

        {/* 7. Conversation CTA Grid */}
        <Contact />
      </main>

      {/* 8. Page Footer */}
      <Footer />
    </div>
  );
};

export default App;
