import { Instagram, MessageCircle, Youtube, Twitter } from 'lucide-react';

const LINKS = {
  Products: ['Fashion', 'Electronics', 'Home & Living', 'Beauty', 'Kids', 'Sports'],
  Company: ['About Us', 'Careers', 'Blog', 'Press', 'Contact'],
  Support: ['Help Center', 'Seller Guide', 'Shipping Info', 'Returns', 'Community'],
};

export default function Footer() {
  return (
    <footer
      id="about"
      className="w-full py-16 md:py-20 px-[5vw]"
      style={{ backgroundColor: 'var(--accent-deep)' }}
    >
      <div className="content-max">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <a
              href="#"
              className="font-display text-3xl block mb-2"
              style={{ color: '#FFFFFF' }}
            >
              Sellora
            </a>
            <p className="text-xs mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>
              India&apos;s Reselling Platform
            </p>
            <div className="flex gap-4">
              {[Instagram, MessageCircle, Youtube, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="transition-colors duration-200"
                  style={{ color: 'rgba(255,255,255,0.5)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#FFFFFF'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(LINKS).map(([title, items]) => (
            <div key={title}>
              <h4
                className="text-sm font-medium mb-4"
                style={{ color: 'rgba(255,255,255,0.8)' }}
              >
                {title}
              </h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm transition-colors duration-200"
                      style={{ color: 'rgba(255,255,255,0.5)' }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = '#FFFFFF'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="col-span-2 md:col-span-1">
            <h4
              className="text-sm font-medium mb-4"
              style={{ color: 'rgba(255,255,255,0.8)' }}
            >
              Get Trend Alerts
            </h4>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-3 py-2.5 rounded-lg text-sm text-white placeholder-white/40 outline-none focus:ring-1"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                }}
              />
              <button
                className="px-4 py-2.5 rounded-lg text-sm font-medium transition-opacity duration-200 hover:opacity-90"
                style={{
                  backgroundColor: 'var(--accent-peach)',
                  color: 'var(--text-primary)',
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
        >
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            &copy; 2025 Sellora. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookies'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs transition-colors duration-200"
                style={{ color: 'rgba(255,255,255,0.3)' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#FFFFFF'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.3)'; }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
