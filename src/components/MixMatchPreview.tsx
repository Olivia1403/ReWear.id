import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCcw, ShoppingCart } from 'lucide-react';

const TOPS = [
  { id: 't1', name: 'Vintage Oversized Blazer', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=400&auto=format&fit=crop', price: 350000 },
  { id: 't2', name: 'Cream Cable Knit', image: 'https://images.unsplash.com/photo-1574245428932-f7ebffbb0df1?q=80&w=400&auto=format&fit=crop', price: 280000 },
  { id: 't3', name: 'Silk Floral Shirt', image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=400&auto=format&fit=crop', price: 180000 },
];

const BOTTOMS = [
  { id: 'b1', name: 'Low Rise Flare Denim', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=400&auto=format&fit=crop', price: 250000 },
  { id: 'b2', name: 'Black Pleated Skirt', image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=400&auto=format&fit=crop', price: 220000 },
  { id: 'b3', name: 'Vintage Plaid Trousers', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=400&auto=format&fit=crop', price: 320000 },
];

export function MixMatchPreview() {
  const [topIndex, setTopIndex] = useState(0);
  const [bottomIndex, setBottomIndex] = useState(0);

  const rotateTop = () => setTopIndex((prev) => (prev + 1) % TOPS.length);
  const rotateBottom = () => setBottomIndex((prev) => (prev + 1) % BOTTOMS.length);

  const currentTop = TOPS[topIndex];
  const currentBottom = BOTTOMS[bottomIndex];
  const totalPrice = currentTop.price + currentBottom.price;

  return (
    <section className="py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="tracking-tighter-caps text-brand-accent mb-6">Interactive Studio</div>
            <h2 className="serif text-[80px] italic text-brand-ink mb-10 leading-[0.85] tracking-tighter">
              Virtual <br /> Mix & Match
            </h2>
            <p className="text-brand-secondary text-base mb-12 leading-relaxed max-w-md">
              Not sure how to style your finds? Use our virtual styling tool to combine items from our collection and see the complete look before you buy.
            </p>
            
            <div className="space-y-6">
              <div className="p-10 rounded-[40px] bg-brand-muted/30 border border-brand-ink/5 flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                  <p className="tracking-tighter-caps text-brand-accent mb-2">Ensemble Total</p>
                  <p className="text-3xl font-bold text-brand-ink">Rp {totalPrice.toLocaleString('id-ID')}</p>
                </div>
                <button className="bg-brand-ink text-brand-bg px-10 py-4 rounded-full font-bold uppercase tracking-widest text-[10px] flex items-center gap-2 hover:bg-brand-accent transition-all whitespace-nowrap">
                  <ShoppingCart className="w-4 h-4" />
                  Purchase Set
                </button>
              </div>
            </div>
          </div>

          <div className="relative bg-brand-muted/10 py-16 px-10 md:px-20 rounded-[100px] border border-brand-ink/5 shadow-inner flex flex-col items-center">
            <div className="flex flex-col items-center gap-4 relative">
              {/* Top Item */}
              <div className="relative w-64 group flex flex-col items-center">
                <div className="w-full aspect-[4/3] rounded-[40px] overflow-hidden border border-brand-ink/10 shadow-2xl bg-white relative">
                  <AnimatePresence mode="wait">
                    <motion.img 
                      key={currentTop.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.05 }}
                      src={currentTop.image} 
                      className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all"
                    />
                  </AnimatePresence>
                </div>
                <button 
                  onClick={rotateTop}
                  className="absolute -right-8 top-1/2 -translate-y-1/2 p-4 bg-brand-ink text-brand-bg rounded-full shadow-xl hover:bg-brand-accent transition-all"
                >
                  <RefreshCcw className="w-5 h-5" />
                </button>
                <div className="mt-4 text-center">
                  <p className="tracking-tighter-caps text-brand-ink font-bold opacity-60 italic serif">{currentTop.name}</p>
                </div>
              </div>

              {/* Bottom Item */}
              <div className="relative w-64 group flex flex-col items-center">
                <div className="w-full aspect-[4/3] rounded-[40px] overflow-hidden border border-brand-ink/10 shadow-2xl bg-white relative">
                   <AnimatePresence mode="wait">
                    <motion.img 
                      key={currentBottom.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.05 }}
                      src={currentBottom.image} 
                      className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all"
                    />
                  </AnimatePresence>
                </div>
                <button 
                  onClick={rotateBottom}
                  className="absolute -right-8 top-1/2 -translate-y-1/2 p-4 bg-brand-ink text-brand-bg rounded-full shadow-xl hover:bg-brand-accent transition-all"
                >
                  <RefreshCcw className="w-5 h-5" />
                </button>
                <div className="mt-4 text-center">
                  <p className="tracking-tighter-caps text-brand-ink font-bold opacity-60 italic serif">{currentBottom.name}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
