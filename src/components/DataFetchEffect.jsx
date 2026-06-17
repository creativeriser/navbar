import React, { useState, useEffect } from 'react';

const DataFetchEffect = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // useEffect Example 2: Simulating Data Fetching
  // This demonstrates how to fetch data from an API when a component loads.
  useEffect(() => {
    // We simulate an API call using setTimeout
    const fetchData = () => {
      setTimeout(() => {
        setData({
          name: "React Developer",
          status: "Learning Hooks",
          experience: "Beginner level"
        });
        setLoading(false);
      }, 2000); // Wait 2 seconds before "responding"
    };

    fetchData();
  }, []); // Empty array means this runs only once when component mounts

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>useEffect Example 2: Data Fetching</h2>
      <p style={styles.text}>This component mimics fetching external data when it first renders.</p>
      
      {loading ? (
        <div style={styles.loadingBox}>
          <div style={styles.spinner}></div>
          <p>Loading data...</p>
        </div>
      ) : (
        <div style={styles.dataCard}>
          <h3 style={styles.cardTitle}>{data.name}</h3>
          <p><strong>Status:</strong> {data.status}</p>
          <p><strong>Level:</strong> {data.experience}</p>
        </div>
      )}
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
  loadingBox: {
    padding: '30px',
    color: 'var(--text)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px'
  },
  spinner: {
    width: '30px',
    height: '30px',
    border: '3px solid var(--border)',
    borderTopColor: 'var(--accent)',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite'
  },
  dataCard: {
    padding: '20px',
    background: 'var(--code-bg)',
    borderRadius: '8px',
    border: '1px solid var(--border)',
    textAlign: 'left'
  },
  cardTitle: {
    marginTop: '0',
    color: 'var(--accent)',
    borderBottom: '1px solid var(--border)',
    paddingBottom: '10px',
    marginBottom: '10px'
  }
};

// We inject a keyframe animation for the spinner safely
if (typeof document !== 'undefined' && !document.getElementById('spinner-style')) {
  const style = document.createElement('style');
  style.id = 'spinner-style';
  style.innerHTML = `
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(style);
}

export default DataFetchEffect;
