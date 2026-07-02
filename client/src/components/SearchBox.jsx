import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';

export const SearchBox = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults(null);
      return;
    }
    const id = setTimeout(() => {
      api.get(`/catalog/search?q=${encodeURIComponent(query)}`).then(({ data }) => setResults(data)).catch(() => setResults(null));
    }, 180);
    return () => clearTimeout(id);
  }, [query]);

  const submit = (event) => {
    event.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <form onSubmit={submit} className="relative w-full max-w-xl">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-mist" />
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search songs, artists, albums, playlists, genres" className="h-11 w-full rounded-full border border-white/10 bg-white/10 pl-10 pr-4 outline-none transition placeholder:text-mist focus:border-wave" />
      {results && (
        <div className="absolute left-0 right-0 top-12 z-30 rounded-lg border border-white/10 bg-panel p-3 shadow-2xl">
          {['songs', 'artists', 'albums', 'playlists', 'genres'].map((group) => (
            Boolean(results[group]?.length) && (
              <div key={group} className="mb-2 last:mb-0">
                <p className="mb-1 text-xs font-bold uppercase tracking-wider text-mist">{group}</p>
                {results[group].slice(0, 3).map((item) => (
                  <Link key={item._id || item} to={group === 'genres' ? `/genre/${item}` : `/${group}/${item._id}`} className="block truncate rounded-md px-2 py-1.5 text-sm hover:bg-white/10">
                    {item.title || item.name || item}
                  </Link>
                ))}
              </div>
            )
          ))}
        </div>
      )}
    </form>
  );
};
