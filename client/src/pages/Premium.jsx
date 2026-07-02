import { Check, Crown } from 'lucide-react';

const plans = [
  ['Free', '$0', ['Ad-supported listening', 'Standard quality', 'Basic recommendations']],
  ['Individual', '$9.99', ['Ad-free music', 'High quality audio', 'Offline downloads UI']],
  ['Duo', '$13.99', ['Two accounts', 'Shared mix', 'Private libraries']],
  ['Family', '$16.99', ['Six accounts', 'Family controls', 'Household playlists']],
  ['Student', '$4.99', ['Verified student price', 'Premium features', 'Campus playlists']]
];

export const Premium = () => (
  <div className="fade-in">
    <h1 className="mb-2 text-4xl font-black">Premium Plans</h1>
    <p className="mb-6 text-mist">UI-only subscription cards ready for payment integration.</p>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {plans.map(([name, price, features], index) => (
        <article key={name} className={`rounded-lg border p-5 ${index === 1 ? 'border-wave bg-wave/10 shadow-glow' : 'border-white/10 bg-white/[.06]'}`}>
          <Crown className="mb-4 h-7 w-7 text-sun" />
          <h2 className="text-2xl font-black">{name}</h2>
          <p className="my-3 text-3xl font-black">{price}<span className="text-sm text-mist"> /mo</span></p>
          <ul className="space-y-3 text-sm text-mist">{features.map((feature) => <li key={feature} className="flex gap-2"><Check className="h-4 w-4 text-wave" /> {feature}</li>)}</ul>
          <button className="mt-6 w-full rounded-full bg-white px-4 py-2 font-black text-ink">Choose</button>
        </article>
      ))}
    </div>
  </div>
);
