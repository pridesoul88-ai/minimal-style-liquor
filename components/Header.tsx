
import React, { useState, useEffect } from 'react';
import { Search, User, ShoppingCart, Menu, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onCartOpen: () => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onCartOpen }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Shop', href: '#catalog' },
    { name: 'Categories', href: '#categories' },
    { name: 'About', href: '#about' },
    { name: 'Dropshipping', href: '#dropshipping' },
    { name: 'Delivery', href: '#footer' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass py-4 shadow-lg' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Left: Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-brand-gold"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Center/Left: Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-widest font-medium">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="hover:text-brand-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Center: Logo */}
        <div className="flex flex-col items-center">
          <a href="/" className="font-serif text-3xl tracking-tight text-brand-gold">
            VINDARY
          </a>
          <span className="text-[8px] uppercase tracking-[0.3em] text-brand-gold/60 -mt-1">Since 1990</span>
        </div>

        {/* Right: Icons & CTA */}
        <div className="flex items-center gap-4 lg:gap-6">
          <button className="hidden sm:block hover:text-brand-gold transition-colors">
            <Search size={20} />
          </button>
          <button className="hidden sm:block hover:text-brand-gold transition-colors">
            <User size={20} />
          </button>
          <button 
            className="relative hover:text-brand-gold transition-colors"
            onClick={onCartOpen}
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-gold text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button className="hidden lg:block bg-brand-gold/10 border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-black transition-all duration-300 px-6 py-2 rounded text-[10px] uppercase tracking-widest font-bold">
            Shop Now
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[70px] bg-brand-black z-40 lg:hidden flex flex-col p-8 gap-6 text-xl font-serif">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-brand-gold border-b border-brand-gold/10 pb-4"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button className="mt-4 bg-brand-gold text-black py-4 rounded text-sm uppercase tracking-widest font-bold">
            Buy Now
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
