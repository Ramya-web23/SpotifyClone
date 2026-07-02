import { Expand, ListMusic, Pause, Play, Repeat, Shuffle, SkipBack, SkipForward, Volume2, X } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import { formatTime } from '../utils/format';
import { Equalizer } from './Equalizer';

export const Player = () => {
  const { currentSong, isPlaying, toggle, next, previous, shuffle, repeat, volume, progress, duration, queue, fullscreen, setShuffle, setRepeat, setVolume, seek, setFullscreen, removeFromQueue } = usePlayer();
  if (!currentSong) return null;

  const repeatNext = repeat === 'off' ? 'all' : repeat === 'all' ? 'one' : 'off';

  return (
    <div className={`${fullscreen ? 'fixed inset-0 z-50 grid place-items-center bg-ink/95 p-6' : 'fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-ink/95 px-3 py-3 backdrop-blur-xl'}`}>
      <div className={`${fullscreen ? 'w-full max-w-3xl text-center' : 'mx-auto grid max-w-7xl grid-cols-1 items-center gap-3 md:grid-cols-[1fr_1.5fr_1fr]'}`}>
        <div className={`flex items-center gap-3 ${fullscreen ? 'flex-col' : ''}`}>
          <img src={currentSong.cover || currentSong.album?.cover} alt="" className={`${fullscreen ? 'h-72 w-72' : 'h-14 w-14'} rounded-md object-cover ${isPlaying ? 'shadow-glow' : ''}`} />
          <div className="min-w-0">
            <p className="truncate font-bold">{currentSong.title}</p>
            <p className="truncate text-sm text-mist">{currentSong.artist?.name}</p>
          </div>
          <Equalizer active={isPlaying} />
        </div>

        <div>
          <div className="flex items-center justify-center gap-2">
            <button className={`rounded-full p-2 ${shuffle ? 'text-wave' : 'text-mist'} hover:bg-white/10`} onClick={() => setShuffle(!shuffle)} aria-label="Shuffle"><Shuffle className="h-5 w-5" /></button>
            <button className="rounded-full p-2 text-mist hover:bg-white/10" onClick={previous} aria-label="Previous"><SkipBack className="h-5 w-5 fill-current" /></button>
            <button className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink hover:bg-wave" onClick={toggle} aria-label={isPlaying ? 'Pause' : 'Play'}>{isPlaying ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current" />}</button>
            <button className="rounded-full p-2 text-mist hover:bg-white/10" onClick={next} aria-label="Next"><SkipForward className="h-5 w-5 fill-current" /></button>
            <button className={`rounded-full p-2 ${repeat !== 'off' ? 'text-wave' : 'text-mist'} hover:bg-white/10`} onClick={() => setRepeat(repeatNext)} aria-label="Repeat"><Repeat className="h-5 w-5" /></button>
          </div>
          <div className="mt-2 grid grid-cols-[auto_1fr_auto] items-center gap-2 text-xs text-mist">
            <span>{formatTime(progress)}</span>
            <input aria-label="Seek" type="range" min="0" max={duration || 0} value={Math.min(progress, duration || 0)} onChange={(event) => seek(Number(event.target.value))} className="accent-wave" />
            <span>{formatTime(duration || currentSong.duration)}</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3">
          <ListMusic className="h-5 w-5 text-mist" />
          <div className="hidden max-h-20 w-40 overflow-y-auto text-xs text-mist lg:block">
            {queue.slice(0, 5).map((song) => <button key={song._id} onClick={() => removeFromQueue(song._id)} className="block w-full truncate text-left hover:text-white">{song.title}</button>)}
          </div>
          <Volume2 className="h-5 w-5 text-mist" />
          <input aria-label="Volume" type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} className="w-24 accent-wave" />
          <button className="rounded-full p-2 text-mist hover:bg-white/10" onClick={() => setFullscreen(!fullscreen)} aria-label="Full screen">{fullscreen ? <X className="h-5 w-5" /> : <Expand className="h-5 w-5" />}</button>
        </div>
      </div>
    </div>
  );
};
