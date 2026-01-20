
import React from 'react';
import { BRANDS } from '../constants';

const Brands: React.FC = () => {
  return (
    <section className="py-20 bg-brand-black border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 hover:opacity-100 transition-opacity duration-700">
          {BRANDS.map((brand) => (
            <div key={brand.id} className="w-32 md:w-40 filter grayscale brightness-200">
              <img src={brand.logo} alt={brand.name} className="w-full h-auto object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Brands;
