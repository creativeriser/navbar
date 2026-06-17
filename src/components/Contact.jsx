import React from 'react';
import './Effects.css';

const Contact = () => {
  return (
    <div className="home-container animate-fade-up">
      <h1 className="hero-title">Contact Us</h1>
      <p className="hero-subtitle">
        Have questions about React hooks or routing? Feel free to reach out!
      </p>
      <div style={{ marginTop: '1rem' }}>
        <button className="btn-primary">Send Message</button>
      </div>
    </div>
  );
};

export default Contact;