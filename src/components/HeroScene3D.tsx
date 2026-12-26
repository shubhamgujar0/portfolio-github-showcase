"use client";

import {
  useRef,
  useMemo,
  useState,
  useEffect,
  Component,
  ReactNode,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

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
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;

  float waveField(vec2 p, float t) {
    float v = 0.0;
    v += sin(p.x * 2.2 + t * 0.4 + cos(p.y * 1.6 - t * 0.25));
    v += cos(p.y * 2.6 - t * 0.3 + sin(p.x * 1.9 + t * 0.22));
    v += sin((p.x + p.y) * 1.7 + t * 0.42) * 0.55;
    return v * 0.33;
  }

  void main() {
    vec2 uv = vUv;
    vec2 centered = uv - 0.5;
    centered.x *= 1.6;

    vec2 m = uMouse * 0.14;
    float t = uTime * 0.45;

    float f1 = waveField(centered + m, t);
    float f2 = waveField(centered * 1.4 - m * 0.6 + vec2(f1 * 0.4), t * 0.75 + 1.5);
    float energy = smoothstep(-0.35, 0.85, f2);

    float ribbon = exp(-abs(f1 - f2 * 0.55) * 7.2);
    float secondaryRibbon = exp(-abs(f2 + 0.25) * 9.5);

    vec3 obsidian = vec3(0.016, 0.022, 0.044);
    vec3 navy = vec3(0.03, 0.06, 0.14);
    vec3 electricBlue = vec3(0.12, 0.38, 0.86);
    vec3 cyanGlow = vec3(0.04, 0.66, 0.82);
    vec3 violetHint = vec3(0.4, 0.2, 0.78);

    vec3 col = mix(obsidian, navy, energy * 0.75);
    col += electricBlue * ribbon * 0.26;
    col += cyanGlow * secondaryRibbon * 0.2;
    col += violetHint * smoothstep(0.35, 0.95, f1) * 0.12;

    // Calmer behind left/center text so all sections stay easy to read
    float vignette = 1.0 - smoothstep(0.4, 1.08, length(centered * 0.7));
    col *= vignette;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function LivingShaderBackdrop() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  useFrame((state) => {
    if (!materialRef.current) return;
    materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    materialRef.current.uniforms.uMouse.value.x = THREE.MathUtils.lerp(
      materialRef.current.uniforms.uMouse.value.x,
      state.pointer.x,
      0.035
    );
    materialRef.current.uniforms.uMouse.value.y = THREE.MathUtils.lerp(
      materialRef.current.uniforms.uMouse.value.y,
      state.pointer.y,
      0.035
    );
  });

  return (
    <mesh position={[0, 0, -10]}>
      <planeGeometry args={[32, 18]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  );
}

function DepthParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const particleGeometry = useMemo(() => {
    const count = 95;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = ((i * 97) % 180) / 10 - 9;
      positions[i * 3 + 1] = ((i * 59) % 100) / 10 - 5;
      positions[i * 3 + 2] = ((i * 41) % 90) / 10 - 6;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.position.x = THREE.MathUtils.lerp(
        pointsRef.current.position.x,
        state.pointer.x * 0.25,
        0.02
      );
      pointsRef.current.position.y = THREE.MathUtils.lerp(
        pointsRef.current.position.y,
        Math.sin(t * 0.2) * 0.12 + state.pointer.y * 0.2,
        0.02
      );
    }
  });

  return (
    <points ref={pointsRef} geometry={particleGeometry}>
      <pointsMaterial
        size={0.025}
        color="#bae6fd"
        transparent
        opacity={0.38}
        sizeAttenuation
      />
    </points>
  );
}

function LivingFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05070d]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(37,99,235,0.18),transparent_55%),radial-gradient(ellipse_at_25%_75%,rgba(124,58,237,0.12),transparent_55%)]" />
    </div>
  );
}

export function GlobalLivingBackground() {
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const frame = requestAnimationFrame(() => {
      try {
        const canvas = document.createElement("canvas");
        const gl =
          canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
        if (gl) {
          setCanRender3D(true);
        }
      } catch {
        setCanRender3D(false);
      }
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  if (!canRender3D) {
    return <LivingFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<LivingFallback />}>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <Canvas
          camera={{ position: [0, 0, 5.5], fov: 48 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 4]} intensity={1.3} color="#38bdf8" />
          <directionalLight position={[-4, -3, 3]} intensity={0.8} color="#8b5cf6" />
          <LivingShaderBackdrop />
          <DepthParticles />
        </Canvas>

        {/* Calm readability scrim + soft bottom-right blue glow */}
        <div className="absolute inset-0 bg-[#05070d]/35" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-[460px] w-[560px] rounded-full bg-[#4295EA]/[0.12] blur-[150px]" />
      </div>
    </WebGLErrorBoundary>
  );
}
