import { useState } from 'react';
import './App.css';

// Import all animations
import SpinnerAnimation from './animations/SpinnerAnimation';
import PulseAnimation from './animations/PulseAnimation';
import RotateAnimation from './animations/RotateAnimation';
import FadeAnimation from './animations/FadeAnimation';
import BounceAnimation from './animations/BounceAnimation';
import ScaleAnimation from './animations/ScaleAnimation';
import ShimmerAnimation from './animations/ShimmerAnimation';
import GlowAnimation from './animations/GlowAnimation';
import LoadingRevealAnimation from './animations/LoadingRevealAnimation';

const animations = [
  { name: 'Spinner', component: SpinnerAnimation },
  { name: 'Pulse', component: PulseAnimation },
  { name: 'Rotate', component: RotateAnimation },
  { name: 'Fade', component: FadeAnimation },
  { name: 'Bounce', component: BounceAnimation },
  { name: 'Scale', component: ScaleAnimation },
  { name: 'Shimmer', component: ShimmerAnimation },
  { name: 'Glow', component: GlowAnimation },
  { name: 'Loading Reveal', component: LoadingRevealAnimation },
];

function App() {
  const [currentAnimation, setCurrentAnimation] = useState(0);
  const CurrentAnimationComponent = animations[currentAnimation].component;

  const nextAnimation = () => {
    setCurrentAnimation((prev) => (prev + 1) % animations.length);
  };

  const prevAnimation = () => {
    setCurrentAnimation((prev) => (prev - 1 + animations.length) % animations.length);
  };

  return (
    <div className="app">
      <CurrentAnimationComponent />
      <div className="controls">
        <button onClick={prevAnimation} className="nav-btn">← Previous</button>
        <span className="animation-name">{animations[currentAnimation].name}</span>
        <button onClick={nextAnimation} className="nav-btn">Next →</button>
      </div>
    </div>
  );
}

export default App;
