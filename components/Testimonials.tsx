
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { REVIEWS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-brand-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-bold mb-4 block">REVIEWS</span>
          <h2 className="text-4xl md:text-5xl font-serif">Client Reflections</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="relative p-10 bg-brand-graphite rounded-2xl border border-white/5 group hover:border-brand-gold/20 transition-all">
              <Quote className="absolute top-6 right-6 text-brand-gold/10 group-hover:text-brand-gold/20 transition-colors" size={48} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-brand-gold text-brand-gold" />
                ))}
              </div>

              <p className="text-gray-300 italic mb-8 relative z-10 font-light leading-relaxed">
                "{review.content}"
              </p>

              <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                <img src={review.avatar} alt={review.author} className="w-12 h-12 rounded-full border border-brand-gold/30 p-1" />
                <div>
                  <h4 className="font-serif text-white">{review.author}</h4>
                  <span className="text-[10px] uppercase tracking-widest text-brand-gold">Verified Collector</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
