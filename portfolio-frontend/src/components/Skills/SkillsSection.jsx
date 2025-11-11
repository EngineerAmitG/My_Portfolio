// src/components/Skills/SkillsSection.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Database, Palette, Cloud, Smartphone, Server } from 'lucide-react';

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');

  const skillCategories = {
    frontend: {
      icon: Code,
      title: 'Frontend Development',
      color: '#667eea',
      skills: [
        { name: 'React.js', level: 90, emoji: '⚛️' },
        { name: 'TypeScript', level: 85, emoji: '🔷' },
        { name: 'JavaScript (ES6+)', level: 95, emoji: '💛' },
        { name: 'HTML5/CSS3', level: 98, emoji: '🎨' },
        { name: 'Tailwind CSS', level: 90, emoji: '💨' },
        { name: 'Framer Motion', level: 80, emoji: '✨' }
      ]
    },
    backend: {
      icon: Server,
      title: 'Backend Development',
      color: '#f093fb',
      skills: [
        { name: 'Node.js', level: 88, emoji: '🟢' },
        { name: 'Spring Boot', level: 85, emoji: '🌱' },
        { name: 'Python', level: 82, emoji: '🐍' },
        { name: 'REST APIs', level: 90, emoji: '🔗' },
        { name: 'GraphQL', level: 75, emoji: '📊' },
        { name: 'Express.js', level: 85, emoji: '🚂' }
      ]
    },
    database: {
      icon: Database,
      title: 'Database & Tools',
      color: '#4ecdc4',
      skills: [
        { name: 'MongoDB', level: 80, emoji: '🍃' },
        { name: 'MySQL', level: 85, emoji: '🐬' },
        { name: 'PostgreSQL', level: 78, emoji: '🐘' },
        { name: 'Redis', level: 70, emoji: '🔴' },
        { name: 'Git/GitHub', level: 95, emoji: '📚' },
        { name: 'Docker', level: 75, emoji: '🐳' }
      ]
    },
    mobile: {
      icon: Smartphone,
      title: 'Mobile & Others',
      color: '#ffd166',
      skills: [
        { name: 'React Native', level: 80, emoji: '📱' },
        { name: 'Flutter', level: 70, emoji: '📱' },
        { name: 'UI/UX Design', level: 75, emoji: '🎯' },
        { name: 'AWS', level: 65, emoji: '☁️' },
        { name: 'Firebase', level: 80, emoji: '🔥' },
        { name: 'Testing', level: 75, emoji: '🧪' }
      ]
    }
  };

  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.div
          className="skills-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="skills-header">
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              My <span className="gradient-text">Skills</span> 💪
            </motion.h2>
            <motion.p
              className="section-subtitle"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Technologies and tools I use to bring ideas to life
            </motion.p>
          </div>

          <div className="skills-container">
            {/* Category Tabs */}
            <motion.div 
              className="category-tabs"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              {Object.entries(skillCategories).map(([key, category]) => {
                const Icon = category.icon;
                return (
                  <motion.button
                    key={key}
                    className={`category-tab ${activeCategory === key ? 'active' : ''}`}
                    onClick={() => setActiveCategory(key)}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      '--active-color': category.color
                    }}
                  >
                    <Icon size={20} />
                    <span>{category.title}</span>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Skills Display */}
            <motion.div 
              className="skills-display"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  className="skills-grid"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {skillCategories[activeCategory].skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      className="skill-item"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                    >
                      <div className="skill-header">
                        <span className="skill-emoji">{skill.emoji}</span>
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-percent">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <motion.div
                          className="skill-progress"
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ delay: 0.5 + index * 0.1, duration: 1, type: "spring" }}
                          style={{ backgroundColor: skillCategories[activeCategory].color }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Fun Skills Banner */}
          <motion.div 
            className="skills-banner"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <div className="banner-content">
              <h4>🚀 Always Learning, Always Growing!</h4>
              <p>
                I'm constantly exploring new technologies and improving my skills. 
                Currently diving deep into <strong>AI/ML</strong> and <strong>Cloud Architecture</strong>!
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <style jsx>{`
        .skills {
          background: transparent;
        }

        .skills-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .skills-container {
          display: grid;
          grid-template-columns: 300px 1fr;
          gap: 40px;
          margin-bottom: 60px;
        }

        .category-tabs {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .category-tab {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 20px;
          background: var(--card-bg);
          border: none;
          border-radius: 15px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
          color: var(--text-light);
          border: 2px solid transparent;
        }

        .category-tab:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow);
          color: var(--text);
        }

        .category-tab.active {
          border-color: var(--active-color);
          color: var(--text);
          background: rgba(var(--active-color), 0.1);
          box-shadow: var(--shadow);
        }

        .skills-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }

        .skill-item {
          background: var(--card-bg);
          padding: 25px;
          border-radius: 15px;
          box-shadow: var(--shadow);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .skill-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 15px;
        }

        .skill-emoji {
          font-size: 1.5rem;
        }

        .skill-name {
          flex: 1;
          margin-left: 15px;
          font-weight: 600;
          color: var(--text);
        }

        .skill-percent {
          font-weight: 700;
          color: var(--primary);
        }

        .skill-bar {
          height: 8px;
          background: rgba(0, 0, 0, 0.1);
          border-radius: 10px;
          overflow: hidden;
        }

        .skill-progress {
          height: 100%;
          border-radius: 10px;
          transition: width 1s ease;
        }

        .skills-banner {
          background: var(--gradient);
          color: white;
          padding: 40px;
          border-radius: 20px;
          text-align: center;
          box-shadow: var(--shadow-hover);
        }

        .banner-content h4 {
          font-size: 1.5rem;
          margin-bottom: 15px;
          font-weight: 700;
        }

        .banner-content p {
          font-size: 1.1rem;
          opacity: 0.9;
          line-height: 1.6;
        }

        .banner-content strong {
          color: #ffd166;
        }

        @media (max-width: 968px) {
          .skills-container {
            grid-template-columns: 1fr;
            gap: 30px;
          }

          .category-tabs {
            flex-direction: row;
            overflow-x: auto;
            padding-bottom: 10px;
          }

          .category-tab {
            min-width: 200px;
          }
        }

        @media (max-width: 768px) {
          .skill-header {
            flex-direction: column;
            align-items: start;
            gap: 10px;
          }

          .skill-name {
            margin-left: 0;
          }

          .skills-banner {
            padding: 30px 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default SkillsSection;