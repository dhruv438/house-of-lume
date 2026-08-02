'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

const initialFooterColumns = [
  {
    title: 'Shop',
    links: [
      { label: 'All Candles', href: '/categories/candles' },
      { label: 'Diffusers', href: '/categories/diffusers' },
      { label: 'Gift Sets', href: '/gift-sets' },
      { label: 'New Arrivals', href: '/new-arrivals' },
      { label: 'Best Sellers', href: '/best-sellers' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Bundle Builder', href: '/bundle-builder' },
      { label: 'Fragrance Quiz', href: '/fragrance-quiz' },
      { label: 'About Us', href: '/about' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'FAQ', href: '/faq' },
      { label: 'Candle Care', href: '/candle-care' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Track Order', href: '/track-order' },
      { label: 'Shipping Policy', href: '/shipping-policy' },
    ],
  },
];

const legalLinks = [
  { label: 'Terms of Service', href: '/terms-and-conditions' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Returns Policy', href: '/returns-policy' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
];

const socialSvgMap: Record<string, React.ReactNode> = {
  instagram: (
    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  pinterest: (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.366 18.619 0 12.016 0z" />
    </svg>
  ),
  facebook: (
    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  youtube: (
    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  )
};

export default function Footer() {
  const [openColumn, setOpenColumn] = useState<string | null>(null);
  const [columns, setColumns] = useState(initialFooterColumns);
  const [socialLinks, setSocialLinks] = useState<Record<string, string>>({});

  useEffect(() => {
    import('@/lib/supabase/client').then(({ createClient }) => {
      const supabase = createClient();

      // Fetch dynamic categories
      supabase.from('categories').select('*').order('name').then(({ data }) => {
        if (data && data.length > 0) {
          setColumns(prev => {
            const newCols = [...prev];
            const shopCol = newCols.find(c => c.title === 'Shop');
            if (shopCol) {
              shopCol.links = [
                { label: 'All Products', href: '/products' },
                ...data.map(cat => ({
                  label: cat.name,
                  href: `/products?category=${cat.slug}`
                }))
              ];
            }
            return newCols;
          });
        }
      });

      // Fetch dynamic social links
      supabase.from('site_settings')
        .select('key, value')
        .in('key', ['social_instagram', 'social_pinterest', 'social_facebook', 'social_youtube'])
        .then(({ data }) => {
          if (data && data.length > 0) {
            const links: Record<string, string> = {};
            data.forEach(item => {
              const platform = item.key.replace('social_', '');
              if (item.value) {
                links[platform] = item.value;
              }
            });
            setSocialLinks(links);
          }
        });
    });
  }, []);

  return (
    <footer
      className="hero-bg text-(--cream) relative w-full border-t border-[rgba(255,255,255,0.1)]"
      style={{ paddingTop: '120px' }}
    >
      <style>{`
        .hero-bg {
          background: radial-gradient(ellipse at 70% 50%, rgba(255,255,255,0.15) 0%, transparent 60%),
                      radial-gradient(ellipse at 30% 80%, rgba(201,168,76,0.2) 0%, transparent 50%),
                      linear-gradient(135deg, #c4a07b 0%, #ab845b 40%, #916c45 100%);
        }
      `}</style>
      <div className="pointer-events-none absolute top-0 left-0 z-0 h-full w-full overflow-hidden">
        <div className="bg-(--gold) absolute top-1/3 left-1/4 h-64 w-64 rounded-full opacity-[0.03] blur-3xl" />
        <div className="bg-(--ember) absolute right-1/4 bottom-1/4 h-80 w-80 rounded-full opacity-[0.03] blur-3xl" />
      </div>
      <div className="relative z-10 container-wide">
        <div
          className="bg-(--surface-container) rounded-2xl relative"
          style={{ padding: 'clamp(32px, 5vw, 56px)', marginBottom: '96px', overflow: 'hidden' }}
        >
          <div className="grid items-center gap-12 md:grid-cols-2 relative z-10">
            <div className="z-10">
              <h3 className="mb-4 text-2xl font-extrabold md:text-3xl font-display text-(--on-surface)">
                Join the Inner Circle
              </h3>
              <p className="text-(--muted) mb-6 text-sm leading-relaxed font-display tracking-wide">
                Subscribe to our newsletter for exclusive early access to new fragrances,
                candle care tips, and special member-only offers.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <input
                  suppressHydrationWarning
                  type="email"
                  placeholder="Enter your email"
                  className="bg-transparent text-(--on-surface) placeholder-(--muted) focus:border-(--gold) focus:ring-(--gold) rounded-xl border border-(--border-color) focus:ring-1 focus:outline-none w-full transition"
                  style={{ padding: '18px 24px', fontSize: '16px' }}
                />
                <button
                  suppressHydrationWarning
                  className="bg-(--ember) text-black hover:bg-[#3A2010] rounded-xl font-medium shadow-lg transition whitespace-nowrap"
                  style={{ padding: '18px 36px', fontSize: '16px' }}
                >
                  Subscribe Now
                </button>
              </div>
            </div>
            <div className="hidden justify-end md:flex">
              <div className="relative">
                <div className="bg-(--gold)/20 absolute inset-0 rotate-6 rounded-xl" />
                <img
                  src="https://krzporrcpiiffsukorny.supabase.co/storage/v1/object/public/slider/auth/4.png"
                  alt="House of Lume candles"
                  className="relative w-80 h-60 rounded-xl object-cover shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mb-20 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-24">
          <div className="sm:col-span-2 lg:col-span-1 pr-0 lg:pr-8">
            <div className="mb-5 flex items-center space-x-4">
              <img src="/logo.jpg" alt="House of Lume Logo" className="h-12 w-12 object-cover rounded-sm" />
              <span className="text-2xl font-bold font-display text-(--gold-light)">
                House of Lume
              </span>
            </div>
            <p className="text-[rgba(255,248,243,0.7)] text-[16px] leading-relaxed font-display tracking-wide">
              Handcrafted candles and fragrances made with intention.
              Slow living, beautifully lit.
            </p>
            <div className="flex space-x-5 mt-8">
              {['instagram', 'pinterest', 'facebook', 'youtube'].map((platform) => {
                const url = socialLinks[platform];
                if (!url) return null;
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[rgba(255,248,243,0.7)] hover:text-white transition"
                    aria-label={`Visit our ${platform}`}
                  >
                    {socialSvgMap[platform]}
                  </a>
                );
              })}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="col-span-1 border-b border-[rgba(255,255,255,0.1)] md:border-none border-opacity-50 last:border-none pb-4 md:pb-0">
              <h4
                className="mb-2 md:mb-5 text-[17px] font-bold font-body tracking-normal text-white flex justify-between items-center cursor-pointer md:cursor-default py-2 md:py-0"
                onClick={() => setOpenColumn(openColumn === col.title ? null : col.title)}
              >
                {col.title}
                <span className="md:hidden text-white/50 text-xl font-light">
                  {openColumn === col.title ? '−' : '+'}
                </span>
              </h4>
              <ul className={`space-y-4 pt-2 md:pt-0 ${openColumn === col.title ? 'block' : 'hidden md:block'}`}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[rgba(255,248,243,0.7)] hover:text-white text-[15px] transition block py-1 md:py-0"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="border-t border-[rgba(255,255,255,0.15)] flex flex-col items-center justify-between md:flex-row gap-4"
          style={{ paddingTop: '40px', paddingBottom: '40px', marginTop: '64px' }}
        >
          <p className="text-[rgba(255,248,243,0.7)] text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} House of Lume. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[rgba(255,248,243,0.7)] hover:text-white text-sm transition"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
