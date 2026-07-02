import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, arrayMove, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Calendar, Heart, Play, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api/client';
import { MusicCard } from '../components/MusicCard';
import { SongRow } from '../components/SongRow';
import { usePlayer } from '../context/PlayerContext';
import { compactNumber, formatTime } from '../utils/format';

const Header = ({ image, title, subtitle, meta, songs }) => {
  const { playSongs } = usePlayer();
  return (
    <section className="mb-8 flex flex-col gap-5 rounded-lg bg-white/[.06] p-5 md:flex-row md:items-end">
      <img src={image} alt="" className="h-52 w-52 rounded-lg object-cover shadow-2xl" />
      <div className="min-w-0">
        <p className="text-sm font-bold uppercase tracking-wider text-wave">{subtitle}</p>
        <h1 className="truncate text-4xl font-black md:text-6xl">{title}</h1>
        <p className="mt-3 text-mist">{meta}</p>
        <div className="mt-5 flex gap-3">
          <button onClick={() => playSongs(songs || [])} className="inline-flex items-center gap-2 rounded-full bg-wave px-5 py-3 font-black text-ink"><Play className="h-5 w-5 fill-current" /> Play</button>
          <button className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-bold hover:border-coral hover:text-coral"><Heart className="h-5 w-5" /> Like</button>
        </div>
      </div>
    </section>
  );
};

export const AlbumPage = () => {
  const { id } = useParams();
  const [album, setAlbum] = useState(null);
  useEffect(() => { api.get(`/catalog/albums/${id}`).then(({ data }) => setAlbum(data)); }, [id]);
  if (!album) return null;
  return (
    <div className="fade-in">
      <Header image={album.cover} title={album.title} subtitle="Album" meta={`${album.artist?.name} · ${new Date(album.releaseDate).getFullYear()} · ${formatTime(album.duration)}`} songs={album.tracks} />
      <div className="grid gap-2">{album.tracks.map((song, index) => <SongRow key={song._id} song={song} songs={album.tracks} index={index} />)}</div>
    </div>
  );
};

export const ArtistPage = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  useEffect(() => { api.get(`/catalog/artists/${id}`).then(({ data }) => setData(data)); }, [id]);
  if (!data) return null;
  return (
    <div className="fade-in">
      <Header image={data.artist.image} title={data.artist.name} subtitle="Artist" meta={`${compactNumber(data.artist.monthlyListeners)} monthly listeners · ${data.artist.genres?.join(', ')}`} songs={data.popularSongs} />
      <p className="mb-8 max-w-3xl text-mist">{data.artist.biography}</p>
      <h2 className="mb-3 text-2xl font-black">Popular Songs</h2>
      <div className="mb-8 grid gap-2">{data.popularSongs.map((song, index) => <SongRow key={song._id} song={song} songs={data.popularSongs} index={index} />)}</div>
      <h2 className="mb-3 text-2xl font-black">Albums & Singles</h2>
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{[...data.albums, ...data.singles].map((album) => <MusicCard key={album._id} item={album} type="album" />)}</div>
      <h2 className="mb-3 text-2xl font-black">Related Artists</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{data.artist.relatedArtists?.map((artist) => <MusicCard key={artist._id} item={artist} type="artist" />)}</div>
    </div>
  );
};

const SortableSong = ({ entry, songs, index }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: entry.song._id });
  return <div ref={setNodeRef} style={{ transform: CSS.Transform.toString(transform), transition }} {...attributes} {...listeners}><SongRow song={entry.song} songs={songs} index={index} /></div>;
};

export const PlaylistPage = () => {
  const { id } = useParams();
  const [playlist, setPlaylist] = useState(null);
  useEffect(() => { api.get(`/catalog/playlists/${id}`).then(({ data }) => setPlaylist(data)); }, [id]);
  if (!playlist) return null;
  const songs = playlist.songs.map((entry) => entry.song);
  const dragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return;
    const oldIndex = playlist.songs.findIndex((entry) => entry.song._id === active.id);
    const newIndex = playlist.songs.findIndex((entry) => entry.song._id === over.id);
    setPlaylist({ ...playlist, songs: arrayMove(playlist.songs, oldIndex, newIndex) });
  };
  return (
    <div className="fade-in">
      <Header image={playlist.cover} title={playlist.name} subtitle={playlist.isPublic ? 'Public Playlist' : 'Private Playlist'} meta={`${playlist.owner?.name || 'SoundWave'} · ${songs.length} songs`} songs={songs} />
      <DndContext collisionDetection={closestCenter} onDragEnd={dragEnd}>
        <SortableContext items={songs.map((song) => song._id)} strategy={verticalListSortingStrategy}>
          <div className="grid gap-2">{playlist.songs.map((entry, index) => <SortableSong key={entry.song._id} entry={entry} songs={songs} index={index} />)}</div>
        </SortableContext>
      </DndContext>
    </div>
  );
};

export const GenrePage = () => {
  const { name } = useParams();
  const [songs, setSongs] = useState([]);
  useEffect(() => { api.get(`/catalog/songs?genre=${encodeURIComponent(name)}`).then(({ data }) => setSongs(data)); }, [name]);
  return (
    <div className="fade-in">
      <h1 className="mb-2 text-4xl font-black">{name}</h1>
      <p className="mb-6 text-mist">A dedicated lane of SoundWave discoveries.</p>
      <div className="grid gap-2">{songs.map((song, index) => <SongRow key={song._id} song={song} songs={songs} index={index} />)}</div>
    </div>
  );
};

const DetailsPage = ({ page }) => {
  if (page === 'album') return <AlbumPage />;
  if (page === 'artist') return <ArtistPage />;
  if (page === 'playlist') return <PlaylistPage />;
  return <GenrePage />;
};

export default DetailsPage;
