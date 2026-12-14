import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CvPreviewModal } from './components/CvPreviewModal';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F8FB] text-[#111214]">
        <a
          href="#sobre"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#1D4ED8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Saltar para o conteúdo principal
        </a>

        <Navbar />

        <main>
          <HeroSection onOpenCvPreview={() => setCvModalOpen(true)} />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <EducationSection />
        </main>

        <ContactSection onOpenCvPreview={() => setCvModalOpen(true)} />

        <CvPreviewModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}
