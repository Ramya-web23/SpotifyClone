export const Equalizer = ({ active }) => (
  <span className="inline-flex h-5 items-end gap-1" aria-hidden="true">
    {[0, 1, 2].map((bar) => (
      <span key={bar} className={`h-4 w-1 rounded-full bg-wave ${active ? 'animate-equalize' : 'scale-y-50'}`} style={{ animationDelay: `${bar * 120}ms` }} />
    ))}
  </span>
);
