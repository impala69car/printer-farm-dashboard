import React, { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Text, Stats, Loader } from '@react-three/drei';
import * as THREE from 'three';
import { GCodeLoader } from 'three-stdlib'; // Для загрузки G-code

// Компонент для загрузки и отображения G-code модели
function GCodeModel({ url, layerIndex, totalLayers }) {
  const [model, setModel] = useState(null);
  const meshRef = useRef();

  // Загрузка модели
  React.useEffect(() => {
    const loader = new GCodeLoader();
    loader.load(url, (geometry) => {
      const material = new THREE.MeshPhongMaterial({
        color: 0x00aaff,
        specular: 0x111111,
        shininess: 30,
        side: THREE.DoubleSide
      });
      
      const mesh = new THREE.Mesh(geometry, material);
      geometry.computeBoundingBox();
      
      // Центрирование модели
      const center = new THREE.Vector3();
      geometry.boundingBox.getCenter(center);
      geometry.translate(-center.x, -center.y, -center.z);
      
      setModel(mesh);
    });
  }, [url]);

  // Визуализация текущего слоя печати
  useFrame(() => {
    if (meshRef.current && totalLayers > 0) {
      // Простая анимация прогресса печати
      const progress = layerIndex / totalLayers;
      meshRef.current.position.y = -progress * 10; // Adjust based on your model scale
    }
  });

  if (!model) return null;

  return (
    <primitive 
      ref={meshRef}
      object={model}
      scale={[0.1, 0.1, 0.1]} // Масштабирование под нужный размер
    />
  );
}

// Компонент для отображения станины принтера
function PrintBed() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
      <boxGeometry args={[20, 20, 0.2]} />
      <meshStandardMaterial color="#666" metalness={0.5} roughness={0.5} />
    </mesh>
  );
}

// Компонент с камерой и управлением
function CameraController() {
  const { camera } = useThree();
  
  React.useEffect(() => {
    camera.position.set(15, 15, 15);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  return <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />;
}

// Основной компонент просмотрщика
export default function GCodeViewer({ 
  gcodeUrl, 
  currentLayer = 0, 
  totalLayers = 100,
  printStatus 
}) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div style={{ width: '100%', height: '500px', position: 'relative' }}>
      <Canvas
        camera={{ position: [15, 15, 15], fov: 45 }}
        shadows
        onCreated={() => setIsLoading(false)}
      >
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        
        <Suspense fallback={null}>
          <CameraController />
          <PrintBed />
          
          {gcodeUrl && (
            <GCodeModel 
              url={gcodeUrl} 
              layerIndex={currentLayer}
              totalLayers={totalLayers}
            />
          )}
          
          {/* Отображение статуса печати в 3D-сцене */}
          <Text
            position={[0, 15, 0]}
            color="white"
            fontSize={2}
            anchorX="center"
            anchorY="middle"
          >
            {printStatus || 'No file loaded'}
          </Text>
        </Suspense>
        
        <Stats />
        <axesHelper args={[10]} />
        <gridHelper args={[20, 20]} />
      </Canvas>
      
      {isLoading && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: 'white'
        }}>
          Loading model...
        </div>
      )}
      
      {/* Панель управления просмотром */}
      <div style={{
        position: 'absolute',
        bottom: '10px',
        left: '10px',
        background: 'rgba(0,0,0,0.7)',
        padding: '10px',
        borderRadius: '5px',
        color: 'white'
      }}>
        <div>Layer: {currentLayer}/{totalLayers}</div>
        <div>Progress: {Math.round((currentLayer / totalLayers) * 100)}%</div>
      </div>
    </div>
  );
}

GCodeViewer.defaultProps = {
  gcodeUrl: null,
  currentLayer: 0,
  totalLayers: 100,
  printStatus: 'Ready'
};