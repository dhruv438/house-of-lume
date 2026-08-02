import Link from 'next/link';
import { AlertCircle, RefreshCcw, ArrowLeft } from 'lucide-react';

export default function PaymentFailedPage() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-xl mx-auto px-6">
        
        {/* Error Container */}
        <div className="bg-white border border-gray-200 p-8 md:p-16 shadow-sm text-center">
          
          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-8 border border-red-100">
            <AlertCircle size={32} className="text-red-500" />
          </div>
          
          <p className="font-montserrat text-[10px] uppercase tracking-[0.3em] text-red-500 font-bold mb-4">Payment Unsuccessful</p>
          <h1 className="font-cormorant text-4xl md:text-5xl text-foreground mb-6">Something went wrong</h1>
          
          <p className="font-montserrat text-xs leading-relaxed text-foreground/60 max-w-sm mx-auto mb-12">
            We couldn't process your payment. This could be due to a declined card, insufficient funds, or a network error. 
            <br /><br />
            No charges were made to your account.
          </p>

          <div className="space-y-4">
            <Link 
              href="/cart" 
              className="w-full bg-foreground text-(--gold-accent) font-montserrat text-[10px] uppercase tracking-[0.2em] font-bold py-5 hover:bg-black transition-colors flex items-center justify-center gap-3 group"
            >
              <RefreshCcw size={14} className="group-hover:-rotate-180 transition-transform duration-500" />
              Try Payment Again
            </Link>
            
            <Link 
              href="/cart" 
              className="w-full border border-(--foreground)/20 text-foreground font-montserrat text-[10px] uppercase tracking-[0.2em] font-bold py-5 hover:bg-gray-50 transition-colors flex items-center justify-center gap-3"
            >
              <ArrowLeft size={14} />
              Return to Cart
            </Link>
          </div>

          <p className="font-montserrat text-[10px] text-foreground/40 mt-12">
            Need help? <Link href="/contact" className="underline hover:text-(--gold-accent) transition-colors">Contact Support</Link>
          </p>
        </div>

      </div>
    </div>
  );
}
