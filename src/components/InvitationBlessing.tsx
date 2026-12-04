import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Flower2, Star } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export const InvitationBlessing: React.FC = () => {
  return (
    <section id="blessings" className="relative py-24 bg-[#FAF7F2] text-maroon-950 overflow-hidden bg-jaali-pattern">
      {/* Decorative Top Arch Divider */}
      <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-[#420D15] via-[#420D15]/40 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* KULADEVATA INVOCATIONS HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm font-cinzel font-bold text-maroon-900 tracking-wider">
            {weddingData.invocations.kuladevatas.map((invocation, idx) => (
              <span
                key={idx}
                className="px-4 py-1.5 rounded-full bg-white border border-gold-400 shadow-sm text-maroon-900 hover:border-gold-500 transition-colors"
              >
                {invocation}
              </span>
            ))}
          </div>
        </motion.div>

        {/* SACRED GANESHA SHLOKA ROYAL CARD */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-4xl mx-auto bg-gradient-to-b from-white via-[#FCF9F3] to-[#FBF5E8] p-8 sm:p-12 rounded-3xl royal-card-elevated text-center mb-20"
        >
          {/* Top Gold Badge */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 bg-gradient-to-r from-maroon-800 to-maroon-900 text-gold-200 text-xs font-cinzel tracking-[0.25em] uppercase rounded-full shadow-lg border border-gold-400">
            Auspicious Invocation &bull; ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ
          </div>

          {/* Ganesha Medallion from family card */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-5 rounded-full p-1 bg-gradient-to-tr from-gold-500 via-amber-200 to-gold-600 shadow-gold-glow">
            <img
              src="/assets/ganesha-motif.png"
              alt="Lord Ganesha Medallion"
              className="w-full h-full object-contain rounded-full bg-white p-1"
            />
          </div>

          {/* Sanskrit Shloka */}
          <h3 className="font-serif text-xl sm:text-3xl font-bold text-maroon-950 mb-3 leading-relaxed whitespace-pre-line tracking-wide">
            {weddingData.invocations.shloka}
          </h3>

          <p className="font-sans text-xs sm:text-sm text-maroon-800/85 italic max-w-2xl mx-auto leading-relaxed">
            &ldquo;{weddingData.invocations.shlokaTranslation}&rdquo;
          </p>

          {/* Traditional Panchanga Sankalpa from Card */}
          <div className="mt-8 pt-6 border-t border-gold-300/60 grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div className="bg-white/80 p-3.5 rounded-xl border border-gold-300/40">
              <span className="text-xs font-cinzel text-gold-700 font-bold uppercase tracking-wider block mb-1">
                ಕನ್ನಡ ಪಂಚಾಂಗ ಸಂಕಲ್ಪ
              </span>
              <p className="text-xs text-maroon-900 leading-relaxed font-medium">
                {weddingData.invocations.kannadaPanchanga}
              </p>
            </div>
            <div className="bg-white/80 p-3.5 rounded-xl border border-gold-300/40">
              <span className="text-xs font-cinzel text-gold-700 font-bold uppercase tracking-wider block mb-1">
                Panchanga Chronology
              </span>
              <p className="text-xs text-maroon-800 leading-relaxed">
                {weddingData.invocations.panchangaEnglish}
              </p>
            </div>
          </div>
        </motion.div>

        {/* CORDIAL INVITATION STATEMENT */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-cinzel tracking-[0.25em] text-gold-700 uppercase font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
            <span>Royal Proclamation of Marriage</span>
            <Sparkles className="w-3.5 h-3.5 text-gold-600" />
          </span>
          
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-maroon-950 tracking-tight mb-4">
            Cordially Inviting You &amp; Your Family
          </h2>

          <div className="p-6 rounded-2xl bg-white border border-gold-300/80 shadow-md max-w-2xl mx-auto">
            <p className="font-serif text-lg sm:text-xl font-bold text-maroon-900 mb-2">
              {weddingData.inviters.primary}
              <span className="text-xs font-cinzel text-gold-700 font-semibold uppercase block mt-0.5">
                of {weddingData.inviters.primaryLocation}
              </span>
            </p>
            <p className="font-sans text-xs sm:text-sm text-maroon-800 leading-relaxed">
              {weddingData.inviters.solicitation}
            </p>
          </div>

          {/* GRANDPARENTS BLESSINGS */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto text-left">
            {weddingData.eldersBlessings.map((elder, idx) => (
              <div
                key={idx}
                className="bg-white p-4 rounded-xl border border-gold-300/60 shadow-sm flex items-start gap-3 hover:shadow-md transition-shadow"
              >
                <div className="p-2 rounded-lg bg-gold-100 text-gold-800 mt-0.5">
                  <Flower2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-cinzel text-gold-700 font-bold uppercase tracking-wider block">
                    Blessings of Elders ({elder.location})
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-maroon-950 mt-0.5">
                    {elder.names}
                  </p>
                  <span className="text-xs text-maroon-600/90 block mt-0.5 font-medium">
                    {elder.relation}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BEST COMPLIMENTS FROM FAMILY */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-3xl bg-white royal-card shadow-lg text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 text-xs font-cinzel tracking-[0.25em] text-gold-700 uppercase font-bold mb-4">
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span>With Best Compliments From</span>
            <Sparkles className="w-4 h-4 text-gold-500" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-maroon-900 font-semibold">
            {weddingData.complimentsFrom.map((name, i) => (
              <span key={i} className="inline-flex items-center gap-2 bg-sandalwood-50 px-3 py-1.5 rounded-full border border-gold-300/40">
                <Star className="w-3 h-3 text-gold-600 fill-gold-600" />
                {name}
              </span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
