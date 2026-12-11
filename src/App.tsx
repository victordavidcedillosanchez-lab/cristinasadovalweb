import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ImpactMetricsSection } from './components/ImpactMetricsSection';
import { AboutServicesSection } from './components/AboutServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState<string>('Sesión inicial');

  const handleNavigateToContact = (topic = 'Sesión inicial') => {
    setSelectedTopic(topic);
    const contactEl = document.querySelector('#contacto');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#2D0059]">
      <Navbar onSelectSession={handleNavigateToContact} />

      <main className="flex-1">
        <HeroSection onBookSession={() => handleNavigateToContact('Sesión inicial')} />
        <ImpactMetricsSection />
        <AboutServicesSection onSelectService={handleNavigateToContact} />
        <TestimonialsSection />
        <ContactSection
          selectedTopic={selectedTopic}
          onTopicChange={setSelectedTopic}
        />
      </main>

      <Footer />
    </div>
  );
}
