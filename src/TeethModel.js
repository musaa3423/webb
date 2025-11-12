import React, { useRef, useState, useEffect } from 'react';
import { useGLTF } from '@react-three/drei';
import LoadingScreen from './LoadingScreen';

const TeethModel = ({ selectedTooth, isolatedMode, onToothClick }) => {
  // Load the GLB model
  const { scene, loading } = useGLTF('/models/teeth.glb');
  const groupRef = useRef();
  const [modelLoaded, setModelLoaded] = useState(false);
  
  // Set model loaded state when scene is available
  useEffect(() => {
    if (scene) {
      setModelLoaded(true);
    }
  }, [scene]);
  
  // Clone the scene to manipulate it
  const clonedScene = scene ? scene.clone() : null;
  
  // Process the model to make teeth clickable
  if (clonedScene && modelLoaded) {
    // Traverse through all objects in the scene
    clonedScene.traverse((child) => {
      if (child.isMesh) {
        // Enable shadows
        child.castShadow = true;
        child.receiveShadow = true;
        
        // Assign a name if it doesn't have one
        if (!child.name) {
          // Try to infer tooth name from object properties or assign a default
          child.name = child.userData?.name || `tooth_${Math.floor(Math.random() * 1000)}`;
        }
        
        // Add subtle material properties for better visualization
        if (child.material) {
          child.material.roughness = 0.3;
          child.material.metalness = 0.1;
        }
        
        // Handle visibility based on isolated mode
        if (isolatedMode) {
          // In isolated mode, hide all teeth except the selected one
          child.visible = child.name === selectedTooth;
        } else {
          // In normal mode, show all teeth
          child.visible = true;
        }
      }
    });
  }

  return (
    <>
      {loading || !modelLoaded ? (
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#4facfe" transparent opacity={0} />
        </mesh>
      ) : clonedScene ? (
        <group ref={groupRef}>
          <primitive 
            object={clonedScene} 
            onPointerMissed={() => {
              // Clicking on empty space deselects
              if (isolatedMode) {
                onToothClick(null);
              }
            }}
            onPointerDown={(e) => {
              // Handle click events on the model
              if (e.object && e.object.name) {
                onToothClick(e.object.name);
                // Prevent event bubbling
                e.stopPropagation();
              }
            }}
          />
        </group>
      ) : null}
    </>
  );
};

// Preload the model
useGLTF.preload('/models/teeth.glb');

export default TeethModel;