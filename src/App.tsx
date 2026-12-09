import { useRef, useState } from 'react';
import { AudioPlayer, type AudioPlayerHandle } from './components/AudioPlayer';
import { CountdownCalendarSection } from './components/CountdownCalendarSection';
import { CoverOverlay } from './components/CoverOverlay';
import { BotanicalDivider } from './components/FloralDecoration';
import { Footer } from './components/Footer';
import { GiftBoxModal } from './components/GiftBoxModal';
import { GuestbookSection } from './components/GuestbookSection';
import { HeroSection } from './components/HeroSection';
import { PhotoGallery } from './components/PhotoGallery';
import { VenueMapSection } from './components/VenueMapSection';
import { WeddingInfoSection } from './components/WeddingInfoSection';
import { weddingConfig } from './config/wedding';

export function App() {
  const [isCoverOpen, setIsCoverOpen] = useState(false);
  const audioRef = useRef<AudioPlayerHandle>(null);

  const handleOpenInvitation = () => {
    // Synchronously start background music inside the user's click gesture
    audioRef.current?.playFromUserGesture();
    setIsCoverOpen(true);
  };

  return (
    <div
      className={`bg-[#f4eadc] md:py-6 ${
        isCoverOpen ? 'min-h-screen' : 'h-screen overflow-hidden'
      }`}
    >
      <CoverOverlay isOpen={isCoverOpen} onOpen={handleOpenInvitation} />

      <AudioPlayer
        ref={audioRef}
        musicUrl={weddingConfig.media.musicUrl}
        musicTitle={weddingConfig.media.musicTitle}
        visible={isCoverOpen}
      />

      {/* Centered Invitation Frame */}
      <main className="paper-canvas mx-auto w-full max-w-[480px] overflow-hidden shadow-2xl md:max-w-[900px] md:rounded-3xl md:border md:border-[#51141922]">
        <HeroSection />
        <BotanicalDivider />
        <WeddingInfoSection />
        <BotanicalDivider />
        <PhotoGallery />
        <BotanicalDivider />
        <CountdownCalendarSection />
        <BotanicalDivider />
        <VenueMapSection />
        <BotanicalDivider />
        <GuestbookSection />
        <BotanicalDivider />
        <GiftBoxModal />
        <Footer />
      </main>
    </div>
  );
}

export default App;
