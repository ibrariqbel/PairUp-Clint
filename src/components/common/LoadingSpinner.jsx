import React from 'react';
import './LoadingSpinner.css';

export const LoadingSpinner = ({ size = 'md', color = 'primary' }) => {
  const sizeClasses = {
    sm: 'spinner-sm',
    md: 'spinner-md',
    lg: 'spinner-lg',
    xl: 'spinner-xl',
  };

  const colorClasses = {
    primary: 'spinner-primary',
    white: 'spinner-white',
    maroon: 'spinner-maroon',
  };

  return (
    <div className="spinner-container">
      <div className={`spinner ${sizeClasses[size]} ${colorClasses[color]}`}>
        <div className="spinner-circle"></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
