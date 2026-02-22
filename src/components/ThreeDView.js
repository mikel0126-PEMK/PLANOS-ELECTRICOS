
import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Box, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

// Función para convertir los objetos 2D en elementos 3D
const get3DObjects = (fabricObjects) => {
  const objects = [];
  const scale = 0.05; // Escala para ajustar el tamaño en la escena 3D

  fabricObjects.forEach((obj) => {
    if (obj.isWireGroup) {
      // Convierte los cables en cilindros 3D
      const tube = obj.getObjects('line')[0];
      const start = new THREE.Vector3(tube.x1 * scale, 0, tube.y1 * scale);
      const end = new THREE.Vector3(tube.x2 * scale, 0, tube.y2 * scale);
      const length = start.distanceTo(end);

      objects.push(
        <Cylinder args={[obj.wireSection * 0.1, obj.wireSection * 0.1, length, 8]} position={[(start.x + end.x) / 2, 0, (start.z + end.z) / 2]}>
          <meshStandardMaterial color={obj.wireColor} />
        </Cylinder>
      );
    } else if (obj.name === 'circuitBox') {
      // Convierte los cuadros de circuitos en cubos 3D
      const height = (obj.height || 120) * scale;
      objects.push(
        <Box args={[obj.width * scale, height, 5]} position={[obj.left * scale, height / 2, obj.top * scale]}>
          <meshStandardMaterial color="gray" />
        </Box>
      );
    }
  });

  return objects;
};

const ThreeDView = ({ fabricObjects }) => {
  if (!fabricObjects) return null;

  const threeDObjects = get3DObjects(fabricObjects);

  return (
    <div style={{ width: '100%', height: '100%', background: '#f0f0f0' }}>
      <Canvas camera={{ position: [20, 20, 20], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[30, 30, 30]} angle={0.3} penumbra={1} />
        <pointLight position={[-30, -30, -30]} />
        
        {threeDObjects}
        
        <OrbitControls />
      </Canvas>
    </div>
  );
};

export default ThreeDView;
