// src/components/UI/FloatingIcons.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Code, Coffee, Heart, Star, Zap, Cloud } from 'lucide-react';

const FloatingIcons = () => {
  const icons = [
    { icon: Code, delay: 0, duration: 6, left: '10%', top: '20%' },
    { icon: Coffee, delay: 1, duration: 8, left: '85%', top: '30%' },
    { icon: Heart, delay: 2, duration: 7, left: '15%', top: '70%' },
    { icon: Star, delay: 3, duration: 9, left: '90%', top: '60%' },
    { icon: Zap, delay: 4, duration: 6, left: '5%', top: '50%' },
    { icon: Cloud, delay: 5, duration: 8, left: '80%', top: '80%' },
  ];

  return (
    <div className="floating-icons">
      {icons.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={index}
            className="floating-icon"
            style={{
              left: item.left,
              top: item.top,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Icon size={24} />
          </motion.div>
        );
      })}

      <style jsx>{`
        .floating-icons {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: -1;
          overflow: hidden;
        }

        .floating-icon {
          position: absolute;
          color: rgba(102, 126, 234, 0.3);
          pointer-events: none;
        }

        @media (max-width: 768px) {
          .floating-icons {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default FloatingIcons;