import { Link } from 'react-router-dom';

export const NotFound = () => (
  <div className="grid min-h-[60vh] place-items-center text-center">
    <div>
      <p className="text-8xl font-black text-wave">404</p>
      <h1 className="mt-2 text-3xl font-black">Track not found</h1>
      <p className="mt-2 text-mist">This page is not in the SoundWave catalog.</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-wave px-6 py-3 font-black text-ink">Back Home</Link>
    </div>
  </div>
);
