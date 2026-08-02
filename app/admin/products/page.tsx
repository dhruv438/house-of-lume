'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Plus, Search, Edit, Trash2, ToggleLeft, ToggleRight, X } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { Product } from '@/types/product';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import { createClient } from '@/lib/supabase/client';
import { getDirectDriveLink } from '@/lib/utils/google-drive';



export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<any[]>([]);

  // Form State
  const [editId, setEditId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    original_price: '',
    stock: '',
    scent_family: '',
    burn_time: '',
    approx_weight: '',
    description: '',
    images: [''],
    category_id: '',
    colors: '',
    scent_notes: '',
    weight_grams: '500',
    dimensions_cm: '15x10x10',
  });

  const supabase = createClient();

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const { data } = await supabase.from('categories').select('*').order('name');
    if (data) {
      setCategories(data);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*, category:categories(id, name), variants:product_variants(*)')
      .order('created_at', { ascending: false });

    if (data) {
      setProducts(data.map((item: any) => ({
        id: item.id,
        name: item.name,
        slug: item.slug,
        description: item.description,
        price: Number(item.price),
        originalPrice: item.original_price ? Number(item.original_price) : undefined,
        stock: item.stock,
        categoryId: item.category_id,
        category: item.category,
        image: item.image,
        images: item.images,
        isNew: item.is_new,
        isBestSeller: item.is_best_seller,
        isFeatured: item.is_featured,
        scentFamily: item.scent_family,
        scentNotes: item.scent_notes,
        burnTime: item.burn_time,
        rating: Number(item.rating),
        reviewCount: item.review_count,
        createdAt: item.created_at,
        isActive: item.is_active !== undefined ? item.is_active : true,
        colors: item.colors || [],
      })));
    } else if (error) {
      console.error('Failed to fetch products from DB:', error);
    }
    setLoading(false);
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggleActive = async (id: string, currentStatus: boolean) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, is_active: !currentStatus } : p));
    const { error } = await supabase.from('products').update({ is_active: !currentStatus }).eq('id', id);
    if (error) {
      setProducts(prev => prev.map(p => p.id === id ? { ...p, is_active: currentStatus } : p));
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (!error) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
    setDeleteId(null);
  };

  const handleOpenAdd = () => {
    setEditId(null);
    setFormData({
      name: '',
      price: '',
      original_price: '',
      stock: '',
      scent_family: '',
      burn_time: '',
      approx_weight: '',
      description: '',
      images: [''],
      category_id: categories[0]?.id || '',
      colors: '',
      scent_notes: '',
      weight_grams: '500',
      dimensions_cm: '15x10x10',
    });
    setAddOpen(true);
  };

  const handleOpenEdit = (product: any) => {
    setEditId(product.id);
    setFormData({
      name: product.name || '',
      price: String(product.price || ''),
      original_price: String(product.originalPrice || ''),
      stock: String(product.stock || ''),
      scent_family: product.scentFamily || '',
      burn_time: product.burnTime || '',
      approx_weight: product.approxWeight || '',
      description: product.description || '',
      images: product.images && product.images.length > 0 ? product.images : [product.image || ''],
      category_id: product.categoryId || '',
      colors: product.colors?.join(', ') || '',
      scent_notes: product.scentNotes?.join(', ') || '',
      weight_grams: product.weight_grams ? String(product.weight_grams) : '500',
      dimensions_cm: product.dimensions_cm || '15x10x10',
    });
    setAddOpen(true);
  };



  const handleAddImage = () => {
    setFormData({ ...formData, images: [...formData.images, ''] });
  };

  const handleUpdateImage = (index: number, value: string) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData({ ...formData, images: newImages });
  };

  const handleRemoveImage = (index: number) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData({ ...formData, images: newImages });
  };


  const handleSaveProduct = async () => {
    if (!formData.name || !formData.price) {
      alert('Please fill in Product Name and Price.');
      return;
    }

    const slug = formData.name.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const payload = {
      name: formData.name,
      slug: slug,
      description: formData.description,
      price: Number(formData.price),
      original_price: formData.original_price ? Number(formData.original_price) : null,
      stock: formData.stock ? Number(formData.stock) : 0,
      image: getDirectDriveLink(formData.images.filter(url => url.trim() !== '')[0]) || '/product-1.png',
      images: formData.images.filter(url => url.trim() !== '').map(getDirectDriveLink),
      scent_family: formData.scent_family,
      burn_time: formData.burn_time,
      approx_weight: formData.approx_weight,
      category_id: formData.category_id || null,
      is_active: true,
      colors: formData.colors.split(',').map(s => s.trim()).filter(Boolean),
      scent_notes: formData.scent_notes.split(',').map(s => s.trim()).filter(Boolean),
      weight_grams: formData.weight_grams ? Number(formData.weight_grams) : 500,
      dimensions_cm: formData.dimensions_cm || '15x10x10',
    };

    let savedProductId = editId;

    if (editId) {
      const { error } = await supabase
        .from('products')
        .update(payload)
        .eq('id', editId);
      if (error) {
        alert('Error updating product: ' + error.message);
        return;
      }
    } else {
      const { data, error } = await supabase
        .from('products')
        .insert([payload])
        .select()
        .single();
      
      if (error) {
        alert('Error saving product: ' + error.message);
        return;
      }
      savedProductId = data.id;
    }



    fetchProducts();
    setAddOpen(false);
  };

  return (
    <div className="p-8 lg:p-12 max-w-7xl mx-auto space-y-12">
      <div className="flex items-center justify-between border-b border-gray-200 pb-6">
        <div>
          <h1 className="font-cormorant text-4xl text-foreground uppercase tracking-tight font-bold">Products</h1>
          <p className="font-montserrat text-xs tracking-widest uppercase text-foreground/50 mt-4">{products.length} total products</p>
        </div>
        <Button onClick={handleOpenAdd} className="flex items-center gap-2">
          <Plus size={16} /> Add Product
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search size={16} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" />
        <input
          type="text"
          placeholder="SEARCH PRODUCTS..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-4 border border-gray-200 font-montserrat text-xs tracking-widest text-foreground focus:outline-none focus:border-foreground bg-white transition-colors"
        />
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#fcfcfc] border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 font-montserrat text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/60">Product</th>
                <th className="px-6 py-4 font-montserrat text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/60">Price</th>
                <th className="px-6 py-4 font-montserrat text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/60">Stock</th>
                <th className="px-6 py-4 font-montserrat text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/60">Status</th>
                <th className="px-6 py-4 font-montserrat text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/60">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-foreground/50 font-montserrat text-xs tracking-widest">
                    LOADING PRODUCTS...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-foreground/50 font-montserrat text-xs tracking-widest">
                    NO PRODUCTS FOUND
                  </td>
                </tr>
              ) : filtered.map((product: any) => {
                const totalStock = product.stock;

                return (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="relative w-12 h-12 bg-gray-100 border border-gray-200 shrink-0 overflow-hidden">
                          <Image
                            src={getDirectDriveLink((product.images && product.images[0]) || product.image || '/product-1.png')} 
                            alt={product.name} 
                            fill
                            sizes="48px"
                            style={{ objectFit: 'cover' }} 
                            onError={(e) => { e.currentTarget.srcset = ''; e.currentTarget.src = '/product-1.png'; }}
                          />
                        </div>
                        <div>
                          <p className="font-montserrat text-xs font-semibold text-foreground tracking-wider">{product.name}</p>
                          <p className="font-montserrat text-[10px] uppercase tracking-widest text-foreground/50 mt-1">{product.scentFamily}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div>
                        <p className="font-montserrat text-sm font-semibold text-foreground">${formatPrice(product.price)}</p>
                        {product.originalPrice && (
                          <p className="font-montserrat text-[10px] text-foreground/40 line-through mt-0.5">${formatPrice(product.originalPrice)}</p>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`font-montserrat text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${totalStock <= 5 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                        {totalStock}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <button onClick={() => toggleActive(product.id, product.is_active)} className="cursor-pointer transition-colors hover:text-(--gold-accent) text-foreground/40">
                        {product.is_active
                          ? <ToggleRight size={28} className="text-(--gold-accent)" strokeWidth={1.5} />
                          : <ToggleLeft size={28} strokeWidth={1.5} />
                        }
                      </button>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <button onClick={() => handleOpenEdit(product)} className="text-foreground/40 hover:text-(--gold-accent) transition-colors cursor-pointer"><Edit size={16} strokeWidth={1.5} /></button>
                        <button onClick={() => setDeleteId(product.id)} className="text-foreground/40 hover:text-red-500 transition-colors cursor-pointer"><Trash2 size={16} strokeWidth={1.5} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title={editId ? "EDIT PRODUCT" : "ADD NEW PRODUCT"} size="lg">
        <div className="space-y-6 font-montserrat h-[70vh] overflow-y-auto pr-2 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input id="prod-name" label="Product Name" placeholder="Golden Oud Pillar" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            <Input id="prod-price" label="Price (₹)" type="number" placeholder="849" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input id="prod-compare" label="Compare Price (₹)" type="number" placeholder="1200" value={formData.original_price} onChange={(e) => setFormData({ ...formData, original_price: e.target.value })} />
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label className="label-caps" style={{ fontSize: '11px', color: 'var(--muted)' }}>Category</label>
              <select
                value={formData.category_id}
                onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                className="w-full px-4 py-3.5 border border-gray-200 text-xs tracking-wide text-foreground focus:outline-none focus:border-foreground bg-white"
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input id="prod-scent" label="Scent Family" placeholder="Oud & Amber" value={formData.scent_family} onChange={(e) => setFormData({ ...formData, scent_family: e.target.value })} />
            <Input id="prod-burn" label="Burn Time" placeholder="45–50 hrs" value={formData.burn_time} onChange={(e) => setFormData({ ...formData, burn_time: e.target.value })} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Input id="prod-weight" label="Approx Weight" placeholder="250g" value={formData.approx_weight} onChange={(e) => setFormData({ ...formData, approx_weight: e.target.value })} />
            <Input id="prod-weight-grams" type="number" label="Shiprocket Weight (g)" placeholder="500" value={formData.weight_grams} onChange={(e) => setFormData({ ...formData, weight_grams: e.target.value })} />
            <Input id="prod-dim" label="Shiprocket Dims (cm)" placeholder="15x10x10" value={formData.dimensions_cm} onChange={(e) => setFormData({ ...formData, dimensions_cm: e.target.value })} />
          </div>
          
          <div className="border border-gray-200 p-4 bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <label className="text-[10px] font-bold text-foreground uppercase tracking-widest">Product Images</label>
              <Button type="button" variant="outline" size="sm" onClick={handleAddImage} className="text-[10px] px-3 py-1">
                + Add Image
              </Button>
            </div>
            <div className="space-y-4">
              {formData.images.map((img, index) => (
                <div key={index} className="flex gap-4 items-end bg-white p-3 border border-gray-200">
                  <div className="flex-1">
                    <Input 
                      id={`img-url-${index}`} 
                      label={index === 0 ? "Primary Image URL" : `Image ${index + 1} URL`} 
                      placeholder="https://..." 
                      value={img} 
                      onChange={(e) => handleUpdateImage(index, e.target.value)} 
                    />
                  </div>
                  {formData.images.length > 1 && (
                    <button type="button" onClick={() => handleRemoveImage(index)} className="p-3 mb-0.5 text-red-500 hover:bg-red-50 border border-transparent">
                      <X size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <div className="border border-gray-200 p-4 bg-gray-50 space-y-4">
            <h3 className="text-[10px] font-bold text-foreground uppercase tracking-widest mb-4">Available Options</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Input id="prod-colors" label="Available Colors (comma separated)" placeholder="Pink, Blue, Yellow" value={formData.colors} onChange={(e) => setFormData({ ...formData, colors: e.target.value })} />
              </div>
              <div>
                <Input id="prod-scents" label="Available Scents (comma separated)" placeholder="Vanilla, Rose, Citrus" value={formData.scent_notes} onChange={(e) => setFormData({ ...formData, scent_notes: e.target.value })} />
              </div>
            </div>
            <div className="pt-2">
              <Input id="prod-stock" label="Total Product Stock" type="number" placeholder="24" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: e.target.value })} />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-foreground uppercase tracking-widest block mb-2">Description</label>
            <textarea className="w-full px-4 py-4 border border-gray-200 text-xs tracking-wide text-foreground focus:outline-none focus:border-foreground resize-none transition-colors" rows={4} placeholder="Enter detailed product description..." value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
          </div>
          
          <div className="flex justify-end gap-4 pt-4 border-t border-gray-100">
            <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveProduct}>Save Product</Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="DELETE PRODUCT" size="sm">
        <p className="font-montserrat text-sm text-foreground/70 mb-8">Are you sure? This action cannot be undone.</p>
        <div className="flex justify-end gap-4">
          <Button variant="outline" onClick={() => setDeleteId(null)}>Cancel</Button>
          <Button onClick={() => deleteId && handleDelete(deleteId)} className="bg-red-600 hover:bg-red-700 text-white">Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
