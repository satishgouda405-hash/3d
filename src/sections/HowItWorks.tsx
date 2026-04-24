import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: '01',
    title: 'Pick Products',
    body: 'Browse our catalog of 50,000+ products across 20+ categories. Filter by margin, trend score, and shipping speed.',
  },
  {
    num: '02',
    title: 'Set Your Price',
    body: 'Add your margin on top of our wholesale price. Our smart pricing tool suggests optimal prices based on market data.',
  },
  {
    num: '03',
    title: 'Share & Sell',
    body: 'Generate shareable product links for WhatsApp, Instagram, or your own store. No website needed to start.',
  },
  {
    num: '04',
    title: 'We Fulfill',
    body: 'When you get an order, we pack and ship directly to your customer with your branding. You earn the margin.',
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const header = section.querySelector('.section-header');
    if (header) {
      gsap.fromTo(
        header.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: header, start: 'top 85%' },
        }
      );
    }

    const cards = section.querySelectorAll('.step-card');
    gsap.fromTo(
      cards,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: cards[0], start: 'top 85%' },
      }
    );
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="section-padding"
      style={{ backgroundColor: 'var(--background)' }}
    >
      <div className="content-max">
        {/* Header */}
        <div className="section-header text-center mb-16 md:mb-20">
          <span
            className="text-xs font-medium uppercase tracking-[0.1em] block mb-4"
            style={{ color: 'var(--text-muted)' }}
          >
            SIMPLE PROCESS
          </span>
          <h2
            className="font-display leading-tight tracking-[-0.01em]"
            style={{
              fontSize: 'clamp(36px, 4vw, 56px)',
              color: 'var(--text-primary)',
            }}
          >
            Four Steps to Your First Sale
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="step-card p-10 md:p-12 rounded-3xl transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: 'var(--surface)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 8px 40px rgba(0,0,0,0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 24px rgba(0,0,0,0.04)';
              }}
            >
              <span
                className="font-display text-5xl md:text-6xl block mb-4"
                style={{ color: 'var(--accent-peach)' }}
              >
                {step.num}
              </span>
              <h3
                className="font-body text-xl md:text-2xl font-medium mb-3"
                style={{ color: 'var(--text-primary)' }}
              >
                {step.title}
              </h3>
              <p
                className="text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
