import Image from 'next/image';
import Link from 'next/link';

export default function GiftSetsPage() {
  const MOCK_GIFT_SETS = [
    {
      id: 'g1',
      name: 'The Signature Trio',
      description: 'Our three most beloved scents in petite 4oz sizes, perfectly packaged in our signature gold-embossed box.',
      price: 1800,
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'g2',
      name: 'The Discovery Set',
      description: 'A complete olfactory journey. Five mini candles representing our core fragrance families.',
      price: 2400,
      image: 'https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'g3',
      name: 'Evening Ritual',
      description: 'Paired for tranquility. Features our Sandalwood Serenity candle and a brass wick trimmer.',
      price: 1500,
      image: 'https://images.unsplash.com/photo-1557161474-0ebc5c5dc07e?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-[60vh] min-h-125 flex items-center justify-center text-center px-6">
        <Image 
          src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&q=80&w=2000" 
          alt="Gift Sets" 
          fill 
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 max-w-2xl mx-auto text-white">
          <p className="font-montserrat text-[10px] uppercase tracking-[0.3em] font-bold mb-6 text-(--gold-light)">
            The Art of Gifting
          </p>
          <h1 className="font-cormorant text-5xl md:text-7xl mb-6">
            Curated Gift Sets
          </h1>
          <p className="font-montserrat text-sm tracking-wide text-white/80 leading-relaxed">
            Thoughtfully assembled collections designed to delight. Perfect for celebrations, corporate gifting, or treating yourself.
          </p>
        </div>
      </div>

      {/* Gift Services Banner */}
      <div className="bg-foreground text-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-around gap-12 text-center">
          <div>
            <h3 className="font-cormorant text-2xl text-(--gold-accent) mb-3">Complimentary Wrapping</h3>
            <p className="font-montserrat text-[10px] uppercase tracking-widest text-white/60">Signature boxes & ribbon</p>
          </div>
          <div className="hidden md:block w-px bg-white/10"></div>
          <div>
            <h3 className="font-cormorant text-2xl text-(--gold-accent) mb-3">Personalized Notes</h3>
            <p className="font-montserrat text-[10px] uppercase tracking-widest text-white/60">Handwritten messages</p>
          </div>
          <div className="hidden md:block w-px bg-white/10"></div>
          <div>
            <h3 className="font-cormorant text-2xl text-(--gold-accent) mb-3">Corporate Gifting</h3>
            <p className="font-montserrat text-[10px] uppercase tracking-widest text-white/60">Bespoke solutions available</p>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-16">
          {MOCK_GIFT_SETS.map((set) => (
            <div key={set.id} className="group cursor-pointer">
              <div className="relative aspect-square bg-gray-100 mb-8 overflow-hidden">
                <Image 
                  src={set.image}
                  alt={set.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
                <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-10">
                  <button className="w-full bg-white/95 backdrop-blur-sm text-foreground font-montserrat text-[10px] uppercase tracking-widest font-bold py-4 text-center border border-transparent hover:border-(--gold-accent) transition-colors">
                    Add to Cart — ₹{set.price}
                  </button>
                </div>
              </div>
              <div className="text-center">
                <h3 className="font-cormorant text-3xl text-foreground group-hover:text-(--gold-accent) transition-colors mb-3">
                  {set.name}
                </h3>
                <p className="font-montserrat text-xs leading-relaxed text-foreground/60 mb-4 max-w-sm mx-auto">
                  {set.description}
                </p>
                <p className="font-montserrat text-sm font-medium text-foreground">
                  ₹{set.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Build Your Own CTA */}
      <div className="bg-[#fcfcfc] border-t border-(--foreground)/10 py-24 text-center px-6">
        <h2 className="font-cormorant text-4xl md:text-5xl text-foreground mb-6">Create Something Unique</h2>
        <p className="font-montserrat text-sm tracking-wide text-foreground/60 max-w-md mx-auto mb-10">
          Mix and match your favorite scents to create a custom gift bundle tailored specifically to their taste.
        </p>
        <Link 
          href="/bundle-builder"
          className="inline-block border border-foreground text-foreground font-montserrat text-[10px] uppercase tracking-[0.2em] font-bold py-4 px-12 hover:bg-foreground hover:text-white transition-colors"
        >
          Build a Custom Bundle
        </Link>
      </div>
    </div>
  );
}
