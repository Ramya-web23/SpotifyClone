import { Heart, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePlayer } from '../context/PlayerContext';

export const MusicCard = ({ item, type = 'song', songs }) => {
  const { playSongs, currentSong, isPlaying } = usePlayer();
  const playable = type === 'song' ? [item] : item.tracks || item.songs?.map((entry) => entry.song) || songs || [];
  const active = playable.some((song) => song?._id === currentSong?._id);

  return (
    <motion.article initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="group rounded-lg bg-white/[.06] p-3 transition hover:bg-white/[.12]">
      <div className="relative aspect-square overflow-hidden rounded-md bg-panel">
        <img src={item.cover || item.image} alt="" loading="lazy" className={`h-full w-full object-cover ${active && isPlaying ? 'animate-spinSlow rounded-full p-3' : ''}`} />
        <button onClick={() => playable.length && playSongs(playable)} aria-label={`Play ${item.title || item.name}`} className="absolute bottom-3 right-3 grid h-11 w-11 translate-y-3 place-items-center rounded-full bg-wave text-ink opacity-0 shadow-glow transition group-hover:translate-y-0 group-hover:opacity-100">
          <Play className="h-5 w-5 fill-current" />
        </button>
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-bold">{item.title || item.name}</h3>
          <p className="truncate text-sm text-mist">{item.artist?.name || item.description || item.genre || type}</p>
        </div>
        <button aria-label="Like" className="rounded-full p-1.5 text-mist hover:bg-white/10 hover:text-coral"><Heart className="h-4 w-4" /></button>
      </div>
    </motion.article>
  );
};
