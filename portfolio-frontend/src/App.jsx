// src/App.jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Layout/Header';
import HeroSection from './components/Hero/HeroSection';
import AboutSection from './components/About/AboutSection';
import SkillsSection from './components/Skills/SkillsSection';
import ProjectsSection from './components/Projects/ProjectsSection';
import ContactSection from './components/Contact/ContactSection';
import Footer from './components/Layout/Footer';
import ParticleBackground from './components/UI/ParticleBackground';
import FloatingIcons from './components/UI/FloatingIcons';
import './styles/globals.css';
import './styles/animations.css';

function App() {
  return (
    <div className="app">
      <ParticleBackground />
      <FloatingIcons />
      
      <Header />
      
      <AnimatePresence>
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </main>
      </AnimatePresence>
      
      <Footer />
    </div>
  );
}

export default App;