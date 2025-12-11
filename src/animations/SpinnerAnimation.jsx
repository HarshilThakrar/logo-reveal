import './AnimationStyles.css';

const SpinnerAnimation = () => {
  return (
    <div className="animation-container">
      <div className="spinner-wrapper">
        <img src="/unified-logo.png" alt="Logo" className="logo spinner-logo" />
        <div className="spinner-ring"></div>
      </div>
    </div>
  );
};

export default SpinnerAnimation;



