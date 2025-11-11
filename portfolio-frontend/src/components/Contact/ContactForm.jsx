// src/components/Contact/ContactForm.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, User, MessageSquare, Check, Loader } from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <motion.div
      className="contact-form-container"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="contact-header">
        <h3>Let's Start a Conversation! 💬</h3>
        <p>Have a project in mind? Want to collaborate? Just want to say hello? I'd love to hear from you!</p>
      </div>

      {isSubmitted ? (
        <motion.div
          className="success-message"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <motion.div
            className="success-icon"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Check size={40} />
          </motion.div>
          <h4>Message Sent! 🎉</h4>
          <p>Thank you for reaching out! I'll get back to you soon.</p>
        </motion.div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <motion.div
            className="form-group"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="input-container">
              <User size={20} className="input-icon" />
              <input
                type="text"
                name="name"
                placeholder="Your Awesome Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>
          </motion.div>

          <motion.div
            className="form-group"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="input-container">
              <Mail size={20} className="input-icon" />
              <input
                type="email"
                name="email"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-input"
              />
            </div>
          </motion.div>

          <motion.div
            className="form-group"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="input-container">
              <MessageSquare size={20} className="input-icon textarea-icon" />
              <textarea
                name="message"
                placeholder="Tell me about your project, ideas, or just say hello! 👋"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                className="form-input form-textarea"
              />
            </div>
          </motion.div>

          <motion.button
            type="submit"
            className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
            disabled={isSubmitting}
            whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
            whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {isSubmitting ? (
              <>
                <Loader className="spinner" />
                Sending...
              </>
            ) : (
              <>
                <Send size={20} />
                Send Message
              </>
            )}
          </motion.button>
        </form>
      )}

      <style jsx>{`
        .contact-form-container {
          background: var(--card-bg);
          padding: 40px;
          border-radius: 20px;
          box-shadow: var(--shadow);
          border: 1px solid rgba(255, 255, 255, 0.2);
          max-width: 600px;
          margin: 0 auto;
        }

        .contact-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .contact-header h3 {
          font-size: 2rem;
          margin-bottom: 15px;
          color: var(--text);
          font-weight: 700;
        }

        .contact-header p {
          color: var(--text-light);
          font-size: 1.1rem;
          line-height: 1.6;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 25px;
        }

        .form-group {
          position: relative;
        }

        .input-container {
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 20px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-light);
          transition: all 0.3s ease;
        }

        .textarea-icon {
          top: 25px;
          transform: none;
        }

        .form-input {
          width: 100%;
          padding: 20px 20px 20px 60px;
          border: 2px solid rgba(0, 0, 0, 0.1);
          border-radius: 15px;
          font-size: 1rem;
          transition: all 0.3s ease;
          background: rgba(255, 255, 255, 0.8);
          font-family: inherit;
        }

        .form-input:focus {
          outline: none;
          border-color: var(--primary);
          background: white;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .form-input:focus + .input-icon {
          color: var(--primary);
        }

        .form-textarea {
          resize: vertical;
          min-height: 120px;
          padding-top: 20px;
        }

        .submit-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 20px 40px;
          background: var(--gradient);
          color: white;
          border: none;
          border-radius: 15px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 10px;
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: var(--shadow-hover);
        }

        .submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .submit-btn.submitting {
          background: var(--text-light);
        }

        .spinner {
          animation: spin 1s linear infinite;
        }

        .success-message {
          text-align: center;
          padding: 40px 20px;
        }

        .success-icon {
          width: 80px;
          height: 80px;
          background: var(--success);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
        }

        .success-message h4 {
          font-size: 1.5rem;
          margin-bottom: 10px;
          color: var(--text);
        }

        .success-message p {
          color: var(--text-light);
          font-size: 1.1rem;
        }

        @media (max-width: 768px) {
          .contact-form-container {
            padding: 30px 20px;
            margin: 0 20px;
          }

          .contact-header h3 {
            font-size: 1.5rem;
          }

          .form-input {
            padding: 15px 15px 15px 50px;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default ContactForm;