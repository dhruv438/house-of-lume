'use client';

import { useRouter } from 'next/navigation';
import { Card3DList, CardData } from '@/components/ui/animated-3d-card';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?q=80&w=2000';

export default function CategoryList({ categories }: { categories: any[] }) {
  const router = useRouter();

  const cards: CardData[] = categories.map((cat, index) => {
    const themes = ["primary", "secondary", "accent", "neutral", "info"];
    const theme = themes[index % themes.length] as any;

    return {
      id: cat.id,
      title: cat.name,
      description: "",
      image: cat.image_url || FALLBACK_IMAGE,
      theme,
      onClick: () => router.push(`/products?category=${cat.slug}`)
    };
  });

  return (
    <div className="w-full">
      <Card3DList
        cards={cards}
        columns={2}
        gap="lg"
        size="square"
        variant="premium"
        className="grid-cols-2! gap-4 md:gap-8"
      />
    </div>
  );
}
