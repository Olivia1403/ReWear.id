import * as Icons from 'lucide-react';
import { CATEGORIES } from '@/src/constants';

export function CategoryBar() {
  return (
    <section className="py-12 border-b border-brand-brown/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="serif text-3xl text-brand-brown">Shop by Category</h2>
          <a href="#" className="text-xs font-bold uppercase tracking-widest text-brand-accent hover:underline underline-offset-4 transition-all">
            View All
          </a>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0">
          {CATEGORIES.map((cat) => {
            const IconComponent = (Icons as any)[cat.icon];
            return (
              <button 
                key={cat.id}
                className="flex flex-col items-center gap-3 min-w-[100px] group"
              >
                <div className="w-16 h-16 rounded-full bg-white border border-brand-brown/5 flex items-center justify-center transition-all group-hover:border-brand-accent group-hover:bg-brand-beige group-hover:scale-110 group-active:scale-95 shadow-sm">
                  {IconComponent && <IconComponent className="w-6 h-6 text-brand-brown/60 group-hover:text-brand-accent" />}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-brown/70 group-hover:text-brand-brown">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
