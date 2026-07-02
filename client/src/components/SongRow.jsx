import { Heart, ListPlus, MoreHorizontal, Play } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import { formatTime } from '../utils/format';

export const SongRow = ({ song, songs = [song], index = 0, onLike }) => {
  const { currentSong, isPlaying, playSongs, addToQueue } = usePlayer();
  const active = currentSong?._id === song?._id;

  return (
    <div className={`group grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-lg p-2 transition hover:bg-white/10 ${active ? 'bg-wave/10' : ''}`}>
      <button aria-label={`Play ${song.title}`} onClick={() => playSongs(songs, index)} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-wave hover:text-ink">
        <Play className="h-4 w-4 fill-current" />
      </button>
      <div className="min-w-0">
        <p className="truncate font-semibold">{song.title}</p>
        <p className="truncate text-sm text-mist">{song.artist?.name || 'Unknown artist'} · {song.genre}</p>
      </div>
      <div className="flex items-center gap-2 text-mist">
        <span className="hidden text-sm sm:inline">{formatTime(song.duration)}</span>
        <button aria-label="Like song" onClick={() => onLike?.(song)} className="rounded-full p-2 hover:bg-white/10 hover:text-coral"><Heart className="h-4 w-4" /></button>
        <button aria-label="Add to queue" onClick={() => addToQueue(song)} className="rounded-full p-2 hover:bg-white/10 hover:text-wave"><ListPlus className="h-4 w-4" /></button>
        <button aria-label="More options" className="rounded-full p-2 hover:bg-white/10"><MoreHorizontal className="h-4 w-4" /></button>
      </div>
    </div>
  );
};
