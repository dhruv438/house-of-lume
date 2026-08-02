export default function CookiePolicyPage() {
  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', paddingBottom: '120px' }}>
      <div style={{ padding: '120px 24px 80px', textAlign: 'center' }}>
        <p className="section-label" style={{ marginBottom: '16px', color: 'var(--gold-dark)' }}>Legal</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--ember)', marginBottom: '32px' }}>
          Cookie Policy
        </h1>
        <div className="divider-gold" style={{ margin: '0 auto' }} />
      </div>

      <div className="container" style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: '16px', color: 'var(--charcoal)', lineHeight: 1.8 }}>
          <p style={{ marginBottom: '32px' }}>Last Updated: May 31, 2026</p>
          
          <p style={{ marginBottom: '32px' }}>
            This Cookie Policy explains how House of Lume ("we", "us", or "our") uses cookies and similar technologies to recognize you when you visit our website. It explains what these technologies are and why we use them, as well as your rights to control our use of them.
          </p>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)', marginTop: '48px', marginBottom: '24px', fontWeight: 400 }}>What are cookies?</h2>
          <p style={{ marginBottom: '24px' }}>
            Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.
          </p>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)', marginTop: '48px', marginBottom: '24px', fontWeight: 400 }}>Why do we use cookies?</h2>
          <p style={{ marginBottom: '24px' }}>
            We use first-party and third-party cookies for several reasons. Some cookies are required for technical reasons in order for our website to operate, and we refer to these as "essential" or "strictly necessary" cookies. Other cookies also enable us to track and target the interests of our users to enhance the experience on our online properties.
          </p>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)', marginTop: '48px', marginBottom: '24px', fontWeight: 400 }}>Types of Cookies We Use</h2>
          <ul style={{ paddingLeft: '24px', marginBottom: '24px' }}>
            <li style={{ marginBottom: '16px' }}><strong>Essential Website Cookies:</strong> These cookies are strictly necessary to provide you with services available through our website and to use some of its features, such as access to secure areas and shopping cart functionality.</li>
            <li style={{ marginBottom: '16px' }}><strong>Performance and Functionality Cookies:</strong> These cookies are used to enhance the performance and functionality of our website but are non-essential to their use. However, without these cookies, certain functionality (like videos) may become unavailable.</li>
            <li style={{ marginBottom: '16px' }}><strong>Analytics and Customization Cookies:</strong> These cookies collect information that is used either in aggregate form to help us understand how our website is being used or how effective our marketing campaigns are, or to help us customize our website for you.</li>
          </ul>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)', marginTop: '48px', marginBottom: '24px', fontWeight: 400 }}>How can I control cookies?</h2>
          <p style={{ marginBottom: '24px' }}>
            You have the right to decide whether to accept or reject cookies. You can exercise your cookie rights by setting your preferences in the Cookie Consent Manager. You can also set or amend your web browser controls to accept or refuse cookies.
          </p>
        </div>
      </div>
    </div>
  );
}
