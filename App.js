import React, { useState } from 'react';
import Confetti from 'react-confetti';

function App() {
  const [count, setCount] = useState(0);
  const [animate, setAnimate] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const updateCount = (newCount, action) => {
    setAnimate(true);
    setCount(newCount);

   
    if (action === 'increment' && newCount > 0 && newCount % 10 === 0) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000); 
    }

    setTimeout(() => setAnimate(false), 150);
  };

  const increment = () => updateCount(count + 1, 'increment');
  const decrement = () => updateCount(count - 1, 'decrement');
  const reset = () => updateCount(0, 'reset');

  const baseButtonStyle = {
    padding: '15px 30px',
    fontSize: '1.2rem',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    color: '#fff',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  };

  const incrementStyle = { ...baseButtonStyle, background: 'linear-gradient(45deg, #28a745, #00c851)' };
  const decrementStyle = { ...baseButtonStyle, background: 'linear-gradient(45deg, #dc3545, #ff4444)' };
  const resetStyle = { ...baseButtonStyle, background: 'linear-gradient(45deg, #6c757d, #8e8e93)' };

  const handleMouseEnter = (e) => {
    e.target.style.transform = 'scale(1.1)';
    e.target.style.boxShadow = '0 8px 20px rgba(0,0,0,0.2)';
  };

  const handleMouseLeave = (e) => {
    e.target.style.transform = 'scale(1)';
    e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
  };

  const getBackground = () => {
    if (count > 0) {
      const intensity = Math.min(count * 5, 100);
      return `linear-gradient(to bottom right, #e0ffe0 ${intensity}%, #d0f0d0)`;
    } else if (count < 0) {
      const intensity = Math.min(Math.abs(count) * 5, 100);
      return `linear-gradient(to bottom right, #ffe0e0 ${intensity}%, #f0d0d0)`;
    } else {
      return 'linear-gradient(to bottom right, #f0f0f0, #d9e6f2)';
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: getBackground(),
        fontFamily: 'Arial, sans-serif',
        transition: 'background 0.5s ease',
        position: 'relative',
      }}
    >
      {/* Confetti */}
      {showConfetti && <Confetti width={window.innerWidth} height={window.innerHeight} />}

      <div
        style={{
          background: '#ffffff',
          padding: '50px 70px',
          borderRadius: '25px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
          textAlign: 'center',
          transition: 'all 0.3s ease',
        }}
      >
        <h1
          style={{
            fontSize: '6rem',
            marginBottom: '40px',
            color: count > 0 ? '#28a745' : count < 0 ? '#dc3545' : '#333',
            transform: animate ? 'scale(1.2)' : 'scale(1)',
            transition: 'color 0.3s ease, transform 0.15s ease',
          }}
        >
          {count}
        </h1>

        <div style={{ display: 'flex', gap: '25px', justifyContent: 'center' }}>
          <button
            style={incrementStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={increment}
          >
            Increment
          </button>
          <button
            style={decrementStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={decrement}
          >
            Decrement
          </button>
          <button
            style={resetStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={reset}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

