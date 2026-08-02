import Link from 'next/link';
import { PenTool, Plus, Edit2, Trash2 } from 'lucide-react';
import { getBlogPosts } from '@/data/blog';

export default async function AdminBlogPage() {
  const posts = await getBlogPosts();

  return (
    <div style={{ padding: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)' }}>Journal Entries</h1>
          <p className="label-caps" style={{ color: 'var(--muted)', marginTop: '8px' }}>Manage your blog posts</p>
        </div>
        <button className="btn btn-gold" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={16} /> New Article
        </button>
      </div>

      <div style={{ background: 'var(--white)', border: '1px solid var(--border-color)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-body)', fontSize: '14px', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', background: 'var(--cream-high)' }}>
              <th style={{ padding: '16px 24px', color: 'var(--muted)', fontWeight: 600 }}>Title</th>
              <th style={{ padding: '16px 24px', color: 'var(--muted)', fontWeight: 600 }}>Category</th>
              <th style={{ padding: '16px 24px', color: 'var(--muted)', fontWeight: 600 }}>Date</th>
              <th style={{ padding: '16px 24px', color: 'var(--muted)', fontWeight: 600, textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.slug} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <PenTool size={16} color="var(--gold-dark)" />
                    <Link href={`/admin/blog/${post.slug}/edit`} style={{ color: 'var(--ember)', textDecoration: 'none', fontWeight: 500 }}>
                      {post.title}
                    </Link>
                  </div>
                </td>
                <td style={{ padding: '16px 24px', color: 'var(--charcoal)' }}>{post.category}</td>
                <td style={{ padding: '16px 24px', color: 'var(--muted)' }}>{post.date}</td>
                <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '16px' }}>
                    <Link href={`/admin/blog/${post.slug}/edit`} style={{ color: 'var(--muted)', textDecoration: 'none' }} className="hover-gold">
                      <Edit2 size={16} />
                    </Link>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)' }} className="hover-red">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        .hover-gold:hover {
          color: var(--gold-dark) !important;
        }
        .hover-red:hover {
          color: var(--error) !important;
        }
      `}</style>
    </div>
  );
}
