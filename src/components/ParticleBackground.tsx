import { useRef, useMemo, Component, ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  
  const particlesCount = 3000;
  const positions = useMemo(() => {
    const positions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.getElapsedTime() * 0.05;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.075;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00d9ff"
        size={0.15}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
}

// Check WebGL support synchronously
const checkWebGLSupport = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return false;
    return true;
  } catch (e) {
    return false;
  }
};

// Error boundary to catch WebGL errors
class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    if (error.message.includes('WebGL')) {
      console.warn('WebGL not available, using fallback background');
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const FallbackBackground = () => (
  <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-primary/10 animate-gradient" />
);

export const ParticleBackground = () => {
  const hasWebGL = checkWebGLSupport();

  return (
    <div className="fixed inset-0 -z-10">
      {hasWebGL ? (
        <WebGLErrorBoundary fallback={<FallbackBackground />}>
          <Canvas 
            camera={{ position: [0, 0, 20], fov: 75 }}
            gl={{ 
              antialias: true,
              alpha: true,
              failIfMajorPerformanceCaveat: false 
            }}
          >
            <ParticleField />
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        <FallbackBackground />
      )}
      <div className="absolute inset-0 bg-gradient-dark opacity-60" />
    </div>
  );
};
