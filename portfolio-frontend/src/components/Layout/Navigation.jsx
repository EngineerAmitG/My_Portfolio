// src/components/Layout/Navigation.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, User, Code, Folder, Mail, Menu, X } from 'lucide-react';

const Navigation = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: User },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'projects', label: 'Projects', icon: Folder },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPos = window.scrollY + 100;

      sections.forEach(section => {
        if (section && scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="desktop-nav">
        <motion.div 
          className="nav-container"
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {navItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.id}
                className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => scrollToSection(item.id)}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Icon size={20} />
                <span className="nav-label">{item.label}</span>
                <motion.div 
                  className="active-indicator"
                  initial={false}
                  animate={{ scale: activeSection === item.id ? 1 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </motion.button>
            );
          })}
        </motion.div>
      </nav>

      {/* Mobile Navigation */}
      <button 
        className="mobile-nav-toggle"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X /> : <Menu />}
      </button>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav 
            className="mobile-nav"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 30 }}
          >
            <div className="mobile-nav-content">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    className={`mobile-nav-item ${activeSection === item.id ? 'active' : ''}`}
                    onClick={() => scrollToSection(item.id)}
                    whileHover={{ x: 10 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Icon size={24} />
                    <span>{item.label}</span>
                    <motion.div 
                      className="mobile-active-indicator"
                      initial={false}
                      animate={{ scale: activeSection === item.id ? 1 : 0 }}
                    />
                  </motion.button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <style jsx>{`
        .desktop-nav {
          position: fixed;
          top: 50%;
          right: 30px;
          transform: translateY(-50%);
          z-index: 1000;
        }

        .nav-container {
          display: flex;
          flex-direction: column;
          gap: 15px;
          background: var(--card-bg);
          backdrop-filter: blur(10px);
          padding: 20px 15px;
          border-radius: 50px;
          box-shadow: var(--shadow);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .nav-item {
          position: relative;
          background: none;
          border: none;
          padding: 15px;
          border-radius: 50%;
          cursor: pointer;
          color: var(--text-light);
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .nav-item:hover, .nav-item.active {
          color: var(--primary);
        }

        .nav-label {
          position: absolute;
          right: 100%;
          margin-right: 15px;
          background: var(--card-bg);
          padding: 8px 15px;
          border-radius: 25px;
          font-weight: 500;
          white-space: nowrap;
          opacity: 0;
          transform: translateX(-10px);
          transition: all 0.3s ease;
          pointer-events: none;
          box-shadow: var(--shadow);
        }

        .nav-item:hover .nav-label {
          opacity: 1;
          transform: translateX(0);
        }

        .active-indicator {
          position: absolute;
          top: -2px;
          right: -2px;
          width: 8px;
          height: 8px;
          background: var(--accent);
          border-radius: 50%;
        }

        .mobile-nav-toggle {
          display: none;
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: 1001;
          background: var(--card-bg);
          border: none;
          padding: 12px;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: var(--shadow);
          color: var(--text);
        }

        .mobile-nav {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 280px;
          background: var(--card-bg);
          backdrop-filter: blur(20px);
          z-index: 1000;
          padding: 80px 30px 30px;
          box-shadow: -10px 0 30px rgba(0, 0, 0, 0.1);
        }

        .mobile-nav-content {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .mobile-nav-item {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 20px;
          background: none;
          border: none;
          border-radius: 15px;
          cursor: pointer;
          color: var(--text);
          font-size: 1.1rem;
          font-weight: 500;
          transition: all 0.3s ease;
          position: relative;
        }

        .mobile-nav-item:hover, .mobile-nav-item.active {
          background: rgba(102, 126, 234, 0.1);
          color: var(--primary);
        }

        .mobile-active-indicator {
          position: absolute;
          left: -10px;
          width: 4px;
          height: 100%;
          background: var(--primary);
          border-radius: 2px;
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none;
          }

          .mobile-nav-toggle {
            display: block;
          }
        }
      `}</style>
    </>
  );
};

export default Navigation;