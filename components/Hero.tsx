
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background with Gradient Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Wine Cellar"
          className="w-full h-full object-cover opacity-40 scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black via-transparent to-brand-black"></div>
        <div className="absolute inset-0 bg-brand-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <span className="text-brand-gold uppercase tracking-[0.5em] text-xs mb-4 block animate-fade-in-up">
          ESTABLISHED IN BURGUNDY
        </span>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight animate-fade-in-up delay-100">
          Discover The <span className="italic text-brand-gold">Essence</span> Of Premium Spirits
        </h1>
        <p className="text-gray-300 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto animate-fade-in-up delay-200">
          From historic family vineyards to your doorstep. Experience the world's most exclusive selection of wines and spirits.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in-up delay-300">
          <a 
            href="#catalog"
            className="bg-brand-gold hover:bg-brand-amber text-black font-bold px-10 py-4 rounded transition-all duration-300 uppercase tracking-widest text-sm w-full sm:w-auto"
          >
            Explore Collection
          </a>
          <a 
            href="#dropshipping"
            className="border border-white/30 hover:border-white text-white font-medium px-10 py-4 rounded transition-all duration-300 uppercase tracking-widest text-sm w-full sm:w-auto glass"
          >
            Dropshipping Info
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold to-transparent"></div>
      </div>

      <style>{`
        @keyframes subtle-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
      `}</style>
    </section>
  );
};

export default Hero;
