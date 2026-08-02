'use client';

import { useState } from 'react';
import { Edit2, Trash2, Plus, MapPin } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export type Address = {
  id: string;
  is_default: boolean;
  name: string;
  flat_no?: string;
  street: string;
  landmark?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
};

interface AddressManagerProps {
  initialAddresses: Address[];
}

export default function AddressManager({ initialAddresses }: AddressManagerProps) {
  const [addresses, setAddresses] = useState<Address[]>(initialAddresses);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState<Partial<Address>>({
    name: '', flat_no: '', street: '', landmark: '', city: '', state: '', zip: '', country: '', phone: '', is_default: false
  });

  const supabase = createClient();

  const handleOpenForm = (address?: Address) => {
    if (address) {
      setFormData(address);
      setEditingId(address.id);
    } else {
      setFormData({ name: '', flat_no: '', street: '', landmark: '', city: '', state: '', zip: '', country: '', phone: '', is_default: addresses.length === 0 });
      setEditingId(null);
    }
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) return;

    try {
      let savedAddress: Address;

      if (editingId) {
        // Update
        const { data, error } = await supabase
          .from('addresses')
          .update(formData)
          .eq('id', editingId)
          .select()
          .single();
          
        if (error) throw error;
        savedAddress = data;
        setAddresses(addresses.map(a => a.id === editingId ? data : a));
      } else {
        // Insert
        const { data, error } = await supabase
          .from('addresses')
          .insert({ ...formData, user_id: session.user.id })
          .select()
          .single();
          
        if (error) throw error;
        savedAddress = data;
        setAddresses([...addresses, data]);
      }

      // If this was set as default, remove default from others
      if (savedAddress.is_default) {
        const others = addresses.filter(a => a.id !== savedAddress.id);
        for (const other of others) {
          if (other.is_default) {
            await supabase.from('addresses').update({ is_default: false }).eq('id', other.id);
          }
        }
        setAddresses(prev => prev.map(a => a.id === savedAddress.id ? a : { ...a, is_default: false }));
      }

      handleCloseForm();
    } catch (err) {
      console.error('Error saving address:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this address?')) return;
    
    // Optimistic delete
    setAddresses(addresses.filter(a => a.id !== id));
    await supabase.from('addresses').delete().eq('id', id);
  };

  const handleSetDefault = async (id: string) => {
    // Optimistic update
    setAddresses(addresses.map(a => ({ ...a, is_default: a.id === id })));
    
    await supabase.from('addresses').update({ is_default: true }).eq('id', id);
    // Remove default from others
    const others = addresses.filter(a => a.id !== id);
    for (const other of others) {
      await supabase.from('addresses').update({ is_default: false }).eq('id', other.id);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '32px', borderBottom: '1px solid var(--border-color)', paddingBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <MapPin size={24} color="var(--gold-dark)" />
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)' }}>Address Book</h2>
        </div>
        {!showForm && (
          <button onClick={() => handleOpenForm()} className="btn btn-gold label-caps" style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Plus size={14} /> Add New Address
          </button>
        )}
      </div>

      {showForm ? (
        <form onSubmit={handleSubmit} style={{ background: 'var(--cream)', padding: '32px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '24px' }}>
            {editingId ? 'Edit Address' : 'Add New Address'}
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '24px' }}>
            <div>
              <label className="label-caps" style={{ display: 'block', fontSize: '10px', marginBottom: '8px' }}>Full Name</label>
              <input required value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label className="label-caps" style={{ display: 'block', fontSize: '10px', marginBottom: '8px' }}>Phone (10-digit Indian)</label>
              <input 
                required 
                type="tel"
                maxLength={10}
                pattern="[6-9][0-9]{9}"
                title="Please enter a valid 10-digit Indian phone number starting with 6, 7, 8, or 9"
                value={formData.phone || ''} 
                onChange={e => {
                  const val = e.target.value.replace(/\D/g, '');
                  if (val.length <= 10) setFormData({...formData, phone: val});
                }} 
                style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)' }} 
              />
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label className="label-caps" style={{ display: 'block', fontSize: '10px', marginBottom: '8px' }}>Flat/House/Building No. *</label>
            <input required value={formData.flat_no || ''} onChange={e => setFormData({...formData, flat_no: e.target.value})} style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)' }} />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label className="label-caps" style={{ display: 'block', fontSize: '10px', marginBottom: '8px' }}>Street/Area *</label>
            <input required value={formData.street || ''} onChange={e => setFormData({...formData, street: e.target.value})} style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)' }} />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label className="label-caps" style={{ display: 'block', fontSize: '10px', marginBottom: '8px' }}>Landmark (Optional)</label>
            <input value={formData.landmark || ''} onChange={e => setFormData({...formData, landmark: e.target.value})} style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '24px', marginBottom: '24px' }}>
            <div>
              <label className="label-caps" style={{ display: 'block', fontSize: '10px', marginBottom: '8px' }}>City</label>
              <input required value={formData.city || ''} onChange={e => setFormData({...formData, city: e.target.value})} style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label className="label-caps" style={{ display: 'block', fontSize: '10px', marginBottom: '8px' }}>State</label>
              <input required value={formData.state || ''} onChange={e => setFormData({...formData, state: e.target.value})} style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label className="label-caps" style={{ display: 'block', fontSize: '10px', marginBottom: '8px' }}>ZIP Code</label>
              <input required value={formData.zip || ''} onChange={e => setFormData({...formData, zip: e.target.value})} style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)' }} />
            </div>
            <div>
              <label className="label-caps" style={{ display: 'block', fontSize: '10px', marginBottom: '8px' }}>Country</label>
              <input required value={formData.country || ''} onChange={e => setFormData({...formData, country: e.target.value})} style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)' }} />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '32px' }}>
            <input type="checkbox" id="is_default" checked={formData.is_default || false} onChange={e => setFormData({...formData, is_default: e.target.checked})} />
            <label htmlFor="is_default" style={{ fontSize: '14px' }}>Set as default shipping address</label>
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <button type="submit" disabled={loading} className="btn btn-primary label-caps" style={{ padding: '12px 32px' }}>
              {loading ? 'Saving...' : 'Save Address'}
            </button>
            <button type="button" onClick={handleCloseForm} className="label-caps" style={{ padding: '12px 32px', background: 'transparent', border: '1px solid var(--border-color)', cursor: 'pointer' }}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          {addresses.length === 0 && (
            <div style={{ padding: '40px', textAlign: 'center', border: '1px dashed var(--border-color)', color: 'var(--muted)' }}>
              No addresses saved yet.
            </div>
          )}
          
          {addresses.map((address) => (
            <div key={address.id} style={{ 
              border: address.is_default ? '1px solid var(--gold)' : '1px solid var(--border-color)', 
              padding: '24px', 
              position: 'relative', 
              background: address.is_default ? 'rgba(201,168,76,0.03)' : 'transparent',
              display: 'flex',
              flexDirection: 'column',
            }}>
              
              {address.is_default && (
                <span className="label-caps" style={{ position: 'absolute', top: 0, right: 0, background: 'var(--gold)', color: 'var(--ember)', padding: '6px 12px', fontSize: '9px', fontWeight: 600 }}>
                  Default
                </span>
              )}

              <div style={{ marginBottom: '32px', flex: 1 }}>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 600, color: 'var(--ember)', marginBottom: '12px' }}>{address.name}</p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6 }}>
                  {address.flat_no && <>{address.flat_no}<br /></>}
                  {address.street}<br />
                  {address.landmark && <>{address.landmark}<br /></>}
                  {address.city}, {address.state} {address.zip}<br />
                  {address.country}
                </p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--muted)', marginTop: '12px' }}>
                  {address.phone}
                </p>
              </div>

              <div style={{ display: 'flex', gap: '24px', paddingTop: '24px', borderTop: '1px solid var(--border-color)' }}>
                <button onClick={() => handleOpenForm(address)} className="label-caps hover-gold" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.2s ease' }}>
                  <Edit2 size={12} /> Edit
                </button>
                {!address.is_default && (
                  <button onClick={() => handleSetDefault(address.id)} className="label-caps hover-gold" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.2s ease' }}>
                    Set Default
                  </button>
                )}
                {!address.is_default && (
                  <button onClick={() => handleDelete(address.id)} className="label-caps hover-red" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--muted)', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.2s ease', marginLeft: 'auto' }}>
                    <Trash2 size={12} /> Delete
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
