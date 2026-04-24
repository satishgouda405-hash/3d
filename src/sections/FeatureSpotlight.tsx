import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const GALLERY_IMAGES = [
  '/assets/fashion-1.jpg',
  '/assets/fashion-2.jpg',
  '/assets/fashion-3.jpg',
  '/assets/fashion-4.jpg',
  '/assets/fashion-5.jpg',
  '/assets/elec-1.jpg',
  '/assets/elec-2.jpg',
  '/assets/elec-3.jpg',
  '/assets/elec-4.jpg',
  '/assets/elec-5.jpg',
  '/assets/home-1.jpg',
  '/assets/home-2.jpg',
  '/assets/home-3.jpg',
  '/assets/home-4.jpg',
  '/assets/home-5.jpg',
];

const TEXT_BLOCKS = [
  {
    title: 'Fashion & Apparel',
    body: 'Trending styles at 40–60% below retail. From ethnic wear to western fashion, keep your catalog fresh with seasonal updates.',
  },
  {
    title: 'Electronics & Gadgets',
    body: 'High-demand tech accessories with margins that matter. Phone cases, chargers, earbuds — the products people buy on repeat.',
  },
  {
    title: 'Home & Living',
    body: 'Decor, kitchen essentials, and lifestyle products. The fastest-growing category among resellers.',
  },
  {
    title: 'Beauty & Wellness',
    body: 'Skincare, personal care, and wellness products. Build a loyal customer base with daily-use essentials.',
  },
];

export default function FeatureSpotlight() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const textsRef = useRef<(HTMLDivElement | null)[]>([]);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const gallery = galleryRef.current;
    if (!section || !gallery) return;

    const items = itemsRef.current.filter(Boolean) as HTMLDivElement[];
    const itemCount = items.length;
    const positionStep = 1 / itemCount;

    // Header entrance
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
          },
        }
      );
    }

    // Set initial states
    items.forEach((item) => {
      gsap.set(item, {
        position: 'absolute',
        top: '50%',
        left: '50%',
        xPercent: -50,
        yPercent: -50,
        opacity: 0,
        scale: 0.2,
        rotationY: -50,
        rotationZ: 10,
        z: -1000,
      });
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        pin: true,
        start: 'center center',
        end: `+=${itemCount * 180}`,
        scrub: 1.5,
      },
    });

    items.forEach((item, i) => {
      const basePos = i * positionStep;

      tl.to(
        item,
        {
          opacity: 1,
          scale: 1,
          rotationY: 0,
          rotationZ: 0,
          xPercent: 0,
          yPercent: -300,
          z: 0,
          duration: positionStep * 0.6,
          ease: 'power3.inOut',
        },
        basePos
      );

      tl.to(
        item,
        {
          scale: 0.7,
          rotationY: 60,
          rotationZ: -10,
          xPercent: 300,
          yPercent: -50,
          z: 1500,
          opacity: 0,
          duration: positionStep * 0.8,
          ease: 'power2.in',
        },
        basePos + positionStep * 0.6
      );
    });

    // Text overlays
    const texts = textsRef.current.filter(Boolean) as HTMLDivElement[];
    texts.forEach((text, i) => {
      const showPos = (i + 1) * 0.22;
      gsap.set(text, { opacity: 0, x: -30 });

      tl.to(
        text,
        { opacity: 1, x: 0, duration: 0.08, ease: 'power2.out' },
        showPos
      );
      tl.to(
        text,
        { opacity: 0, x: 30, duration: 0.06, ease: 'power2.in' },
        showPos + 0.18
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section || st.trigger === headerRef.current) {
          st.kill();
        }
      });
    };
  }, []);

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative"
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--surface-alt)',
      }}
    >
      {/* Header */}
      <div
        ref={headerRef}
        className="absolute top-12 left-[5vw] z-20 max-w-xl"
      >
        <span
          className="text-xs font-medium uppercase tracking-[0.1em] block mb-4"
          style={{ color: 'var(--text-muted)' }}
        >
          CURATED COLLECTIONS
        </span>
        <h2
          className="font-display leading-none tracking-[-0.02em] mb-4"
          style={{
            fontSize: 'clamp(36px, 5vw, 72px)',
            color: 'var(--text-primary)',
          }}
        >
          Every Category,
          <br />
          Ready to Sell
        </h2>
        <p
          className="text-base leading-relaxed max-w-md"
          style={{ color: 'var(--text-secondary)' }}
        >
          From fashion to electronics, home decor to wellness — browse thousands of trending products with wholesale margins.
        </p>
      </div>

      {/* Gallery Container */}
      <div
        ref={galleryRef}
        className="relative w-full h-screen"
        style={{ perspective: 1000 }}
      >
        {GALLERY_IMAGES.map((src, i) => (
          <div
            key={i}
            ref={(el) => { itemsRef.current[i] = el; }}
            className="w-48 h-64 md:w-56 md:h-72 rounded-2xl overflow-hidden shadow-xl"
            style={{
              willChange: 'transform, opacity',
              transformStyle: 'preserve-3d',
            }}
          >
            <img
              src={src}
              alt="Product"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Text Overlays */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {TEXT_BLOCKS.map((block, i) => (
          <div
            key={i}
            ref={(el) => { textsRef.current[i] = el; }}
            className="absolute left-[5vw] top-1/2 -translate-y-1/2 max-w-sm bg-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-lg"
          >
            <h3
              className="font-display text-2xl md:text-3xl mb-3"
              style={{ color: 'var(--text-primary)' }}
            >
              {block.title}
            </h3>
            <p
              className="text-sm md:text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {block.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
