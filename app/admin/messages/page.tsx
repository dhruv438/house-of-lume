import { createClient } from '@supabase/supabase-js';
import { Mail, Search, MessageSquare } from 'lucide-react';
import AcknowledgeButton from './AcknowledgeButton';

export const metadata = {
  title: 'Messages | Admin',
};

export default async function AdminMessagesPage() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  const { data: messages, error } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching messages:', error);
  }

  return (
    <div style={{ padding: '48px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '48px' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--ember)', marginBottom: '8px' }}>
            Messages
          </h1>
          <p style={{ color: 'var(--muted)' }}>
            Customer inquiries and support requests from the Contact page.
          </p>
        </div>
      </div>

      <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden' }}>
        
        {/* Header/Controls */}
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--cream-high)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--ember)' }}>
            <Mail size={20} />
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', margin: 0 }}>Inbox</h2>
            <span style={{ background: 'var(--gold)', color: 'var(--ember)', padding: '2px 8px', borderRadius: '999px', fontSize: '11px', fontWeight: 600 }}>
              {messages?.length || 0}
            </span>
          </div>
        </div>

        {/* Messages List */}
        {!messages || messages.length === 0 ? (
          <div style={{ padding: '64px 32px', textAlign: 'center' }}>
            <div style={{ width: '64px', height: '64px', background: 'var(--cream)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: 'var(--muted)' }}>
              <MessageSquare size={24} />
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--ember)', marginBottom: '8px' }}>No messages yet</h3>
            <p style={{ color: 'var(--muted)', fontSize: '14px' }}>When customers use the contact form, their messages will appear here.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {messages.map((msg: any) => (
              <div 
                key={msg.id} 
                style={{ 
                  padding: '32px 24px', 
                  borderBottom: '1px solid var(--border-color)',
                  display: 'grid',
                  gridTemplateColumns: '250px 1fr 150px',
                  gap: '32px',
                  background: 'var(--white)'
                }}
              >
                {/* Sender Info */}
                <div>
                  <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ember)', marginBottom: '4px' }}>
                    {msg.name}
                  </h3>
                  <a href={`mailto:${msg.email}`} style={{ fontSize: '13px', color: 'var(--muted)', textDecoration: 'underline' }}>
                    {msg.email}
                  </a>
                </div>

                {/* Message Content */}
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ember)', marginBottom: '8px' }}>
                    {msg.subject || 'No Subject'}
                  </h4>
                  <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                    {msg.message}
                  </p>
                  
                  
                  <div style={{ marginTop: '16px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <a 
                      href={`mailto:${msg.email}?subject=Re: ${msg.subject || 'Your Inquiry to House of Lume'}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '12px',
                        fontWeight: 500,
                        color: 'var(--ember)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        padding: '8px 16px',
                        background: 'var(--cream)',
                        borderRadius: '999px',
                        border: '1px solid var(--border-color)',
                        textDecoration: 'none'
                      }}
                    >
                      <Mail size={14} />
                      Reply via Email
                    </a>
                    
                    <AcknowledgeButton messageId={msg.id} />
                  </div>
                </div>

                {/* Meta */}
                <div style={{ textAlign: 'right' }}>
                  <p className="label-caps" style={{ color: 'var(--muted)', fontSize: '10px' }}>
                    {new Date(msg.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                  <p style={{ color: 'var(--muted)', fontSize: '12px', marginTop: '4px' }}>
                    {new Date(msg.created_at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
