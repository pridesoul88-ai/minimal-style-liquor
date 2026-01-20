
import React from 'react';
import { ShieldCheck, Award, Truck, Heart } from 'lucide-react';

const features = [
  {
    icon: <Heart className="text-brand-gold" size={32} />,
    title: "Responsible Spirits",
    description: "Carefully curated selections that honor traditions and sustainable distilling practices."
  },
  {
    icon: <Award className="text-brand-gold" size={32} />,
    title: "Premium Quality",
    description: "Every bottle is authenticated by our master sommeliers to ensure original excellence."
  },
  {
    icon: <Truck className="text-brand-gold" size={32} />,
    title: "Direct Shipping",
    description: "Our dropshipping model connects you directly with the source for better pricing."
  },
  {
    icon: <ShieldCheck className="text-brand-gold" size={32} />,
    title: "Original Guarantee",
    description: "Full traceability from the winery to your home, guaranteed original labels only."
  }
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-brand-dark">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 mb-24">
          <div className="lg:w-1/2">
            <span className="text-brand-gold text-xs uppercase tracking-[0.3em] font-bold mb-4 block">WHAT WE OFFER</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
              A Boutique Winery Experience <br />
              <span className="text-brand-gold">Delivered To Your Door.</span>
            </h2>
            <p className="text-gray-400 mb-8 text-lg font-light leading-relaxed">
              Vindary reimagines the luxury alcohol market. By leveraging a direct-to-consumer dropshipping model, 
              we eliminate the storage overheads of traditional retailers, passing the savings directly to you 
              without compromising on the prestige of your favorite brands.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-brand-gold/30 flex items-center justify-center">
                <ShieldCheck className="text-brand-gold" size={20} />
              </div>
              <p className="text-sm uppercase tracking-widest text-brand-gold font-medium">Certified Authenticity</p>
            </div>
          </div>
          
          <div className="lg:w-1/2 relative">
            <div className="relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1562601579-599dec554e8d?auto=format&fit=crop&q=80&w=800" 
                alt="Premium Wine Bottle"
                className="rounded-lg shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -top-8 -left-8 w-64 h-64 bg-brand-burgundy/10 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((item, idx) => (
            <div key={idx} className="p-8 glass border border-white/5 rounded-xl hover:border-brand-gold/30 transition-all duration-500 group">
              <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-serif mb-4 group-hover:text-brand-gold transition-colors">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
