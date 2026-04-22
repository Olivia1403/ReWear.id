import { Search, Heart } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-brand-bg/80 backdrop-blur-md border-b border-brand-ink/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="text-2xl serif font-bold italic tracking-tight text-brand-ink">
          ReWear.id
        </a>

        {/* Categories Nav - Tracking Tighter Caps */}
        <nav className="hidden lg:flex items-center space-x-10 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-ink/70">
          <a href="#" className="hover:text-brand-ink transition-colors">Shop</a>
          <a href="#" className="hover:text-brand-ink transition-colors">Marketplace</a>
          <a href="#" className="hover:text-brand-ink transition-colors">Eco-System</a>
          <a href="#" className="hover:text-brand-ink transition-colors">Contact</a>
        </nav>

        {/* Action Elements */}
        <div className="flex items-center space-x-6">
          <div className="hidden md:flex pill-nav items-center space-x-2 bg-transparent">
            <Search className="w-3.5 h-3.5" />
            <input 
              type="text" 
              placeholder="Search" 
              className="bg-transparent border-none focus:ring-0 text-[11px] outline-none placeholder:text-brand-ink/40 w-24"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-1 hover:text-brand-accent transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <div className="relative w-10 h-10 bg-brand-accent rounded-full flex items-center justify-center text-white text-[10px] font-bold">
              CL
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
