import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Shirt, Utensils, Car, Building2 } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export const ThingsToKnow: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Shirt className="w-5 h-5 text-gold-700" />;
      case 'Coffee':
        return <Utensils className="w-5 h-5 text-gold-700" />;
      case 'Car':
        return <Car className="w-5 h-5 text-gold-700" />;
      case 'Building':
      default:
        return <Building2 className="w-5 h-5 text-gold-700" />;
    }
  };

  return (
    <section className="relative py-20 bg-sandalwood-50 text-maroon-950 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-400 text-gold-800 text-xs font-cinzel font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            <span>Guest Information</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-maroon-900 tracking-tight">
            Things to Know
          </h2>
          <p className="font-sans text-xs sm:text-sm text-maroon-700/80 mt-2">
            Helpful tips to ensure your visit to Davangere is comfortable, festive, and memorable.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {weddingData.thingsToKnow.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 royal-border shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-gold-100/70 border border-gold-300 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  {getIcon(item.icon)}
                </div>
                <h4 className="font-serif text-base sm:text-lg font-bold text-maroon-900 mb-2">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-maroon-700/90 font-sans leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
