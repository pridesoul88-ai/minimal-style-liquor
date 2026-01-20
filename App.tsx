
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Catalog from './components/Catalog';
import Dropshipping from './components/Dropshipping';
import Testimonials from './components/Testimonials';
import Brands from './components/Brands';
import Footer from './components/Footer';
import Cart from './components/Cart';
import AgeVerification from './components/AgeVerification';
import { Product, CartItem } from './types';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAgeVerified, setIsAgeVerified] = useState(false);

  useEffect(() => {
    // Check if user was previously verified
    const verified = localStorage.getItem('age_verified');
    if (verified === 'true') {
      setIsAgeVerified(true);
    }
  }, []);

  const handleAgeVerify = () => {
    setIsAgeVerified(true);
    localStorage.setItem('age_verified', 'true');
  };

  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  if (!isAgeVerified) {
    return <AgeVerification onVerify={handleAgeVerify} />;
  }

  return (
    <div className="min-h-screen font-sans selection:bg-brand-gold selection:text-black">
      <Header 
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)} 
        onCartOpen={() => setIsCartOpen(true)} 
      />
      
      <main>
        <Hero />
        <About />
        <Catalog onAddToCart={handleAddToCart} />
        <Dropshipping />
        <Brands />
        <Testimonials />
      </main>

      <Footer />

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onRemove={handleRemoveFromCart}
      />

      {/* Simple Chat Module Placeholder */}
      <button 
        className="fixed bottom-8 right-8 z-40 bg-brand-gold text-black w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:bg-brand-amber hover:scale-110 transition-all duration-300"
        title="Need assistance?"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
      </button>
    </div>
  );
};

export default App;
