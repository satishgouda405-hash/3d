import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { addRenderCallback } from '../hooks/useLenis';

gsap.registerPlugin(ScrollTrigger);

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uScrollSpeed;
uniform float uTunnelRadius;
uniform float uRingCount;

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

float noise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = random(i);
  float b = random(i + vec2(1.0, 0.0));
  float c = random(i + vec2(0.0, 1.0));
  float d = random(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

vec3 palette(float t) {
  vec3 a = vec3(0.5, 0.5, 0.5);
  vec3 b = vec3(0.5, 0.5, 0.5);
  vec3 c = vec3(0.85, 0.65, 0.45);
  vec3 d = vec3(0.35, 0.55, 0.55);
  return a + b * cos(6.28318 * (c * t + d));
}

void main() {
  vec2 uv = vUv - vec2(0.5);
  float t = uTime * 0.15;
  float r = length(uv);
  float a = atan(uv.y, uv.x);
  float z = r * 5.0 - t * 1.5 + uScrollSpeed * 8.0;

  float ringPos = fract(z / 3.14159) - 0.5;
  float ringWidth = smoothstep(0.06, 0.0, abs(ringPos));
  float ringIndex = floor(z / 3.14159);

  float radius = uTunnelRadius + sin(ringIndex * 1.618 + t * 0.5) * 0.4;
  radius += noise(vec2(ringIndex * 0.7, t * 0.3)) * 0.2;

  float dist = abs(r - radius);
  float ring = smoothstep(0.08, 0.0, dist);
  float innerGlow = smoothstep(0.25, 0.0, dist);

  float swirl = sin(a * 3.0 + ringIndex * 0.5 + t * 0.8) * 0.08;
  ring *= smoothstep(0.06, 0.0, abs(ringPos) - swirl);

  float colorPhase = ringIndex * 0.15 + t * 0.2 + r * 1.5;
  vec3 col = palette(colorPhase) * ring;
  col += palette(colorPhase + 0.3) * innerGlow * 0.3;

  float particleNoise = noise(vec2(ringIndex * 2.0, a * 4.0 + t));
  float particles = smoothstep(0.7, 0.9, particleNoise) * ringWidth;
  col += vec3(1.0, 0.95, 0.9) * particles * 0.4;

  col *= smoothstep(0.8, 0.2, r);

  gl_FragColor = vec4(col, 1.0);
}
`;

export default function CTASection() {
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.offsetWidth, container.offsetHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const uniforms = {
      uTime: { value: 0.0 },
      uScrollSpeed: { value: 0.0 },
      uTunnelRadius: { value: 2.5 },
      uRingCount: { value: 40.0 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let targetSpeed = 0;
    let currentSpeed = 0;

    const handleScroll = () => {
      const lenis = (window as any).__lenis;
      if (lenis) {
        targetSpeed = lenis.velocity * 0.005;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    let time = 0;
    const render = () => {
      time += 0.016;
      uniforms.uTime.value = time;
      currentSpeed += (targetSpeed - currentSpeed) * 0.1;
      uniforms.uScrollSpeed.value = currentSpeed;
      targetSpeed *= 0.95;
      renderer.render(scene, camera);
    };

    const removeCallback = addRenderCallback(render);

    const onResize = () => {
      if (!container) return;
      renderer.setSize(container.offsetWidth, container.offsetHeight);
    };
    window.addEventListener('resize', onResize);

    // Content entrance
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 70%',
          },
        }
      );
    }

    return () => {
      removeCallback();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: '100vh' }}>
      {/* Color Tunnel Background */}
      <div
        ref={canvasContainerRef}
        className="absolute inset-0 z-0"
        aria-hidden="true"
      />

      {/* Overlay Content */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center justify-center text-center px-[5vw]"
        style={{ minHeight: '100vh' }}
      >
        <h2
          className="font-display leading-tight tracking-[-0.02em] mb-6"
          style={{
            fontSize: 'clamp(40px, 6vw, 80px)',
            color: '#FFFFFF',
            textShadow: '0 2px 40px rgba(0,0,0,0.3)',
          }}
        >
          Start Your Reselling Journey
        </h2>
        <p
          className="text-lg md:text-xl max-w-xl mb-10"
          style={{ color: 'rgba(255,255,255,0.9)' }}
        >
          Join 10,000+ resellers earning with zero upfront investment.
        </p>
        <button
          className="px-10 py-4 rounded-xl font-medium text-lg transition-all duration-200 hover:scale-105"
          style={{
            backgroundColor: 'var(--accent-peach)',
            color: 'var(--text-primary)',
            boxShadow: '0 0 40px rgba(232,196,160,0.4)',
          }}
        >
          Create Free Account
        </button>
      </div>
    </section>
  );
}
