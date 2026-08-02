export async function fetchHomepageSections() {
  return [
    { id: 'hero', title: 'Illuminate Your World', enabled: true, order: 1 },
    { id: 'featured_collection', title: 'Signature Collection', enabled: true, order: 2 },
    { id: 'shop_by_category', title: 'Curated Experiences', enabled: true, order: 3 },
    { id: 'best_sellers', title: 'Customer Favorites', enabled: true, order: 4 },
    { id: 'brand_heritage', title: 'Handcrafted with Soul', enabled: true, order: 5 },
    { id: 'promotional_banner', title: 'Complimentary shipping on orders over ₹2000', enabled: true, order: 6 },
    { id: 'new_arrivals', title: 'Just Arrived', enabled: true, order: 7 },
    { id: 'newsletter', title: 'Join the inner circle', enabled: true, order: 8 },
  ];
}

export async function fetchHomepageTheme() {
  return {
    primaryColor: '#111111',
  };
}
