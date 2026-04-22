/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryBar } from './components/CategoryBar';
import { ProductCard } from './components/ProductCard';
import { TopSellers } from './components/TopSellers';
import { MixMatchPreview } from './components/MixMatchPreview';
import { HowItWorks } from './components/HowItWorks';
import { Footer } from './components/Footer';
import { MOCK_PRODUCTS } from './constants';
import { motion } from 'motion/react';

export default function App() {
  const curatedProducts = MOCK_PRODUCTS.filter(p => p.isCurated);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        
        <HowItWorks />

        {/* Curated Collection Section */}
        <section className="py-24 bg-brand-bg">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between mb-16">
              <div>
                <h2 className="serif text-5xl italic text-brand-ink mb-2">Editor's Choice</h2>
                <p className="tracking-tighter-caps text-brand-accent">Curated selection of high-quality vintage</p>
              </div>
              <button className="tracking-tighter-caps text-brand-ink hover:underline underline-offset-8">All Items</button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
              {curatedProducts.map((product) => (
                <div key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <TopSellers />

        <MixMatchPreview />

        {/* Secondary Goods Grid */}
        <section className="py-24 bg-brand-bg">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between mb-16">
              <div>
                <h2 className="serif text-4xl italic text-brand-ink mb-2">Recommendations</h2>
                <p className="tracking-tighter-caps text-brand-accent">Tailored styles for your aesthetic</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
              {MOCK_PRODUCTS.map((product) => (
                <div key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            <div className="mt-20 text-center">
              <button className="border border-brand-ink text-brand-ink px-12 py-4 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-brand-ink hover:text-brand-bg transition-all">
                Explore The Marketplace
              </button>
            </div>
          </div>
        </section>

        {/* Banner Section */}
        <section className="py-10 px-6">
           <div className="max-w-7xl mx-auto rounded-[40px] bg-brand-ink h-[400px] relative overflow-hidden flex items-center px-12 md:px-20">
              <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden md:block">
                 <img 
                   src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop" 
                   className="w-full h-full object-cover opacity-40 grayscale"
                   alt="Sell on ReWear"
                 />
                 <div className="absolute inset-0 bg-gradient-to-r from-brand-ink to-transparent" />
              </div>
              <div className="relative z-10 max-w-lg">
                <h2 className="text-4xl md:text-6xl serif text-brand-bg mb-6 leading-tight italic">
                  Have unique pieces <br /> <span className="text-brand-gold">gathering dust?</span>
                </h2>
                <p className="text-brand-bg/70 mb-10 text-sm md:text-base leading-relaxed">
                  Turn your pre-loved items into cash. List for free and reach thousands of fashion enthusiasts looking for their next find.
                </p>
                <button className="bg-brand-bg text-brand-ink px-10 py-4 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-brand-accent hover:text-white transition-all">
                  Start Selling Now
                </button>
              </div>
           </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

