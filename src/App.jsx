import React, { useCallback, useRef, useState } from 'react';
import { SparkleStarSVG } from './components/ScrapbookDecorations';
import ZootopiaCompanions from './components/ZootopiaCompanions';
import GiftOpening from './components/GiftOpening';
import BirthdayReveal from './components/BirthdayReveal';
import PhotoSlideshow from './components/PhotoSlideshow';
import MusicPlayer from './components/MusicPlayer';
import BirthdayNotes from './components/BirthdayNotes';
import BirthdayLetter from './components/BirthdayLetter';
import BirthdayCake from './components/BirthdayCake';
import GrandFinale from './components/GrandFinale';

function SectionDivider() {
  return (
    <div className="scrapbook-divider" aria-hidden="true">
      <SparkleStarSVG size={16} />
    </div>
  );
}

export default function App() {
  const [giftOpened, setGiftOpened] = useState(false);
  const [userInteractedSignal, setUserInteractedSignal] = useState(0);
  const [replaySignal, setReplaySignal] = useState(0);
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [hasSwitchedToNanbiye, setHasSwitchedToNanbiye] = useState(false);
  const experienceRef = useRef(null);

  const handleStartMusic = useCallback(() => {
    setUserInteractedSignal((n) => n + 1);
  }, []);

  const handleGiftOpenComplete = useCallback(() => {
    setGiftOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleCelebrateClick = () => {
    const el = document.getElementById('slideshow-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Smoothly transition from Happy-Birthday.mp3 to Nanbiye.mp3 ONLY when the letter is opened
  const handleLetterOpened = useCallback(() => {
    if (!hasSwitchedToNanbiye) {
      setActiveTrackIndex(1);
      setHasSwitchedToNanbiye(true);
    }
  }, [hasSwitchedToNanbiye]);

  const handleReplay = () => {
    setGiftOpened(false);
    setActiveTrackIndex(0);
    setHasSwitchedToNanbiye(false);
    setReplaySignal((n) => n + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main ref={experienceRef}>
      <ZootopiaCompanions />

      {!giftOpened ? (
        <GiftOpening
          onStartMusic={handleStartMusic}
          onOpenComplete={handleGiftOpenComplete}
        />
      ) : (
        <>
          <BirthdayReveal onCelebrateClick={handleCelebrateClick} />

          <SectionDivider />
          <PhotoSlideshow />

          <SectionDivider />
          <BirthdayNotes />

          <SectionDivider />
          <BirthdayLetter onLetterOpened={handleLetterOpened} />

          <SectionDivider />
          <BirthdayCake />

          <GrandFinale onReplay={handleReplay} />
        </>
      )}

      <MusicPlayer
        activeTrackIndex={activeTrackIndex}
        onSelectTrack={setActiveTrackIndex}
        userInteractedSignal={userInteractedSignal}
        replaySignal={replaySignal}
      />
    </main>
  );
}
