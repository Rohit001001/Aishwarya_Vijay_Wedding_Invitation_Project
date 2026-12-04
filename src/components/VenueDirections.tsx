import React from 'react';
import { MapPin, Navigation, Train, Bus, Car, Share2, Compass, Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export const VenueDirections: React.FC = () => {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Trishul Kalabhavan, Davangere - Wedding Venue',
        text: 'Wedding Venue for Aishwarya & Vijay Kumar at Trishul Kalabhavan, Opp. Trishul Theatre, P.B. Road, Davangere.',
        url: weddingData.mainMuhurat.googleMapsUrl,
      });
    } else {
      navigator.clipboard.writeText(weddingData.mainMuhurat.googleMapsUrl);
      alert('Venue link copied to clipboard!');
    }
  };

  return (
    <section id="venue" className="relative py-28 bg-gradient-to-b from-[#FAF7F2] via-[#F4EFE6] to-[#FAF7F2] text-maroon-950 overflow-hidden bg-jaali-pattern">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-400 text-gold-900 text-xs font-cinzel font-bold uppercase tracking-[0.2em] mb-3 shadow-sm">
            <Compass className="w-3.5 h-3.5 text-gold-700" />
            <span>Wedding Venue &amp; Navigation</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-maroon-950 tracking-tight">
            How to Reach Trishul Kalabhavan
          </h2>
          <p className="font-sans text-xs sm:text-sm text-maroon-700/85 mt-2.5 leading-relaxed">
            Located prominently along Davangere's main arterial highway (P.B. Road), easily reachable by road, train, and bus.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* VENUE CARD & TRANSIT GUIDE (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="bg-white rounded-3xl p-7 sm:p-8 royal-card-elevated">
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-maroon-800 to-maroon-900 text-gold-300 shadow-md">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-cinzel text-gold-700 tracking-wider uppercase font-bold block">
                    Primary Celebration Hall
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-maroon-950 mt-0.5">
                    {weddingData.mainMuhurat.venueName}
                  </h3>
                  <p className="text-xs sm:text-sm text-maroon-800 mt-1 leading-relaxed">
                    {weddingData.mainMuhurat.venueAddress}
                  </p>
                  <p className="text-xs text-amber-900 font-bold mt-2">
                    Landmark: Directly opposite Trishul Theatre
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <a
                  href={weddingData.mainMuhurat.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-gold-500 via-amber-500 to-gold-600 text-maroon-950 font-cinzel text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-gold-glow hover:scale-[1.02] transition-all"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Open in Google Maps</span>
                </a>

                <button
                  onClick={handleShare}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-sandalwood-50 hover:bg-gold-50 text-maroon-900 border border-gold-300 font-cinzel text-xs font-bold tracking-wider transition-all"
                >
                  <Share2 className="w-4 h-4 text-gold-700" />
                  <span>Share Location</span>
                </button>
              </div>
            </div>

            {/* Travel Transit Guidelines */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 royal-card shadow-sm space-y-4">
              <h4 className="font-cinzel text-xs font-bold text-gold-800 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold-600" />
                <span>Travel &amp; Arrival Guide</span>
              </h4>

              <div className="space-y-3.5 text-xs text-maroon-800">
                <div className="flex items-start gap-3">
                  <Train className="w-4 h-4 text-gold-700 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-maroon-950 block">By Train:</strong>
                    Davangere Railway Station (DVG) is just 1.5 km away (~5 minutes by auto-rickshaw or taxi).
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Bus className="w-4 h-4 text-gold-700 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-maroon-950 block">By Bus:</strong>
                    Davangere KSRTC Central Bus Stand is approximately 2 km away with frequent intercity services from Hubballi, Dharwad, and Bengaluru.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Car className="w-4 h-4 text-gold-700 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong className="text-maroon-950 block">By Road (NH 48 / P.B. Road):</strong>
                    Directly situated along the Pune-Bengaluru corridor. Ample parking available inside the Trishul campus.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* INTERACTIVE MAP (7 Cols) */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden royal-card-elevated min-h-[420px] relative bg-stone-100 flex flex-col shadow-2xl">
            <iframe
              title="Trishul Kalabhavan Location Map"
              src="https://maps.google.com/maps?q=Trishul+Kalabhavan+PB+Road+Davangere&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full flex-1 min-h-[420px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="bg-[#2D050B] p-3 text-center text-xs font-cinzel text-gold-200 border-t-2 border-gold-400">
              Trishul Kalabhavan &bull; Opp. Trishul Theatre, P.B. Road, Davangere, Karnataka
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
