export const LoadingSkeleton = ({ rows = 6 }) => (
  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {Array.from({ length: rows }, (_, index) => (
      <div key={index} className="h-64 animate-pulse rounded-lg bg-white/10" />
    ))}
  </div>
);
