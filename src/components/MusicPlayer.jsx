import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MUSIC_TRACKS } from '../data/music';
import './MusicPlayer.css';

export default function MusicPlayer({
  activeTrackIndex,
  onSelectTrack,
  userInteractedSignal,
  replaySignal,
}) {
  const audioRef = useRef(null);
  const fadeIntervalRef = useRef(null);
  const loadedTrackRef = useRef(null);
  const switchTokenRef = useRef(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [isMuted, setIsMuted] = useState(false);
  const [missingAudio, setMissingAudio] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const totalTracks = MUSIC_TRACKS.length;
  const currentTrack = MUSIC_TRACKS[activeTrackIndex] || MUSIC_TRACKS[0];
  const targetVolume = isMuted ? 0 : volume;
  const targetVolumeRef = useRef(targetVolume);
  targetVolumeRef.current = targetVolume;

  const clearFade = () => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  };

  const fadeToVolume = useCallback((audioEl, fromVol, toVol, durationMs = 700, onDone) => {
    clearFade();
    const steps = 14;
    const stepTime = durationMs / steps;
    let currentStep = 0;

    audioEl.volume = Math.max(0, Math.min(1, fromVol));
    fadeIntervalRef.current = setInterval(() => {
      currentStep += 1;
      const ratio = currentStep / steps;
      const nextVol = fromVol + (toVol - fromVol) * ratio;
      audioEl.volume = Math.max(0, Math.min(1, nextVol));

      if (currentStep >= steps) {
        clearFade();
        if (onDone) onDone();
      }
    }, stepTime);
  }, []);

  // Reset playback position when user clicks "REPLAY OUR MEMORIES"
  useEffect(() => {
    if (!replaySignal || !audioRef.current) return;
    audioRef.current.currentTime = 0;
  }, [replaySignal]);

  // Initialize single Audio element once (guarantees only one song plays at a time)
  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.preload = 'auto';
    audioRef.current = audio;

    const handleError = () => {
      setMissingAudio(true);
      setIsPlaying(false);
    };

    audio.addEventListener('error', handleError);

    return () => {
      clearFade();
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
    };
  }, []);

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      setMissingAudio(false);
      if (!audio.src || loadedTrackRef.current !== currentTrack.src) {
        audio.src = currentTrack.src;
        audio.load();
        loadedTrackRef.current = currentTrack.src;
      }
      audio.volume = 0;
      await audio.play();
      setIsPlaying(true);
      setAutoplayBlocked(false);
      fadeToVolume(audio, 0, targetVolumeRef.current, 750);
    } catch (err) {
      setIsPlaying(false);
      if (err && err.name === 'NotAllowedError') {
        setAutoplayBlocked(true);
      } else {
        setMissingAudio(true);
      }
    }
  }, [currentTrack.src, fadeToVolume]);

  // Attempt autoplay on mount & smoothly crossfade when activeTrackIndex changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const token = ++switchTokenRef.current;

    const switchAndPlay = async () => {
      setMissingAudio(false);
      const isNewTrack = loadedTrackRef.current !== currentTrack.src;

      if (isNewTrack) {
        if (!audio.paused && loadedTrackRef.current) {
          await new Promise((resolve) => {
            fadeToVolume(audio, audio.volume, 0, 550, resolve);
          });
          if (switchTokenRef.current !== token) return;
          audio.pause();
        }
        audio.src = currentTrack.src;
        audio.currentTime = 0;
        audio.load();
        loadedTrackRef.current = currentTrack.src;
      }

      if (switchTokenRef.current !== token) return;
      await startPlayback();
    };

    switchAndPlay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrack.src]);

  // Unlock audio when the visitor clicks "OPEN YOUR GIFT" or "Tap to Start Music"
  useEffect(() => {
    if (!userInteractedSignal || !autoplayBlocked) return;
    startPlayback();
  }, [userInteractedSignal, autoplayBlocked, startPlayback]);

  // Also unlock on first pointerdown/keydown anywhere if autoplay was blocked
  useEffect(() => {
    if (!autoplayBlocked) return undefined;

    const unlockAudio = () => {
      startPlayback();
    };

    window.addEventListener('pointerdown', unlockAudio, { once: true });
    window.addEventListener('keydown', unlockAudio, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, [autoplayBlocked, startPlayback]);

  // Update volume immediately when slider or mute changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || fadeIntervalRef.current) return;
    audio.volume = targetVolume;
  }, [targetVolume]);

  const togglePlayPause = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      fadeToVolume(audio, audio.volume, 0, 350, () => {
        audio.pause();
        setIsPlaying(false);
      });
    } else {
      await startPlayback();
    }
  };

  const handlePrevTrack = () => {
    const prevIdx = (activeTrackIndex - 1 + totalTracks) % totalTracks;
    if (onSelectTrack) onSelectTrack(prevIdx);
  };

  const handleNextTrack = () => {
    const nextIdx = (activeTrackIndex + 1) % totalTracks;
    if (onSelectTrack) onSelectTrack(nextIdx);
  };

  return (
    <aside className="music-player-dock" aria-label="Background Music Player">
      {autoplayBlocked && (
        <button
          type="button"
          className="autoplay-prompt-btn"
          onClick={startPlayback}
        >
          <span>Tap to Start Music 🎵</span>
        </button>
      )}

      <div className={`music-player-card ${collapsed ? 'music-player-card--compact' : ''}`}>
        <div className={`music-disc ${isPlaying ? 'spinning' : ''}`}>
          <Music size={17} />
        </div>

        {!collapsed && (
          <div className="music-info">
            <div className="music-title-row">
              <div className="music-title" title={currentTrack.title}>
                {currentTrack.title}
              </div>
              <span className="music-track-badge">
                {activeTrackIndex + 1}/{totalTracks}
              </span>
            </div>
            <div className="music-subtitle">
              {missingAudio ? 'Audio file unavailable' : currentTrack.subtitle}
            </div>
            <div className="music-playlist-dots" aria-label="Playlist progress">
              {MUSIC_TRACKS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  className={`music-playlist-dot ${idx === activeTrackIndex ? 'active' : ''}`}
                  onClick={() => onSelectTrack && onSelectTrack(idx)}
                  aria-label={`Play track ${idx + 1}: ${t.title}`}
                />
              ))}
            </div>
          </div>
        )}

        <div className="music-controls">
          <button
            type="button"
            className="music-icon-btn"
            onClick={handlePrevTrack}
            aria-label="Previous song"
            title="Previous song"
          >
            <SkipBack size={14} />
          </button>

          <button
            type="button"
            className="music-icon-btn"
            onClick={togglePlayPause}
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
          </button>

          <button
            type="button"
            className="music-icon-btn"
            onClick={handleNextTrack}
            aria-label="Next song"
            title="Next song"
          >
            <SkipForward size={14} />
          </button>

          {!collapsed && (
            <div className="music-volume-wrap">
              <button
                type="button"
                className="music-icon-btn"
                onClick={() => setIsMuted((m) => !m)}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted || volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  setIsMuted(false);
                  setVolume(parseFloat(e.target.value));
                }}
                className="music-volume-slider"
                aria-label="Music volume"
              />
            </div>
          )}

          <button
            type="button"
            className="music-icon-btn"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand music player' : 'Minimize music player'}
            title={collapsed ? 'Expand' : 'Minimize'}
          >
            {collapsed ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        </div>
      </div>
    </aside>
  );
}
