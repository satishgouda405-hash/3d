import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = ['Products', 'How It Works', 'Pricing', 'Sellers', 'About'];
const SECTION_IDS = ['products', 'how-it-works', 'pricing', 'testimonials', 'about'];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];
    SECTION_IDS.forEach((id, idx) => {
      const el = document.getElementById(id);
      if (!el) return;
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => {
          if (self.isActive) setActiveIdx(idx);
        },
      });
      triggers.push(st);
    });
    return () => triggers.forEach((st) => st.kill());
  }, []);

  useEffect(() => {
    if (activeIdx >= 0 && pillRef.current && linksRef.current[activeIdx]) {
      const link = linksRef.current[activeIdx]!;
      const rect = link.getBoundingClientRect();
      const navRect = navRef.current?.getBoundingClientRect();
      if (navRect) {
        gsap.to(pillRef.current, {
          x: rect.left - navRect.left,
          width: rect.width,
          opacity: 1,
          duration: 0.3,
          ease: 'power3.out',
        });
      }
    } else if (pillRef.current) {
      gsap.to(pillRef.current, { opacity: 0, duration: 0.2 });
    }
  }, [activeIdx]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/85 backdrop-blur-xl shadow-sm'
            : 'bg-transparent'
        }`}
        style={{ height: 64 }}
      >
        <div className="flex items-center justify-between h-full px-[5vw]">
          {/* Logo */}
          <a
            href="#"
            className="font-display text-2xl tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Sellora
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1 relative">
            {/* Active pill */}
            <div
              ref={pillRef}
              className="absolute top-1/2 -translate-y-1/2 h-9 rounded-full pointer-events-none opacity-0"
              style={{ backgroundColor: 'rgba(232,196,160,0.15)' }}
            />
            {NAV_LINKS.map((label, i) => (
              <a
                key={label}
                ref={(el) => { linksRef.current[i] = el; }}
                onClick={() => scrollTo(SECTION_IDS[i])}
                className="relative px-4 py-2 text-sm font-medium cursor-pointer transition-colors duration-200 z-10"
                style={{
                  color: activeIdx === i ? 'var(--accent-deep)' : 'var(--text-secondary)',
                }}
                onMouseEnter={(e) => {
                  if (activeIdx !== i) e.currentTarget.style.color = 'var(--text-primary)';
                }}
                onMouseLeave={(e) => {
                  if (activeIdx !== i) e.currentTarget.style.color = 'var(--text-secondary)';
                }}
              >
                {label}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <button
              className="text-sm font-medium px-4 py-2 transition-colors duration-200"
              style={{ color: 'var(--text-secondary)' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}
            >
              Sign In
            </button>
            <button className="btn-dark text-sm px-5 py-2.5">
              Start Selling
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-8 md:hidden">
          {NAV_LINKS.map((label, i) => (
            <a
              key={label}
              onClick={() => scrollTo(SECTION_IDS[i])}
              className="font-display text-3xl cursor-pointer"
              style={{ color: 'var(--text-primary)' }}
            >
              {label}
            </a>
          ))}
          <button className="btn-dark mt-4">Start Selling</button>
        </div>
      )}
    </>
  );
}
