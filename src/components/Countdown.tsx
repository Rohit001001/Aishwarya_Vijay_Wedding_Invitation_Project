import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Flame } from 'lucide-react';
import { weddingData } from '../data/weddingData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export const Countdown: React.FC = () => {
  const targetDate = new Date(weddingData.mainMuhurat.isoDate).getTime();

  const calculateTimeLeft = (): TimeLeft => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isPast: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days, sub: 'ದಿನಗಳು' },
    { label: 'Hours', value: timeLeft.hours, sub: 'ಗಂಟೆಗಳು' },
    { label: 'Minutes', value: timeLeft.minutes, sub: 'ನಿಮಿಷಗಳು' },
    { label: 'Seconds', value: timeLeft.seconds, sub: 'ಸೆಕೆಂಡುಗಳು' },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-b from-[#2D050B] via-[#4A0E17] to-[#2D050B] text-white overflow-hidden bg-royal-damask">
      {/* Decorative Golden Ambient Mist */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-gold-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/20 border border-gold-400/50 text-gold-200 text-xs font-cinzel tracking-[0.2em] uppercase mb-2 shadow-gold-glow">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>मुहूर्त गणना &bull; Auspicious Muhurat Countdown</span>
            <Flame className="w-3.5 h-3.5 text-amber-400" />
          </div>

          <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Counting Down to the Sacred Muhurat
          </h3>
          <p className="text-xs sm:text-sm text-gold-200/85 font-sans mt-2 max-w-md mx-auto">
            Sunday, 13th December 2026 at 07:30 AM (Dhanu Lagna)
          </p>
        </motion.div>

        {/* TIMER DIALS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {timeUnits.map((unit, index) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative p-5 sm:p-6 rounded-3xl bg-gradient-to-b from-[#420D15] to-[#250308] border-2 border-gold-400/60 shadow-2xl flex flex-col items-center justify-center backdrop-blur-md group hover:border-gold-300 transition-all hover:scale-105"
            >
              {/* Corner Gold Studs */}
              <div className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-gold-400 shadow-sm" />
              <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-gold-400 shadow-sm" />
              <div className="absolute bottom-2 left-2 w-1.5 h-1.5 rounded-full bg-gold-400 shadow-sm" />
              <div className="absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full bg-gold-400 shadow-sm" />

              <span className="font-serif text-4xl sm:text-6xl font-black text-white gold-foil-text tracking-tight">
                {String(unit.value).padStart(2, '0')}
              </span>
              
              <span className="text-xs font-cinzel text-gold-200 uppercase tracking-[0.2em] font-bold mt-1.5">
                {unit.label}
              </span>
              
              <span className="text-xs text-gold-400/90 font-medium">
                {unit.sub}
              </span>
            </motion.div>
          ))}
        </div>

        {timeLeft.isPast && (
          <div className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-900/80 border border-emerald-400 text-emerald-200 text-xs font-cinzel tracking-wider shadow-lg">
            <Heart className="w-4 h-4 text-emerald-300 fill-emerald-300" />
            <span>The sacred wedding celebrations have commenced!</span>
          </div>
        )}
      </div>
    </section>
  );
};
