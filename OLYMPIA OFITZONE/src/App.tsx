import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { LUCKNOW_CENTERS } from './data/ofitzone';
import { HeaderDock } from './components/HeaderDock';
import { HeroSection } from './components/HeroSection';
import { ProgramsAndGoals } from './components/ProgramsAndGoals';
import { GallerySection } from './components/GallerySection';
import { StoryAndReviews } from './components/StoryAndReviews';
import { CentersMapAndPlans } from './components/CentersMapAndPlans';
import { ContactAndFooter } from './components/ContactAndFooter';

export default function App() {
  const [selectedCenterId, setSelectedCenterId] = useState<string>(
    LUCKNOW_CENTERS[0].id
  );
  const [prefilledGoal, setPrefilledGoal] = useState<string>(
    'Strength & Hypertrophy'
  );

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEnquireAtCenter = (centerId: string) => {
    setSelectedCenterId(centerId);
    scrollToSection('contact');
  };

  const handleEnquireProgram = (label: string) => {
    setPrefilledGoal(label);
    scrollToSection('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0F0E0C] text-[#F7F3EC] overflow-x-clip">
        <HeaderDock onEnquire={() => scrollToSection('contact')} />

        <main>
          <HeroSection
            onEnquire={() => scrollToSection('contact')}
            onExploreCenters={() => scrollToSection('centers')}
          />

          <ProgramsAndGoals onEnquireProgram={handleEnquireProgram} />

          <GallerySection />

          <StoryAndReviews />

          <CentersMapAndPlans
            selectedCenterId={selectedCenterId}
            onSelectCenter={setSelectedCenterId}
            onEnquireAtCenter={handleEnquireAtCenter}
          />

          <ContactAndFooter
            selectedCenterId={selectedCenterId}
            prefilledGoal={prefilledGoal}
          />
        </main>
      </div>
    </MotionConfig>
  );
}
