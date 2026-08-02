'use client';

const footerColumns = [
  {
    title: 'Shop',
    links: [
      'All Candles',
      'Diffusers',
      'Gift Sets',
      'New Arrivals',
      'Best Sellers',
    ],
  },
  {
    title: 'Explore',
    links: ['Bundle Builder', 'Fragrance Quiz', 'Seasonal', 'Blog', 'About Us'],
  },
  {
    title: 'Help',
    links: ['FAQ', 'Candle Care', 'Contact Us', 'Track Order', 'Shipping Policy'],
  },
];

const legalLinks = [
  'Terms of Service',
  'Privacy Policy',
  'Returns Policy',
  'Cookie Policy',
];

const socialIcons = [
  { 
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ), 
    href: '#' 
  },
  { 
    icon: (
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
      </svg>
    ), 
    href: '#' 
  },
  { 
    icon: (
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
      </svg>
    ), 
    href: '#' 
  },
  { 
    icon: (
      <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ), 
    href: '#' 
  },
];

export default function FooterNewsletter() {
  return (
    <footer className="bg-background text-foreground relative w-full pt-20 pb-10 mt-16 border-t border-()">
      <div className="pointer-events-none absolute top-0 left-0 z-0 h-full w-full overflow-hidden">
        <div className="bg-() absolute top-1/3 left-1/4 h-64 w-64 rounded-full opacity-5 blur-3xl" />
        <div className="bg-() absolute right-1/4 bottom-1/4 h-80 w-80 rounded-full opacity-5 blur-3xl" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-() mb-16 rounded-3xl p-8 md:p-12 border border-() shadow-xl overflow-hidden relative">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div className="z-10">
              <h3 className="mb-4 text-2xl font-bold md:text-3xl font-display text-()">
                Join the Inner Circle
              </h3>
              <p className="text-() mb-6 text-sm leading-relaxed">
                Subscribe to our newsletter for exclusive early access to new fragrances, 
                candle care tips, and special member-only offers.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-background focus:ring-() rounded-xl border border-() px-4 py-3 focus:ring-2 focus:outline-none w-full text-sm"
                />
                <button className="bg-() text-white hover:bg-() rounded-xl px-6 py-3 font-medium shadow-lg transition whitespace-nowrap">
                  Subscribe Now
                </button>
              </div>
            </div>
            <div className="hidden justify-end md:flex z-10">
              <div className="relative">
                <div className="bg-()/20 absolute inset-0 rotate-6 rounded-2xl" />
                <img
                  src="https://images.unsplash.com/photo-1602928321679-560bb463f63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80"
                  alt="House of Lume candles"
                  className="relative w-80 h-56 rounded-2xl object-cover shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className="mb-16 grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 lg:col-span-2 pr-8">
            <div className="mb-6 flex items-center space-x-3">
              <span className="text-2xl font-display font-medium text-() tracking-wide">
                House of Lume
              </span>
            </div>
            <p className="text-() mb-8 text-sm leading-relaxed max-w-sm">
              Handcrafted candles and fragrances made with intention. 
              Slow living, beautifully lit. Transform your space into a sanctuary of warmth and calm.
            </p>
            <div className="flex space-x-4">
              {socialIcons.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  className="bg-() border border-() hover:border-() hover:text-() text-() flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
          
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-6 text-xs font-bold uppercase tracking-widest text-()">{col.title}</h4>
              <ul className="space-y-4">
                {col.links.map((text) => (
                  <li key={text}>
                    <a
                      href="#"
                      className="text-() hover:text-() text-sm transition-colors duration-200"
                    >
                      {text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-() flex flex-col items-center justify-between pt-8 pb-4 md:flex-row gap-6">
          <p className="text-() text-xs tracking-wide">
            © {new Date().getFullYear()} House of Lume. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {legalLinks.map((text) => (
              <a
                key={text}
                href="#"
                className="text-() hover:text-() text-xs transition"
              >
                {text}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
