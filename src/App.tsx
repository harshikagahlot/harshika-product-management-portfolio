import { useEffect, useState } from 'react';
import { TopNav } from './components/TopNav';
import { ResumeModal } from './components/ResumeModal';
import { HeroSection } from './components/Sections/HeroSection';
import { WorkSection } from './components/Sections/WorkSection';
import { CuriositySection } from './components/Sections/CuriositySection';
import { ExperienceSection } from './components/Sections/ExperienceSection';
import { ContactSection } from './components/Sections/ContactSection';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [resumeModalOpen, setResumeModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const updateActiveByScroll = () => {
      const scrollY = window.scrollY;
      const windowH = window.innerHeight;
      const docH = document.documentElement.scrollHeight;

      if (windowH + scrollY >= docH - 40) {
        setActiveSection('contact');
        return;
      }

      const workEl = document.getElementById('work');
      const curiosityEl = document.getElementById('curiosity');
      const contactEl = document.getElementById('contact');
      const homeEl = document.getElementById('home');

      const probe = scrollY + windowH * 0.28;

      if (contactEl && probe >= contactEl.offsetTop) {
        setActiveSection('contact');
      } else if (curiosityEl && probe >= curiosityEl.offsetTop) {
        setActiveSection('curiosity');
      } else if (workEl && probe >= workEl.offsetTop) {
        setActiveSection('work');
      } else if (homeEl && scrollY >= homeEl.offsetHeight * 0.14) {
        // Inside #home once the concise About text appears beside HARSHIKA GAHLOT
        setActiveSection('about');
      } else {
        setActiveSection('home');
      }
    };

    updateActiveByScroll();
    window.addEventListener('scroll', updateActiveByScroll, { passive: true });
    window.addEventListener('resize', updateActiveByScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveByScroll);
      window.removeEventListener('resize', updateActiveByScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#1A181F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#3B1954] focus:text-white focus:px-4 focus:py-2 focus:text-xs"
      >
        Skip to main content
      </a>

      <TopNav
        activeSection={activeSection}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      <main id="main-content">
        <HeroSection onOpenResume={() => setResumeModalOpen(true)} />
        <WorkSection />
        <CuriositySection />
        <ExperienceSection />
      </main>

      <ContactSection onOpenResume={() => setResumeModalOpen(true)} />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}
