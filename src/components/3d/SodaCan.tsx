import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useSpring, animated } from '@react-spring/three';
import * as THREE from 'three';
import { useStore, type Flavor } from '../../context/StoreContext';

const FLAVOR_COLORS: Record<Flavor, string> = {
  Original: '#007AFF',
  Cherry: '#FF3B30',
  Lime: '#34C759',
  Vanilla: '#F5F5F7',
};

export const SodaCan = ({ scale = 1, ...props }: any) => {
  const meshRef = useRef<THREE.Group>(null);
  const { currentFlavor } = useStore();

  const { color } = useSpring({
    color: FLAVOR_COLORS[currentFlavor],
    config: { mass: 1, tension: 120, friction: 14 }
  });

  // Hover Physics
  const [spring, api] = useSpring(() => ({
    rotation: [0, 0, 0],
    position: [0, 0, 0],
    config: { mass: 2, tension: 150, friction: 20 }
  }));

  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Subtle float
    meshRef.current.position.y += Math.sin(state.clock.elapsedTime) * 0.001;
    
    // Mouse reaction
    const { x, y } = state.mouse;
    api.start({
      rotation: [y * 0.2, x * 0.2, 0],
      position: [x * 0.1, y * 0.1, 0]
    });
  });

  return (
    <animated.group 
      ref={meshRef} 
      {...props} 
      scale={scale} 
      rotation={spring.rotation as any}
      position={spring.position as any}
    >
      {/* Can Body */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1, 1, 3, 32]} />
        <animated.meshStandardMaterial 
          color={color} 
          metalness={0.9} 
          roughness={0.1} 
        />
      </mesh>
      
      {/* Top Cap */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[1.05, 1, 0.2, 32]} />
        <meshStandardMaterial color="#8e8e93" metalness={1} roughness={0.1} />
      </mesh>

      {/* Bottom Cap */}
      <mesh position={[0, -1.5, 0]} castShadow>
        <cylinderGeometry args={[1, 1.05, 0.2, 32]} />
        <meshStandardMaterial color="#8e8e93" metalness={1} roughness={0.1} />
      </mesh>

      {/* Label/Logo Placeholder */}
      <mesh position={[0, 0, 1.01]}>
        <planeGeometry args={[1.5, 2]} />
        <meshStandardMaterial 
          transparent 
          opacity={0.8} 
          emissive="white" 
          emissiveIntensity={0.2}
          color="white"
        />
      </mesh>
    </animated.group>
  );
};
