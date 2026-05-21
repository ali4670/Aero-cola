import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const COUNT = 40;

export const FallingIngredients = () => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < COUNT; i++) {
      const t = Math.random() * 100;
      const factor = 20 + Math.random() * 100;
      const speed = 0.01 + Math.random() / 200;
      const xFactor = -5 + Math.random() * 10;
      const yFactor = -5 + Math.random() * 10;
      const zFactor = -5 + Math.random() * 10;
      temp.push({ t, factor, speed, xFactor, yFactor, zFactor });
    }
    return temp;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((_state) => {
    if (!meshRef.current) return;
    
    particles.forEach((particle, i) => {
      const { factor, speed } = particle;
      const t = particle.t += speed / 2;
      const s = Math.cos(t);
      
      dummy.position.set(
        (particle.xFactor) + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
        (particle.yFactor) + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
        (particle.zFactor) + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
      );
      
      dummy.rotation.set(s * 5, s * 5, s * 5);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      meshRef.current?.setMatrixAt(i, dummy.matrix);
    });

    if (meshRef.current) {
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]}>
      <boxGeometry args={[0.2, 0.2, 0.2]} />
      <meshStandardMaterial color="#ffffff" metalness={0.5} roughness={0.1} transparent opacity={0.4} />
    </instancedMesh>
  );
};
