'use client';

import { useState } from 'react';
import { Save, Truck, DollarSign, Bell, Shield, Phone, Tag, Loader2 } from 'lucide-react';
import { saveSettingsAction } from './actions';

export default function SettingsClient({ initialSettings }: { initialSettings: Record<string, string> }) {
  const [activeTab, setActiveTab] = useState('contact');
  const [settings, setSettings] = useState(initialSettings);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSave = async () => {
    setLoading(true);
    setMessage('');
    
    const result = await saveSettingsAction(settings);
    
    if (result.success) {
      setMessage('Settings saved successfully!');
      setTimeout(() => setMessage(''), 3000);
    } else {
      setMessage('Failed to save settings.');
    }
    setLoading(false);
  };

  const handleChange = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const tabs = [
    { id: 'contact', label: 'Contact Info', icon: Phone },
    { id: 'shipping', label: 'Shipping & Delivery', icon: Truck },
    { id: 'promotions', label: 'Promotions', icon: Tag },
    { id: 'taxes', label: 'Taxes & Duties', icon: DollarSign },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy & Legal', icon: Shield },
  ];

  return (
    <div style={{ padding: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)' }}>Store Settings</h1>
          <p className="label-caps" style={{ color: 'var(--muted)', marginTop: '8px' }}>Manage global configurations</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {message && <span style={{ fontSize: '12px', fontWeight: 600, color: message.includes('Failed') ? 'red' : 'green' }}>{message}</span>}
          <button 
            onClick={handleSave}
            disabled={loading}
            className="btn btn-primary" 
            style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: loading ? 0.7 : 1, background: 'var(--ember)', color: 'var(--white)', padding: '12px 24px', border: 'none', borderRadius: '999px', cursor: 'pointer' }}
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} Save Changes
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '48px' }}>
        
        {/* Navigation Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {tabs.map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                padding: '16px', 
                background: activeTab === tab.id ? 'var(--white)' : 'transparent', 
                border: `1px solid ${activeTab === tab.id ? 'var(--gold)' : 'transparent'}`,
                borderRadius: '8px',
                color: activeTab === tab.id ? 'var(--ember)' : 'var(--muted)', 
                cursor: 'pointer', 
                textAlign: 'left', 
                fontWeight: activeTab === tab.id ? 600 : 400 
              }}
            >
              <tab.icon size={18} color={activeTab === tab.id ? 'var(--gold-dark)' : 'currentColor'} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          {activeTab === 'contact' && (
            <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px', borderRadius: '12px' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '8px' }}>Public Contact Information</h2>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--muted)', marginBottom: '24px' }}>These details will be displayed publicly on your Contact Us page and footer.</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                  <div>
                    <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px', fontSize: '11px' }}>Support Email</label>
                    <input 
                      type="email" 
                      value={settings.contact_email || ''} 
                      onChange={e => handleChange('contact_email', e.target.value)}
                      placeholder="hello@houseoflume.in"
                      style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', borderRadius: '8px', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} 
                    />
                  </div>
                  <div>
                    <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px', fontSize: '11px' }}>Support Phone</label>
                    <input 
                      type="text" 
                      value={settings.contact_phone || ''} 
                      onChange={e => handleChange('contact_phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', borderRadius: '8px', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} 
                    />
                  </div>
                </div>

                <div>
                  <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px', fontSize: '11px' }}>Business Hours (Subtext)</label>
                  <input 
                    type="text" 
                    value={settings.contact_hours || ''} 
                    onChange={e => handleChange('contact_hours', e.target.value)}
                    placeholder="Mon–Sat, 10am–6pm IST"
                    style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', borderRadius: '8px', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} 
                  />
                </div>

                <div>
                  <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px', fontSize: '11px' }}>Studio Address</label>
                  <textarea 
                    value={settings.contact_address || ''} 
                    onChange={e => handleChange('contact_address', e.target.value)}
                    placeholder="Bangalore, Karnataka, India"
                    rows={3}
                    style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', borderRadius: '8px', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none', resize: 'vertical' }} 
                  />
                </div>

                <div>
                  <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px', fontSize: '11px' }}>Instagram URL</label>
                  <input 
                    type="url" 
                    value={settings.social_instagram || ''} 
                    onChange={e => handleChange('social_instagram', e.target.value)}
                    placeholder="https://instagram.com/houseoflume"
                    style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', borderRadius: '8px', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} 
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px', borderRadius: '12px' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '8px' }}>Domestic Shipping Rates</h2>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--muted)', marginBottom: '24px' }}>Configure flat rates for domestic deliveries (in INR).</p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ flex: 1 }}>
                      <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Standard Shipping (5-7 Days)</label>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ color: 'var(--muted)' }}>₹</span>
                        <input 
                          type="number" 
                          value={settings.shipping_standard_rate || '99'} 
                          onChange={(e) => handleChange('shipping_standard_rate', e.target.value)}
                          style={{ width: '120px', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', borderRadius: '8px', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} 
                        />
                      </div>
                    </div>
                    <div style={{ flex: 1 }}>
                      <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Free Shipping Threshold</label>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ color: 'var(--muted)' }}>₹</span>
                        <input 
                          type="number" 
                          value={settings.shipping_free_threshold || '999'} 
                          onChange={(e) => handleChange('shipping_free_threshold', e.target.value)}
                          style={{ width: '120px', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', borderRadius: '8px', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} 
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Expedited Shipping (2-3 Days)</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'var(--muted)' }}>₹</span>
                      <input 
                        type="number" 
                        value={settings.shipping_expedited_rate || '199'} 
                        onChange={(e) => handleChange('shipping_expedited_rate', e.target.value)}
                        style={{ width: '120px', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', borderRadius: '8px', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} 
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px', borderRadius: '12px' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '8px' }}>International Shipping</h2>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--muted)', marginBottom: '24px' }}>International delivery is currently disabled for your store.</p>
              </div>
            </div>
          )}

          {activeTab === 'promotions' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px', borderRadius: '12px' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '8px' }}>Bundle Builder Settings</h2>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--muted)', marginBottom: '24px' }}>Configure the discount applied when customers build a custom bundle.</p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>
                  <div>
                    <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Bundle Discount Percentage</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input 
                        type="number" 
                        value={settings.bundle_discount_rate || '15'} 
                        onChange={(e) => handleChange('bundle_discount_rate', e.target.value)}
                        style={{ width: '120px', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', borderRadius: '8px', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} 
                      />
                      <span style={{ color: 'var(--muted)', fontWeight: 500 }}>% OFF</span>
                    </div>
                    <p style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '8px' }}>This discount is applied when a customer selects 4 to 6 items in the Bundle Builder.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab !== 'contact' && activeTab !== 'shipping' && activeTab !== 'promotions' && (
            <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '64px 32px', borderRadius: '12px', textAlign: 'center' }}>
              <p style={{ color: 'var(--muted)' }}>This section is currently under development.</p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
