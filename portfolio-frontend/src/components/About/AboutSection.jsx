// src/components/About/AboutSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Code, Palette, Coffee, Rocket, Heart, Zap } from 'lucide-react';

const AboutSection = () => {
  const stats = [
    { number: '50+', label: 'Projects Completed', icon: Rocket },
    { number: '3+', label: 'Years Experience', icon: Code },
    { number: '100%', label: 'Coffee Powered', icon: Coffee },
    { number: '∞', label: 'Passion', icon: Heart }
  ];

  const interests = [
    { name: 'UI/UX Design', emoji: '🎨', color: '#667eea' },
    { name: 'Animation', emoji: '✨', color: '#f093fb' },
    { name: 'Open Source', emoji: '🐙', color: '#4ecdc4' },
    { name: 'Learning', emoji: '📚', color: '#ffd166' },
    { name: 'Music', emoji: '🎵', color: '#ff6b6b' },
    { name: 'Gaming', emoji: '🎮', color: '#764ba2' }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="about-header">
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              About <span className="gradient-text">Me</span> 🚀
            </motion.h2>
            <motion.p
              className="section-subtitle"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Let me tell you a bit about myself and my journey in tech!
            </motion.p>
          </div>

          <div className="about-grid">
            <motion.div 
              className="about-text"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h3>Hello! I'm Amitava 👋</h3>
              <p>
                I'm a passionate <strong>Full-Stack Developer</strong> with a love for 
                creating digital experiences that are not just functional, but also 
                delightful to use. My journey started 3 years ago when I built my 
                first "Hello World" website, and I've been hooked ever since!
              </p>
              
              <p>
                When I'm not coding, you can find me exploring new technologies, 
                contributing to open-source projects, or probably drinking my 
                <strong> fifth cup of coffee</strong> ☕ while debugging that one 
                pesky issue.
              </p>

              <p>
                I believe that great software is built at the intersection of 
                <strong> clean code</strong>, <strong>beautiful design</strong>, 
                and <strong>user empathy</strong>. Let's build something amazing together!
              </p>

              <motion.div 
                className="fun-fact"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Zap className="fact-icon" />
                <div>
                  <strong>Fun Fact:</strong> I can solve a Rubik's cube in under 2 minutes! 
                  It's all about patterns and algorithms - just like coding! 🎯
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              className="about-visual"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="stats-grid">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={stat.label}
                      className="stat-card"
                      whileHover={{ scale: 1.05, y: -5 }}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                    >
                      <div className="stat-icon">
                        <Icon size={24} />
                      </div>
                      <div className="stat-number">{stat.number}</div>
                      <div className="stat-label">{stat.label}</div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="interests-section">
                <h4>Things I Love 💖</h4>
                <div className="interests-grid">
                  {interests.map((interest, index) => (
                    <motion.span
                      key={interest.name}
                      className="interest-tag"
                      style={{ '--tag-color': interest.color }}
                      whileHover={{ scale: 1.1, y: -2 }}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                    >
                      {interest.emoji} {interest.name}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .about {
          background: transparent;
          position: relative;
        }

        .about-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .section-title {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: 15px;
          color: var(--text);
        }

        .section-subtitle {
          font-size: 1.3rem;
          color: var(--text-light);
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
        }

        .about-text h3 {
          font-size: 2rem;
          margin-bottom: 20px;
          color: var(--text);
        }

        .about-text p {
          font-size: 1.1rem;
          line-height: 1.7;
          margin-bottom: 20px;
          color: var(--text-light);
        }

        .about-text strong {
          color: var(--text);
          font-weight: 600;
        }

        .fun-fact {
          display: flex;
          align-items: center;
          gap: 15px;
          background: rgba(102, 126, 234, 0.1);
          padding: 20px;
          border-radius: 15px;
          border-left: 4px solid var(--primary);
          margin-top: 30px;
        }

        .fact-icon {
          color: var(--primary);
          flex-shrink: 0;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 40px;
        }

        .stat-card {
          background: var(--card-bg);
          padding: 25px;
          border-radius: 15px;
          text-align: center;
          box-shadow: var(--shadow);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .stat-icon {
          background: var(--gradient);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 15px;
          color: white;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 800;
          color: var(--primary);
          margin-bottom: 5px;
        }

        .stat-label {
          font-size: 0.9rem;
          color: var(--text-light);
          font-weight: 500;
        }

        .interests-section h4 {
          font-size: 1.3rem;
          margin-bottom: 20px;
          color: var(--text);
        }

        .interests-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .interest-tag {
          background: var(--card-bg);
          padding: 10px 20px;
          border-radius: 25px;
          font-weight: 500;
          font-size: 0.9rem;
          border: 2px solid var(--tag-color);
          color: var(--text);
          cursor: default;
          box-shadow: var(--shadow);
        }

        @media (max-width: 968px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .section-title {
            font-size: 2.5rem;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .section-title {
            font-size: 2rem;
          }

          .about-text h3 {
            font-size: 1.5rem;
          }

          .interests-grid {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutSection;