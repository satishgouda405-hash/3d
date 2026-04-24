import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const GALLERY_IMAGES = [
  '/assets/hero-prod-1.jpg',
  '/assets/hero-prod-3.jpg',
  '/assets/hero-prod-5.jpg',
  '/assets/hero-prod-7.jpg',
  '/assets/hero-prod-9.jpg',
  '/assets/hero-prod-11.jpg',
  '/assets/fashion-1.jpg',
  '/assets/fashion-3.jpg',
  '/assets/home-2.jpg',
  '/assets/home-4.jpg',
  '/assets/beauty-1.jpg',
  '/assets/beauty-3.jpg',
];

const TEXT_BLOCKS = [
  {
    title: 'Margin Calculator Built In',
    body: 'See your exact profit before you share. Wholesale price, suggested retail, and your net earnings — all at a glance.',
  },
  {
    title: 'Trend Intelligence',
    body: 'Our algorithm surfaces products gaining momentum. Be the first to sell what\'s about to go viral.',
  },
  {
    title: 'Quality Assured',
    body: 'Every product is verified and rated. Sell with confidence knowing your customers get what they see.',
  },
];

export default function ProductShowcase() {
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

    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: headerRef.current, start: 'top 80%' },
        }
      );
    }

    items.forEach((item) => {
      gsap.set(item, {
        position: 'absolute',
        top: '50%',
        left: '50%',
        xPercent: -50,
        yPercent: -50,
        opacity: 0,
        scale: 0.15,
        rotationY: -70,
        z: -1500,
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
          xPercent: -200 + (i % 3) * 200,
          yPercent: -200,
          z: -200,
          duration: positionStep * 0.5,
          ease: 'power3.inOut',
        },
        basePos
      );

      tl.to(
        item,
        {
          scale: 0.6,
          rotationY: -30,
          xPercent: 400,
          yPercent: 100,
          z: 800,
          opacity: 0,
          duration: positionStep * 0.5,
          ease: 'power2.in',
        },
        basePos + positionStep * 0.5
      );
    });

    const texts = textsRef.current.filter(Boolean) as HTMLDivElement[];
    texts.forEach((text, i) => {
      const showPos = (i + 1) * 0.28;
      gsap.set(text, { opacity: 0, y: 30 });

      tl.to(
        text,
        { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
        showPos
      );
      tl.to(
        text,
        { opacity: 0, y: -30, duration: 0.08, ease: 'power2.in' },
        showPos + 0.22
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === section || st.trigger === headerRef.current) st.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{
        backgroundColor: 'var(--background)',
      }}
    >
      {/* Header */}
      <div
        ref={headerRef}
        className="absolute top-12 right-[5vw] z-20 max-w-xl text-right"
      >
        <span
          className="text-xs font-medium uppercase tracking-[0.1em] block mb-4"
          style={{ color: 'var(--text-muted)' }}
        >
          TRENDING NOW
        </span>
        <h2
          className="font-display leading-none tracking-[-0.02em] mb-4"
          style={{
            fontSize: 'clamp(36px, 5vw, 72px)',
            color: 'var(--text-primary)',
          }}
        >
          Hot Products,
          <br />
          Healthy Margins
        </h2>
        <p
          className="text-base leading-relaxed ml-auto max-w-md"
          style={{ color: 'var(--text-secondary)' }}
        >
          Updated daily based on real reseller performance data.
        </p>
      </div>

      {/* Gallery */}
      <div
        ref={galleryRef}
        className="relative w-full h-screen"
        style={{ perspective: 1200 }}
      >
        {GALLERY_IMAGES.map((src, i) => (
          <div
            key={i}
            ref={(el) => { itemsRef.current[i] = el; }}
            className="w-44 h-60 md:w-52 md:h-68 rounded-2xl overflow-hidden shadow-xl"
            style={{ willChange: 'transform, opacity', transformStyle: 'preserve-3d' }}
          >
            <img src={src} alt="Product" className="w-full h-full object-cover" loading="lazy" />
          </div>
        ))}
      </div>

      {/* Text overlays */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {TEXT_BLOCKS.map((block, i) => (
          <div
            key={i}
            ref={(el) => { textsRef.current[i] = el; }}
            className="absolute right-[5vw] top-1/2 -translate-y-1/2 max-w-sm rounded-2xl p-6 md:p-8"
            style={{ backgroundColor: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)' }}
          >
            <h3 className="font-display text-2xl md:text-3xl mb-3" style={{ color: 'var(--text-primary)' }}>
              {block.title}
            </h3>
            <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {block.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
