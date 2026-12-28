import React, { memo, useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (event) => setReduced(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

const GimbalRing = memo(function GimbalRing({
  radius,
  tube,
  rotation,
  speed,
  color,
  metalness = 0.88,
  roughness = 0.24,
  nodes = 0,
  reduced,
  isCompact,
}) {
  const ref = useRef();

  const nodePositions = useMemo(() => {
    if (!nodes) return [];
    return Array.from({ length: nodes }, (_, i) => {
      const angle = (i / nodes) * Math.PI * 2;
      return [Math.cos(angle) * radius, Math.sin(angle) * radius, 0];
    });
  }, [nodes, radius]);

  useFrame((_, delta) => {
    if (!ref.current || reduced) return;
    const dt = Math.min(delta, 0.05);
    ref.current.rotation.z += dt * speed.z;
    ref.current.rotation.x += dt * speed.x;
  });

  const radialSegments = isCompact ? 14 : 22;
  const tubularSegments = isCompact ? 76 : 132;

  return (
    <group ref={ref} rotation={rotation}>
      <mesh>
        <torusGeometry args={[radius, tube, radialSegments, tubularSegments]} />
        <meshStandardMaterial
          color={color}
          metalness={metalness}
          roughness={roughness}
          envMapIntensity={1.45}
        />
      </mesh>
      {nodePositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <octahedronGeometry args={[idx % 2 === 0 ? 0.068 : 0.044, 0]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? '#f3efe6' : '#c8b489'}
            emissive="#c8b489"
            emissiveIntensity={idx % 2 === 0 ? 0.42 : 0.22}
            metalness={0.9}
            roughness={0.18}
          />
        </mesh>
      ))}
    </group>
  );
});

