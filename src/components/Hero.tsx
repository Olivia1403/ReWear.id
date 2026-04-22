import { motion } from 'motion/react';

export function Hero() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-12 gap-10 min-h-[600px]">
        {/* Left Column - Main Heading */}
        <div className="col-span-12 lg:col-span-4 flex flex-col justify-between py-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-[120px] serif italic leading-[0.85] tracking-tighter text-brand-ink mb-12">
              Wear <br/>Well.
            </h1>
            <p className="text-base leading-relaxed text-brand-secondary max-w-[280px]">
              Sustainable thrift marketplace curated for the conscious generation. High-quality vintage, Y2K, and unique Korean styles.
            </p>
          </motion.div>

          {/* Eco Score Card from the Design */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-brand-ink text-brand-bg p-8 rounded-[40px] mt-12"
          >
            <div className="tracking-tighter-caps opacity-60 mb-3">My Eco Score</div>
            <div className="flex items-baseline space-x-2">
              <span className="text-5xl serif italic font-bold">840</span>
              <span className="text-xs uppercase opacity-70 tracking-widest font-bold">Points</span>
            </div>
            <div className="mt-4 h-[2px] bg-brand-bg/20 w-full overflow-hidden">
              <div className="h-full bg-brand-gold w-[72%]"></div>
            </div>
            <div className="mt-3 text-[10px] opacity-60 uppercase tracking-widest font-bold">3 Trees Planted this month</div>
          </motion.div>
        </div>

        {/* Center Column - Hero Image Circle */}
        <div className="col-span-12 lg:col-span-5 flex items-center justify-center relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="w-[450px] h-[450px] md:w-[500px] md:h-[500px] rounded-full bg-brand-muted border border-brand-accent/15 flex flex-col items-center justify-center text-center p-12 relative"
          >
            <div className="tracking-tighter-caps mb-6 opacity-60">Weekly Selection</div>
            
            {/* Focal Item Card */}
            <div className="w-56 h-72 bg-white shadow-2xl flex items-center justify-center rotate-2 p-3 transform hover:rotate-0 transition-transform cursor-pointer">
              <div className="w-full h-full border border-brand-bg bg-brand-gold/10 flex flex-col items-center justify-center space-y-2">
                <div className="text-4xl serif italic">90s</div>
                <div className="text-xs uppercase tracking-[4px] font-bold">Mesh Top</div>
                <img 
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400&auto=format&fit=crop" 
                  className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
                  alt=""
                />
              </div>
            </div>
            
            <button className="mt-8 px-12 py-3 bg-brand-ink text-brand-bg text-[11px] uppercase tracking-[3px] font-bold hover:bg-brand-accent transition-colors">
              Checkout — 185k
            </button>
          </motion.div>

          <div className="absolute bottom-10 right-0 w-24 h-24 border border-brand-accent rounded-full flex items-center justify-center text-center text-[9px] uppercase tracking-tighter italic font-bold text-brand-accent animate-pulse">
            Mix & <br/> Match <br/> Preview
          </div>
        </div>

        {/* Right Column - Secondary Content */}
        <div className="col-span-12 lg:col-span-3 flex flex-col space-y-10 pt-10">
          <div>
            <h3 className="tracking-tighter-caps mb-6 text-brand-ink/50">Trending Style</h3>
            <ul className="serif text-2xl space-y-6 italic text-brand-ink">
              <li className="flex justify-between items-end group cursor-pointer">
                <span>Y2K Aesthetic</span>
                <span className="text-[10px] font-sans opacity-40 uppercase tracking-widest font-bold">12 items</span>
                <div className="absolute w-full h-px bg-brand-ink/10 -bottom-2" />
              </li>
              <div className="line-divider"></div>
              <li className="flex justify-between items-end group cursor-pointer">
                <span>Korean Minimalist</span>
                <span className="text-[10px] font-sans opacity-40 uppercase tracking-widest font-bold">08 items</span>
              </li>
              <div className="line-divider"></div>
              <li className="flex justify-between items-end group cursor-pointer">
                <span>Streetwear Core</span>
                <span className="text-[10px] font-sans opacity-40 uppercase tracking-widest font-bold">15 items</span>
              </li>
            </ul>
          </div>

          {/* Mystery Box Card */}
          <div className="bg-brand-gold/15 p-8 rounded-[32px] border border-brand-gold/30 flex flex-col justify-between h-56 group hover:border-brand-gold transition-colors cursor-pointer">
            <div className="flex justify-between items-start">
              <h3 className="tracking-tighter-caps text-brand-ink">Mystery Box</h3>
              <span className="serif italic text-xl">350k</span>
            </div>
            <p className="text-xs leading-relaxed text-brand-secondary">
              Receive 3 unique pieces curated specifically to your size and style profile.
            </p>
            <div className="flex justify-end">
              <div className="w-10 h-10 rounded-full border border-brand-ink flex items-center justify-center group-hover:bg-brand-ink group-hover:text-brand-bg transition-all">
                →
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
