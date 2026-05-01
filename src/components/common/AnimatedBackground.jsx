import React from 'react';

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Mesh Gradient Background */}
      <div className="absolute inset-0 bg-bg opacity-50" />
      
      {/* Animated Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-100/30 blur-[100px] animate-orb-float" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-primary-200/20 blur-[120px] animate-orb-float" style={{ animationDelay: '-4s' }} />
      <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-accent-100/10 blur-[80px] animate-orb-float" style={{ animationDelay: '-2s' }} />
      
      {/* Subtle Grid or Pattern if needed */}
      <div className="absolute inset-0 bg-dot-pattern bg-dot-sm opacity-[0.03]" />
    </div>
  );
};

export default AnimatedBackground;
