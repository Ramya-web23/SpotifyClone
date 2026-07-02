import { Music2 } from 'lucide-react';

export const EmptyState = ({ title = 'Nothing here yet', text = 'Start listening and SoundWave will fill this space.' }) => (
  <div className="grid min-h-64 place-items-center rounded-lg border border-dashed border-white/15 bg-white/[.03] p-8 text-center">
    <div>
      <Music2 className="mx-auto mb-3 h-10 w-10 text-wave" />
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mt-2 max-w-md text-sm text-mist">{text}</p>
    </div>
  </div>
);
