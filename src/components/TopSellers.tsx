import { Star, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

const TOP_SELLERS = [
  { id: 's1', name: 'VintageVault', rating: 4.9, sales: 120, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop' },
  { id: 's2', name: 'RetroRewind', rating: 4.8, sales: 85, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop' },
  { id: 's3', name: 'SustainableSoul', rating: 5.0, sales: 45, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop' },
  { id: 's4', name: 'Clauska.id', rating: 4.9, sales: 210, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop' },
];

export function TopSellers() {
  return (
    <section className="py-20 bg-brand-muted/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="serif text-4xl text-brand-ink mb-2">Curators</h2>
            <p className="tracking-tighter-caps text-brand-accent">Trusted partners with unique identities</p>
          </div>
          <button className="tracking-tighter-caps text-brand-ink hover:underline underline-offset-8">
            All Sellers
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TOP_SELLERS.map((seller, index) => (
            <motion.div 
              key={seller.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-brand-bg p-8 rounded-[40px] border border-brand-ink/5 flex flex-col items-center text-center group hover:border-brand-accent transition-all"
            >
              <div className="relative mb-6">
                <div className="w-24 h-24 rounded-full overflow-hidden border border-brand-accent/20 p-1">
                  <img src={seller.avatar} alt={seller.name} className="w-full h-full object-cover rounded-full filter grayscale group-hover:grayscale-0 transition-all" />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-sm">
                  <CheckCircle className="w-5 h-5 text-brand-accent fill-white" />
                </div>
              </div>
              
              <h3 className="serif text-2xl text-brand-ink font-bold italic mb-2 tracking-tight">
                {seller.name}
              </h3>
              
              <div className="flex items-center gap-1 mb-6">
                <Star className="w-3 h-3 text-brand-gold fill-brand-gold" />
                <span className="text-[10px] font-bold text-brand-gold uppercase tracking-widest">{seller.rating} Rating</span>
              </div>

              <button className="w-full py-3 rounded-full border border-brand-ink/10 text-[10px] font-bold uppercase tracking-widest text-brand-ink hover:bg-brand-ink hover:text-brand-bg transition-all">
                Shop Closet
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
