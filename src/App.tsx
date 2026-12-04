import React, { useState } from 'react';
import { FloatingPetals } from './components/FloatingPetals';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InvitationBlessing } from './components/InvitationBlessing';
import { DateReveal } from './components/DateReveal';
import { Countdown } from './components/Countdown';
import { Celebrations } from './components/Celebrations';
import { CoupleStory } from './components/CoupleStory';
import { VenueDirections } from './components/VenueDirections';
import { HashtagSection } from './components/HashtagSection';
import { MusicPlayer } from './components/MusicPlayer';
import { Footer } from './components/Footer';
import { PhysicalCardModal } from './components/PhysicalCardModal';

export const App: React.FC = () => {
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const handleToggleMusic = () => {
    setIsMusicPlaying((prev) => !prev);
  };

  const handleScrollToExplore = () => {
    const target = document.getElementById('blessings');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-sandalwood-50 text-maroon-950 font-sans selection:bg-gold-400 selection:text-maroon-950">
      {/* Falling Marigold and Rose Petals */}
      <FloatingPetals />

      {/* Sticky Navigation Header */}
      <Navbar
        onOpenCardModal={() => setIsCardModalOpen(true)}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
      />

      {/* Signature Splitting Temple Door Hero Section */}
      <Hero
        onExploreClick={handleScrollToExplore}
        onPlayMusic={() => setIsMusicPlaying(true)}
        isMusicPlaying={isMusicPlaying}
      />

      {/* Main Content Sections */}
      <main>
        {/* Sacred Invocation & Family Blessings */}
        <InvitationBlessing />

        {/* Couple Profile & Sacred Journey */}
        <CoupleStory onOpenCardModal={() => setIsCardModalOpen(true)} />

        {/* 3D Interactive Save The Date & Calendar Sync */}
        <DateReveal />

        {/* Live Countdown Timer to Shubha Muhurat */}
        <Countdown />

        {/* Wedding Ceremonies & Celebrations Itinerary */}
        <Celebrations />

        {/* Venue Location & Travel Guide */}
        <VenueDirections />

        {/* Social Wedding Hashtags */}
        <HashtagSection />
      </main>

      {/* Background Instrumental Music Player Pill */}
      <MusicPlayer
        isPlaying={isMusicPlaying}
        onToggle={handleToggleMusic}
      />

      {/* Footer & Contacts */}
      <Footer />

      {/* Original Printed Invitation Card Modal Viewer */}
      <PhysicalCardModal
        isOpen={isCardModalOpen}
        onClose={() => setIsCardModalOpen(false)}
      />
    </div>
  );
};

export default App;
