import { Product } from '@/src/types';
import { Heart, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-white mb-4">
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isCurated && (
            <span className="bg-brand-brown text-brand-beige text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">
              Curated
            </span>
          )}
          {discount && (
            <span className="bg-rose-500 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">
              -{discount}%
            </span>
          )}
        </div>

        <button className="absolute top-4 right-4 p-2 bg-brand-bg/80 backdrop-blur-md rounded-full shadow-sm hover:scale-110 transition-all text-brand-ink">
          <Heart className="w-4 h-4" />
        </button>

        <div className="absolute inset-x-4 bottom-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
          <button className="w-full bg-brand-ink text-brand-bg py-3 rounded-full font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg hover:bg-brand-accent transition-all">
            <ShoppingBag className="w-4 h-4" />
            Purchase
          </button>
        </div>
      </div>

      <div className="px-1 py-2">
        <div className="flex justify-between items-start mb-2">
          <p className="tracking-tighter-caps text-brand-gold">
            {product.category} · {product.size}
          </p>
        </div>
        <h3 className="serif text-xl italic text-brand-ink leading-tight mb-2 group-hover:text-brand-accent transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-brand-ink">
             Rp {product.price.toLocaleString('id-ID')}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-brand-secondary line-through font-medium opacity-50">
               Rp {product.originalPrice.toLocaleString('id-ID')}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
