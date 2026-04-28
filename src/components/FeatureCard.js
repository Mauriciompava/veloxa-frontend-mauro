import React, { useState } from 'react';

const FeatureCard = ({ icon: Icon, title, description, gradient = 'from-blue-500' }) => {
  const [isHovered, setIsHovered] = useState(false);

  const gradientColors = {
    'from-blue-500': '#0066FF',
    'from-cyan-500': '#00D4FF',
    'from-purple-500': '#9333EA',
    'from-orange-500': '#FF8C00'
  };

  return (
    <div 
      className="feature-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        className={`feature-icon ${isHovered ? 'hover' : ''}`}
        style={{
          background: `linear-gradient(135deg, ${gradientColors[gradient]}, ${gradientColors[gradient]}dd)`,
        }}
      >
        <Icon size={50} />
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-text">{description}</p>
      <div className="feature-arrow">
        <span>→</span>
      </div>
    </div>
  );
};

export default FeatureCard;
