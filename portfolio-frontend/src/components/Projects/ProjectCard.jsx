// src/components/Projects/ProjectCard.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Star, Eye } from 'lucide-react';

const ProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Sample project data structure
  const projectData = {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with React, Node.js, and MongoDB",
    image: "/api/placeholder/400/250",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
    stars: 42
  };

  return (
    <motion.div
      className={`project-card ${projectData.featured ? 'featured' : ''}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ y: -10 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Project Image */}
      <div className="project-image">
        <div className="image-placeholder">
          <div className="project-emoji">🛒</div>
          <div className="project-type">E-Commerce</div>
        </div>
        
        {/* Overlay on hover */}
        <motion.div 
          className="project-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="project-actions">
            <motion.a
              href={projectData.liveUrl}
              className="action-btn"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Eye size={20} />
              Live Demo
            </motion.a>
            <motion.a
              href={projectData.githubUrl}
              className="action-btn"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Github size={20} />
              Code
            </motion.a>
          </div>
        </motion.div>

        {/* Featured Badge */}
        {projectData.featured && (
          <motion.div 
            className="featured-badge"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Star size={16} fill="currentColor" />
            Featured
          </motion.div>
        )}
      </div>

      {/* Project Content */}
      <div className="project-content">
        <div className="project-header">
          <h3 className="project-title">{projectData.title}</h3>
          <motion.div 
            className="project-stats"
            whileHover={{ scale: 1.1 }}
          >
            <Star size={16} />
            <span>{projectData.stars}</span>
          </motion.div>
        </div>

        <p className="project-description">
          {projectData.description}
        </p>

        {/* Technologies */}
        <div className="project-technologies">
          {projectData.technologies.map((tech, techIndex) => (
            <motion.span
              key={tech}
              className="tech-tag"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + techIndex * 0.1 }}
              whileHover={{ scale: 1.1, y: -2 }}
            >
              {tech}
            </motion.span>
          ))}
        </div>

        {/* Project Links */}
        <div className="project-links">
          <motion.a
            href={projectData.githubUrl}
            className="project-link"
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <Github size={18} />
            Source Code
          </motion.a>
          <motion.a
            href={projectData.liveUrl}
            className="project-link primary"
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <ExternalLink size={18} />
            Live Demo
          </motion.a>
        </div>
      </div>

      <style jsx>{`
        .project-card {
          background: var(--card-bg);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: var(--shadow);
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
          position: relative;
        }

        .project-card.featured {
          border: 2px solid var(--warning);
        }

        .project-card.featured::before {
          content: '';
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          background: linear-gradient(45deg, var(--warning), transparent, var(--warning));
          border-radius: 22px;
          z-index: -1;
          animation: glow 2s ease-in-out infinite alternate;
        }

        .project-image {
          position: relative;
          height: 200px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .image-placeholder {
          text-align: center;
          color: white;
        }

        .project-emoji {
          font-size: 3rem;
          margin-bottom: 10px;
        }

        .project-type {
          font-size: 1.1rem;
          font-weight: 600;
          opacity: 0.9;
        }

        .project-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .project-actions {
          display: flex;
          gap: 15px;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          background: var(--primary);
          color: white;
          text-decoration: none;
          border-radius: 25px;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .action-btn:hover {
          background: var(--primary-dark);
        }

        .featured-badge {
          position: absolute;
          top: 15px;
          right: 15px;
          background: var(--warning);
          color: var(--text);
          padding: 8px 15px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 5px;
          box-shadow: var(--shadow);
        }

        .project-content {
          padding: 25px;
        }

        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: start;
          margin-bottom: 15px;
        }

        .project-title {
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--text);
          margin: 0;
        }

        .project-stats {
          display: flex;
          align-items: center;
          gap: 5px;
          background: rgba(102, 126, 234, 0.1);
          padding: 5px 10px;
          border-radius: 15px;
          color: var(--primary);
          font-weight: 600;
          font-size: 0.9rem;
        }

        .project-description {
          color: var(--text-light);
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .project-technologies {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 25px;
        }

        .tech-tag {
          background: rgba(102, 126, 234, 0.1);
          color: var(--primary);
          padding: 6px 12px;
          border-radius: 15px;
          font-size: 0.8rem;
          font-weight: 500;
          border: 1px solid rgba(102, 126, 234, 0.3);
        }

        .project-links {
          display: flex;
          gap: 15px;
        }

        .project-link {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          background: transparent;
          color: var(--text);
          text-decoration: none;
          border-radius: 25px;
          font-weight: 500;
          border: 2px solid var(--text-light);
          transition: all 0.3s ease;
          flex: 1;
          justify-content: center;
        }

        .project-link:hover {
          border-color: var(--primary);
          color: var(--primary);
        }

        .project-link.primary {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
        }

        .project-link.primary:hover {
          background: var(--primary-dark);
          border-color: var(--primary-dark);
        }

        @media (max-width: 768px) {
          .project-actions {
            flex-direction: column;
          }

          .project-links {
            flex-direction: column;
          }

          .project-header {
            flex-direction: column;
            gap: 10px;
          }

          .project-stats {
            align-self: flex-start;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default ProjectCard;