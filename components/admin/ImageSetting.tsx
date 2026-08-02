'use client';

import { useState } from 'react';
import { Save, Image as ImageIcon } from 'lucide-react';
import { useFormStatus } from 'react-dom';

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button 
      type="submit" 
      disabled={pending}
      style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '8px', 
        padding: '8px 16px', 
        background: 'var(--ember)', 
        color: 'var(--white)', 
        border: 'none', 
        cursor: pending ? 'not-allowed' : 'pointer',
        opacity: pending ? 0.7 : 1,
        fontFamily: 'var(--font-display)',
        fontSize: '14px'
      }}
    >
      <Save size={16} /> {pending ? 'Saving...' : 'Save'}
    </button>
  );
}

function getPreviewUrl(url: string) {
  if (!url) return '';
  if (url.includes('drive.google.com')) {
    const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1000`;
    }
  }
  return url;
}

interface ImageSettingProps {
  name: string;
  title: string;
  description: string;
  defaultValue: string;
  previewHeight?: string;
  previewWidth?: string;
}

export default function ImageSetting({
  name,
  title,
  description,
  defaultValue,
  previewHeight = '120px',
  previewWidth = '240px'
}: ImageSettingProps) {
  const [value, setValue] = useState(defaultValue);
  const previewUrl = getPreviewUrl(value);

  return (
    <div style={{ background: 'var(--cream)', padding: '24px', border: '1px solid var(--border-color)' }}>
      <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--ember)', marginBottom: '8px' }}>
        <ImageIcon size={20} color="var(--gold-dark)" />
        {title}
      </label>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--muted)', marginBottom: '16px' }}>
        {description}
      </p>

      <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <input 
            type="text" 
            name={name}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="https://..."
            style={{ width: '100%', padding: '12px', background: 'var(--white)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} 
          />
          <div style={{ marginTop: '16px' }}>
            <SaveButton />
          </div>
        </div>

        {/* Live Preview on Right */}
        <div style={{ height: previewHeight, width: previewWidth, flexShrink: 0, borderRadius: '4px', overflow: 'hidden', border: '1px solid var(--border-color)', background: 'var(--white)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', fontSize: '12px' }}>
          {previewUrl ? (
            <img src={previewUrl} alt={`${title} preview`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(e) => e.currentTarget.style.display = 'none'} />
          ) : (
            'No Image'
          )}
        </div>
      </div>
    </div>
  );
}
