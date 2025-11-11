// src/components/Layout/Footer.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Coffee, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <motion.div 
          className="footer-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Fun CTA Section */}
          <motion.div 
            className="footer-cta"
            whileHover={{ scale: 1.02 }}
          >
            <h3>Let's create something amazing together! 🚀</h3>
            <p>Got an idea? Let's turn it into reality over a virtual coffee ☕</p>
            <motion.a
              href="mailto:hello@example.com"
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail size={20} />
              Say Hello!
            </motion.a>
          </motion.div>

          {/* Main Footer Content */}
          <div className="footer-main">
            <div className="footer-brand">
              <motion.div 
                className="logo"
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                <span>💻</span>
                <span>Amitava</span>
              </motion.div>
              <p>Building digital experiences that make people smile 😊</p>
              
              <div className="footer-social">
                <motion.a
                  href="https://github.com/EngineerAmitG"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Github />
                </motion.a>
                <motion.a
                  href="www.linkedin.com/in/amitava-kar-1b4068295"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Linkedin />
                </motion.a>
                <motion.a
                  href="https://twitter.com"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ExternalLink />
                </motion.a>
              </div>
            </div>

            <div className="footer-links">
              <div className="link-group">
                <h4>Navigation</h4>
                {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    whileHover={{ x: 5, color: 'var(--primary)' }}
                  >
                    {item}
                  </motion.a>
                ))}
              </div>

              <div className="link-group">
                <h4>Resources</h4>
                {['Blog', 'Resume', 'GitHub', 'Design System'].map((item) => (
                  <motion.a
                    key={item}
                    href="#"
                    whileHover={{ x: 5, color: 'var(--primary)' }}
                  >
                    {item}
                  </motion.a>
                ))}
              </div>

              <div className="link-group">
                <h4>Legal</h4>
                {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                  <motion.a
                    key={item}
                    href="#"
                    whileHover={{ x: 5, color: 'var(--primary)' }}
                  >
                    {item}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom">
            <motion.div 
              className="made-with-love"
              whileHover={{ scale: 1.05 }}
            >
              <span>Made with </span>
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart size={16} color="#ff6b6b" />
              </motion.span>
              <span> and lots of </span>
              <Coffee size={16} />
              <span> by Amitava</span>
            </motion.div>
            
            <div className="copyright">
              © {currentYear} Engineer G. All rights reserved.
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--gradient);
          color: white;
          padding: 60px 0 20px;
          position: relative;
          overflow: hidden;
        }

        .footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent);
        }

        .footer-cta {
          text-align: center;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          padding: 40px;
          border-radius: 20px;
          margin-bottom: 60px;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .footer-cta h3 {
          font-size: 2rem;
          margin-bottom: 15px;
          font-weight: 700;
        }

        .footer-cta p {
          font-size: 1.2rem;
          margin-bottom: 25px;
          opacity: 0.9;
        }

        .footer-main {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 60px;
          margin-bottom: 40px;
        }

        .footer-brand .logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 15px;
        }

        .footer-brand p {
          opacity: 0.8;
          margin-bottom: 25px;
          line-height: 1.6;
        }

        .footer-social {
          display: flex;
          gap: 15px;
        }

        .footer-social a {
          background: rgba(255, 255, 255, 0.1);
          padding: 12px;
          border-radius: 50%;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .footer-social a:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
        }

        .footer-links {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
        }

        .link-group h4 {
          font-size: 1.1rem;
          margin-bottom: 20px;
          font-weight: 600;
        }

        .link-group a {
          display: block;
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          margin-bottom: 12px;
          transition: all 0.3s ease;
        }

        .link-group a:hover {
          color: white;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 30px;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          flex-wrap: wrap;
          gap: 20px;
        }

        .made-with-love {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 500;
        }

        .copyright {
          opacity: 0.7;
        }

        @media (max-width: 968px) {
          .footer-main {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .footer-links {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .footer-cta h3 {
            font-size: 1.5rem;
          }

          .footer-links {
            grid-template-columns: 1fr;
          }

          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;