import React, { useState, useEffect } from 'react';

const ClockEffect = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  // useEffect Example 1: Setting up a real-time interval
  // This demonstrates component mount, continuous update, and unmount cleanup.
  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    // Cleanup function that runs on unmount
    return () => clearInterval(intervalId);
  }, []); // Empty array means this effect only runs once on component mount

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>useEffect Example 1: Real-Time Clock</h2>
      <p style={styles.text}>This component sets an interval on mount and clears it on unmount.</p>
      <div style={styles.clockDisplay}>
        {time}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '24px',
    margin: '20px auto',
    maxWidth: '450px',
    borderRadius: '16px',
    boxShadow: 'var(--shadow)',
    background: 'var(--bg)',
    border: '1px solid var(--border)',
    textAlign: 'center',
    transition: 'transform 0.3s ease',
  },
  title: {
    fontSize: '1.4rem',
    marginBottom: '10px',
    color: 'var(--text-h)'
  },
  text: {
    fontSize: '0.95rem',
    color: 'var(--text)',
    marginBottom: '20px'
  },
  clockDisplay: {
    fontSize: '2.5rem',
    fontFamily: 'var(--mono)',
    fontWeight: 'bold',
    color: 'var(--accent)',
    background: 'var(--code-bg)',
    padding: '15px',
    borderRadius: '8px',
    border: '1px solid var(--border)',
  }
};

export default ClockEffect;
