import React from 'react';
import './App.css';

const LoadingScreen = () => {
  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="loading-spinner">
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
        </div>
        <h2>Loading 3D Teeth Model</h2>
        <p>Please wait while we prepare the dental visualization</p>
      </div>
    </div>
  );
};

export default LoadingScreen;