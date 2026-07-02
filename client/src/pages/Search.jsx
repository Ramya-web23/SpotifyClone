import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/client';
import { EmptyState } from '../components/EmptyState';
import { MusicCard } from '../components/MusicCard';
import { SongRow } from '../components/SongRow';

export const SearchPage = () => {
  const [params] = useSearchParams();
  const q = params.get('q') || '';
  const [results, setResults] = useState(null);

  useEffect(() => {
    if (!q) return;
    api.get(`/catalog/search?q=${encodeURIComponent(q)}`).then(({ data }) => setResults(data)).catch(() => setResults(null));
  }, [q]);

  if (!q) return <EmptyState title="Search SoundWave" text="Use the search bar for songs, artists, albums, playlists, and genres." />;
  if (!results) return <EmptyState title="Searching..." text="Tuning the catalog for your query." />;

  return (
    <div className="fade-in">
      <h1 className="mb-6 text-3xl font-black">Results for “{q}”</h1>
      <section className="mb-8"><h2 className="mb-3 text-xl font-bold">Songs</h2><div className="grid gap-2">{results.songs.map((song, index) => <SongRow key={song._id} song={song} songs={results.songs} index={index} />)}</div></section>
      <section className="grid gap-6 lg:grid-cols-3">
        {['artists', 'albums', 'playlists'].map((group) => (
          <div key={group}>
            <h2 className="mb-3 text-xl font-bold capitalize">{group}</h2>
            <div className="grid gap-3">{results[group].map((item) => <MusicCard key={item._id} item={item} type={group.slice(0, -1)} />)}</div>
          </div>
        ))}
      </section>
    </div>
  );
};
