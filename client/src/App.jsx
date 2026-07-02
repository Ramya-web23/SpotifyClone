import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AppLayout } from './layouts/AppLayout';

const Admin = lazy(() => import('./pages/Admin').then((module) => ({ default: module.Admin })));
const AuthPage = lazy(() => import('./pages/Auth').then((module) => ({ default: module.AuthPage })));
const Details = lazy(() => import('./pages/Details'));
const Home = lazy(() => import('./pages/Home').then((module) => ({ default: module.Home })));
const Library = lazy(() => import('./pages/Library').then((module) => ({ default: module.Library })));
const NotFound = lazy(() => import('./pages/NotFound').then((module) => ({ default: module.NotFound })));
const Premium = lazy(() => import('./pages/Premium').then((module) => ({ default: module.Premium })));
const Profile = lazy(() => import('./pages/Profile').then((module) => ({ default: module.Profile })));
const SearchPage = lazy(() => import('./pages/Search').then((module) => ({ default: module.SearchPage })));
const Settings = lazy(() => import('./pages/Settings').then((module) => ({ default: module.Settings })));

const AlbumPage = (props) => <Details {...props} page="album" />;
const ArtistPage = (props) => <Details {...props} page="artist" />;
const GenrePage = (props) => <Details {...props} page="genre" />;
const PlaylistPage = (props) => <Details {...props} page="playlist" />;

const App = () => (
  <ErrorBoundary>
    <Suspense fallback={<div className="p-8"><LoadingSkeleton rows={6} /></div>}>
      <Routes>
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/signup" element={<AuthPage mode="signup" />} />
        <Route element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="premium" element={<Premium />} />
          <Route path="artists/:id" element={<ArtistPage />} />
          <Route path="albums/:id" element={<AlbumPage />} />
          <Route path="playlists/:id" element={<PlaylistPage />} />
          <Route path="genre/:name" element={<GenrePage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="library" element={<Library />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route element={<ProtectedRoute admin />}>
            <Route path="admin" element={<Admin />} />
          </Route>
          <Route path="404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Route>
      </Routes>
    </Suspense>
  </ErrorBoundary>
);

export default App;
