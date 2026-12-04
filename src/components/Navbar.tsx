import React, { useState, useEffect } from 'react';
import { Menu, X, BookOpen, Volume2, VolumeX } from 'lucide-react';
import { weddingData } from '../data/weddingData';

interface NavbarProps {
  onOpenCardModal: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCardModal,
  isMusicPlaying,
  onToggleMusic,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Blessings', href: '#blessings' },
    { name: 'The Couple', href: '#couple' },
    { name: 'Muhurat', href: '#date' },
    { name: 'Celebrations', href: '#events' },
    { name: 'Venue & Route', href: '#venue' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#521723]/95 shadow-xl border-b border-gold-500/30 backdrop-blur-md py-2.5'
          : 'bg-gradient-to-b from-[#310A13]/90 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Couple Monogram */}
        <a
          href="#"
          aria-label="Aishwarya and Vijay Kumar Royal Wedding Home"
          className="flex items-center gap-2 group text-decoration-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-lg p-0.5"
        >
          <span className="w-8 h-8 rounded-full border border-gold-400/60 bg-gold-500/20 flex items-center justify-center text-gold-300 font-cinzel text-xs font-bold group-hover:scale-105 transition-transform shadow-gold-glow">
            A&amp;V
          </span>
          <div className="flex flex-col">
            <span className="font-cinzel text-sm sm:text-base font-bold tracking-widest text-gold-200 group-hover:text-gold-100 transition-colors">
              {weddingData.bride.name.toUpperCase()} &amp; {weddingData.groom.name.split(' ')[0].toUpperCase()}
            </span>
            <span className="text-xs tracking-wider text-gold-400 font-cinzel uppercase -mt-0.5">
              13 Dec 2026 &bull; Davangere
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs lg:text-sm font-cinzel font-medium text-amber-100/90 hover:text-gold-300 transition-colors tracking-wider uppercase relative group py-1"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold-400 transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Actions: View Card Modal + Music Toggle */}
        <div className="hidden sm:flex items-center gap-3">
          {/* View Physical Wedding Card Button */}
          <button
            onClick={onOpenCardModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold-500/15 hover:bg-gold-500/25 border border-gold-400/40 text-gold-300 text-xs font-cinzel tracking-wider transition-all shadow-sm"
            title="View Original Printed Invitation Card"
          >
            <BookOpen className="w-3.5 h-3.5 text-gold-400" />
            <span>View Card</span>
          </button>

          {/* Audio Toggle Button */}
          <button
            onClick={onToggleMusic}
            className={`p-2 rounded-full border transition-all ${
              isMusicPlaying
                ? 'bg-gold-500 text-maroon-950 border-gold-300 shadow-gold-glow animate-pulse'
                : 'bg-maroon-900/60 text-gold-300 border-gold-500/30 hover:bg-maroon-800'
            }`}
            title={isMusicPlaying ? 'Mute Music' : 'Play Wedding Music'}
            aria-label="Toggle Music"
          >
            {isMusicPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onToggleMusic}
            className="p-1.5 rounded-full bg-gold-500/20 text-gold-300 border border-gold-400/30"
            title="Audio"
          >
            {isMusicPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-gold-300 hover:text-white hover:bg-maroon-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="sm:hidden bg-[#42131E] border-b border-gold-500/30 px-4 pt-3 pb-5 space-y-2.5 shadow-2xl animate-in slide-in-from-top duration-200"
        >
          <div className="text-xs font-cinzel text-gold-400/90 px-2 uppercase tracking-widest font-semibold">
            Wedding Navigation
          </div>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={handleLinkClick}
              className="block px-3 py-2 rounded-md text-sm font-cinzel text-amber-100 hover:bg-maroon-800 hover:text-gold-300 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 border-t border-gold-500/20 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCardModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-gold-500/20 border border-gold-400 text-gold-300 font-cinzel text-xs tracking-wider"
            >
              <BookOpen className="w-4 h-4 text-gold-400" />
              <span>View Printed Invitation Card</span>
            </button>
            <a
              href="#date"
              onClick={handleLinkClick}
              className="w-full text-center py-2 px-3 rounded-lg bg-gradient-to-r from-gold-500 to-amber-600 text-maroon-950 font-cinzel text-xs font-bold uppercase tracking-wider shadow-md"
            >
              Save the Date &bull; 13 Dec 2026
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
