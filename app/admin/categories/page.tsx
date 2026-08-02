'use client';

import { useEffect, useState } from 'react';
import { Plus, Layers, Edit2, Trash2, X } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import { getDirectDriveLink } from '@/lib/utils/google-drive';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newCatName, setNewCatName] = useState('');
  const [newCatImage, setNewCatImage] = useState('');
  const supabase = createClient();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('created_at', { ascending: true });
    
    if (error) {
      console.error('Error fetching categories:', error);
      alert('Failed to load categories');
    } else if (data) {
      setCategories(data);
    }
    setIsLoading(false);
  };



  const openAddModal = () => {
    setModalMode('add');
    setEditingId(null);
    setNewCatName('');
    setNewCatImage('');
    setIsModalOpen(true);
  };

  const openEditModal = (category: any) => {
    setModalMode('edit');
    setEditingId(category.id);
    setNewCatName(category.name);
    setNewCatImage(category.image_url || '');
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName) return;

    const slug = newCatName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const formattedImageUrl = getDirectDriveLink(newCatImage);
    
    if (modalMode === 'add') {
      const newCat = {
        name: newCatName,
        slug,
        image_url: formattedImageUrl || null
      };
      
      const { error } = await supabase.from('categories').insert([newCat]);
      
      if (error) {
        console.error('Error adding category:', error);
        alert('Failed to add category. Are you logged in as an Admin?');
      } else {
        setIsModalOpen(false);
        fetchCategories();
      }
    } else if (modalMode === 'edit' && editingId) {
      const { error } = await supabase
        .from('categories')
        .update({ name: newCatName, slug, image_url: formattedImageUrl || null })
        .eq('id', editingId);
        
      if (error) {
        console.error('Error updating category:', error);
        alert('Failed to update category.');
      } else {
        setIsModalOpen(false);
        fetchCategories();
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      const { error } = await supabase.from('categories').delete().eq('id', id);
      if (error) {
        console.error('Error deleting category:', error);
        alert('Failed to delete category.');
      } else {
        fetchCategories();
      }
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    // Note: 'status' column doesn't exist in the current categories schema,
    // so this is a placeholder action until the schema is expanded.
    alert("Category status toggling is disabled pending database schema update.");
  };

  if (isLoading) {
    return <div style={{ padding: '48px', textAlign: 'center' }}>Loading categories from database...</div>;
  }

  return (
    <div style={{ padding: '32px 48px', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '48px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '1px solid var(--border-color)', paddingBottom: '24px' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--ember)', textTransform: 'uppercase', letterSpacing: '-0.01em', fontWeight: 400 }}>
            Categories
          </h1>
          <p className="label-caps" style={{ color: 'var(--muted)', marginTop: '8px' }}>
            {categories.length} existing categories
          </p>
        </div>
        <button onClick={openAddModal} className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={16} /> Add Category
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
        {[
          { label: 'Total Categories', value: categories.length.toString(), icon: Layers },
          { label: 'Active Categories', value: categories.length.toString(), icon: Layers },
          { label: 'Draft Categories', value: '0', icon: Layers },
        ].map(stat => (
          <div key={stat.label} style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px', display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ width: '48px', height: '48px', background: 'var(--cream-high)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: '1px solid var(--border-color)' }}>
              <stat.icon size={20} color="var(--gold-dark)" strokeWidth={1.5} />
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 400, color: 'var(--ember)' }}>{stat.value}</p>
              <p className="label-caps" style={{ color: 'var(--muted)', marginTop: '4px' }}>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead style={{ background: 'var(--cream-low)', borderBottom: '1px solid var(--border-color)' }}>
              <tr>
                {['Name', 'Slug', 'Products', 'Status', 'Actions'].map(h => (
                  <th key={h} className="label-caps" style={{ padding: '16px 24px', color: 'var(--muted)', textAlign: h === 'Actions' ? 'right' : 'left' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background-color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--cream)'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                  <td style={{ padding: '20px 24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ width: '40px', height: '40px', background: 'var(--cream-high)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)' }}>
                        <Layers size={16} color="var(--gold-dark)" />
                      </div>
                      <span style={{ fontSize: '15px', fontWeight: 500, color: 'var(--ember)' }}>{c.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '20px 24px', color: 'var(--muted)', fontSize: '14px' }}>/{c.slug}</td>
                  <td style={{ padding: '20px 24px' }}>
                    <span className="badge badge-outline">Active</span>
                  </td>
                  <td style={{ padding: '20px 24px' }}>
                    <button 
                      onClick={() => handleToggleStatus(c.id, c.status || 'Active')}
                      className="badge badge-gold"
                      style={{ border: 'none', cursor: 'pointer', transition: 'opacity 0.2s' }}
                      onMouseEnter={(e) => e.currentTarget.style.opacity = '0.7'}
                      onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                      title="Click to toggle status"
                    >
                      Active
                    </button>
                  </td>
                  <td style={{ padding: '20px 24px', textAlign: 'right' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '16px' }}>
                      <button onClick={() => openEditModal(c)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--gold-dark)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--muted)'} title="Edit Category">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => handleDelete(c.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--error)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--muted)'} title="Delete Category">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {categories.length === 0 && (
            <div style={{ padding: '48px', textAlign: 'center', color: 'var(--muted)' }}>
               No categories found in the database. Click "Add Category" to create one.
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: '20px' }}>
          <div style={{ background: 'var(--white)', padding: '32px', width: '100%', maxWidth: '500px', position: 'relative', border: '1px solid var(--border-color)' }}>
            <button 
              onClick={() => setIsModalOpen(false)}
              style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)' }}
            >
              <X size={24} />
            </button>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)', marginBottom: '24px' }}>
              {modalMode === 'add' ? 'Add New Category' : 'Edit Category'}
            </h2>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: 'var(--ember)' }}>Category Name *</label>
                <input 
                  type="text" 
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="e.g. Signature Candles"
                  required
                  style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', background: 'var(--cream-high)', outline: 'none' }}
                />
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 500, color: 'var(--ember)' }}>Image URL (Optional)</label>
                <input 
                  type="url" 
                  value={newCatImage}
                  onChange={(e) => setNewCatImage(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', background: 'var(--cream-high)', outline: 'none' }}
                />
                {newCatImage && (
                  <div style={{ marginTop: '16px', border: '1px solid var(--border-color)', padding: '8px', background: 'var(--cream)' }}>
                    <p style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '8px' }}>Image Preview:</p>
                    <img src={getDirectDriveLink(newCatImage)} alt="Preview" style={{ maxWidth: '100%', maxHeight: '200px', objectFit: 'contain' }} />
                  </div>
                )}
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '8px' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{ padding: '12px 24px', border: '1px solid var(--border-color)', background: 'transparent', cursor: 'pointer', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Cancel
                </button>
                <button type="submit" style={{ padding: '12px 24px', background: 'var(--ember)', color: 'var(--white)', border: 'none', cursor: 'pointer', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
