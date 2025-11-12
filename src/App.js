import React, { useState, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stars } from '@react-three/drei';
import TeethModel from './TeethModel';
import IsolatedTooth from './IsolatedTooth';
import LoadingScreen from './LoadingScreen';
import './App.css';

function App() {
  const [selectedTooth, setSelectedTooth] = useState(null);
  const [isolatedMode, setIsolatedMode] = useState(false);
  const controlsRef = useRef();

  const handleToothClick = (toothName) => {
    if (toothName === null) {
      // Clicked on empty space, exit isolated mode
      setSelectedTooth(null);
      setIsolatedMode(false);
    } else if (selectedTooth === toothName) {
      // If clicking the same tooth again, exit isolated mode
      setSelectedTooth(null);
      setIsolatedMode(false);
    } else {
      // Enter isolated mode for the selected tooth
      setSelectedTooth(toothName);
      setIsolatedMode(true);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🦷 3D Teeth Model Viewer</h1>
        <p>Professional Dental Visualization Platform</p>
      </header>
      
      <main className="viewer-container">
        <Canvas className="canvas-container" gl={{ alpha: false }} dpr={[1, 2]}>
          <Suspense fallback={null}>
            <color attach="background" args={['#f8f9fa']} />
            <PerspectiveCamera makeDefault position={[0, 0, 5]} />
            <ambientLight intensity={0.7} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <spotLight
              position={[0, 10, 0]}
              angle={0.3}
              penumbra={1}
              intensity={1}
              castShadow
            />
            
            {!isolatedMode && (
              <Stars radius={100} depth={50} count={5000} factor={4} />
            )}
            
            {isolatedMode ? (
              <>
                <IsolatedTooth toothName={selectedTooth} />
              </>
            ) : (
              <>
                <OrbitControls 
                  ref={controlsRef}
                  enableZoom={true}
                  enablePan={true}
                  enableRotate={true}
                  autoRotate={!selectedTooth}
                  autoRotateSpeed={0.5}
                />
                <TeethModel 
                  selectedTooth={selectedTooth}
                  isolatedMode={isolatedMode}
                  onToothClick={handleToothClick}
                />
              </>
            )}
          </Suspense>
        </Canvas>
        
        {isolatedMode && (
          <div className="isolated-mode-info">
            <p>You are viewing <strong>{selectedTooth}</strong> in isolation mode</p>
            <button onClick={() => {
              setSelectedTooth(null);
              setIsolatedMode(false);
            }}>
              ← Return to Full View
            </button>
          </div>
        )}
      </main>
      
      <footer className="app-footer">
        <p>Drag to rotate • Scroll to zoom • Right-click to pan | Click any tooth to isolate</p>
      </footer>
    </div>
  );
}

export default App;