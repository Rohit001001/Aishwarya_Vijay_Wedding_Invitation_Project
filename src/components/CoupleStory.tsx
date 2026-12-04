import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, BookOpen } from 'lucide-react';
import { weddingData } from '../data/weddingData';

interface CoupleStoryProps {
  onOpenCardModal: () => void;
}

export const CoupleStory: React.FC<CoupleStoryProps> = ({ onOpenCardModal }) => {
  return (
    <section id="couple" className="relative py-28 bg-gradient-to-b from-[#FAF7F2] via-white to-[#FAF7F2] text-maroon-950 overflow-hidden bg-jaali-pattern">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-400 text-gold-900 text-xs font-cinzel font-bold uppercase tracking-[0.2em] mb-3 shadow-sm">
            <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-600" />
            <span>The Newlyweds</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-maroon-950 tracking-tight">
            Meet the Bride &amp; Groom
          </h2>
          <p className="font-sans text-xs sm:text-sm text-maroon-700/85 mt-2.5 max-w-lg mx-auto leading-relaxed">
            Two souls, guided by family devotion, culture, and shared aspirations, stepping into a lifetime of love and companionship.
          </p>
        </div>

        {/* Narrative Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
          
          {/* Aishwarya Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-8 sm:p-10 rounded-3xl bg-white royal-card-elevated text-center flex flex-col items-center justify-between group hover:shadow-2xl transition-all"
          >
            <div>
              <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full p-2 bg-gradient-to-tr from-gold-500 via-amber-300 to-rose-500 shadow-gold-glow mb-6 mx-auto group-hover:scale-105 transition-transform duration-500 ring-4 ring-gold-400/25">
                <div className="w-full h-full rounded-full overflow-hidden bg-maroon-950 shadow-inner">
                  <img
                    src={weddingData.bride.image}
                    alt={weddingData.bride.name}
                    className="w-full h-full object-cover object-[center_20%] group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>

              <span className="text-xs font-cinzel text-gold-700 font-bold tracking-[0.2em] uppercase">
                The Bride
              </span>
              <h3 className="font-serif text-3xl font-bold text-maroon-950 mt-1">
                {weddingData.bride.name}
              </h3>
              <span className="text-xs font-bold text-maroon-700 font-sans mt-0.5 block">
                {weddingData.bride.qualification} &bull; {weddingData.bride.city}
              </span>

              <p className="mt-5 text-xs sm:text-sm text-maroon-800/85 font-sans leading-relaxed text-justify sm:text-center">
                Daughter of Smt. Jyoti and Late Shri Dayanand Jadhav of Dharwad. An academic achiever with a Master of Commerce degree, Aishwarya embodies the graceful values of her heritage—compassionate, cultured, deeply dedicated to family, and bringing radiant warmth wherever she goes.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-gold-300/60 w-full flex items-center justify-around text-xs text-maroon-800">
              <span className="flex items-center gap-1.5 font-cinzel font-semibold">
                <Star className="w-3.5 h-3.5 text-gold-600 fill-gold-600" />
                Devoted &amp; Cultured
              </span>
              <span className="flex items-center gap-1.5 font-cinzel font-semibold">
                <Star className="w-3.5 h-3.5 text-gold-600 fill-gold-600" />
                Rooted in Tradition
              </span>
            </div>
          </motion.div>

          {/* Vijay Kumar Story */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-8 sm:p-10 rounded-3xl bg-white royal-card-elevated text-center flex flex-col items-center justify-between group hover:shadow-2xl transition-all"
          >
            <div>
              <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full p-2 bg-gradient-to-tr from-gold-500 via-amber-300 to-maroon-700 shadow-gold-glow mb-6 mx-auto group-hover:scale-105 transition-transform duration-500 ring-4 ring-gold-400/25">
                <div className="w-full h-full rounded-full overflow-hidden bg-maroon-950 shadow-inner">
                  <img
                    src={weddingData.groom.image}
                    alt={weddingData.groom.name}
                    className="w-full h-full object-cover object-[center_20%] group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>

              <span className="text-xs font-cinzel text-gold-700 font-bold tracking-[0.2em] uppercase">
                The Groom
              </span>
              <h3 className="font-serif text-3xl font-bold text-maroon-950 mt-1">
                {weddingData.groom.name}
              </h3>
              <span className="text-xs font-bold text-maroon-700 font-sans mt-0.5 block">
                {weddingData.groom.qualification} &bull; {weddingData.groom.city}
              </span>

              <p className="mt-5 text-xs sm:text-sm text-maroon-800/85 font-sans leading-relaxed text-justify sm:text-center">
                Son of Smt. Pushpa and Shri Gurunathrao Amberkar of Davangere. A talented 3D Animation professional who breathes life into creative digital realms, Vijay is revered for his humility, sense of responsibility, and respectful reverence towards elders and cultural heritage.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-gold-300/60 w-full flex items-center justify-around text-xs text-maroon-800">
              <span className="flex items-center gap-1.5 font-cinzel font-semibold">
                <Star className="w-3.5 h-3.5 text-gold-600 fill-gold-600" />
                Creative &amp; Visionary
              </span>
              <span className="flex items-center gap-1.5 font-cinzel font-semibold">
                <Star className="w-3.5 h-3.5 text-gold-600 fill-gold-600" />
                Beloved Son
              </span>
            </div>
          </motion.div>
        </div>

        {/* View Printed Invitation Card Banner */}
        <div className="mt-14 text-center">
          <button
            onClick={onOpenCardModal}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-maroon-800 via-maroon-900 to-maroon-950 text-gold-200 border-2 border-gold-400 font-cinzel text-xs font-bold uppercase tracking-[0.2em] shadow-xl hover:shadow-gold-glow hover:scale-[1.02] transition-all"
          >
            <BookOpen className="w-4 h-4 text-gold-300" />
            <span>Click to View Original Printed Wedding Cards</span>
          </button>
        </div>

      </div>
    </section>
  );
};
