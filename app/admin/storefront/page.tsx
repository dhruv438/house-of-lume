import { createClient } from '@/lib/supabase/server';
import { updateStorefrontSettings } from './actions';
import MultiSelectProducts from '@/components/admin/MultiSelectProducts';
import ImageSetting from '@/components/admin/ImageSetting';

export const dynamic = 'force-dynamic';

export default async function AdminStorefrontPage() {
  const supabase = await createClient();
  
  // Fetch current settings
  const { data: settings, error: settingsError } = await supabase
    .from('site_settings')
    .select('key, value')
    .in('key', ['homepage_hero_image', 'homepage_heritage_image', 'collection_hero_image', 'best_seller_ids', 'new_arrival_ids', 'social_instagram', 'social_pinterest', 'social_facebook', 'social_youtube']);

  if (settingsError) {
    console.error('Failed to fetch site_settings in AdminStorefrontPage:', settingsError);
  }

  // Fetch all active products
  const { data: productsData } = await supabase
    .from('products')
    .select('id, name')
    .eq('is_active', true)
    .order('name');
  const allProducts = productsData || [];

  const settingsMap = (settings || []).reduce((acc, curr) => {
    acc[curr.key] = curr.value;
    return acc;
  }, {} as Record<string, string>);

  const heroImage = settingsMap['homepage_hero_image'] || '';
  const heritageImage = settingsMap['homepage_heritage_image'] || '';
  const collectionImage = settingsMap['collection_hero_image'] || '';

  const bestSellerIdsStr = settingsMap['best_seller_ids'] || '';
  const newArrivalIdsStr = settingsMap['new_arrival_ids'] || '';
  
  const bestSellerIds = bestSellerIdsStr ? bestSellerIdsStr.split(',').map(s => s.trim()).filter(Boolean) : [];
  const newArrivalIds = newArrivalIdsStr ? newArrivalIdsStr.split(',').map(s => s.trim()).filter(Boolean) : [];

  const socialInstagram = settingsMap['social_instagram'] || '';
  const socialPinterest = settingsMap['social_pinterest'] || '';
  const socialFacebook = settingsMap['social_facebook'] || '';
  const socialYoutube = settingsMap['social_youtube'] || '';

  return (
    <div style={{ padding: '40px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--ember)' }}>Storefront Layout</h1>
          <p className="label-caps" style={{ color: 'var(--muted)', marginTop: '8px' }}>Manage homepage images and design</p>
        </div>
      </div>

      {/* Image Settings */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', width: '100%', marginBottom: '32px' }}>
        
        {/* Hero Image Setting */}
        <form action={updateStorefrontSettings}>
          <ImageSetting
            name="homepage_hero_image"
            title="Hero Section Background"
            description="Provide an image URL or a Google Drive share link for the main homepage banner (Recommended 1920x800)."
            defaultValue={heroImage}
            previewHeight="120px"
            previewWidth="240px"
          />
        </form>

        {/* Heritage Image Setting */}
        <form action={updateStorefrontSettings}>
          <ImageSetting
            name="homepage_heritage_image"
            title="Our Heritage Photo"
            description="Provide an image URL or a Google Drive share link for the 'Our Heritage' section on the homepage."
            defaultValue={heritageImage}
            previewHeight="150px"
            previewWidth="120px"
          />
        </form>

        {/* Collection Hero Setting */}
        <form action={updateStorefrontSettings}>
          <ImageSetting
            name="collection_hero_image"
            title="Collection Page Banner"
            description="Provide an image URL or a Google Drive share link for the 'OUR COLLECTION' page banner (Recommended 1920x300)."
            defaultValue={collectionImage}
            previewHeight="80px"
            previewWidth="240px"
          />
        </form>

      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px', width: '100%', marginBottom: '64px' }}>
        {/* Best Sellers Selection */}
        <div>
          <form action={updateStorefrontSettings}>
            <MultiSelectProducts 
              name="best_seller_ids"
              label="Best Sellers"
              description="Select the products you want to feature in the Best Sellers section on the homepage."
              products={allProducts}
              initialSelectedIds={bestSellerIds}
            />
          </form>
        </div>

        {/* New Arrivals Selection */}
        <div>
          <form action={updateStorefrontSettings}>
            <MultiSelectProducts 
              name="new_arrival_ids"
              label="New Arrivals"
              description="Select the products you want to feature in the New Arrivals section on the homepage."
              products={allProducts}
              initialSelectedIds={newArrivalIds}
            />
          </form>
        </div>
      </div>

      {/* Social Links Form */}
      <div style={{ backgroundColor: 'white', padding: '24px', borderRadius: '12px', border: '1px solid var(--border-color)', marginBottom: '64px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--charcoal)', marginBottom: '8px' }}>Social Media Links</h2>
        <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '24px' }}>Update the links for the social media icons displayed in the site footer.</p>
        <form action={updateStorefrontSettings} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--charcoal)', marginBottom: '8px' }}>Instagram URL</label>
            <input type="url" name="social_instagram" defaultValue={socialInstagram} placeholder="https://instagram.com/houseoflume" className="input-box" style={{ width: '100%', maxWidth: '600px' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--charcoal)', marginBottom: '8px' }}>Pinterest URL</label>
            <input type="url" name="social_pinterest" defaultValue={socialPinterest} placeholder="https://pinterest.com/houseoflume" className="input-box" style={{ width: '100%', maxWidth: '600px' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--charcoal)', marginBottom: '8px' }}>Facebook URL</label>
            <input type="url" name="social_facebook" defaultValue={socialFacebook} placeholder="https://facebook.com/houseoflume" className="input-box" style={{ width: '100%', maxWidth: '600px' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: 'var(--charcoal)', marginBottom: '8px' }}>YouTube URL</label>
            <input type="url" name="social_youtube" defaultValue={socialYoutube} placeholder="https://youtube.com/@houseoflume" className="input-box" style={{ width: '100%', maxWidth: '600px' }} />
          </div>
          <div style={{ marginTop: '16px' }}>
            <button type="submit" className="btn btn-primary" style={{ padding: '10px 24px' }}>Save Social Links</button>
          </div>
        </form>
      </div>
    </div>
  );
}
