import React from "react";
import { Navbar } from "./components/portfolio/Navbar";
import { HeroSection } from "./components/portfolio/HeroSection";
import { ProjectsSection } from "./components/portfolio/ProjectsSection";
import { SkillsSection } from "./components/portfolio/SkillsSection";
import { ExperienceSection } from "./components/portfolio/ExperienceSection";
import { ContactSection } from "./components/portfolio/ContactSection";
import { Footer } from "./components/portfolio/Footer";

const App = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/20 selection:text-primary">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;