import { useRef, useLayoutEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { Environment, Float, ContactShadows } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SodaCan } from './SodaCan';
import { FallingIngredients } from './FallingIngredients';

gsap.registerPlugin(ScrollTrigger);

export const Experience = () => {
  const canRef = useRef<any>(null);
  const { viewport } = useThree();

  useLayoutEffect(() => {
    if (!canRef.current) return;

    const trigger = document.querySelector(".hero-trigger");
    if (!trigger) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: trigger,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
      }
    });

    // Initial state: Falling from top
    gsap.set(canRef.current.position, { y: 10, x: 0, z: 0 });
    gsap.set(canRef.current.rotation, { x: -Math.PI / 4, y: Math.PI / 4 });

    tl.to(canRef.current.position, {
      y: 0,
      duration: 1,
      ease: "power2.out"
    })
    .to(canRef.current.rotation, {
      y: Math.PI * 2,
      duration: 1,
    }, 0)
    .to(canRef.current.position, {
      x: viewport.width * 0.25,
      y: -viewport.height * 0.2,
      duration: 1,
    })
    .to(canRef.current.rotation, {
      z: Math.PI / 6,
      duration: 1,
    }, "-=1");

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [viewport]);

  return (
    <>
      <Environment preset="city" />
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
      
      <group ref={canRef}>
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <SodaCan scale={1.5} />
        </Float>
      </group>

      <group position={[0, -2, 0]}>
        <FallingIngredients />
      </group>

      <ContactShadows 
        position={[0, -3.5, 0]} 
        opacity={0.4} 
        scale={10} 
        blur={2} 
        far={4.5} 
      />
    </>
  );
};
