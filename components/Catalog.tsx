
import React, { useState } from 'react';
import { Product } from '../types';
import { INITIAL_PRODUCTS } from '../constants';
import ProductCard from './ProductCard';
import { ChevronRight } from 'lucide-react';

interface CatalogProps {
  onAddToCart: (p: Product) => void;
}

const Catalog: React.FC<CatalogProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Red Wine', 'White Wine', 'Whisky', 'Champagne'];

  const filteredProducts = activeCategory === 'All' 
    ? INITIAL_PRODUCTS 
    : INITIAL_PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <section id="catalog" className="py-24 bg-brand-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div>
            <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-bold mb-4 block">OUR COLLECTION</span>
            <h2 className="text-4xl md:text-5xl font-serif">Curated Masterpieces</h2>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all duration-300 border ${
                  activeCategory === cat 
                    ? 'bg-brand-gold text-black border-brand-gold' 
                    : 'bg-transparent text-gray-400 border-white/10 hover:border-brand-gold/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={onAddToCart} 
            />
          ))}
        </div>

        <div className="flex justify-center">
          <button className="flex items-center gap-2 text-brand-gold hover:text-brand-amber transition-colors uppercase tracking-[0.3em] text-xs font-bold border-b border-brand-gold/20 pb-2 group">
            View All Collection 
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Catalog;
