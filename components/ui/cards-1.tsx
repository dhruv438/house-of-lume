import * as React from "react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/shadcn-button";
import { ShoppingBag, Heart } from "lucide-react";
import { useWishlist } from "@/hooks/useWishlist";

// Define the props for the component
interface ProductCardProps extends React.HTMLAttributes<HTMLDivElement> {
  imageUrl: string;
  title: string;
  price?: number;
  category?: string;
  href: string;
  onSave?: () => void;
  product?: any;
}

const ProductCard = React.forwardRef<HTMLDivElement, ProductCardProps>(
  ({ className, imageUrl, title, price, category, href, onSave, product, ...props }, ref) => {
    // Prevent click event from bubbling up from the button to the parent link
    const handleSaveClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
      if (onSave) {
        onSave();
      }
    };

    const { toggleItem, isInWishlist } = useWishlist();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
      setMounted(true);
    }, []);

    const isWishlisted = mounted && product ? isInWishlist(product.id) : false;

    const handleWishlistClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
      if (product) {
        toggleItem(product);
      }
    };

    return (
      <div
        ref={ref}
        className={cn(
          "group relative overflow-hidden rounded-lg border border-gray-200 transition-all duration-300 ease-in-out hover:shadow-lg",
          className
        )}
        style={{ backgroundColor: '#F6EBE1', display: 'flex', flexDirection: 'column', height: '100%' }}
        {...props}
      >
        <a href={href} aria-label={title} style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
          {/* Image container with aspect ratio */}
          <div className="relative aspect-square overflow-hidden bg-gray-100" style={{ flexShrink: 0 }}>
            <img
              src={imageUrl}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
            />
            {product && (
              <button
                onClick={handleWishlistClick}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: 'rgba(255, 255, 255, 0.9)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  color: isWishlisted ? 'var(--gold-dark)' : 'var(--muted)',
                  zIndex: 10,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} strokeWidth={isWishlisted ? 0 : 2} />
              </button>
            )}
          </div>
          {/* Card content */}
          <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', flexGrow: 1 }}>
            <h3 className="font-medium leading-tight truncate text-gray-900 w-full" style={{ fontFamily: 'var(--font-display)', fontSize: '15px', marginBottom: '8px' }}>{title}</h3>
            {price !== undefined && (
              <p className="text-gray-900 font-semibold" style={{ fontSize: '14px', marginBottom: '12px' }}>Rs. {price.toFixed(2)}</p>
            )}
            
            <Button
              className="w-full transition-all shadow-sm"
              style={{ backgroundColor: 'var(--ember)', color: 'var(--white)', border: 'none', borderRadius: '4px', height: '36px', fontSize: '13px' }}
              onClick={handleSaveClick}
              aria-label="Add to cart"
            >
              Add to Cart
            </Button>
          </div>
        </a>
      </div>
    );
  }
);

ProductCard.displayName = "ProductCard";

export { ProductCard };
