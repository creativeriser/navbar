import React, { useState, useEffect } from 'react';
import './Effects.css';

const CountdownTimerEffect = () => {
  const [initialTime, setInitialTime] = useState(15);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let intervalId;
    if (isActive && timeLeft > 0) {
      intervalId = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      setIsFinished(true); // Trigger finished animation
    }
    return () => clearInterval(intervalId);
  }, [isActive, timeLeft]);

  const toggleTimer = () => {
    if (isFinished) {
      setIsFinished(false);
      setTimeLeft(initialTime);
    }
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsFinished(false);
    setTimeLeft(initialTime);
  };

  const handleSetTime = (e) => {
    const val = parseInt(e.target.value) || 0;
    setInitialTime(val);
    if (!isActive) {
      setTimeLeft(val);
      setIsFinished(false);
    }
  };

  return (
    <>
      {isFinished && <div className="global-success-bg"></div>}
      <div className={`effect-card ${isFinished ? 'finished-glow' : ''}`}>
        <h2 className="card-title">Example 2: Countdown Timer</h2>
        <p className="card-desc">Set the time and watch it decrease. Uses dependencies to manage state.</p>
        
        <div className="card-display" style={{ flexDirection: 'column', gap: '1.25rem' }}>
          <div className={`timer-value ${timeLeft <= 3 && timeLeft > 0 ? 'urgent' : ''} ${isFinished ? 'finished-text' : ''}`}>
            {timeLeft > 0 ? `${timeLeft}s` : "Time's up!"}
          </div>
          
          <div className="timer-inputs">
            <label htmlFor="timerInput" className="dimension-label">Set Seconds:</label>
            <input 
              id="timerInput"
              type="number" 
              value={initialTime} 
              onChange={handleSetTime}
              disabled={isActive}
              className="timer-input"
              min="1"
              max="3600"
            />
          </div>

          <div className="card-actions">
            <button 
              className={`btn-primary ${isActive ? 'btn-danger' : ''}`}
              onClick={toggleTimer} 
              disabled={timeLeft === 0 && !isFinished}
            >
              {isActive ? 'Pause' : isFinished ? 'Restart' : 'Start'}
            </button>
            <button className="btn-secondary" onClick={resetTimer}>
              Reset
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CountdownTimerEffect;
