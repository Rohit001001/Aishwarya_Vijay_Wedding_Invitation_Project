import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Hash, Copy, Check, Instagram } from 'lucide-react';
import confetti from 'canvas-confetti';
import { weddingData } from '../data/weddingData';

export const HashtagSection: React.FC = () => {
  const [copiedTag, setCopiedTag] = useState<string | null>(null);

  const handleCopy = (tag: string) => {
    navigator.clipboard.writeText(tag);
    setCopiedTag(tag);

    // Trigger subtle golden confetti burst
    confetti({
      particleCount: 25,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#D4AF37', '#8B1E2D', '#F59E0B'],
    });

    setTimeout(() => {
      setCopiedTag(null);
    }, 2500);
  };

  return (
    <section className="relative py-16 bg-[#6E1F2E] text-white overflow-hidden">
      {/* Decorative Golden Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-300 text-xs font-cinzel tracking-widest uppercase mb-2">
            <Instagram className="w-3.5 h-3.5 text-gold-400" />
            <span>Tag Your Celebrations</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Official Wedding Hashtags
          </h3>
          <p className="text-xs sm:text-sm text-gold-200/80 font-sans mt-1">
            Tap any hashtag below to copy and tag your Instagram stories, reels &amp; posts!
          </p>
        </motion.div>

        {/* Hashtags Buttons Grid */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-2xl mx-auto">
          {weddingData.hashtags.map((tag) => {
            const isCopied = copiedTag === tag;

            return (
              <motion.button
                key={tag}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleCopy(tag)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs sm:text-sm font-cinzel font-semibold tracking-wider transition-all duration-200 shadow-md ${
                  isCopied
                    ? 'bg-gold-500 text-maroon-950 border-gold-300 shadow-gold-glow'
                    : 'bg-maroon-900/80 hover:bg-maroon-800 text-gold-200 border-gold-500/40 hover:border-gold-300'
                }`}
              >
                <Hash className="w-4 h-4 text-gold-400" />
                <span>{tag}</span>
                {isCopied ? (
                  <Check className="w-4 h-4 text-maroon-950 stroke-[3]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-gold-400 opacity-70 group-hover:opacity-100" />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
