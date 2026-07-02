import { BarChart3, Crown, Heart, Home, Library, LogOut, Search, Settings, Shield, UserRound } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Player } from '../components/Player';
import { SearchBox } from '../components/SearchBox';

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/library', label: 'Library', icon: Library },
  { to: '/premium', label: 'Premium', icon: Crown },
  { to: '/profile', label: 'Profile', icon: UserRound },
  { to: '/settings', label: 'Settings', icon: Settings }
];

export const AppLayout = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen pb-32">
      <aside className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/10 bg-ink/95 px-2 py-2 backdrop-blur-xl md:bottom-auto md:right-auto md:top-0 md:h-screen md:w-64 md:border-r md:border-t-0 md:p-5">
        <div className="mb-8 hidden md:block">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-wave text-xl font-black text-ink">S</div>
            <div>
              <p className="text-xl font-black">SoundWave</p>
              <p className="text-xs text-mist">Premium music streaming</p>
            </div>
          </div>
        </div>
        <nav className="grid grid-cols-6 gap-1 md:grid-cols-1 md:gap-2">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `flex min-h-12 items-center justify-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition md:justify-start ${isActive ? 'bg-wave text-ink' : 'text-mist hover:bg-white/10 hover:text-white'}`}>
              <Icon className="h-5 w-5" />
              <span className="hidden md:inline">{label}</span>
            </NavLink>
          ))}
          {user?.role === 'admin' && (
            <NavLink to="/admin" className={({ isActive }) => `hidden min-h-12 items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition md:flex ${isActive ? 'bg-wave text-ink' : 'text-mist hover:bg-white/10 hover:text-white'}`}>
              <Shield className="h-5 w-5" /><span>Admin</span>
            </NavLink>
          )}
        </nav>
        {user && (
          <button onClick={logout} className="mt-6 hidden w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-mist hover:bg-white/10 hover:text-white md:flex">
            <LogOut className="h-5 w-5" /> Logout
          </button>
        )}
      </aside>

      <main className="md:pl-64">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-ink/80 px-4 py-3 backdrop-blur-xl lg:px-8">
          <div className="mx-auto flex max-w-7xl items-center gap-4">
            <div className="md:hidden grid h-10 w-10 place-items-center rounded-lg bg-wave font-black text-ink">S</div>
            <SearchBox />
            <div className="ml-auto hidden items-center gap-3 sm:flex">
              <Heart className="h-5 w-5 text-coral" />
              {user ? <span className="text-sm font-semibold">{user.name}</span> : <NavLink className="rounded-full bg-white px-4 py-2 text-sm font-bold text-ink" to="/login">Login</NavLink>}
            </div>
          </div>
        </header>
        <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
          <Outlet />
        </div>
      </main>
      <Player />
    </div>
  );
};
