import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../api/client';
import { fallbackSongs } from '../data/fallback';

const PlayerContext = createContext(null);

const normalizeQueue = (songs) => songs.filter(Boolean).map((item) => item.song || item);

export const PlayerProvider = ({ children }) => {
  const audioRef = useRef(new Audio());
  const [queue, setQueue] = useState(fallbackSongs.slice(0, 8));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState('off');
  const [volume, setVolume] = useState(0.8);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const currentSong = queue[currentIndex] || null;

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!currentSong?.audioUrl) return;
    if (audio.src !== currentSong.audioUrl) {
      audio.src = currentSong.audioUrl;
      audio.load();
    }
    if (isPlaying) audio.play().catch(() => toast.error('Audio playback was blocked by the browser'));
  }, [currentSong, isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    const update = () => {
      setProgress(audio.currentTime || 0);
      setDuration(audio.duration || currentSong?.duration || 0);
    };
    const ended = () => {
      if (currentSong?._id) api.post('/user/history', { songId: currentSong._id, listenedSeconds: Math.round(audio.currentTime || currentSong.duration || 0) }).catch(() => {});
      if (repeat === 'one') {
        audio.currentTime = 0;
        audio.play();
      } else {
        next();
      }
    };
    audio.addEventListener('timeupdate', update);
    audio.addEventListener('loadedmetadata', update);
    audio.addEventListener('ended', ended);
    return () => {
      audio.removeEventListener('timeupdate', update);
      audio.removeEventListener('loadedmetadata', update);
      audio.removeEventListener('ended', ended);
    };
  });

  useEffect(() => {
    const onKey = (event) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      if (event.code === 'Space') {
        event.preventDefault();
        toggle();
      }
      if (event.code === 'ArrowRight') next();
      if (event.code === 'ArrowLeft') previous();
      if (event.key.toLowerCase() === 'm') setVolume((value) => (value > 0 ? 0 : 0.8));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const playSongs = (songs, index = 0) => {
    const normalized = normalizeQueue(songs);
    if (!normalized.length) return;
    setQueue(normalized);
    setCurrentIndex(index);
    setIsPlaying(true);
  };

  const toggle = () => {
    const audio = audioRef.current;
    if (!currentSong) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => toast.error('Tap play again to start audio'));
    }
  };

  const next = () => {
    setCurrentIndex((index) => {
      if (shuffle) return Math.floor(Math.random() * Math.max(queue.length, 1));
      if (index + 1 >= queue.length) return repeat === 'all' ? 0 : index;
      return index + 1;
    });
    setIsPlaying(true);
  };

  const previous = () => {
    if (audioRef.current.currentTime > 5) {
      audioRef.current.currentTime = 0;
      return;
    }
    setCurrentIndex((index) => Math.max(index - 1, 0));
    setIsPlaying(true);
  };

  const seek = (seconds) => {
    audioRef.current.currentTime = seconds;
    setProgress(seconds);
  };

  const addToQueue = (song) => {
    setQueue((items) => [...items, song]);
    toast.success('Added to queue');
  };

  const removeFromQueue = (songId) => {
    setQueue((items) => items.filter((song) => song._id !== songId));
  };

  const value = useMemo(
    () => ({ audioRef, queue, currentSong, currentIndex, isPlaying, shuffle, repeat, volume, progress, duration, fullscreen, playSongs, toggle, next, previous, seek, addToQueue, removeFromQueue, setShuffle, setRepeat, setVolume, setFullscreen }),
    [queue, currentSong, currentIndex, isPlaying, shuffle, repeat, volume, progress, duration, fullscreen]
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
};

export const usePlayer = () => useContext(PlayerContext);
