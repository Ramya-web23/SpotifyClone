import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../api/client';
import { EmptyState } from '../components/EmptyState';
import { MusicCard } from '../components/MusicCard';
import { SongRow } from '../components/SongRow';

export const Library = () => {
  const [library, setLibrary] = useState(null);
  const [name, setName] = useState('');

  useEffect(() => { api.get('/user/library').then(({ data }) => setLibrary(data)); }, []);
  if (!library) return <EmptyState title="Loading your library" />;

  const create = async (event) => {
    event.preventDefault();
    const { data } = await api.post('/user/playlists', { name });
    setLibrary({ ...library, playlists: [data, ...library.playlists] });
    setName('');
    toast.success('Playlist created');
  };

  return (
    <div className="fade-in">
      <h1 className="mb-6 text-3xl font-black">Your Library</h1>
      <form onSubmit={create} className="mb-8 flex max-w-xl gap-2">
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="New playlist name" className="h-11 flex-1 rounded-lg border border-white/10 bg-white/10 px-4 outline-none focus:border-wave" />
        <button className="rounded-lg bg-wave px-5 font-black text-ink">Create</button>
      </form>
      <section className="mb-8"><h2 className="mb-3 text-2xl font-black">Liked Songs</h2><div className="grid gap-2">{library.likedSongs?.map((song, index) => <SongRow key={song._id} song={song} songs={library.likedSongs} index={index} />)}</div></section>
      <section className="mb-8"><h2 className="mb-3 text-2xl font-black">Your Playlists</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{library.playlists.map((playlist) => <MusicCard key={playlist._id} item={playlist} type="playlist" />)}</div></section>
      <section className="grid gap-8 lg:grid-cols-2">
        <div><h2 className="mb-3 text-2xl font-black">Recently Played</h2>{library.recentlyPlayed.map((event) => <SongRow key={event._id} song={event.song} />)}</div>
        <div><h2 className="mb-3 text-2xl font-black">Downloads & Followed Artists</h2><div className="grid gap-3">{library.followedArtists?.map((artist) => <MusicCard key={artist._id} item={artist} type="artist" />)}</div></div>
      </section>
    </div>
  );
};
