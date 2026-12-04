import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { ChevronDown, Sparkles, Flame, Heart, Volume2 } from 'lucide-react';
import { weddingData } from '../data/weddingData';

interface HeroProps {
  onExploreClick?: () => void;
  onPlayMusic?: () => void;
  isMusicPlaying?: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreClick,
  onPlayMusic,
  isMusicPlaying,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Pinned container scroll progress (0 when at top of hero, 1 when scrolled through)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Smooth spring physics to eliminate mousewheel stutter
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.001,
  });

  // Top header text gently fades out and floats up as doors begin to open
  const animatedTextOpacity = useTransform(smoothProgress, [0, 0.25], [1, 0]);
  const animatedTextY = useTransform(smoothProgress, [0, 0.25], [0, -45]);
  const textOpacity = shouldReduceMotion ? 1 : animatedTextOpacity;
  const textY = shouldReduceMotion ? 0 : animatedTextY;

  // Symmetrical Temple Doors: Slide apart horizontally from center with cinematic scale
  // Left door slides left (-100%), Right door slides right (100%)
  const animatedLeftDoorX = useTransform(smoothProgress, [0.08, 0.8], ['0%', '-100%']);
  const animatedRightDoorX = useTransform(smoothProgress, [0.08, 0.8], ['0%', '100%']);
  const animatedDoorScale = useTransform(smoothProgress, [0.08, 0.8], [1, 1.25]);
  const animatedDoorOpacity = useTransform(smoothProgress, [0.7, 0.95], [1, 0]);

  const leftDoorX = shouldReduceMotion ? '-100%' : animatedLeftDoorX;
  const rightDoorX = shouldReduceMotion ? '100%' : animatedRightDoorX;
  const doorScale = shouldReduceMotion ? 1 : animatedDoorScale;
  const doorOpacity = shouldReduceMotion ? 0 : animatedDoorOpacity;

  // Radiant Golden Glow & Sacred Shloka revealed INSIDE the opening doors
  const animatedGlowOpacity = useTransform(smoothProgress, [0.12, 0.5, 0.85], [0, 1, 0.85]);
  const animatedGlowScale = useTransform(smoothProgress, [0.12, 0.7], [0.7, 1.25]);
  const glowOpacity = shouldReduceMotion ? 1 : animatedGlowOpacity;
  const glowScale = shouldReduceMotion ? 1 : animatedGlowScale;

  // Sanctum Card reveal
  const animatedSanctumOpacity = useTransform(smoothProgress, [0.18, 0.55], [0, 1]);
  const animatedSanctumY = useTransform(smoothProgress, [0.18, 0.55], [40, 0]);
  const animatedSanctumScale = useTransform(smoothProgress, [0.18, 0.65], [0.9, 1]);
  const sanctumOpacity = shouldReduceMotion ? 1 : animatedSanctumOpacity;
  const sanctumY = shouldReduceMotion ? 0 : animatedSanctumY;
  const sanctumScale = shouldReduceMotion ? 1 : animatedSanctumScale;

  const handleOpenClick = () => {
    if (onExploreClick) {
      onExploreClick();
    } else if (containerRef.current) {
      const targetY = containerRef.current.offsetTop + containerRef.current.offsetHeight * 0.75;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="relative h-[200vh] w-full bg-[#180407]">
      {/* Pinned Fullscreen Sticky Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-between">
        
        {/* Soft Ambient Sky Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#120305] via-[#2B050B] to-[#3D0A12] z-0" />

        {/* HERO HEADER: Ganesha Invocation & Couple Names (Fades on Scroll) */}
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="relative z-30 pt-16 sm:pt-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center pointer-events-auto"
        >
          {/* Sacred Sanskrit Invocation */}
          <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-gradient-to-r from-gold-500/20 via-amber-400/25 to-gold-500/20 border border-gold-400/60 backdrop-blur-md text-gold-200 text-xs sm:text-sm font-cinzel tracking-[0.25em] uppercase mb-2 shadow-gold-glow">
            <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
            <span>{weddingData.invocations.ganesha}</span>
            <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
          </div>

          <p className="text-xs font-cinzel tracking-[0.3em] text-gold-300 uppercase font-semibold">
            Jadhav &bull; Amberkar Royal Wedding Proclamation
          </p>

          {/* Couple Names */}
          <div className="my-1">
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white drop-shadow-2xl">
              <span className="gold-foil-text">{weddingData.bride.name}</span>
              <span className="block sm:inline font-cursive font-normal text-3xl sm:text-5xl md:text-6xl text-gold-300 mx-3 my-0.5">
                weds
              </span>
              <span className="gold-foil-text">{weddingData.groom.name}</span>
            </h1>
          </div>

          {/* Date & Muhurat Line */}
          <div className="flex items-center justify-center gap-3 text-gold-200 font-cinzel text-xs sm:text-sm tracking-widest">
            <span className="h-[1px] w-8 sm:w-14 bg-gradient-to-r from-transparent to-gold-400" />
            <span className="font-bold text-gold-300">Sunday, 13th December 2026</span>
            <span className="h-[1px] w-8 sm:w-14 bg-gradient-to-l from-transparent to-gold-400" />
          </div>

          <p className="text-xs text-sandalwood-300 font-sans mt-1">
            Trishul Kalabhavan, Davangere &bull; Shubha Dhanu Lagna Muhurat
          </p>

          {/* Music button */}
          {onPlayMusic && !isMusicPlaying && (
            <button
              onClick={onPlayMusic}
              className="mt-2.5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/20 hover:bg-gold-500/35 border border-gold-400/60 text-gold-200 text-xs font-cinzel tracking-wider transition-all shadow-md"
            >
              <Volume2 className="w-3.5 h-3.5 text-gold-400" />
              <span>Listen to Wedding Shehnai &amp; Sitar</span>
            </button>
          )}
        </motion.div>

        {/* =========================================================================
            THE SPLITTING TEMPLE DOORS (Centered & Symmetrical)
            ========================================================================= */}
        <div className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden">
          
          {/* LAYER 1: DIVINE SANCTUM REVEALED INSIDE THE OPENING DOORS */}
          <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none px-4">
            
            {/* Radiant Golden Glow Halo */}
            <motion.div
              style={{ opacity: glowOpacity, scale: glowScale }}
              className="absolute w-[450px] sm:w-[650px] h-[450px] sm:h-[650px] rounded-full bg-gradient-to-tr from-amber-400/35 via-yellow-300/30 to-gold-500/15 blur-3xl pointer-events-none"
            />

            {/* Sacred Shloka & Blessing Card */}
            <motion.div
              style={{
                opacity: sanctumOpacity,
                y: sanctumY,
                scale: sanctumScale,
              }}
              className="relative z-20 max-w-2xl mx-auto text-center pointer-events-auto"
            >
              <div className="p-7 sm:p-9 rounded-3xl bg-gradient-to-b from-[#3B0C15]/95 via-[#29050C]/95 to-[#1A0307]/95 border-2 border-gold-400/90 shadow-2xl backdrop-blur-xl">
                
                {/* Deities Emblem */}
                <div className="flex items-center justify-center gap-4 sm:gap-6 mb-4">
                  <span className="p-2.5 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-400 shadow-sm">
                    <Flame className="w-4 h-4 text-amber-400" />
                  </span>
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1.5 bg-gradient-to-tr from-gold-400 via-amber-200 to-gold-500 shadow-gold-glow">
                    <img
                      src="/assets/ganesha-motif.png"
                      alt="Lord Ganesha"
                      className="w-full h-full object-contain rounded-full bg-white p-1"
                    />
                  </div>
                  <span className="p-2.5 rounded-full bg-gold-500/20 border border-gold-400/40 text-gold-400 shadow-sm">
                    <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
                  </span>
                </div>

                {/* Holy Sanskrit Shloka */}
                <p className="font-serif text-base sm:text-xl text-amber-100 font-bold leading-relaxed whitespace-pre-line tracking-wide drop-shadow-md">
                  {weddingData.invocations.heroBlessing}
                </p>

                <p className="font-cinzel text-xs sm:text-sm text-gold-300 font-bold mt-3 tracking-[0.2em] uppercase">
                  &ldquo;{weddingData.invocations.heroTagline}&rdquo;
                </p>

                <div className="mt-5 pt-4 border-t border-gold-400/30 flex flex-wrap items-center justify-center gap-3 text-xs text-gold-200 font-medium">
                  <span className="px-3.5 py-1 rounded-full bg-black/50 border border-gold-400/40">
                    Shubha Muhurat: 7:30 AM – 8:15 AM
                  </span>
                  <span className="px-3.5 py-1 rounded-full bg-black/50 border border-gold-400/40">
                    Trishul Kalabhavan, Davangere
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* LAYER 2: THE TWO SYMMETRICAL SPLITTING TEMPLE DOORS */}
          <div className="absolute inset-0 z-20 flex pointer-events-none">
            
            {/* LEFT TEMPLE DOOR (Slides Left) */}
            <motion.div
              style={{
                x: leftDoorX,
                scale: doorScale,
                opacity: doorOpacity,
              }}
              className="relative w-1/2 h-full overflow-hidden origin-left"
            >
              {/* Perfectly symmetrical left half */}
              <img
                src="/assets/temple-left.png"
                alt="Sacred Hindu Temple Left Wing"
                className="w-full h-full object-cover object-right"
              />
              {/* Ornate Gold Pillar Seam Line */}
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-gradient-to-l from-gold-300 via-gold-500 to-amber-700 shadow-lg border-r border-gold-200" />
              {/* Atmospheric Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />
            </motion.div>

            {/* RIGHT TEMPLE DOOR (Slides Right) */}
            <motion.div
              style={{
                x: rightDoorX,
                scale: doorScale,
                opacity: doorOpacity,
              }}
              className="relative w-1/2 h-full overflow-hidden origin-right"
            >
              {/* Perfectly symmetrical right half */}
              <img
                src="/assets/temple-right.png"
                alt="Sacred Hindu Temple Right Wing"
                className="w-full h-full object-cover object-left"
              />
              {/* Ornate Gold Pillar Seam Line */}
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-r from-gold-300 via-gold-500 to-amber-700 shadow-lg border-l border-gold-200" />
              {/* Atmospheric Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />
            </motion.div>

          </div>

          {/* Bottom vignette so it blends seamlessly into the next section */}
          <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#180407] to-transparent z-25 pointer-events-none" />
        </div>

        {/* BOTTOM SCROLL PROMPT */}
        <div className="relative z-30 pb-6 sm:pb-8 flex flex-col items-center">
          <motion.button
            style={{ opacity: textOpacity }}
            onClick={handleOpenClick}
            className="group flex flex-col items-center cursor-pointer transition-all focus:outline-none"
          >
            <span className="px-5 py-2 rounded-full bg-gold-500/20 group-hover:bg-gold-500/35 border border-gold-400/60 text-gold-200 text-xs font-cinzel font-bold tracking-[0.2em] uppercase transition-all shadow-gold-glow flex items-center gap-2">
              <span>Scroll down or tap to open Royal Mandap</span>
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-2 p-1.5 rounded-full bg-gold-500/20 text-gold-300 border border-gold-400/50"
            >
              <ChevronDown className="w-4 h-4" />
            </motion.div>
          </motion.button>
        </div>

      </div>
    </div>
  );
};
