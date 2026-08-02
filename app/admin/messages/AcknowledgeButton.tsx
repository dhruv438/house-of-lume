'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { deleteMessageAction } from './actions';

export default function AcknowledgeButton({ messageId }: { messageId: string }) {
  const [loading, setLoading] = useState(false);

  const handleAcknowledge = async () => {
    setLoading(true);
    await deleteMessageAction(messageId);
    // Page will automatically revalidate and hide the message
  };

  return (
    <button 
      onClick={handleAcknowledge}
      disabled={loading}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '12px',
        fontWeight: 500,
        color: 'var(--white)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        padding: '8px 16px',
        background: 'var(--success, #10b981)',
        borderRadius: '999px',
        border: 'none',
        cursor: loading ? 'not-allowed' : 'pointer',
        opacity: loading ? 0.7 : 1,
        transition: 'all 0.2s ease',
      }}
    >
      {loading ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle2 size={14} />}
      {loading ? 'Clearing...' : 'Acknowledge'}
    </button>
  );
}
