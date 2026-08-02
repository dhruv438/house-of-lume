import Image from 'next/image';
import Link from 'next/link';
import { createClient } from '@/utils/supabase/server';
import CategoryList from './CategoryList';

export default async function CategoriesPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase.from('categories').select('*').order('created_at', { ascending: true });
  const activeCategories = categories || [];

  // Fetch the background image setting
  const { data: setting } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', 'collection_hero_image')
    .maybeSingle();
  
  let heroImage = setting?.value;
  if (heroImage && heroImage.includes('lh3.googleusercontent.com/d/')) {
    const fileId = heroImage.split('/').pop();
    heroImage = `https://drive.google.com/thumbnail?id=${fileId}&sz=w1920`;
  }

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', paddingBottom: '80px' }}>
      {/* Hero Banner */}
      <section
        className="hero-banner"
        style={{
          backgroundImage: heroImage ? `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${heroImage}')` : 'none',
        }}
      >
        <h1
          style={{
            color: '#fff',
            fontSize: '32px',
            fontWeight: 700,
            letterSpacing: '0.05em',
            margin: '0 0 16px 0',
            textShadow: '0 2px 4px rgba(0,0,0,0.3)'
          }}
        >
          OUR CATEGORIES
        </h1>
      </section>

      <div className="container-wide" style={{ paddingTop: '80px', paddingBottom: '40px' }}>
        <CategoryList categories={activeCategories} />
      </div>

      <style>{`
        .hero-banner {
          position: relative;
          height: 280px;
          background-color: #d3cfca;
          background-position: center;
          background-size: cover;
          background-repeat: no-repeat;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #fff;
          padding-top: 60px;
        }
        @media (max-width: 768px) {
          .hero-banner {
            height: 140px;
            background-size: cover;
          }
        }
      `}</style>
    </div>
  );
}
