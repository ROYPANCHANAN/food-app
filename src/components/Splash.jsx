import React, { useState, useEffect } from 'react';
import { Container, Spinner } from 'react-bootstrap';

const Splash = ({ onFinish }) => {
  const [fadeOut, setFadeOut] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(onFinish, 600);
    }, 2800);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [onFinish]);

  return (
    <div
      className={`d-flex align-items-center justify-content-center min-vh-100 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
        transition: 'opacity 0.6s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated food particles */}
      <div className="position-absolute w-100 h-100" style={{ pointerEvents: 'none' }}>
        {['🍕', '🍔', '🍛', '🥟', '🍦', '🥗', '🍣', '🌮'].map((emoji, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              fontSize: `${1.5 + Math.random() * 2}rem`,
              top: `${10 + Math.random() * 80}%`,
              left: `${5 + Math.random() * 90}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
              opacity: 0.6,
            }}
          >
            {emoji}
          </div>
        ))}
      </div>

      <Container className="text-center position-relative" style={{ zIndex: 2 }}>
        {/* Logo */}
        <div
          className="d-inline-flex align-items-center justify-content-center rounded-4 mb-4"
          style={{
            width: 120,
            height: 120,
            background: 'linear-gradient(135deg, #f97316, #ef4444)',
            boxShadow: '0 0 60px rgba(249, 115, 22, 0.3)',
            animation: 'pulse 2s infinite',
          }}
        >
          <span style={{ fontSize: '3.5rem' }}>🍽️</span>
        </div>

        <h1
          className="fw-bold mb-2"
          style={{
            fontSize: '2.8rem',
            background: 'linear-gradient(135deg, #f97316, #ef4444)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '1px',
          }}
        >
          FoodieAI
        </h1>

        <p className="text-white-50 fs-5 mb-4" style={{ letterSpacing: '2px' }}>
          Premium AI Food Delivery
        </p>

        {/* Animated food emoji */}
        <div
          style={{
            fontSize: '3rem',
            animation: 'float 2s ease-in-out infinite',
            marginBottom: '2rem',
          }}
        >
          🚀
        </div>

        {/* Loading spinner */}
        <div className="mb-3">
          <Spinner
            animation="border"
            style={{
              width: '3rem',
              height: '3rem',
              color: '#f97316',
            }}
          />
        </div>

        {/* Progress bar */}
        <div
          className="mx-auto rounded-pill overflow-hidden"
          style={{
            width: '200px',
            height: '4px',
            background: 'rgba(255,255,255,0.1)',
          }}
        >
          <div
            className="h-100 rounded-pill"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #f97316, #ef4444)',
              transition: 'width 0.1s ease',
            }}
          />
        </div>

        <p className="text-white-50 mt-3 small">
          <span className="opacity-75">Loading</span>
          <span className="ms-1" style={{ animation: 'typing 1.4s infinite' }}>.</span>
          <span className="ms-1" style={{ animation: 'typing 1.4s infinite 0.2s' }}>.</span>
          <span className="ms-1" style={{ animation: 'typing 1.4s infinite 0.4s' }}>.</span>
        </p>

        <p className="text-white-50 small mt-4" style={{ opacity: 0.4 }}>
          Delicious food, powered by AI
        </p>
      </Container>
    </div>
  );
};

export default Splash;
