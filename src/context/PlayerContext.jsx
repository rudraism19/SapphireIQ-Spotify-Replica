import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { tracks } from '../data/tracks.js';

const PlayerContext = createContext(null);
export function PlayerProvider({ children }) {
  const audioRef = useRef(null);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [queue, setQueue] = useState(tracks);
  const [volume, setVolume] = useState(0.78);

  const playTrack = useCallback((track, list = tracks) => {
    const audio = audioRef.current;
    setQueue(list.length ? list : tracks);
    setCurrentTrack(track);
    setIsPlaying(true);
    setCurrentTime(0);
    if (audio) {
      audio.src = track.audio;
      audio.load();
      audio.play().catch(() => setIsPlaying(false));
    }
  }, []);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!currentTrack) { playTrack(tracks[0]); return; }
    if (isPlaying) { audio?.pause(); setIsPlaying(false); }
    else { audio?.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false)); }
  }, [currentTrack, isPlaying, playTrack]);

  const stepTrack = useCallback((direction) => {
    if (!queue.length) return;
    const index = queue.findIndex((item) => item.id === currentTrack?.id);
    const next = queue[(index + direction + queue.length) % queue.length];
    playTrack(next, queue);
  }, [currentTrack, playTrack, queue]);

  const seek = (value) => {
    const audio = audioRef.current;
    if (audio && Number.isFinite(audio.duration)) {
      audio.currentTime = value;
      setCurrentTime(value);
    }
  };

  const changeVolume = (value) => {
    const next = Number(value);
    setVolume(next);
    if (audioRef.current) audioRef.current.volume = next;
  };

  const value = useMemo(() => ({
    audioRef, currentTrack, isPlaying, currentTime, duration, queue, volume,
    playTrack, togglePlay, next: () => stepTrack(1), previous: () => stepTrack(-1),
    seek, changeVolume, setCurrentTime, setDuration, setIsPlaying
  }), [currentTrack, isPlaying, currentTime, duration, queue, volume, playTrack, togglePlay, stepTrack]);
  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}
export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) throw new Error('usePlayer must be used within PlayerProvider');
  return context;
}