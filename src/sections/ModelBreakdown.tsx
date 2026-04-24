import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { addRenderCallback } from '../hooks/useLenis';

gsap.registerPlugin(ScrollTrigger);

const BANNERS = [
  'ZERO INVENTORY',
  'DIRECT SHIPPING',
  'INSTANT PAYOUTS',
  '50K+ PRODUCTS',
  'DAILY TRENDS',
  'QUALITY CHECKED',
  'YOUR BRANDING',
  '24HR SUPPORT',
  'MARGIN CALCULATOR',
  'WHATSAPP READY',
];

const ADVANTAGES = [
  {
    title: 'Zero Inventory Cost',
    body: 'No warehouse, no stock, no risk. Start selling immediately without tying up capital.',
  },
  {
    title: 'Direct Shipping',
    body: 'We ship to your customer with your branding. They never know we exist.',
  },
  {
    title: 'Instant Payouts',
    body: 'Your margin credited within 24 hours of delivery confirmation.',
  },
];

function createBannerTexture(text: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, 512, 0);
  gradient.addColorStop(0, 'rgba(232, 196, 160, 0.9)');
  gradient.addColorStop(0.5, 'rgba(127, 179, 176, 0.9)');
  gradient.addColorStop(1, 'rgba(232, 196, 160, 0.9)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 128);

  // Text
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 32px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createCylindricalBannerGeometry(
  width: number,
  height: number,
  radius: number,
  segments: number
): THREE.BufferGeometry {
  const geometry = new THREE.PlaneGeometry(width, height, segments, 1);
  const positions = geometry.attributes.position;

  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const y = positions.getY(i);
    const z = positions.getZ(i);
    const angle = x / radius;
    const newX = radius * Math.sin(angle);
    const newZ = radius * Math.cos(angle) - radius + z;
    positions.setXYZ(i, newX, y, newZ);
  }
  geometry.computeVertexNormals();
  return geometry;
}

export default function ModelBreakdown() {
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = canvasContainerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.offsetWidth / container.offsetHeight, 0.1, 100);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.offsetWidth, container.offsetHeight);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const N = BANNERS.length;
    const radius = 3.5;

    BANNERS.forEach((text, i) => {
      const geometry = createCylindricalBannerGeometry(2.2, 0.5, radius, 20);
      const texture = createBannerTexture(text);
      const material = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geometry, material);

      const container3d = new THREE.Object3D();
      container3d.rotation.y = (2 * Math.PI * i) / N;
      mesh.position.z = -radius;
      container3d.add(mesh);
      group.add(container3d);
    });

    let time = 0;
    const render = () => {
      time += 0.016;
      group.rotation.y += 0.003;
      group.rotation.x = Math.sin(time * 0.8) * 0.08;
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

    // Entrance animation
    gsap.fromTo(
      container,
      { opacity: 0, scale: 0.85 },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      }
    );

    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: contentRef.current, start: 'top 80%' },
        }
      );
    }

    return () => {
      removeCallback();
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-padding overflow-hidden"
      style={{ backgroundColor: 'var(--surface)' }}
    >
      <div className="content-max flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        {/* Left Content */}
        <div ref={contentRef} className="lg:w-[40%] flex-shrink-0">
          <span
            className="text-xs font-medium uppercase tracking-[0.1em] block mb-4"
            style={{ color: 'var(--text-muted)' }}
          >
            HOW WE WORK
          </span>
          <h2
            className="font-display leading-tight tracking-[-0.02em] mb-4"
            style={{
              fontSize: 'clamp(36px, 4vw, 64px)',
              color: 'var(--text-primary)',
            }}
          >
            The Sellora Advantage
          </h2>
          <p
            className="text-lg leading-relaxed mb-10"
            style={{ color: 'var(--text-secondary)' }}
          >
            A transparent model built for resellers. No hidden fees, no inventory risk, no complexity.
          </p>

          <div className="space-y-8">
            {ADVANTAGES.map((adv, i) => (
              <div key={i} className="flex gap-4">
                <span
                  className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold text-white"
                  style={{ backgroundColor: 'var(--accent-teal)' }}
                >
                  {i + 1}
                </span>
                <div>
                  <h4
                    className="font-body text-lg font-medium mb-1"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {adv.title}
                  </h4>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {adv.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 3D Carousel */}
        <div className="lg:w-[60%] w-full">
          <div
            ref={canvasContainerRef}
            className="w-full aspect-square max-w-[600px] mx-auto"
          />
        </div>
      </div>
    </section>
  );
}
