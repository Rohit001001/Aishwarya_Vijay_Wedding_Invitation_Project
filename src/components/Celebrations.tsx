import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  Compass,
  Flame,
  Music,
  Crown,
  Heart,
  Shirt,
} from 'lucide-react';
import { weddingData, WeddingEvent } from '../data/weddingData';

export const Celebrations: React.FC = () => {
  const getIcon = (iconName: WeddingEvent['iconName']) => {
    switch (iconName) {
      case 'Flame':
        return <Flame className="w-5 h-5 text-amber-500" />;
      case 'Music':
        return <Music className="w-5 h-5 text-emerald-600" />;
      case 'Crown':
        return <Crown className="w-5 h-5 text-purple-600" />;
      case 'Heart':
      default:
        return <Heart className="w-5 h-5 text-rose-600 fill-rose-600" />;
    }
  };

  return (
    <section id="events" className="relative py-28 bg-[#FAF7F2] text-maroon-950 overflow-hidden bg-jaali-pattern">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-18">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-400 text-gold-900 text-xs font-cinzel font-bold uppercase tracking-[0.2em] mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-gold-700" />
            <span>Sacred Ceremonies &amp; Itinerary</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-maroon-950 tracking-tight">
            The Wedding Itinerary
          </h2>
          <p className="font-sans text-xs sm:text-sm text-maroon-700/85 mt-2.5 max-w-xl mx-auto leading-relaxed">
            Join us through each divine ritual, joyful musical gathering, and grand feast as we unite two blessed families.
          </p>
        </div>

        {/* Ceremonies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch mt-12">
          {weddingData.events.map((event, index) => {
            const isMain = event.isMainMuhurat;

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative rounded-3xl p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 group hover:shadow-2xl ${
                  isMain
                    ? 'bg-gradient-to-b from-white via-[#FFFDF7] to-[#FFF9EE] border-2 border-gold-500 shadow-xl shadow-gold-500/15'
                    : 'bg-white royal-card shadow-md hover:border-gold-400'
                }`}
              >
                {/* Event Badge & Icon */}
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3 rounded-2xl bg-sandalwood-100/80 border border-gold-300/60 shadow-sm">
                    {getIcon(event.iconName)}
                  </div>
                  <span
                    className={`px-3.5 py-1 rounded-full text-xs font-cinzel font-bold tracking-wider uppercase ${
                      isMain
                        ? 'bg-gradient-to-r from-maroon-800 to-maroon-900 text-gold-200 border border-gold-400 shadow-sm'
                        : 'bg-gold-100 text-gold-900 border border-gold-300'
                    }`}
                  >
                    {event.badge}
                  </span>
                </div>

                {/* Title & Kannada Subtitle */}
                <div>
                  {event.kannadaTitle && (
                    <span className="text-xs font-medium text-maroon-700 tracking-wide block mb-1 font-sans">
                      {event.kannadaTitle}
                    </span>
                  )}
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-maroon-950 group-hover:text-maroon-800 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-xs font-cinzel text-gold-700 font-bold tracking-wider uppercase mt-1">
                    {event.subtitle}
                  </p>

                  <p className="font-sans text-xs sm:text-sm text-maroon-800/85 mt-3 leading-relaxed">
                    {event.description}
                  </p>
                </div>

                {/* Event Details: Date, Time, Venue, Dress Code */}
                <div className="mt-7 pt-5 border-t border-gold-200/80 space-y-3 text-xs sm:text-sm">
                  {/* Date */}
                  <div className="flex items-center gap-3 text-maroon-950">
                    <Calendar className="w-4 h-4 text-gold-600 flex-shrink-0" />
                    <span className="font-bold">{event.date}</span>
                  </div>

                  {/* Time & Muhurat */}
                  <div className="flex items-start gap-3 text-maroon-900">
                    <Clock className="w-4 h-4 text-gold-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-maroon-950 block">{event.time}</strong>
                      {event.muhuratNote && (
                        <span className="text-xs text-amber-800 font-semibold block mt-0.5">
                          {event.muhuratNote}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Venue */}
                  <div className="flex items-start gap-3 text-maroon-900">
                    <MapPin className="w-4 h-4 text-gold-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-maroon-950 block">{event.venue}</span>
                      <span className="text-xs text-maroon-700">{event.address}</span>
                    </div>
                  </div>

                  {/* Dress Code Swatch */}
                  <div className="flex items-center gap-3 pt-1 text-maroon-800">
                    <Shirt className="w-4 h-4 text-gold-600 flex-shrink-0" />
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium">
                        Attire: <strong className="text-maroon-950">{event.dressCode}</strong>
                      </span>
                      <span
                        className={`w-3.5 h-3.5 rounded-full bg-gradient-to-r ${event.dressCodeColor} inline-block shadow-sm border border-black/10`}
                      />
                    </div>
                  </div>
                </div>

                {/* Get Directions Button */}
                <div className="mt-7">
                  <a
                    href={event.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-cinzel text-xs font-bold uppercase tracking-wider transition-all ${
                      isMain
                        ? 'bg-gradient-to-r from-gold-500 via-amber-500 to-gold-600 text-maroon-950 shadow-md hover:shadow-gold-glow hover:scale-[1.01]'
                        : 'bg-maroon-50 hover:bg-maroon-100 text-maroon-900 border border-gold-300 shadow-sm'
                    }`}
                  >
                    <Compass className="w-4 h-4" />
                    <span>Get Directions to Venue</span>
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
