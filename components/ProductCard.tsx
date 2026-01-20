
import React from 'react';
import { ShoppingBag, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group relative flex flex-col bg-brand-graphite rounded-xl overflow-hidden border border-white/5 hover:border-brand-gold/20 transition-all duration-500">
      {/* Badge */}
      {product.badge && (
        <span className={`absolute top-4 left-4 z-10 px-3 py-1 rounded text-[10px] uppercase font-bold tracking-widest ${
          product.badge === 'Hot' ? 'bg-brand-burgundy text-white' : 
          product.badge === 'New' ? 'bg-brand-gold text-black' : 
          'bg-gray-700 text-white'
        }`}>
          {product.badge}
        </span>
      )}

      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-brand-black">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700"
        />
        
        {/* Hover Actions */}
        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
          <button 
            onClick={() => onAddToCart(product)}
            className="w-12 h-12 rounded-full bg-brand-gold text-black flex items-center justify-center hover:bg-brand-amber transform hover:-translate-y-1 transition-all"
            title="Add to cart"
          >
            <ShoppingBag size={20} />
          </button>
          <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transform hover:-translate-y-1 transition-all" title="Quick view">
            <Eye size={20} />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <span className="text-brand-gold text-[10px] uppercase tracking-[0.2em] font-medium block mb-2">
            {product.category} {product.year ? `• ${product.year}` : ''}
          </span>
          <h3 className="font-serif text-xl mb-2 group-hover:text-brand-gold transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-gray-500 text-sm mb-4 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
          <span className="text-2xl font-light text-white font-serif">
            ${product.price.toLocaleString()}
          </span>
          <button 
            onClick={() => onAddToCart(product)}
            className="text-xs uppercase tracking-widest text-brand-gold hover:text-brand-amber font-bold transition-colors"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
