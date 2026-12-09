import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceAndCredentialsSection } from './components/ExperienceAndCredentialsSection';
import { ExperienceEducationBento } from './components/ExperienceEducationBento';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ProSkillsSection } from './components/ProSkillsSection';
import { ProjectModal } from './components/ProjectModal';
import { ServiceModal } from './components/ServiceModal';
import { ServicesSection } from './components/ServicesSection';
import { type ProjectItem, type ServiceItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  const handleInquireAboutService = (serviceName: string) => {
    setPreselectedService(serviceName);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F4F7] text-zinc-900">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ProSkillsSection />
        <ExperienceEducationBento />
        <PortfolioSection onSelectProject={setSelectedProject} />
        <ExperienceAndCredentialsSection />
        <ServicesSection onSelectService={setSelectedService} />
        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={handleInquireAboutService}
      />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestService={handleInquireAboutService}
      />
    </div>
  );
}
