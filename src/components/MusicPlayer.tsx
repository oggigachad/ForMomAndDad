import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Song {
  title: string;
  artist: string;
  src: string;
  dedicatedTo: 'mom' | 'dad';
  color: string;
}

const songs: Song[] = [
  {
    title: 'Maa',
    artist: 'Shankar Mahadevan',
    src: '/songs/LYRICAL _ Maa (Song) _ Taare Zameen Par _ Aamir Khan, Darsheel Safary _ Shankar Mahadevan_320k.mp3',
    dedicatedTo: 'mom',
    color: '#e8a0bf',
  },
  {
    title: 'Papa Meri Jaan',
    artist: 'Sonu Nigam',
    src: '/songs/ANIMAL_ Papa Meri Jaan (Full Video) Ranbir Kapoor _Anil K,Rashmika M _Sandeep V_Sonu Nigam_Bhushan K_320k.mp3',
    dedicatedTo: 'dad',
    color: '#a0c4e8',
  },
];

// SVG Icon Components
const HeartIcon = ({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

const MusicNoteIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
  </svg>
);

const UserIcon = ({ size = 16, type }: { size?: number; type: 'mom' | 'dad' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    {type === 'mom' ? (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M12 14c-4.42 0-8 1.79-8 4v2h16v-2c0-2.21-3.58-4-8-4z" />
        <path d="M7 8c0-1.5.5-3 2-4.5C10 2.5 11 2 12 2s2 .5 3 1.5c1.5 1.5 2 3 2 4.5" fill="none" stroke="currentColor" strokeWidth="1" />
      </>
    ) : (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M12 14c-4.42 0-8 1.79-8 4v2h16v-2c0-2.21-3.58-4-8-4z" />
        <rect x="8" y="1" width="8" height="3" rx="1" opacity="0.5" />
      </>
    )}
  </svg>
);

function formatTime(seconds: number): string {
  if (isNaN(seconds) || !isFinite(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Equalizer bar component with CSS animation for smooth performance
const EqualizerBars = ({ color }: { color: string }) => (
  <div className="eq-bars" style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 18 }}>
    {[0, 1, 2, 3].map(i => (
      <div
        key={i}
        className={`eq-bar eq-bar-${i}`}
        style={{
          width: 3,
          borderRadius: 2,
          background: `linear-gradient(to top, ${color}, ${color}88)`,
        }}
      />
    ))}
    <style>{`
      .eq-bar { animation: eqBounce 1.2s ease-in-out infinite; }
      .eq-bar-0 { animation-delay: 0s; height: 4px; }
      .eq-bar-1 { animation-delay: 0.2s; height: 8px; }
      .eq-bar-2 { animation-delay: 0.4s; height: 6px; }
      .eq-bar-3 { animation-delay: 0.1s; height: 10px; }
      @keyframes eqBounce {
        0%, 100% { height: 4px; }
        25% { height: 16px; }
        50% { height: 6px; }
        75% { height: 12px; }
      }
    `}</style>
  </div>
);

export default function MusicPlayer() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.6);
  const [showVolume, setShowVolume] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressIntervalRef = useRef<number | null>(null);

  const currentSong = songs[currentSongIndex];

  useEffect(() => {
    const audio = new Audio(currentSong.src);
    audio.volume = volume;
    audio.preload = 'metadata';
    audioRef.current = audio;
    audio.addEventListener('loadedmetadata', () => setDuration(audio.duration));
    audio.addEventListener('ended', () => handleNext());
    return () => {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [currentSongIndex]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const startProgressTracking = useCallback(() => {
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    progressIntervalRef.current = window.setInterval(() => {
      if (audioRef.current) {
        const ct = audioRef.current.currentTime;
        const dur = audioRef.current.duration;
        setCurrentTime(ct);
        setProgress(dur ? (ct / dur) * 100 : 0);
      }
    }, 100);
  }, []);

  const stopProgressTracking = useCallback(() => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
  }, []);

  const togglePlay = useCallback(async () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      stopProgressTracking();
    } else {
      try { await audioRef.current.play(); startProgressTracking(); } catch (e) { console.log('Audio play failed:', e); }
    }
    setIsPlaying(!isPlaying);
  }, [isPlaying, startProgressTracking, stopProgressTracking]);

  const switchSong = useCallback((idx: number) => {
    const wasPlaying = isPlaying;
    if (audioRef.current) { audioRef.current.pause(); stopProgressTracking(); }
    setIsPlaying(false); setProgress(0); setCurrentTime(0);
    setCurrentSongIndex(idx);
    setTimeout(() => {
      if (wasPlaying && audioRef.current) {
        audioRef.current.play().then(() => { setIsPlaying(true); startProgressTracking(); }).catch(e => console.log('Audio play failed:', e));
      }
    }, 300);
  }, [isPlaying, startProgressTracking, stopProgressTracking]);

  const handleNext = useCallback(() => switchSong((currentSongIndex + 1) % songs.length), [currentSongIndex, switchSong]);
  const handlePrev = useCallback(() => switchSong((currentSongIndex - 1 + songs.length) % songs.length), [currentSongIndex, switchSong]);

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    audioRef.current.currentTime = pct * duration;
    setProgress(pct * 100);
    setCurrentTime(pct * duration);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50" style={{ fontFamily: "'Inter', sans-serif" }}>
      <AnimatePresence mode="wait">
        {!isExpanded ? (
          <motion.button
            key="collapsed"
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onClick={() => setIsExpanded(true)}
            className="group relative flex items-center gap-3 px-4 py-3 rounded-full cursor-pointer border-0"
            style={{
              background: 'rgba(20, 15, 10, 0.75)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 215, 0, 0.2)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
            }}
          >
            {/* Vinyl mini */}
            <motion.div
              animate={isPlaying ? { rotate: 360 } : {}}
              transition={isPlaying ? { duration: 3, repeat: Infinity, ease: 'linear' } : {}}
              style={{
                width: 36, height: 36, borderRadius: '50%', position: 'relative',
                background: `radial-gradient(circle at center, ${currentSong.color} 0%, #1a1a2e 30%, #16213e 50%, ${currentSong.color}44 70%, #1a1a2e 100%)`,
                boxShadow: `0 0 12px ${currentSong.color}55`,
              }}
            >
              <div style={{
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                width: 10, height: 10, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: currentSong.color, boxShadow: `0 0 6px ${currentSong.color}`,
              }}>
                <MusicNoteIcon size={6} />
              </div>
            </motion.div>

            <div className="flex flex-col items-start">
              <span style={{ color: '#fff', fontSize: 13, fontWeight: 600, letterSpacing: '0.02em' }}>
                {currentSong.title}
              </span>
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4 }}>
                {isPlaying ? <><MusicNoteIcon size={10} /> Playing</> : 'Tap to open'}
              </span>
            </div>

            {isPlaying && <EqualizerBars color={currentSong.color} />}

            <motion.div
              animate={isPlaying ? { opacity: [0.3, 0.6, 0.3], scale: [1, 1.05, 1] } : { opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ position: 'absolute', inset: -2, borderRadius: 9999, border: `1px solid ${currentSong.color}44`, pointerEvents: 'none' }}
            />
          </motion.button>
        ) : (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 30 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            style={{
              width: 320, borderRadius: 20,
              background: 'rgba(15, 12, 8, 0.88)',
              backdropFilter: 'blur(40px)', WebkitBackdropFilter: 'blur(40px)',
              border: '1px solid rgba(255, 215, 0, 0.15)',
              boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${currentSong.color}15, inset 0 1px 0 rgba(255,255,255,0.08)`,
              overflow: 'hidden',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 pt-4 pb-2">
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 6 }}>
                <MusicNoteIcon size={12} /> Now Playing
              </span>
              <button onClick={() => setIsExpanded(false)} className="border-0 cursor-pointer p-1 rounded-full"
                style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.5)' }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M11 3L3 11M3 3L11 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Vinyl Record */}
            <div className="flex flex-col items-center px-5 pb-2 pt-1">
              <motion.div
                animate={isPlaying ? { rotate: 360 } : {}}
                transition={isPlaying ? { duration: 4, repeat: Infinity, ease: 'linear' } : {}}
                style={{
                  width: 130, height: 130, borderRadius: '50%', position: 'relative', marginBottom: 16,
                  background: `
                    radial-gradient(circle at center, transparent 18%, rgba(30,30,30,0.8) 19%, rgba(30,30,30,0.8) 20%, transparent 21%),
                    radial-gradient(circle at center, transparent 28%, rgba(50,50,50,0.4) 29%, rgba(50,50,50,0.4) 30%, transparent 31%),
                    radial-gradient(circle at center, transparent 38%, rgba(40,40,40,0.3) 39%, rgba(40,40,40,0.3) 40%, transparent 41%),
                    radial-gradient(circle at center, transparent 48%, rgba(60,60,60,0.2) 49%, rgba(60,60,60,0.2) 50%, transparent 51%),
                    radial-gradient(circle at center, ${currentSong.color}88 0%, #0a0a15 25%, #151525 45%, ${currentSong.color}22 65%, #0a0a15 85%, #1a1a2e 100%)
                  `,
                  boxShadow: `0 4px 30px rgba(0,0,0,0.4), 0 0 20px ${currentSong.color}25`,
                }}
              >
                <div style={{
                  position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
                  width: 40, height: 40, borderRadius: '50%',
                  background: `linear-gradient(135deg, ${currentSong.color}, ${currentSong.color}88)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: `0 0 15px ${currentSong.color}55`,
                }}>
                  {currentSong.dedicatedTo === 'mom'
                    ? <HeartIcon size={18} color="#fff" />
                    : <UserIcon size={18} type="dad" />
                  }
                </div>
                <div style={{
                  position: 'absolute', top: '10%', left: '15%', width: '30%', height: '30%',
                  borderRadius: '50%', background: 'rgba(255,255,255,0.04)', filter: 'blur(8px)',
                }} />
              </motion.div>

              {/* Song details */}
              <div className="text-center w-full">
                <motion.h3 key={currentSong.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  style={{ color: '#fff', fontSize: 18, fontWeight: 700, margin: 0 }}>
                  {currentSong.title}
                </motion.h3>
                <motion.p key={currentSong.artist} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
                  style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, margin: '4px 0 0' }}>
                  {currentSong.artist}
                </motion.p>
                <motion.span key={currentSong.dedicatedTo} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 6, padding: '3px 12px',
                    borderRadius: 20, fontSize: 11, fontWeight: 600, color: currentSong.color,
                    background: `${currentSong.color}18`, border: `1px solid ${currentSong.color}30`,
                  }}>
                  <HeartIcon size={10} color={currentSong.color} />
                  Dedicated to {currentSong.dedicatedTo === 'mom' ? 'Mom' : 'Dad'}
                </motion.span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="px-5 pt-3">
              <div onClick={handleProgressClick} className="relative w-full cursor-pointer group"
                style={{ height: 20, display: 'flex', alignItems: 'center' }}>
                <div style={{ width: '100%', height: 4, borderRadius: 4, background: 'rgba(255,255,255,0.1)', overflow: 'hidden', position: 'relative' }}>
                  <motion.div style={{
                    height: '100%', borderRadius: 4, width: `${progress}%`,
                    background: `linear-gradient(90deg, ${currentSong.color}88, ${currentSong.color})`,
                    boxShadow: `0 0 8px ${currentSong.color}55`,
                  }} />
                </div>
                <div className="progress-dot" style={{
                  position: 'absolute', left: `${progress}%`, top: '50%', transform: 'translate(-50%, -50%)',
                  width: 10, height: 10, borderRadius: '50%', background: currentSong.color,
                  boxShadow: `0 0 6px ${currentSong.color}88`, opacity: 0, transition: 'opacity 0.2s',
                }} />
              </div>
              <div className="flex justify-between mt-1">
                <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11 }}>{formatTime(currentTime)}</span>
                <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11 }}>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-5 px-5 py-3">
              <button onClick={handlePrev} className="border-0 cursor-pointer p-2 rounded-full"
                style={{ background: 'transparent', color: 'rgba(255,255,255,0.6)' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" /></svg>
              </button>
              <motion.button whileTap={{ scale: 0.9 }} onClick={togglePlay}
                className="border-0 cursor-pointer rounded-full flex items-center justify-center"
                style={{
                  width: 52, height: 52, color: '#000',
                  background: `linear-gradient(135deg, ${currentSong.color}, ${currentSong.color}bb)`,
                  boxShadow: `0 4px 20px ${currentSong.color}44`,
                }}>
                {isPlaying
                  ? <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" /></svg>
                  : <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                }
              </motion.button>
              <button onClick={handleNext} className="border-0 cursor-pointer p-2 rounded-full"
                style={{ background: 'transparent', color: 'rgba(255,255,255,0.6)' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" /></svg>
              </button>
            </div>

            {/* Volume + Song Switcher */}
            <div className="px-5 pb-4">
              <div className="flex items-center gap-3">
                <button onClick={() => setShowVolume(!showVolume)} className="border-0 cursor-pointer p-1"
                  style={{ background: 'transparent', color: 'rgba(255,255,255,0.4)' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    {volume === 0
                      ? <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                      : volume < 0.5
                        ? <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z" />
                        : <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                    }
                  </svg>
                </button>
                <AnimatePresence>
                  {showVolume && (
                    <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: '100%' }}
                      exit={{ opacity: 0, width: 0 }} className="flex-1 overflow-hidden">
                      <input type="range" min="0" max="1" step="0.01" value={volume}
                        onChange={(e) => setVolume(parseFloat(e.target.value))}
                        className="music-player-volume-slider"
                        style={{
                          width: '100%', height: 4, appearance: 'none', WebkitAppearance: 'none',
                          background: `linear-gradient(to right, ${currentSong.color} ${volume * 100}%, rgba(255,255,255,0.1) ${volume * 100}%)`,
                          borderRadius: 4, outline: 'none', cursor: 'pointer',
                        }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
                {!showVolume && (
                  <div className="flex items-center gap-2 flex-1 justify-end">
                    {songs.map((song, i) => (
                      <motion.button key={song.title} whileTap={{ scale: 0.9 }}
                        onClick={() => { if (i !== currentSongIndex) switchSong(i); }}
                        className="border-0 cursor-pointer rounded-full px-3 py-1 flex items-center gap-1"
                        style={{
                          fontSize: 11, fontWeight: 600,
                          background: i === currentSongIndex ? `${song.color}30` : 'rgba(255,255,255,0.05)',
                          color: i === currentSongIndex ? song.color : 'rgba(255,255,255,0.35)',
                          border: `1px solid ${i === currentSongIndex ? `${song.color}40` : 'transparent'}`,
                          transition: 'all 0.3s',
                        }}>
                        <UserIcon size={12} type={song.dedicatedTo} />
                        {song.dedicatedTo === 'mom' ? 'Mom' : 'Dad'}
                      </motion.button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div style={{ height: 2, background: `linear-gradient(90deg, transparent, ${currentSong.color}66, transparent)` }} />
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .music-player-volume-slider::-webkit-slider-thumb {
          -webkit-appearance: none; appearance: none; width: 12px; height: 12px;
          border-radius: 50%; background: white; cursor: pointer; box-shadow: 0 0 4px rgba(0,0,0,0.3);
        }
        .music-player-volume-slider::-moz-range-thumb {
          width: 12px; height: 12px; border-radius: 50%; background: white;
          cursor: pointer; border: none; box-shadow: 0 0 4px rgba(0,0,0,0.3);
        }
        .group:hover .progress-dot { opacity: 1 !important; }
      `}</style>
    </div>
  );
}
