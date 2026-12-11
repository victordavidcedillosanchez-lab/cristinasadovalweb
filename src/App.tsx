import { useEffect, useState } from 'react';
import { Navbar, type SectionId } from './components/Navbar';
import { WelcomeHero } from './components/WelcomeHero';
import { HeroSection } from './components/HeroSection';
import { ImpactMetricsSection } from './components/ImpactMetricsSection';
import { AboutServicesSection } from './components/AboutServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';

const OBSERVED_IDS = ['inicio', 'claridad', 'conoce-mas', 'contacto'] as const;

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState<string>('Sesión inicial');
  const [activeSection, setActiveSection] = useState<SectionId>('inicio');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const elements = OBSERVED_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id === 'inicio' || id === 'claridad') {
              setActiveSection('inicio');
            } else {
              setActiveSection(id as SectionId);
            }
          }
        }
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigateToSection = (sectionId: SectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreClarity = () => {
    setActiveSection('inicio');
    const clarityEl = document.getElementById('claridad');
    if (clarityEl) {
      clarityEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateToContact = (topic = 'Sesión inicial') => {
    setSelectedTopic(topic);
    handleNavigateToSection('contacto');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#2D0059]">
      <Navbar
        activeSection={activeSection}
        onNavigateSection={handleNavigateToSection}
        onSelectSession={handleNavigateToContact}
      />

      <main className="flex-1">
        <WelcomeHero onExploreClarity={handleExploreClarity} />
        <HeroSection
          onBookSession={() => handleNavigateToContact('Sesión inicial')}
          onLearnMore={() => handleNavigateToSection('conoce-mas')}
        />
        <ImpactMetricsSection />
        <AboutServicesSection onSelectService={handleNavigateToContact} />
        <TestimonialsSection />
        <ContactSection
          selectedTopic={selectedTopic}
          onTopicChange={setSelectedTopic}
        />
      </main>

      <Footer onNavigateSection={handleNavigateToSection} />
      <FloatingWhatsAppButton
        onNavigateToContact={() => handleNavigateToContact('Sesión inicial')}
      />
    </div>
  );
}
