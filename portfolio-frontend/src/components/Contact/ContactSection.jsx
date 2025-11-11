// src/components/Contact/ContactSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import ContactForm from './ContactForm';

const ContactSection = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <motion.div
          className="contact-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="contact-header">
            <motion.h2 
              className="section-title"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Let's <span className="gradient-text">Connect</span>! 📞
            </motion.h2>
            <motion.p
              className="section-subtitle"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Ready to bring your ideas to life? Let's chat!
            </motion.p>
          </div>

          <ContactForm />
        </motion.div>
      </div>

      <style jsx>{`
        .contact {
          background: transparent;
        }

        .contact-header {
          text-align: center;
          margin-bottom: 60px;
        }
      `}</style>
    </section>
  );
};

export default ContactSection;