const DialTicks = memo(function DialTicks({ radius = 2.66, count = 48 }) {
  const meshRef = useRef();

  useEffect(() => {
    if (!meshRef.current) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2;
      const major = i % 6 === 0;
      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      dummy.rotation.set(0, 0, angle);
      dummy.scale.set(major ? 0.115 : 0.056, major ? 0.013 : 0.008, major ? 0.013 : 0.008);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
      color.set(major ? '#dfd0ad' : '#7f997a');
      meshRef.current.setColorAt(i, color);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  }, [count, radius]);

  return (
    <group rotation={[Math.PI * 0.44, -0.18, 0.12]}>
      <instancedMesh ref={meshRef} args={[null, null, count]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          metalness={0.85}
          roughness={0.28}
          transparent
          opacity={0.78}
        />
      </instancedMesh>
    </group>
  );
});

const ASTROLABE_OUTER_RADIUS = 2.78;

function LinguisticAstrolabe({ reduced, scrollProgressRef, isCompact }) {
  const assemblyRef = useRef();
  const coreRef = useRef();
  const nucleusMatRef = useRef();
  const { size, viewport, pointer } = useThree();
  const isTablet = size.width >= 720 && size.width < 1024;

  const coreGeometry = useMemo(() => new THREE.IcosahedronGeometry(0.92, 0), []);
  const coreEdges = useMemo(() => new THREE.EdgesGeometry(coreGeometry), [coreGeometry]);

  useEffect(() => {
    return () => {
      coreGeometry.dispose();
      coreEdges.dispose();
    };
  }, [coreGeometry, coreEdges]);

  // Exact frustum-aware framing guarantees zero orbital ring clipping on every aspect ratio
  let targetX;
  let targetY;
  let targetScale;

  if (size.width < 720) {
    // Mobile: gracefully upper-right behind soft scrim, completely inside frame
    targetScale = Math.min(0.6, (viewport.width * 0.41) / ASTROLABE_OUTER_RADIUS);
    targetX = viewport.width * 0.1;
    targetY = viewport.height * 0.21;
  } else if (isTablet) {
    // Tablet: balanced right-upper presence with clear margins
    targetScale = Math.min(0.72, (viewport.height * 0.34) / ASTROLABE_OUTER_RADIUS);
    targetX = viewport.width * 0.2;
    targetY = viewport.height * 0.08;
  } else {
    // Desktop: museum-grade framing in the right column with generous top, bottom, and right air
    const maxScaleH = (viewport.height * 0.36) / ASTROLABE_OUTER_RADIUS;
    const maxScaleW = (viewport.width * 0.21) / ASTROLABE_OUTER_RADIUS;
    targetScale = Math.min(0.82, maxScaleH, maxScaleW);
    targetX = viewport.width * 0.245;
    targetY = 0.02;
  }

  useFrame((state, delta) => {
    if (!assemblyRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const scrollP = scrollProgressRef.current || 0;

    // Smooth, natural pointer parallax (reduced on touch/mobile)
    const parallaxFactor = reduced || isCompact ? 0 : 1;
    const px = pointer.x * 0.24 * parallaxFactor;
    const py = pointer.y * 0.16 * parallaxFactor;

    const damp = 1 - Math.exp(-dt * 4.2);

    assemblyRef.current.position.x = THREE.MathUtils.lerp(
      assemblyRef.current.position.x,
      targetX + px * 0.36,
      damp
    );
    assemblyRef.current.position.y = THREE.MathUtils.lerp(
      assemblyRef.current.position.y,
      targetY + py * 0.22 + scrollP * 0.85,
      damp
    );

    const scaleVal = targetScale * (1 - scrollP * 0.18);
    assemblyRef.current.scale.setScalar(
      THREE.MathUtils.lerp(assemblyRef.current.scale.x, scaleVal, damp)
    );

    assemblyRef.current.rotation.y = THREE.MathUtils.lerp(
      assemblyRef.current.rotation.y,
      px * 0.48 + (reduced ? 0.25 : t * 0.075) + scrollP * 1.1,
      damp * 0.78
    );
    assemblyRef.current.rotation.x = THREE.MathUtils.lerp(
      assemblyRef.current.rotation.x,
      -py * 0.28 + scrollP * 0.34,
      damp * 0.78
    );

    if (coreRef.current && !reduced) {
      coreRef.current.rotation.y -= dt * 0.12;
      coreRef.current.rotation.x += dt * 0.06;
    }

    if (nucleusMatRef.current && !reduced) {
      nucleusMatRef.current.emissiveIntensity = 1.08 + Math.sin(t * 1.15) * 0.22;
    }
  });

  return (
    <group ref={assemblyRef} position={[targetX, targetY, 0]} scale={targetScale}>
      <Float
        speed={reduced ? 0 : 0.95}
        rotationIntensity={reduced ? 0 : 0.08}
        floatIntensity={reduced ? 0 : 0.2}
      >
        {/* Faceted Obsidian-Emerald Monolith Core */}
        <group ref={coreRef}>
          <mesh geometry={coreGeometry}>
            <meshPhysicalMaterial
              color="#0a2419"
              metalness={0.3}
              roughness={0.3}
              clearcoat={0.82}
              clearcoatRoughness={0.2}
              reflectivity={0.78}
              envMapIntensity={1.3}
            />
          </mesh>

          {/* Architectural Champagne Edge Cage */}
          <lineSegments geometry={coreEdges}>
            <lineBasicMaterial color="#c8b489" transparent opacity={0.62} />
          </lineSegments>

          {/* Inner Illuminated Breathing Nucleus */}
          <mesh>
            <octahedronGeometry args={[0.38, 0]} />
            <meshStandardMaterial
              ref={nucleusMatRef}
              color="#e6d7b5"
              emissive="#c8b489"
              emissiveIntensity={1.15}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
        </group>

        {/* Orbital Gimbal Ring 1 — Afaan Oromo (Primary Champagne Brass) */}
        <GimbalRing
          radius={1.64}
          tube={0.022}
          rotation={[1.15, 0.25, 0.3]}
          speed={{ x: 0.055, z: 0.145 }}
          color="#c8b489"
          roughness={0.22}
          nodes={4}
          reduced={reduced}
          isCompact={isCompact}
        />

        {/* Orbital Gimbal Ring 2 — Amharic (Brushed Botanical Sage) */}
        <GimbalRing
          radius={2.04}
          tube={0.015}
          rotation={[-0.78, 0.58, -0.25]}
          speed={{ x: -0.045, z: -0.11 }}
          color="#a5bd9b"
          metalness={0.78}
          roughness={0.28}
          nodes={3}
          reduced={reduced}
          isCompact={isCompact}
        />

        {/* Orbital Gimbal Ring 3 — English (Slender Satin Ivory-Gold) */}
        <GimbalRing
          radius={2.4}
          tube={0.011}
          rotation={[0.35, -0.92, 0.4]}
          speed={{ x: 0.032, z: 0.085 }}
          color="#dfd0ad"
          metalness={0.9}
          roughness={0.2}
          nodes={5}
          reduced={reduced}
          isCompact={isCompact}
        />

        {/* Instanced Precision Measurement Dial Ticks (1 draw call) */}
        <DialTicks radius={2.66} count={isCompact ? 32 : 48} />

        {/* Subtle Inner Equatorial Halo */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.32, 0.006, 12, isCompact ? 64 : 100]} />
          <meshStandardMaterial
            color="#a5bd9b"
            metalness={0.82}
            roughness={0.28}
            transparent
            opacity={0.52}
          />
        </mesh>
      </Float>

      {/* Restrained Atmospheric Champagne Motes */}
      {!reduced && (
        <Sparkles
          count={isCompact ? 16 : 36}
          scale={[6.2, 5.2, 4.2]}
          size={isCompact ? 1.2 : 1.5}
          speed={0.18}
          opacity={0.3}
          color="#dfd0ad"
        />
      )}
    </group>
  );
}

const HeroScene = memo(function HeroScene({ scrollProgressRef, inView = true }) {
  const reduced = usePrefersReducedMotion();
  const [webglReady, setWebglReady] = useState(true);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 720 : false
  );

  useEffect(() => {
    setWebglReady(detectWebGL());
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 719px)');
    setIsCompact(mq.matches);
    const handler = (event) => setIsCompact(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  if (!webglReady) {
    return (
      <div className="hero__fallback" aria-hidden="true">
        <div className="hero__fallback-ring" />
      </div>
    );
  }

  return (
    <Canvas
      frameloop={inView ? 'always' : 'never'}
      dpr={isCompact ? [1, 1.35] : [1, 1.75]}
      camera={{ position: [0, 0, 8.4], fov: 38 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: isCompact ? 'default' : 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement;
        canvas.addEventListener(
          'webglcontextlost',
          (event) => {
            event.preventDefault();
            setWebglReady(false);
          },
          false
        );
      }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.28} color="#d6dfd2" />
      <directionalLight position={[6, 5, 6]} intensity={2.35} color="#f5e6c8" />
      <directionalLight position={[-6, -3, 4]} intensity={1.15} color="#8fb398" />
      <directionalLight position={[0, -5, -4]} intensity={0.55} color="#c8b489" />
      <pointLight position={[2.2, 0.2, 2.0]} intensity={1.65} distance={7.5} color="#c8b489" />

      {/* Procedural studio lightformers — zero external network requests */}
      <Environment resolution={isCompact ? 128 : 256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#f7ebd2"
          position={[8, 4, 6]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[6, 8, 1]}
        />
        <Lightformer
          form="ring"
          intensity={1.55}
          color="#a5bd9b"
          position={[-6, 3, -4]}
          rotation={[0, Math.PI / 3, 0]}
          scale={8}
        />
        <Lightformer
          form="rect"
          intensity={1.25}
          color="#2c5945"
          position={[0, -6, 2]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[14, 14, 1]}
        />
        <Lightformer
          form="circle"
          intensity={2.1}
          color="#dfd0ad"
          position={[0, 7, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={4}
        />
      </Environment>

      <LinguisticAstrolabe
        reduced={reduced}
        scrollProgressRef={scrollProgressRef}
        isCompact={isCompact}
      />
    </Canvas>
  );
});

export default HeroScene;
