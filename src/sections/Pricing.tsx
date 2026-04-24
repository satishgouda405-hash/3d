import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const PLANS = [
  {
    name: 'Starter',
    price: 'Free Forever',
    highlight: false,
    borderColor: 'var(--accent-peach)',
    features: [
      'Up to 50 product shares/month',
      'Basic margin calculator',
      'WhatsApp & Instagram sharing',
      'Standard support',
    ],
    cta: 'Get Started Free',
    ctaStyle: 'outline' as const,
  },
  {
    name: 'Pro',
    price: 'Rs.499/mo',
    subtext: 'Billed monthly',
    highlight: true,
    badge: 'MOST POPULAR',
    features: [
      'Unlimited product shares',
      'Advanced trend analytics',
      'Custom branding on shipments',
      'Priority support',
      'Bulk order management',
    ],
    cta: 'Start Pro Trial',
    ctaStyle: 'filled' as const,
  },
  {
    name: 'Business',
    price: 'Custom',
    highlight: false,
    features: [
      'Everything in Pro',
      'Dedicated account manager',
      'API access',
      'White-label solution',
      'Volume discounts',
    ],
    cta: 'Contact Sales',
    ctaStyle: 'outline' as const,
  },
];

export default function Pricing() {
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

    const cards = section.querySelectorAll('.pricing-card');
    gsap.fromTo(
      cards,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: cards[0], start: 'top 85%' },
      }
    );
  }, []);

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="section-padding"
      style={{ backgroundColor: 'var(--surface-alt)' }}
    >
      <div className="content-max">
        {/* Header */}
        <div className="section-header text-center mb-16">
          <span
            className="text-xs font-medium uppercase tracking-[0.1em] block mb-4"
            style={{ color: 'var(--text-muted)' }}
          >
            PRICING
          </span>
          <h2
            className="font-display leading-tight tracking-[-0.01em] mb-4"
            style={{
              fontSize: 'clamp(36px, 4vw, 56px)',
              color: 'var(--text-primary)',
            }}
          >
            Start Free, Scale Forever
          </h2>
          <p
            className="text-lg"
            style={{ color: 'var(--text-secondary)' }}
          >
            No subscription fees. No hidden charges. Pay only when you sell.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className="pricing-card relative rounded-3xl p-10 transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: 'var(--surface)',
                border: plan.highlight
                  ? '1px solid var(--border)'
                  : `2px solid ${plan.borderColor || 'var(--border)'}`,
                boxShadow: plan.highlight
                  ? '0 12px 48px rgba(0,0,0,0.08)'
                  : '0 4px 24px rgba(0,0,0,0.04)',
              }}
            >
              {plan.badge && (
                <span
                  className="absolute -top-3 right-6 px-3 py-1 rounded-full text-xs font-medium text-white"
                  style={{ backgroundColor: 'var(--accent-teal)' }}
                >
                  {plan.badge}
                </span>
              )}

              <h3
                className="font-body text-xl font-medium mb-2"
                style={{ color: 'var(--text-primary)' }}
              >
                {plan.name}
              </h3>

              <div className="mb-6">
                <span
                  className="font-display text-4xl md:text-5xl"
                  style={{
                    color: plan.name === 'Starter' ? 'var(--accent-peach)' : 'var(--text-primary)',
                  }}
                >
                  {plan.price}
                </span>
                {plan.subtext && (
                  <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                    {plan.subtext}
                  </p>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check
                      size={18}
                      className="flex-shrink-0 mt-0.5"
                      style={{ color: 'var(--accent-teal)' }}
                    />
                    <span
                      className="text-sm"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                  plan.ctaStyle === 'filled'
                    ? 'text-white hover:opacity-90'
                    : 'border-2 hover:text-white'
                }`}
                style={{
                  backgroundColor: plan.ctaStyle === 'filled' ? 'var(--accent-deep)' : 'transparent',
                  borderColor: 'var(--accent-deep)',
                  color: plan.ctaStyle === 'filled' ? 'white' : 'var(--accent-deep)',
                }}
                onMouseEnter={(e) => {
                  if (plan.ctaStyle === 'outline') {
                    e.currentTarget.style.backgroundColor = 'var(--accent-deep)';
                    e.currentTarget.style.color = 'white';
                  }
                }}
                onMouseLeave={(e) => {
                  if (plan.ctaStyle === 'outline') {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = 'var(--accent-deep)';
                  }
                }}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
