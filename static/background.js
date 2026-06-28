import React, { useRef, useMemo, useEffect } from 'https://esm.sh/react';
import { createRoot } from 'https://esm.sh/react-dom/client';
import { Canvas, useFrame, extend } from 'https://esm.sh/@react-three/fiber';
import { OrbitControls, Effects } from 'https://esm.sh/@react-three/drei';
import { UnrealBloomPass } from 'https://esm.sh/three-stdlib';
import * as THREE from 'https://esm.sh/three';

extend({ UnrealBloomPass });

const ParticleSwarm = () => {
  const meshRef = useRef();
  const count = 15000;
  const speedMult = 1;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const target = useMemo(() => new THREE.Vector3(), []);
  const pColor = useMemo(() => new THREE.Color(), []);
  const color = pColor; 
  
  const positions = useMemo(() => {
     const pos = [];
     for(let i=0; i<count; i++) pos.push(new THREE.Vector3((Math.random()-0.5)*100, (Math.random()-0.5)*100, (Math.random()-0.5)*100));
     return pos;
  }, []);

  const material = useMemo(() => new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 }), []);
  const geometry = useMemo(() => new THREE.TetrahedronGeometry(0.12), []);

  // UI Simulation for the provided prompt logic
  const PARAMS = useMemo(() => ({"scale":82,"warp":1.15,"pulse":0.85,"flux":0.4}), []);
  const addControl = (id, l, min, max, val) => {
      return PARAMS[id] !== undefined ? PARAMS[id] : val;
  };
  const setInfo = () => {};
  const annotate = () => {};

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime() * speedMult;

    for (let i = 0; i < count; i++) {
        // --- START OF GENERATED SHADER LOGIC ---
        const scale = addControl("scale", "Lattice Scale", 40, 120, 82);
        const warp = addControl("warp", "Field Distortion", 0, 4, 1.15);
        const pulseSpeed = addControl("pulse", "Encryption Pulse", 0.2, 5, 0.85);
        const flux = addControl("flux", "Data Flow", 0, 1, 0.4);

        const n = i / Math.max(count, 1);
        const goldenRatio = 2.399963229728653;
        const angle = i * goldenRatio + time * 0.2;

        const ring = Math.floor(n * 12.0) / 12.0;
        const sector = (n * 34.0) % 1.0;

        const wave = Math.sin(time * pulseSpeed + n * 45.0) * 0.5 + 0.5;
        const expansion = 1.0 + Math.pow(wave, 4.0) * 0.25;

        const radius = scale * Math.sqrt(n) * expansion;
        const verticalOffset = Math.cos(n * 22.0 + time * 1.5) * scale * 0.15 * warp;

        const x = Math.cos(angle) * radius;
        const y = verticalOffset + Math.sin(time * 0.5 + n * 18.0) * scale * 0.1;
        const z = Math.sin(angle) * radius;

        target.set(x, y, z);

        const coreDistance = Math.sqrt(x * x + y * y + z * z) / scale;
        const energy = Math.pow(1.0 - Math.min(coreDistance, 1.0), 2.0) * (0.6 + 0.4 * wave);
        const spark = Math.pow(Math.sin(i * 0.13 + time * 8.0) * 0.5 + 0.5, 20.0) * flux;

        const hue = 0.55 - energy * 0.1 + spark * 0.15;
        const saturation = 0.8 + energy * 0.2;
        const lightness = 0.3 + energy * 0.4 + spark * 0.3;

        color.setHSL(hue, Math.min(saturation, 1.0), Math.min(lightness, 0.85));

        if (i === 0) {
            setInfo("Neural Aegis Lattice", "A high-fidelity quantum defense grid visualizing real-time packet filtering and encryption pulses.");
            annotate("singularity", new THREE.Vector3(0, 0, 0), "Core Intelligence");
        }
        // --- END OF GENERATED SHADER LOGIC ---

        positions[i].lerp(target, 0.05);
        dummy.position.copy(positions[i]);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
        meshRef.current.setColorAt(i, pColor);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[geometry, material, count]} />
  );
};

const App = () => {
  return (
    <div style={{ width: '100vw', height: '100vh', background: 'transparent' }}>
      <Canvas camera={{ position: [0, 0, 160], fov: 60 }} alpha={true}>
        <fog attach="fog" args={['#f0f2f5', 50, 350]} />
        <ambientLight intensity={0.5} />
        <ParticleSwarm />
        <OrbitControls autoRotate={true} enableZoom={false} enablePan={false} autoRotateSpeed={0.4} />
        <Effects disableGamma>
            <unrealBloomPass threshold={0.4} strength={1.4} radius={0.8} />
        </Effects>
      </Canvas>
    </div>
  );
}

const container = document.getElementById('canvas-container');
const root = createRoot(container);
root.render(<App />);
