import { Mail, Phone, MapPin, Globe } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import ContactForm from './ContactForm';

export const metadata = { title: 'Contact Us — House of Lume' };

export default async function ContactPage() {
  const supabase = await createClient();
  const { data } = await supabase.from('site_settings').select('key, value');
  
  const settings: Record<string, string> = {};
  if (data) {
    data.forEach(item => {
      settings[item.key] = item.value;
    });
  }

  const email = settings.contact_email || '';
  const phone = settings.contact_phone || '';
  const hours = settings.contact_hours || '';
  const address = settings.contact_address || '';
  const instagram = settings.social_instagram || '';

  // Format instagram username from URL if it's a URL
  let displayInsta = instagram;
  if (displayInsta.includes('instagram.com/')) {
    const parts = displayInsta.split('instagram.com/');
    if (parts[1]) {
      displayInsta = '@' + parts[1].split('?')[0].replace(/\//g, '');
    }
  }

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', paddingBottom: '80px' }}>
      <div className="container-wide" style={{ paddingTop: '120px' }}>
        <p className="section-label" style={{ textAlign: 'center', marginBottom: '16px' }}>Get in Touch</p>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--ember)', textAlign: 'center', marginBottom: '64px' }}>
          We'd Love to Hear From You
        </h1>
        <div className="divider-gold" style={{ margin: '0 auto 64px' }} />

        <div
          className="contact-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '80px',
            alignItems: 'start',
            maxWidth: '1200px',
            margin: '0 auto',
          }}
        >
          {/* Info */}
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)', marginBottom: '40px' }}>Contact Information</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {[
                email ? { icon: Mail, label: 'Email', value: email, sub: 'We reply within 24 hours' } : null,
                phone ? { icon: Phone, label: 'Phone / WhatsApp', value: phone, sub: hours } : null,
                address ? { icon: MapPin, label: 'Studio', value: address, sub: 'By appointment only' } : null,
                instagram ? { icon: Globe, label: 'Instagram', value: displayInsta, sub: 'Follow us for updates' } : null,
              ].filter((item): item is any => item !== null).map((item, idx) => (
                <div key={item.label} style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
                  <div style={{ width: '48px', height: '48px', background: 'var(--cream-high)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <item.icon size={20} strokeWidth={1.5} color="var(--gold-dark)" />
                  </div>
                  <div>
                    <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '10px', marginBottom: '4px' }}>{item.label}</p>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--ember)', marginBottom: '4px' }}>{item.value}</p>
                    <p style={{ fontSize: '14px', color: 'var(--muted)' }}>{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '40px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', color: 'var(--ember)', marginBottom: '32px' }}>Send a Message</h2>
            <ContactForm />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
        @media (max-width: 500px) {
          .responsive-2col {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
