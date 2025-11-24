import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls, useFBX } from '@react-three/drei';

const MODEL_URL =
  'https://raw.githubusercontent.com/pmndrs/drei-assets/master/knight/Knight.fbx';

const FloatingModel = () => {
  const ref = useRef();

  try {
    const group = useFBX(MODEL_URL);

    useEffect(() => {
      group.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
    }, [group]);

    useFrame((_, delta) => {
      if (!ref.current) return;
      ref.current.rotation.y += delta * 0.15;
      const t = performance.now() * 0.0003;
      ref.current.position.y = Math.sin(t) * 0.2 - 1.2;
    });

    return (
      <primitive
        ref={ref}
        object={group}
        scale={0.01}
        position={[0, -1.2, 0]}
        rotation={[0, Math.PI / 3, 0]}
      />
    );
  } catch (err) {
    console.warn('Model loading failed, rendering fallback:', err);
    return (
      <mesh position={[0, -1.2, 0]} ref={ref}>
        <boxGeometry args={[0.8, 1.6, 0.8]} />
        <meshStandardMaterial color="#f6d98f" emissive="#d4a574" />
      </mesh>
    );
  }
};

const ModelWrapper = () => {
  return (
    <Suspense
      fallback={
        <mesh position={[0, -1.2, 0]}>
          <boxGeometry args={[0.8, 1.6, 0.8]} />
          <meshStandardMaterial color="#f6d98f" />
        </mesh>
      }
    >
      <FloatingModel />
    </Suspense>
  );
};

const AuroraScene = () => {
  const [renderThree, setRenderThree] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(min-width: 640px)').matches) {
      setRenderThree(true);
    }
  }, []);

  if (!renderThree) {
    return (
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[320px] bg-gradient-to-b from-gold/15 via-transparent to-transparent blur-3xl" />
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 opacity-60">
      <Canvas camera={{ position: [0, 1.5, 4], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.8} />
        <directionalLight
          position={[6, 6, 6]}
          intensity={1.1}
          color="#f6d98f"
        />
        <ModelWrapper />
        <Environment preset="night" />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.8}
        />
      </Canvas>
    </div>
  );
};

export default AuroraScene;


