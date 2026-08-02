import Link from 'next/link';
import { ArrowLeft, Save, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';
import { getPostBySlug } from '@/data/blog';
import { notFound } from 'next/navigation';

export default async function AdminEditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const post = await getPostBySlug(resolvedParams.id);
  
  if (!post) {
    notFound();
  }

  return (
    <div style={{ padding: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Link href="/admin/blog" style={{ color: 'var(--muted)', display: 'flex', alignItems: 'center', transition: 'color 0.2s ease' }}>
            <ArrowLeft size={20} />
          </Link>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)' }}>Edit Article</h1>
        </div>
        <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Save size={16} /> Update Post
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
        
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Article Title</label>
                <input type="text" defaultValue={post.title} style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '16px', outline: 'none' }} />
              </div>
              
              <div>
                <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Excerpt</label>
                <textarea rows={3} defaultValue={post.excerpt} style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none', resize: 'vertical' }} />
              </div>

              <div>
                <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>HTML Content</label>
                <textarea rows={15} defaultValue={post.content} style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'monospace', fontSize: '13px', outline: 'none', resize: 'vertical' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '24px' }}>Publishing</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Category</label>
                <input type="text" defaultValue={post.category} style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} />
              </div>
              <div>
                <label className="label-caps" style={{ color: 'var(--ember)', display: 'block', marginBottom: '8px' }}>Read Time</label>
                <input type="text" defaultValue={post.readTime} style={{ width: '100%', padding: '12px', background: 'var(--cream)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-body)', fontSize: '14px', outline: 'none' }} />
              </div>
            </div>
          </div>

          <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)', padding: '32px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ember)', marginBottom: '24px' }}>Hero Image</h2>
            
            <div style={{ position: 'relative', aspectRatio: '16/9', border: '1px solid var(--gold)', marginBottom: '24px' }}>
              <Image src={post.image} alt={post.title} fill style={{ objectFit: 'cover' }} />
            </div>

            <div style={{ border: '1px dashed var(--border-color)', padding: '24px', textAlign: 'center', background: 'var(--cream)' }}>
              <ImageIcon size={24} color="var(--muted)" style={{ margin: '0 auto 8px' }} />
              <button className="btn btn-outline" style={{ padding: '4px 12px', fontSize: '10px' }}>Replace Image</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
