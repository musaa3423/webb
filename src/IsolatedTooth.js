import React, { useRef } from 'react';
import { useGLTF, OrbitControls, Center, Bounds } from '@react-three/drei';

const IsolatedTooth = ({ toothName }) => {
  // Load the same GLB model
  const { scene } = useGLTF('/models/teeth.glb');
  const groupRef = useRef();
  
  // Clone and process the scene to show only the selected tooth
  const isolatedScene = scene ? scene.clone() : null;
  
  if (isolatedScene) {
    isolatedScene.traverse((child) => {
      if (child.isMesh) {
        // Add better materials for isolated view
        if (child.material) {
          child.material.roughness = 0.2;
          child.material.metalness = 0.05;
          child.material.emissive = { r: 0.1, g: 0.1, b: 0.1 };
        }
        
        // Hide all teeth except the selected one
        child.visible = child.name === toothName;
        
        // Position the selected tooth at the center
        if (child.name === toothName) {
          child.position.set(0, 0, 0);
        }
      }
    });
  }

  return (
    <>
      <Bounds fit clip observe margin={1.5}>
        <Center>
          {isolatedScene && (
            <primitive object={isolatedScene} ref={groupRef} />
          )}
        </Center>
      </Bounds>
      
      {/* Enhanced lighting for isolated view */}
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 10, 10]} intensity={1.2} />
      <pointLight position={[-10, -10, -10]} intensity={0.8} color="#3498db" />
      <spotLight
        position={[0, 15, 0]}
        angle={0.3}
        penumbra={1}
        intensity={1.5}
        castShadow
      />
      
      <OrbitControls 
        enableZoom={true}
        enablePan={true}
        enableRotate={true}
        autoRotate={false}
        makeDefault
        rotateSpeed={0.5}
        zoomSpeed={0.8}
      />
    </>
  );
};

export default IsolatedTooth;