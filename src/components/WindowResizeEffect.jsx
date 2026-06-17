import React, { useState, useEffect } from 'react';
import './Effects.css';

const WindowResizeEffect = () => {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="effect-card">
      <h2 className="card-title">Example 1: Window Resize</h2>
      <p className="card-desc">Resize your browser window to see the effect in action!</p>
      
      <div className="card-display">
        <div className="dimension-box">
          <span className="dimension-label">Width</span>
          <span className="dimension-value">{windowSize.width}px</span>
        </div>
        <div className="card-divider"></div>
        <div className="dimension-box">
          <span className="dimension-label">Height</span>
          <span className="dimension-value">{windowSize.height}px</span>
        </div>
      </div>
    </div>
  );
};

export default WindowResizeEffect;
