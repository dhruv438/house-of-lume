'use client';

import { useState } from 'react';
import { submitContactMessage } from './actions';
import { Loader2 } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    const formData = new FormData(e.currentTarget);
    const result = await submitContactMessage(formData);

    if (result.success) {
      setStatus('success');
      e.currentTarget.reset();
    } else {
      setStatus('error');
      setErrorMessage(result.error || 'Something went wrong.');
    }
  };

  if (status === 'success') {
    return (
      <div style={{ background: 'var(--cream-high)', border: '1px solid var(--gold)', padding: '48px 32px', textAlign: 'center', borderRadius: '12px' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', color: 'var(--ember)', marginBottom: '16px' }}>Message Sent!</h3>
        <p style={{ color: 'var(--muted)', lineHeight: 1.6, marginBottom: '32px' }}>
          Thank you for reaching out. We have received your message and will get back to you within 24 hours.
        </p>
        <Button variant="outline" onClick={() => setStatus('idle')}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }} className="responsive-2col">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label htmlFor="name" className="label-caps" style={{ fontSize: '11px', color: 'var(--muted)' }}>Name</label>
          <input required type="text" id="name" name="name" className="input-box" placeholder="Your name" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label htmlFor="email" className="label-caps" style={{ fontSize: '11px', color: 'var(--muted)' }}>Email</label>
          <input required type="email" id="email" name="email" className="input-box" placeholder="you@email.com" />
        </div>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label htmlFor="subject" className="label-caps" style={{ fontSize: '11px', color: 'var(--muted)' }}>Subject</label>
        <input type="text" id="subject" name="subject" className="input-box" placeholder="Order inquiry, collaboration, etc." />
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label htmlFor="message" className="label-caps" style={{ fontSize: '11px', color: 'var(--muted)' }}>Message</label>
        <textarea
          required
          id="message"
          name="message"
          className="input-box"
          rows={6}
          placeholder="How can we help you?"
          style={{ resize: 'vertical' }}
        />
      </div>
      
      {status === 'error' && (
        <div style={{ color: '#ef4444', fontSize: '13px', background: '#fef2f2', padding: '12px', borderRadius: '8px', border: '1px solid #fecaca' }}>
          {errorMessage}
        </div>
      )}

      <div style={{ paddingTop: '8px' }}>
        <button 
          type="submit" 
          disabled={status === 'loading'}
          style={{ 
            width: '100%', 
            background: 'var(--ember)', 
            color: 'var(--white)', 
            padding: '18px 24px', 
            borderRadius: '0',
            fontSize: '13px',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            fontWeight: 600,
            border: 'none',
            cursor: status === 'loading' ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            opacity: status === 'loading' ? 0.8 : 1,
            transition: 'background 0.2s'
          }}
          onMouseOver={(e) => status !== 'loading' && (e.currentTarget.style.background = 'var(--gold-dark)')}
          onMouseOut={(e) => status !== 'loading' && (e.currentTarget.style.background = 'var(--ember)')}
        >
          {status === 'loading' ? <Loader2 size={18} className="animate-spin" /> : 'Send Message'}
        </button>
      </div>
    </form>
  );
}
