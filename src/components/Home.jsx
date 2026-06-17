import React from 'react';
import WindowResizeEffect from './WindowResizeEffect';
import CountdownTimerEffect from './CountdownTimerEffect';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container animate-fade-up">
      <h1 className="hero-title">Welcome to React Concepts</h1>
      <p className="hero-subtitle">
        Below are two simple examples demonstrating how the <code>useEffect</code> hook works in a professional context.
      </p>

      <div className="cards-grid animate-fade-up delay-200">
        <WindowResizeEffect />
        <CountdownTimerEffect />
      </div>
    </div>
  );
};

export default Home;