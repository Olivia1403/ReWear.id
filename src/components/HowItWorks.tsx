import { motion } from 'motion/react';

const STEPS = [
  { id: 1, title: 'Cara jualan', image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=200&auto=format&fit=crop' },
  { id: 2, title: 'Cara belanja', image: 'https://images.unsplash.com/photo-1534452286302-2f5d8381ec49?q=80&w=200&auto=format&fit=crop' },
  { id: 3, title: 'Proses pesanan', image: 'https://images.unsplash.com/photo-1566421247608-975bad692abc?q=80&w=200&auto=format&fit=crop' },
  { id: 4, title: 'Aman', icon: '✅' },
  { id: 5, title: 'Nego harga', icon: '💬' },
];

export function HowItWorks() {
  return (
    <section className="py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="serif text-4xl italic text-brand-ink mb-12">The Cycle</h2>
        
        <div className="flex flex-wrap items-center gap-12 overflow-x-auto no-scrollbar pb-6 shrink-0">
          {STEPS.map((step, index) => (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center gap-4 shrink-0 px-2"
            >
              <div className="w-32 h-32 rounded-full border border-brand-ink/10 p-1 flex items-center justify-center overflow-hidden bg-brand-muted hover:border-brand-accent transition-all cursor-pointer shadow-sm">
                {step.image ? (
                  <img src={step.image} alt={step.title} className="w-full h-full object-cover rounded-full filter grayscale hover:grayscale-0 transition-all" />
                ) : (
                  <div className="text-4xl">{step.icon}</div>
                )}
              </div>
              <span className="tracking-tighter-caps text-brand-secondary max-w-[100px] text-center">
                {step.title}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
