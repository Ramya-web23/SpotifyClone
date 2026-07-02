import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { MusicCard } from '../components/MusicCard';
import { SongRow } from '../components/SongRow';
import { fallbackHome } from '../data/fallback';
import { useApi } from '../hooks/useApi';

const Section = ({ title, children, action }) => (
  <section className="mb-10 fade-in">
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="text-2xl font-black">{title}</h2>
      {action}
    </div>
    {children}
  </section>
);

export const Home = () => {
  const { data, loading } = useApi(() => api.get('/catalog/home').then((res) => res.data), fallbackHome, []);

  return (
    <>
      <section className="mb-8 overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(120deg,rgba(36,214,166,.22),rgba(255,107,107,.14),rgba(255,209,102,.12))] p-6 md:p-8">
        <div className="max-w-3xl">
          <p className="mb-2 text-sm font-bold uppercase tracking-wider text-wave">SoundWave</p>
          <h1 className="text-4xl font-black md:text-6xl">Music that keeps moving with you.</h1>
          <p className="mt-4 max-w-2xl text-mist">Stream curated playlists, discover artists, build your library, and keep playback alive while you explore.</p>
        </div>
      </section>

      {loading ? <LoadingSkeleton rows={8} /> : (
        <>
          <Section title="Trending Songs">
            <div className="grid gap-2 lg:grid-cols-2">
              {data.trendingSongs.slice(0, 10).map((song, index) => <SongRow key={song._id} song={song} songs={data.trendingSongs} index={index} />)}
            </div>
          </Section>
          <Section title="Popular Albums">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
              {data.popularAlbums.slice(0, 10).map((album) => <Link key={album._id} to={`/albums/${album._id}`}><MusicCard item={album} type="album" /></Link>)}
            </div>
          </Section>
          <Section title="Featured Playlists">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
              {data.featuredPlaylists.slice(0, 12).map((playlist) => <Link key={playlist._id} to={`/playlists/${playlist._id}`}><MusicCard item={playlist} type="playlist" /></Link>)}
            </div>
          </Section>
          <Section title="New Releases">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
              {data.newReleases.slice(0, 12).map((song) => <MusicCard key={song._id} item={song} type="song" />)}
            </div>
          </Section>
          <Section title="Genre Sections">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {data.genres.map((genre) => <Link key={genre} to={`/genre/${genre}`} className="rounded-lg border border-white/10 bg-white/[.06] p-5 font-bold hover:border-wave hover:text-wave">{genre}</Link>)}
            </div>
          </Section>
        </>
      )}
    </>
  );
};
