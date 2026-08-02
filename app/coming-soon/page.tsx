import Image from 'next/image';

export default function ComingSoonPage() {
  return (
    <div className="min-h-screen bg-foreground text-white flex flex-col">
      {/* Header (Minimal) */}
      <header className="p-8 text-center absolute w-full z-10">
        <div className="font-cormorant text-2xl tracking-widest text-(--gold-accent) uppercase">
          House of Lume
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Left: Text & Form */}
        <div className="flex-1 flex items-center justify-center p-8 md:p-16 relative z-10 bg-foreground">
          <div className="max-w-md w-full space-y-12">
            <div>
              <p className="font-montserrat text-[10px] uppercase tracking-[0.3em] text-(--gold-accent) font-bold mb-6">Coming Soon</p>
              <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-6">
                Something luminous is on the horizon.
              </h1>
              <p className="font-montserrat text-sm leading-relaxed text-white/60">
                We are crafting our most exclusive collection yet. Enter your email to receive an exclusive invitation to our private pre-launch.
              </p>
            </div>

            <form className="space-y-4">
              <div>
                <input 
                  type="email" 
                  placeholder="ENTER YOUR EMAIL" 
                  className="w-full bg-transparent border-b border-white/20 pb-4 font-montserrat text-xs tracking-widest text-white focus:outline-none focus:border-(--gold-accent) transition-colors placeholder:text-white/30"
                  required
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-(--gold-accent) text-foreground font-montserrat text-[10px] uppercase tracking-[0.2em] font-bold py-5 hover:bg-white transition-colors"
              >
                Request Invitation
              </button>
            </form>

            <div className="pt-12 border-t border-white/10 flex gap-6">
              <a href="#" className="font-montserrat text-[10px] uppercase tracking-widest text-white/40 hover:text-(--gold-accent) transition-colors">Instagram</a>
              <a href="#" className="font-montserrat text-[10px] uppercase tracking-widest text-white/40 hover:text-(--gold-accent) transition-colors">Pinterest</a>
              <a href="#" className="font-montserrat text-[10px] uppercase tracking-widest text-white/40 hover:text-(--gold-accent) transition-colors">Journal</a>
            </div>
          </div>
        </div>

        {/* Right: Image */}
        <div className="flex-1 relative min-h-[50vh] md:min-h-screen hidden md:block">
          <Image 
            src="https://images.unsplash.com/photo-1612152504289-408933391b16?auto=format&fit=crop&q=80&w=1200" 
            alt="Coming Soon" 
            fill 
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-(--foreground) via-transparent to-transparent"></div>
        </div>

      </div>
    </div>
  );
}
