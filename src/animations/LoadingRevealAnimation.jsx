import { useState, useEffect } from 'react';
import './AnimationStyles.css';

const LoadingRevealAnimation = () => {
  const [progress, setProgress] = useState(0);
  const [showZoom, setShowZoom] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Ensure it's exactly 100%
          setProgress(100);
          // Wait for progress bar to fully fill and show 100%
          setTimeout(() => {
            setShowZoom(true);
            // After zoom animation, reveal website
            setTimeout(() => {
              setIsComplete(true);
            }, 1500); // Wait for zoom animation to complete
          }, 800); // Give time to see 100% filled
          return 100;
        }
        // Simulate realistic loading with variable speeds
        let increment = 1;
        if (prev < 10) {
          increment = 0.5; // Slow start
        } else if (prev < 50) {
          increment = 1.5; // Medium speed
        } else if (prev < 90) {
          increment = 2; // Faster
        } else if (prev < 99) {
          increment = 0.5; // Slow near end
        } else {
          increment = 0.1; // Very slow to reach 100%
        }
        return Math.min(prev + increment, 100);
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  if (isComplete) {
    return (
      <div className="reveal-content">
        <div className="content-fade-in">
          <h1>Welcome!</h1>
          <p>Website loaded successfully</p>
          <div className="content-box">
            <h2>Your Content Here</h2>
            <p>This is where your website content will appear after loading completes.</p>
          </div>
        </div>
      </div>
    );
  }

  if (showZoom) {
    return (
      <div className="zoom-container">
        <img src="/unified-logo.png" alt="Logo" className="logo-zoom" />
      </div>
    );
  }

  return (
    <div className="animation-container loading-reveal-container">
      <div className="shimmer-wrapper">
        <img src="/unified-logo.png" alt="Logo" className="logo shimmer-logo" />
      </div>
      
      <div className="progress-container">
        <div className="progress-bar-wrapper">
          <div 
            className="progress-bar" 
            style={{ width: `${progress}%` }}
          >
            <div className="progress-gradient"></div>
            <div className="progress-glow"></div>
            <div className="progress-ripple"></div>
          </div>
        </div>
        <div className="progress-text">{Math.round(progress)}%</div>
      </div>
    </div>
  );
};

export default LoadingRevealAnimation;

