import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useToast } from '../hooks/useToast';
import { motion } from 'framer-motion';

export default function Contact() {
  const [ref, isVisible] = useScrollReveal();
  const [toast, showToast] = useToast();
  
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('hello@souravmondal.dev');
    showToast('Email copied to clipboard!');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast('All fields are required.', 'error');
      return;
    }

    setSubmitting(true);
    const formspreeId = import.meta.env.VITE_FORMSPREE_ID;
    
    if (!formspreeId) {
      showToast('Formspree ID is not configured. (Check VITE_FORMSPREE_ID)', 'error');
      setSubmitting(false);
      return;
    }

    // Post to Formspree
    fetch(`https://formspree.io/f/${formspreeId}`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(formData)
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to send');
        return res.json();
      })
      .then(() => {
        showToast('Message sent successfully! I will get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
        setSubmitting(false);
      })
      .catch(err => {
        console.error(err);
        showToast('Failed to send message.', 'error');
        setSubmitting(false);
      });
  };

  // Floating label animation for form inputs
  const FormInput = ({ name, type = 'text', placeholder, value, onChange, disabled }) => {
    const [isFocused, setIsFocused] = useState(false);
    const hasValue = value && value.length > 0;
    const showLabel = isFocused || hasValue;

    return (
      <motion.div 
        className="form-input-wrapper"
        whileTap={{ scale: 0.995 }}
      >
        <input 
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className="form-input"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        <motion.span
          className={`floating-label ${showLabel ? 'active' : ''}`}
          initial={false}
          animate={{ 
            top: showLabel ? 6 : 14,
            fontSize: showLabel ? 12 : 14,
            opacity: showLabel ? 1 : 0.7
          }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          {placeholder}
        </motion.span>
      </motion.div>
    );
  };

  return (
    <section className="section" id="contact" ref={ref}>
      <div className={`container reveal ${isVisible ? 'visible' : ''}`}>
        <div className="section-terminal">
          <span className="prompt">$</span> ./ping_me.sh
        </div>
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">
          I'm currently open to new backend engineering opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginTop: '3rem' }}>
          
          <div className="contact-links" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0' }}>
            <motion.button 
              className="contact-link copy-btn" 
              onClick={handleCopyEmail}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <span className="icon">[38;5;40m[0m</span> hello@souravmondal.dev
            </motion.button>
            <motion.a 
              href="https://github.com/sou060" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="contact-link"
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <span className="icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </span> 
              GitHub
            </motion.a>
            <motion.a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="contact-link"
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <span className="icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                </svg>
              </span>
              LinkedIn
            </motion.a>
          </div>

          <motion.form 
            onSubmit={handleSubmit} 
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            <FormInput 
              type="text" 
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              disabled={submitting}
            />
            <FormInput 
              type="email" 
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              disabled={submitting}
            />
            <motion.textarea 
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message" 
              disabled={submitting}
              className="form-input form-textarea"
              style={{ minHeight: '120px', resize: 'vertical' }}
              whileFocus={{ scale: 1.005, borderColor: 'var(--accent)' }}
              transition={{ duration: 0.2 }}
            />
            <motion.button 
              type="submit" 
              className="btn btn-primary" 
              disabled={submitting}
              style={{ alignSelf: 'flex-start' }}
              whileHover={{ scale: 1.02, x: 2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              {submitting ? 'Sending...' : 'Send Message'}
            </motion.button>
          </motion.form>

        </div>
      </div>
      
      <footer className="footer" style={{ marginTop: '5rem', borderTop: '1px solid var(--border)', paddingTop: '2rem', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Built with React & Spring Boot. <br />
          &copy; {new Date().getFullYear()} Sourav Mondal. All rights reserved.
        </p>
      </footer>

      {toast && (
        <motion.div 
          className={`toast toast-${toast.type}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {toast.message}
        </motion.div>
      )}
    </section>
  );
}
