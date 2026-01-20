
import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onRemove }) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div 
        className={`fixed right-0 top-0 bottom-0 w-full max-w-md bg-brand-black border-l border-brand-gold/10 z-[70] transform transition-transform duration-500 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } flex flex-col`}
      >
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="text-brand-gold" size={24} />
            <h2 className="font-serif text-2xl">Your Collection</h2>
          </div>
          <button onClick={onClose} className="hover:text-brand-gold transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-brand-gold/5 flex items-center justify-center mb-6">
                <ShoppingBag className="text-brand-gold/30" size={40} />
              </div>
              <h3 className="font-serif text-xl mb-2">Your cellar is empty</h3>
              <p className="text-gray-500 text-sm mb-8">Start exploring our curated masterpieces and add them to your collection.</p>
              <button 
                onClick={onClose}
                className="bg-brand-gold text-black font-bold px-8 py-3 rounded text-xs uppercase tracking-widest"
              >
                Explore Shop
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 group">
                <div className="w-20 h-24 bg-brand-graphite rounded overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between mb-1">
                    <h4 className="font-serif text-sm group-hover:text-brand-gold transition-colors">{item.name}</h4>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="text-gray-600 hover:text-brand-burgundy transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <span className="text-[10px] text-brand-gold/60 uppercase tracking-widest block mb-2">
                    {item.category}
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">Qty: {item.quantity}</span>
                    <span className="text-lg font-light">${(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-8 glass border-t border-brand-gold/10">
            <div className="flex justify-between mb-2">
              <span className="text-gray-400 text-sm uppercase tracking-widest">Subtotal</span>
              <span className="text-xl font-serif">${subtotal.toLocaleString()}</span>
            </div>
            <p className="text-[10px] text-gray-500 uppercase tracking-tight mb-6">
              Shipping & taxes calculated at checkout.
            </p>
            <button className="w-full bg-brand-gold hover:bg-brand-amber text-black font-bold py-4 rounded flex items-center justify-center gap-2 group transition-all duration-300">
              <span className="uppercase tracking-[0.2em] text-sm">Proceed to Checkout</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
