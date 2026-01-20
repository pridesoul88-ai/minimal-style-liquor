
import React from 'react';
import { Package, Plane, Wallet, Clock } from 'lucide-react';

const steps = [
  {
    icon: <Wallet className="text-brand-gold" size={40} />,
    label: "Direct Savings",
    text: "We don't maintain expensive warehouses, meaning you get premium bottles at 15-20% below standard boutique prices."
  },
  {
    icon: <Package className="text-brand-gold" size={40} />,
    label: "No Middlemen",
    text: "Your order goes directly to the supplier. No unnecessary handling, ensuring the integrity of the vintage."
  },
  {
    icon: <Plane className="text-brand-gold" size={40} />,
    label: "Swift Global Logistics",
    text: "Utilizing a network of verified global partners to ship rare items from their origin directly to your cellar."
  }
];

const Dropshipping: React.FC = () => {
  return (
    <section id="dropshipping" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-burgundy/5 skew-x-12 transform origin-top-right"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mb-16">
          <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-bold mb-4 block">THE VINDARY ADVANTAGE</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Dropshipping Excellence</h2>
          <p className="text-gray-400 text-lg font-light leading-relaxed">
            By operating as a luxury marketplace, we offer an expansive inventory that no physical cellar could hold. 
            Experience a new standard of efficiency in the world of fine spirits.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-brand-graphite/50 p-10 rounded-2xl border border-brand-gold/10 hover:border-brand-gold/40 transition-all group">
              <div className="mb-8 transform group-hover:-translate-y-2 transition-transform">
                {step.icon}
              </div>
              <h3 className="text-2xl font-serif mb-4">{step.label}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 p-12 glass border border-brand-gold/10 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-brand-gold flex items-center justify-center">
              <Clock className="text-black" size={32} />
            </div>
            <div>
              <h4 className="text-xl font-serif">Quick Turnaround</h4>
              <p className="text-gray-400 text-sm">Most orders are processed and shipped within 24 hours directly from our partners.</p>
            </div>
          </div>
          <button className="bg-white text-black font-bold px-10 py-4 rounded hover:bg-brand-gold transition-colors uppercase tracking-widest text-xs">
            Learn More About Logistics
          </button>
        </div>
      </div>
    </section>
  );
};

export default Dropshipping;
