import React from 'react';
import { ArrowUp, Phone, MessageSquare, MapPin, Heart } from 'lucide-react';
import { weddingData } from '../data/weddingData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${weddingData.inviters.whatsapp}?text=${encodeURIComponent(
    'Namaste! Hearty congratulations on the wedding of Aishwarya and Vijay Kumar! Delighted to join the celebrations.'
  )}`;

  return (
    <footer className="relative bg-[#26090F] text-amber-100/90 pt-16 pb-12 border-t-2 border-gold-500/30 overflow-hidden">
      {/* Decorative Ornate Arch Pattern */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          {/* Couple Monogram */}
          <div className="w-12 h-12 mx-auto rounded-full border border-gold-400/80 bg-gold-500/20 flex items-center justify-center text-gold-300 font-cinzel text-sm font-bold shadow-gold-glow mb-4">
            A&amp;V
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-2">
            Aishwarya &amp; Vijay Kumar
          </h3>
          <p className="font-cinzel text-xs text-gold-300 tracking-widest uppercase">
            13th December 2026 &bull; Davangere, Karnataka
          </p>

          <p className="font-sans text-xs sm:text-sm text-sandalwood-300/80 mt-4 leading-relaxed italic max-w-lg mx-auto">
            &ldquo;Your presence, blessings, and warm smiles are the most treasured gifts we could ever ask for as we begin our new life together.&rdquo;
          </p>
        </div>

        {/* Contact & Family Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-y border-gold-500/20 text-xs sm:text-sm">
          {/* Family Host Contacts */}
          <div className="text-center md:text-left space-y-2">
            <span className="text-xs font-cinzel text-gold-400 tracking-widest uppercase font-bold block">
              Family Host Contacts
            </span>
            <p className="font-serif text-white text-base">
              {weddingData.inviters.motherContact}
            </p>
            <div className="flex flex-col gap-1.5 pt-1 text-gold-200">
              {weddingData.inviters.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center md:justify-start gap-2 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-400" />
                  <span>{phone}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Residence Address */}
          <div className="text-center space-y-2">
            <span className="text-xs font-cinzel text-gold-400 tracking-widest uppercase font-bold block">
              Family Residence (Dharwad)
            </span>
            <div className="flex items-start justify-center gap-2 text-sandalwood-300/90 max-w-xs mx-auto">
              <MapPin className="w-4 h-4 text-gold-400 mt-0.5 flex-shrink-0" />
              <span>{weddingData.inviters.homeAddress}</span>
            </div>
          </div>

          {/* WhatsApp Greetings Button */}
          <div className="text-center md:text-right space-y-3">
            <span className="text-xs font-cinzel text-gold-400 tracking-widest uppercase font-bold block">
              Send Greetings
            </span>
            <p className="text-xs text-sandalwood-300/80">
              Have questions or wish to RSVP directly to the family?
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-cinzel text-xs font-semibold tracking-wider transition-all shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sandalwood-400">
          <p className="flex items-center gap-1 font-sans">
            Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" /> for Aishwarya &amp; Vijay Kumar &bull; &copy; 2026
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-gold-300 border border-gold-500/30 text-xs font-cinzel tracking-wider transition-all"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
