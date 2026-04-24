import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { addRenderCallback } from '../hooks/useLenis';

const PRODUCT_IMAGES = [
  '/assets/hero-prod-1.jpg',
  '/assets/hero-prod-2.jpg',
  '/assets/hero-prod-3.jpg',
  '/assets/hero-prod-4.jpg',
  '/assets/hero-prod-5.jpg',
  '/assets/hero-prod-6.jpg',
  '/assets/hero-prod-7.jpg',
  '/assets/hero-prod-8.jpg',
  '/assets/hero-prod-9.jpg',
  '/assets/hero-prod-10.jpg',
  '/assets/hero-prod-11.jpg',
  '/assets/hero-prod-12.jpg',
];

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  // Three.js carousel
  useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.offsetWidth / container.offsetHeight, 0.1, 100);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.offsetWidth, container.offsetHeight);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const loader = new THREE.TextureLoader();
    const N = 12;
    const R = 3;
    const cards: THREE.Mesh[] = [];

    PRODUCT_IMAGES.forEach((src, i) => {
      const theta = (2 * Math.PI * i) / N;
      const geometry = new THREE.PlaneGeometry(1.2, 1.6);
      loader.load(src, (texture) => {
        texture.minFilter = THREE.LinearFilter;
        const material = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(R * Math.cos(theta), R * Math.sin(theta), 0);
        mesh.rotation.z = theta + Math.PI / 2;
        group.add(mesh);
        cards.push(mesh);
      });
    });

    let currentRotation = 0;
    let targetRotation = 0;
    let autoRotating = true;
    let dragStartX = 0;
    let isDragging = false;
    let autoRotateTimeout: ReturnType<typeof setTimeout>;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      autoRotating = false;
      clearTimeout(autoRotateTimeout);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - dragStartX;
      targetRotation -= deltaX * 0.005;
      dragStartX = e.clientX;
    };

    const onPointerUp = () => {
      isDragging = false;
      autoRotateTimeout = setTimeout(() => { autoRotating = true; }, 2000);
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const render = () => {
      if (autoRotating) {
        targetRotation += 0.002;
      }
      currentRotation += (targetRotation - currentRotation) * 0.05;
      group.rotation.z = currentRotation;
      renderer.render(scene, camera);
    };

    const removeCallback = addRenderCallback(render);

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.offsetWidth / container.offsetHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.offsetWidth, container.offsetHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      removeCallback();
      clearTimeout(autoRotateTimeout);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      group.children.forEach((child) => {
        const mesh = child as THREE.Mesh;
        (mesh.geometry as THREE.BufferGeometry).dispose();
        (mesh.material as THREE.Material).dispose();
      });
    };
  }, []);

  // Stats counter animation
  useEffect(() => {
    const stats = statsRef.current;
    if (!stats) return;
    const numbers = stats.querySelectorAll('.stat-number');
    numbers.forEach((el) => {
      const target = parseFloat(el.getAttribute('data-value') || '0');
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.5,
        ease: 'power2.out',
        onUpdate: () => {
          if (target >= 50) {
            el.textContent = 'Rs.' + Math.floor(obj.val) + 'Cr+';
          } else {
            el.textContent = Math.floor(obj.val).toLocaleString() + '+';
          }
        },
      });
    });
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative w-full overflow-hidden"
      style={{
        height: '100vh',
        minHeight: 700,
        background: `
          radial-gradient(farthest-corner at 30% 20%, rgba(232,196,160,0.25) 0%, transparent 70%),
          radial-gradient(farthest-corner at 80% 80%, rgba(127,179,176,0.15) 0%, transparent 60%),
          #F5F6FA
        `,
      }}
    >
      {/* 3D Carousel */}
      <div
        ref={canvasContainerRef}
        className="absolute right-0 top-0 w-full md:w-[55vw] h-full"
        style={{ touchAction: 'pan-y' }}
      />

      {/* Text Content */}
      <div className="relative z-10 flex flex-col justify-center h-full px-[5vw] pt-16 max-w-3xl">
        <h1
          className="font-display leading-[0.95] tracking-[-0.03em]"
          style={{
            fontSize: 'clamp(56px, 10vw, 140px)',
            color: 'var(--text-primary)',
          }}
        >
          Resell Without
          <br />
          <span className="italic" style={{ textDecoration: 'underline', textDecorationColor: '#E8C4A0', textUnderlineOffset: '8px' }}>
            Inventory
          </span>
          <span style={{ color: 'var(--text-primary)' }}>.</span>
        </h1>

        <p
          className="mt-8 text-lg md:text-xl leading-relaxed max-w-lg"
          style={{ color: 'var(--text-secondary)' }}
        >
          Join 10,000+ resellers earning with zero upfront investment. Source trending products, set your margin, and sell — we handle the rest.
        </p>

        <div className="flex flex-wrap items-center gap-4 mt-10">
          <button className="btn-primary text-base md:text-lg">Start Selling Free</button>
          <button
            className="flex items-center gap-2 text-base font-medium transition-all duration-200 hover:gap-3"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span className="w-10 h-10 rounded-full border-2 flex items-center justify-center" style={{ borderColor: 'var(--border)' }}>
              <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
                <polygon points="0,0 14,8 0,16" />
              </svg>
            </span>
            Watch How It Works
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div
        ref={statsRef}
        className="absolute bottom-12 left-0 w-full z-10 px-[5vw]"
      >
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-8 md:gap-0">
          {[
            { value: 50, label: 'Reseller Earnings', prefix: 'Rs.', suffix: 'Cr+' },
            { value: 10000, label: 'Active Resellers', prefix: '', suffix: '+' },
            { value: 50000, label: 'Products', prefix: '', suffix: '+' },
          ].map((stat, i) => (
            <div key={i} className={`flex items-center gap-8 md:gap-0 ${i > 0 ? 'md:border-l md:pl-8' : ''} ${i > 0 ? 'border-l pl-6' : ''}`} style={{ borderColor: 'var(--border)' }}>
              <div>
                <div
                  className="stat-number font-display text-3xl md:text-4xl"
                  data-value={stat.value}
                  style={{ color: 'var(--text-primary)' }}
                >
                  {stat.prefix}0{stat.suffix}
                </div>
                <div
                  className="text-sm mt-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
