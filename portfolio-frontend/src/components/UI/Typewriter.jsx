// src/components/UI/Typewriter.jsx
import React, { useState, useEffect } from 'react';

const Typewriter = ({ texts, speed = 50, delay = 1000 }) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const current = texts[currentIndex];
      
      if (!isDeleting) {
        // Typing
        if (currentText === current) {
          setTimeout(() => setIsDeleting(true), delay);
        } else {
          setCurrentText(current.substring(0, currentText.length + 1));
        }
      } else {
        // Deleting
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentIndex((currentIndex + 1) % texts.length);
        } else {
          setCurrentText(currentText.substring(0, currentText.length - 1));
        }
      }
    }, isDeleting ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentIndex, texts, speed, delay]);

  return (
    <span className="typewriter-text">
      {currentText}
      <span className="cursor">|</span>
    </span>
  );
};

export default Typewriter;