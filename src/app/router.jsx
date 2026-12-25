import { lazy } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import HomePage from '../pages/HomePage.jsx';

// The home page loads immediately; every other page is split into its own chunk.
const MoviesPage = lazy(() => import('../pages/MoviesPage.jsx'));
const MovieDetailsPage = lazy(() => import('../pages/MovieDetailsPage.jsx'));
const WatchlistPage = lazy(() => import('../pages/WatchlistPage.jsx'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage.jsx'));

export default function AppRoutes() {
  const location = useLocation();
  return (
    <Routes location={location}>
      <Route path="/" element={<HomePage />} />
      <Route path="/movies" element={<MoviesPage />} />
      <Route path="/movie/:id" element={<MovieDetailsPage />} />
      <Route path="/watchlist" element={<WatchlistPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
