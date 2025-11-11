// src/components/Projects/ProjectsSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';

const ProjectsSection = () => {
  const projects = [1, 2, 3, 4, 5, 6]; // Sample projects

  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.div
          className="projects-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="projects-header">
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              My <span className="gradient-text">Projects</span> 🚀
            </motion.h2>
            <motion.p
              className="section-subtitle"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Things I've built with love, coffee, and lots of code
            </motion.p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .projects {
          background: transparent;
        }

        .projects-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 30px;
        }

        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default ProjectsSection;