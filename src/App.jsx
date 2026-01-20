import React from 'react';
import Layout from './components/Layout';
import HeroSection from './sections/HeroSection';
import ServicesSection from './sections/ServicesSection';
import PortfolioSection from './sections/PortfolioSection';
import ShowreelSection from './sections/ShowreelSection';
import ProcessSection from './sections/ProcessSection';
import ToolsSkillsSection from './sections/ToolsSkillsSection';
import TestimonialsSection from './sections/TestimonialsSection';
import AboutSection from './sections/AboutSection';
import ContactSection from './sections/ContactSection';

function App() {
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <ShowreelSection />
      <ProcessSection />
      <ToolsSkillsSection />
      <TestimonialsSection />
      <AboutSection />
      <ContactSection />
    </Layout>
  );
}

export default App;
