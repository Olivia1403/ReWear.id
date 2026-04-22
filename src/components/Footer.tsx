export function Footer() {
  return (
    <footer className="bg-brand-ink text-brand-bg pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <h3 className="text-2xl font-bold serif tracking-tight italic mb-6">
              ReWear.id
            </h3>
            <p className="text-sm text-brand-bg/60 leading-relaxed max-w-xs mb-8">
              Sustainable thrift marketplace curated for the conscious generation. High-quality vintage, Y2K, and unique Korean styles.
            </p>
          </div>

          <div>
            <h4 className="tracking-tighter-caps mb-8 text-brand-bg/50">Marketplace</h4>
            <ul className="space-y-4 text-[12px] uppercase tracking-widest text-brand-bg/60 font-medium">
              <li><a href="#" className="hover:text-brand-bg transition-colors">Shop</a></li>
              <li><a href="#" className="hover:text-brand-bg transition-colors">Sell</a></li>
              <li><a href="#" className="hover:text-brand-bg transition-colors">Eco-System</a></li>
            </ul>
          </div>

          <div>
            <h4 className="tracking-tighter-caps mb-8 text-brand-bg/50">Community</h4>
            <ul className="space-y-4 text-[12px] uppercase tracking-widest text-brand-bg/60 font-medium">
              <li><a href="#" className="hover:text-brand-bg transition-colors">Curators</a></li>
              <li><a href="#" className="hover:text-brand-bg transition-colors">Events</a></li>
              <li><a href="#" className="hover:text-brand-bg transition-colors">Blog</a></li>
            </ul>
          </div>

          <div className="bg-brand-bg/5 p-8 rounded-[40px] border border-brand-bg/10 flex flex-col justify-between">
            <h4 className="tracking-tighter-caps mb-4 text-white">Join the Circle</h4>
            <p className="text-[10px] text-brand-bg/60 mb-6 leading-relaxed">
              Register for early access to curated drops.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-transparent border-b border-brand-bg/30 py-2 text-sm focus:outline-none focus:border-brand-bg w-full placeholder:text-brand-bg/30" 
              />
              <button className="text-[10px] font-bold uppercase tracking-widest text-brand-bg hover:text-white">Join</button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-brand-bg/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex space-x-12 text-[10px] uppercase tracking-widest font-medium opacity-60">
            <span>1,240 Registered Sellers</span>
            <span>12.5k Items Sold</span>
          </div>
          <p className="text-[10px] italic opacity-40">
            © 2024 REWEAR.ID — PART OF CLAUSKA GROUP
          </p>
        </div>
      </div>
    </footer>
  );
}
