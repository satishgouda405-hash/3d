import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    quote: 'I started with zero capital and made Rs.85,000 in my first month. Sellora changed everything for me.',
    name: 'Priya Sharma',
    role: 'Fashion Reseller',
    location: 'Mumbai',
    image: '/assets/testimonial-1.jpg',
  },
  {
    quote: 'The trend alerts are incredibly accurate. I\'m always first to sell what\'s trending on Instagram.',
    name: 'Rahul Verma',
    role: 'Electronics Reseller',
    location: 'Delhi',
    image: '/assets/testimonial-2.jpg',
  },
  {
    quote: 'No inventory, no warehouse, no stress. I run my entire business from my phone.',
    name: 'Ananya Patel',
    role: 'Home Decor Reseller',
    location: 'Bangalore',
    image: '/assets/testimonial-3.jpg',
  },
  {
    quote: 'My customers think I have a full-scale operation. The white-label shipping is a game-changer.',
    name: 'Karthik Menon',
    role: 'Multi-Category Reseller',
    location: 'Chennai',
    image: '/assets/testimonial-4.jpg',
  },
];

export default function Testimonials() {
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

    const cards = section.querySelectorAll('.testimonial-card');
    gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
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
      id="testimonials"
      ref={sectionRef}
      className="section-padding"
      style={{ backgroundColor: 'var(--background)' }}
    >
      <div className="content-max">
        {/* Header */}
        <div className="section-header text-center mb-16">
          <span
            className="text-xs font-medium uppercase tracking-[0.1em] block mb-4"
            style={{ color: 'var(--text-muted)' }}
          >
            RESELLER STORIES
          </span>
          <h2
            className="font-display leading-tight tracking-[-0.01em]"
            style={{
              fontSize: 'clamp(36px, 4vw, 56px)',
              color: 'var(--text-primary)',
            }}
          >
            Built for Resellers, Loved by Thousands
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="testimonial-card rounded-3xl p-8 md:p-10 transition-all duration-300 hover:-translate-y-1"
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
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill="#E8C4A0"
                    color="#E8C4A0"
                  />
                ))}
              </div>

              {/* Quote */}
              <p
                className="font-display italic text-xl md:text-2xl leading-relaxed mb-8"
                style={{ color: 'var(--text-primary)' }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Attribution */}
              <div className="flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p
                    className="font-medium text-sm"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {t.role}, {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
