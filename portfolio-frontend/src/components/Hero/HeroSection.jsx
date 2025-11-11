// src/components/Hero/HeroSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Mouse } from 'lucide-react';
import Typewriter from '../UI/Typewriter';

const HeroSection = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="welcome-badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
            >
              👋 Welcome to my digital playground!
            </motion.div>

            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Amitava</span>
              <motion.span
                className="wave"
                animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                👋
              </motion.span>
            </h1>

            <div className="hero-subtitle">
              <Typewriter 
                texts={[
                  "Full-Stack Developer 🚀",
                  "UI/UX Enthusiast 🎨", 
                  "Problem Solver 💡",
                  "Coffee Lover ☕"
                ]}
                speed={50}
                delay={1000}
              />
            </div>

            <p className="hero-description">
              I craft <span className="highlight">beautiful</span> and{' '}
              <span className="highlight">functional</span> digital experiences 
              that make the web a more fun place to be. Let's build something 
              amazing together! ✨
            </p>

            <div className="hero-buttons">
              <motion.a
                href="#projects"
                className="btn btn-primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
              </motion.a>
              
              <motion.a
                href="/resume.pdf"
                className="btn btn-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download size={20} />
                Download CV
              </motion.a>
            </div>

            <div className="hero-social">
              <motion.a
                href="https://github.com/EngineerAmitG"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Github />
              </motion.a>
              <motion.a
                href="www.linkedin.com/in/amitava-kar-1b4068295"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Linkedin />
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="floating-card">
              <div className="code-window">
                <div className="window-header">
                  <div className="window-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
                <div className="code-content">
                  <pre>{`function createMagic() {
  return {
    code: 'clean',
    coffee: 'endless',
    bugs: 'minimal',
    fun: 'maximum'
  };
}`}</pre>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <Mouse className="bounce" />
          <span>Scroll to explore</span>
        </motion.div>
      </div>

      <style jsx>{`
        .hero {
          background: transparent;
          position: relative;
          overflow: hidden;
        }

        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          min-height: 80vh;
        }

        .welcome-badge {
          background: var(--gradient);
          color: white;
          padding: 8px 16px;
          border-radius: 50px;
          font-size: 0.9rem;
          font-weight: 500;
          display: inline-block;
          margin-bottom: 20px;
          box-shadow: var(--shadow);
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 20px;
          color: var(--text);
        }

        .gradient-text {
          background: var(--gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .wave {
          display: inline-block;
          margin-left: 10px;
        }

        .hero-subtitle {
          font-size: 1.5rem;
          color: var(--primary);
          font-weight: 600;
          margin-bottom: 20px;
          min-height: 2rem;
        }

        .hero-description {
          font-size: 1.2rem;
          color: var(--text-light);
          margin-bottom: 40px;
          line-height: 1.6;
        }

        .highlight {
          color: var(--primary);
          font-weight: 600;
        }

        .hero-buttons {
          display: flex;
          gap: 20px;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }

        .hero-social {
          display: flex;
          gap: 20px;
        }

        .hero-social a {
          color: var(--text);
          transition: all 0.3s ease;
          padding: 10px;
          border-radius: 50%;
          background: var(--card-bg);
          box-shadow: var(--shadow);
        }

        .hero-social a:hover {
          color: var(--primary);
        }

        .hero-visual {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .floating-card {
          animation: float 6s ease-in-out infinite;
        }

        .code-window {
          background: #2d3748;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: var(--shadow-hover);
          max-width: 400px;
        }

        .window-header {
          background: #4a5568;
          padding: 15px;
          display: flex;
          align-items: center;
        }

        .window-dots {
          display: flex;
          gap: 8px;
        }

        .window-dots span {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #e53e3e;
        }

        .window-dots span:nth-child(2) {
          background: #d69e2e;
        }

        .window-dots span:nth-child(3) {
          background: #38a169;
        }

        .code-content {
          padding: 30px;
          color: #e2e8f0;
          font-family: 'Courier New', monospace;
          font-size: 0.9rem;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          color: var(--text-light);
          font-size: 0.9rem;
        }

        @media (max-width: 968px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 40px;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .hero-buttons {
            justify-content: center;
          }

          .hero-social {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;