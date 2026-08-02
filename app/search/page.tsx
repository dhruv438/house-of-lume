'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search as SearchIcon, ArrowRight, X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { formatPrice } from '@/lib/utils';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    const fetchResults = async () => {
      if (query.length > 2) {
        setLoading(true);
        const { data } = await supabase
          .from('products')
          .select('*')
          .or(`name.ilike.%${query}%,scent_family.ilike.%${query}%`)
          .eq('is_active', true);
        
        setResults(data || []);
        setLoading(false);
      } else {
        setResults([]);
      }
    };

    const debounce = setTimeout(() => {
      fetchResults();
    }, 300);

    return () => clearTimeout(debounce);
  }, [query]);

  return (
    <div className="min-h-screen bg-background">
      {/* Search Header */}
      <div className="bg-[#fcfcfc] pt-32 pb-16 px-6 text-center border-b border-(--foreground)/5">
        <h1 className="font-cormorant text-5xl md:text-6xl text-foreground mb-12">Search</h1>
        
        <div className="max-w-2xl mx-auto relative">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for fragrances, collections, or articles..."
            className="w-full bg-transparent border-b-2 border-(--foreground)/20 pb-4 pr-12 font-montserrat text-sm tracking-wide text-foreground focus:outline-none focus:border-(--gold-accent) transition-colors placeholder:text-foreground/40"
            autoFocus
          />
          <div className="absolute right-0 bottom-4 text-foreground/40 flex gap-4">
            {query && (
              <button onClick={() => setQuery('')} className="hover:text-foreground transition-colors">
                <X size={20} strokeWidth={1.5} />
              </button>
            )}
            <SearchIcon size={20} strokeWidth={1.5} />
          </div>
        </div>
      </div>

      {/* Search Results */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 min-h-[50vh]">
        {query.length > 2 ? (
          <div>
            <div className="flex items-center justify-between mb-12 border-b border-(--foreground)/10 pb-4">
              <h2 className="font-montserrat text-xs tracking-[0.2em] uppercase text-foreground/50 font-bold">
                {loading ? 'Searching...' : `${results.length} Results for "${query}"`}
              </h2>
            </div>

            {results.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
                {results.map(product => (
                  <Link key={product.id} href={`/product/${product.slug}`} className="group block">
                    <div className="relative aspect-square bg-gray-100 mb-6 overflow-hidden">
                      <Image 
                        src={product.image || '/placeholder.png'} 
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </div>
                    <div className="text-center space-y-2">
                      <h3 className="font-cormorant text-2xl text-foreground group-hover:text-(--gold-accent) transition-colors">{product.name}</h3>
                      <p className="font-montserrat text-[9px] uppercase tracking-[0.2em] text-foreground/50 font-semibold">{product.scent_family}</p>
                      <p className="font-montserrat text-sm text-foreground font-medium pt-2">₹{formatPrice(product.price)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : !loading && (
              <div className="text-center py-24 space-y-6">
                <h3 className="font-cormorant text-4xl text-foreground">No results found</h3>
                <p className="font-montserrat text-sm tracking-wide text-foreground/60 max-w-md mx-auto">
                  We couldn't find any matches for "{query}". Try checking your spelling or searching for a different term.
                </p>
                <button 
                  onClick={() => setQuery('')}
                  className="inline-block border border-foreground text-foreground font-montserrat text-[10px] uppercase tracking-[0.2em] font-bold py-3 px-8 mt-4 hover:bg-foreground hover:text-white transition-colors"
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-32">
            {/* Suggested Searches when empty */}
            <div>
              <h3 className="font-cormorant text-3xl text-foreground mb-8 border-b border-(--foreground)/10 pb-4">Popular Searches</h3>
              <ul className="space-y-4 font-montserrat text-xs tracking-widest uppercase text-foreground/70">
                {['Oud Wood', 'Vanilla & Amber', 'Gift Sets', 'Pillar Candles', 'Candle Care'].map(term => (
                  <li key={term}>
                    <button 
                      onClick={() => setQuery(term)}
                      className="hover:text-(--gold-accent) transition-colors flex items-center gap-3 group"
                    >
                      <ArrowRight size={12} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                      {term}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Featured Collection */}
            <div>
              <h3 className="font-cormorant text-3xl text-foreground mb-8 border-b border-(--foreground)/10 pb-4">Featured Collection</h3>
              <div className="relative aspect-[16/9] bg-gray-100 overflow-hidden group cursor-pointer">
                <Image src="https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&q=80&w=800" alt="Featured" fill className="object-cover group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                  <span className="text-white font-montserrat text-xs uppercase tracking-[0.2em] font-bold border border-white/50 px-6 py-3 backdrop-blur-sm">Shop The Heritage Collection</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
