
import React from 'react';
import { Instagram, Twitter, Facebook, Mail, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-brand-dark pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 mb-16">
          {/* Brand Info */}
          <div>
            <div className="mb-6">
              <h3 className="font-serif text-3xl text-brand-gold">VINDARY</h3>
              <p className="text-[10px] tracking-[0.4em] uppercase text-brand-gold/60">Legacy Of Excellence</p>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Curating the world's most exceptional vintages and spirits since 1990. Experience the boutique luxury alcohol market reimagined for the digital age.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-brand-gold hover:border-brand-gold transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-brand-gold hover:border-brand-gold transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-brand-gold hover:border-brand-gold transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-serif text-xl mb-6">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Boutique Locations', 'Our Sommeliers', 'Terms of Service', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-brand-gold text-sm transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-serif text-xl mb-6">Support</h4>
            <ul className="space-y-4">
              {['Contact Us', 'Shipping Info', 'Returns & Exchanges', 'Affiliate Program', 'FAQ'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-brand-gold text-sm transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-xl mb-6">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-6">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-brand-graphite border border-white/10 rounded px-4 py-3 text-sm focus:border-brand-gold outline-none transition-colors"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-brand-gold hover:text-brand-amber transition-colors p-2">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Legal and Payments */}
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-gray-600 text-[10px] uppercase tracking-widest text-center md:text-left">
            &copy; {new Date().getFullYear()} VINDARY. ALL RIGHTS RESERVED. <br />
            <span className="text-brand-gold/40">YOU MUST BE OF LEGAL DRINKING AGE TO ACCESS THIS SITE. PLEASE DRINK RESPONSIBLY.</span>
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
             <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" className="h-4" alt="Visa" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" className="h-6" alt="Mastercard" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/1200px-PayPal.svg.png" className="h-5" alt="PayPal" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Apple_Pay_logo.svg/1024px-Apple_Pay_logo.svg.png" className="h-6" alt="Apple Pay" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
