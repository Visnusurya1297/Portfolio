import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TechStrip from './components/TechStrip';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import ResumeModal from './components/ResumeModal';
import { setActiveSection } from './store/portfolioSlice';

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const sectionIds = ['home', 'about', 'projects', 'experience', 'contact'];
    const handleScroll = () => {
      const scrollMarker = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollMarker) {
          dispatch(setActiveSection(sectionIds[i]));
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dispatch]);

  return (
    <div className="portfolio-app">
      <Navbar />
      <main>
        <HeroSection />
        <TechStrip />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <ResumeModal />
    </div>
  );
}
