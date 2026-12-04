import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Download, ExternalLink, Clock, MapPin, Sparkles, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { weddingData } from '../data/weddingData';

export const DateReveal: React.FC = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Generate Google Calendar URL
  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    weddingData.mainMuhurat.calendarTitle
  )}&dates=20261213T020000Z/20261213T073000Z&details=${encodeURIComponent(
    weddingData.mainMuhurat.calendarDescription
  )}&location=${encodeURIComponent(weddingData.mainMuhurat.venueAddress)}`;

  // Download .ics
  const handleDownloadIcs = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Aishwarya and Vijay Kumar Wedding//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:wedding-aishwarya-vijay-20261213@davangere.org',
      'DTSTAMP:20261116T000000Z',
      'DTSTART:20261213T020000Z',
      'DTEND:20261213T073000Z',
      `SUMMARY:${weddingData.mainMuhurat.calendarTitle}`,
      `DESCRIPTION:${weddingData.mainMuhurat.calendarDescription}`,
      `LOCATION:${weddingData.mainMuhurat.venueAddress}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'Aishwarya_Vijay_Wedding_Davangere.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Burst golden celebration confetti
    confetti({
      particleCount: 40,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#D4AF37', '#8B1E2D', '#F59E0B'],
    });

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const handleCardClick = () => {
    setIsFlipped(!isFlipped);
    if (!isFlipped) {
      confetti({
        particleCount: 25,
        spread: 50,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#B81D33', '#F3E5AB'],
      });
    }
  };

  return (
    <section id="date" className="relative py-24 bg-gradient-to-b from-[#FAF7F2] via-[#F4EFE6] to-[#FAF7F2] text-maroon-950 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-400 text-gold-900 text-xs font-cinzel font-bold uppercase tracking-[0.2em] mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-gold-700" />
            <span>Mark Your Auspicious Calendar</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-maroon-950 tracking-tight">
            Save The Royal Date
          </h2>
          <p className="font-sans text-xs sm:text-sm text-maroon-700/85 mt-2.5 max-w-lg mx-auto leading-relaxed">
            Tap the golden seal below to reveal the sacred muhurat schedule or sync directly to your personal calendar.
          </p>
        </motion.div>

        {/* 3D LUXURY CARD CONTAINER */}
        <div className="perspective-1000 max-w-lg mx-auto mb-12">
          <motion.div
            onClick={handleCardClick}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="cursor-pointer relative w-full h-[410px] sm:h-[430px] preserve-3d group"
          >
            {/* FRONT: ROYAL GOLD FOIL CARD WITH WAX SEAL */}
            <div
              className={`absolute inset-0 backface-hidden rounded-3xl p-8 bg-gradient-to-br from-[#4A0E17] via-[#33080F] to-[#1F0308] text-white border-2 border-gold-400 shadow-2xl flex flex-col items-center justify-between transition-opacity ${
                isFlipped ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <div className="w-full flex items-center justify-between text-xs font-cinzel text-gold-300 font-bold tracking-widest">
                <span>VIVAH SANSKAR</span>
                <span>DAVANGERE</span>
              </div>

              {/* Main Date Display */}
              <div className="my-auto text-center flex flex-col items-center">
                <span className="text-xs font-cinzel tracking-[0.3em] text-gold-300 uppercase block mb-1">
                  SUNDAY
                </span>
                
                <div className="font-serif text-7xl sm:text-8xl font-black text-white gold-foil-text tracking-tight">
                  13
                </div>

                <div className="font-cinzel text-xl sm:text-2xl font-bold tracking-[0.2em] text-gold-200 uppercase mt-1">
                  DECEMBER 2026
                </div>

                {/* Golden Wax Seal Emblem */}
                <div className="mt-4 w-14 h-14 rounded-full bg-gradient-to-tr from-amber-600 via-gold-400 to-amber-500 border-2 border-amber-200 shadow-gold-glow flex items-center justify-center text-maroon-950 font-cinzel font-bold text-xs tracking-wider animate-pulse">
                  A &amp; V
                </div>
              </div>

              <div className="w-full text-center">
                <p className="text-xs font-cinzel text-gold-300/90 tracking-wider">
                  Tap to open seal &amp; reveal Muhurat details &rarr;
                </p>
              </div>
            </div>

            {/* BACK: SACRED CEREMONIAL SCHEDULE */}
            <div
              className={`absolute inset-0 backface-hidden rotate-y-180 rounded-3xl p-6 sm:p-8 bg-white text-maroon-950 border-2 border-gold-400 shadow-2xl flex flex-col justify-between transition-opacity ${
                isFlipped ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <div className="text-center">
                <span className="text-xs font-cinzel text-gold-700 tracking-[0.2em] uppercase font-bold">
                  Auspicious Timings &bull; Davangere
                </span>
                <h4 className="font-serif text-2xl font-bold text-maroon-950 mt-1">
                  Maangalyadharana Muhurat
                </h4>
              </div>

              <div className="space-y-3 text-left my-auto">
                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-amber-50/60 border border-gold-300/80">
                  <Clock className="w-5 h-5 text-gold-700 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-maroon-950 block">
                      Sunday, 13th December 2026
                    </span>
                    <span className="text-xs text-maroon-800 font-medium">
                      Morning 07:30 AM to 08:15 AM (Shubha Dhanu Lagna)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-rose-50/60 border border-rose-200/80">
                  <Calendar className="w-5 h-5 text-rose-700 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-maroon-950 block">
                      Grand Wedding Reception
                    </span>
                    <span className="text-xs text-maroon-800 font-medium">
                      Saturday, 12th December 2026 &bull; 07:00 PM onwards
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-sandalwood-50 border border-gold-300/80">
                  <MapPin className="w-5 h-5 text-gold-700 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-maroon-950 block">
                      Trishul Kalabhavan
                    </span>
                    <span className="text-xs text-maroon-700">
                      Opp. Trishul Theatre, P.B. Road, Davangere
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-center text-maroon-600 font-cinzel">
                Tap anywhere to flip card back
              </p>
            </div>
          </motion.div>
        </div>

        {/* CALENDAR SYNC ACTIONS */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-gold-500 via-amber-500 to-gold-600 text-maroon-950 font-cinzel text-xs font-bold uppercase tracking-wider shadow-lg hover:shadow-gold-glow transition-all hover:scale-[1.02]"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Add to Google Calendar</span>
          </a>

          <button
            onClick={handleDownloadIcs}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-gold-50 border-2 border-gold-400 text-maroon-950 font-cinzel text-xs font-bold uppercase tracking-wider shadow-md transition-all hover:scale-[1.02]"
          >
            {downloadSuccess ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700">Calendar Downloaded!</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 text-gold-700" />
                <span>Apple / Outlook (.ics)</span>
              </>
            )}
          </button>
        </div>

      </div>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </section>
  );
};
