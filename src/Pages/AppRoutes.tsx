// pages/AppRoutes.tsx
import { Routes, Route, Navigate } from 'react-router-dom';
import { useUser } from '../context/useUser';
import SplashScreen from '../components/SplashScreen';
import AuthPage from '../components/AuthPage';
import Dashboard from '../components/Dashboard';
import ChatUI from '../components/ChatUI';
import ItineraryUI from '../components/ItineraryUI';
import SavedTrips from '../components/SavedTrips';
import SettingsPage from '../components/SettingsPage';
import SearchResults from '../components/SearchResults';
import AboutUs from '../components/Aboutus';
import Testimonials from '../components/Testimonials';
import type { JSX } from 'react';

const ProtectedRoute = ({ element }: { element: JSX.Element }) => {
  const { user } = useUser();
  return user ? element : <Navigate to="/auth" />;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<SplashScreen />} />
    <Route path="/auth" element={<AuthPage />} />
    <Route path="/about" element={<AboutUs />} />
    <Route path="/testimonials" element={<Testimonials />} />
    <Route
      path="/dashboard"
      element={<ProtectedRoute element={<Dashboard />} />}
    />
    <Route
      path="/search-results"
      element={<ProtectedRoute element={<SearchResults />} />}
    />
    <Route
      path="/chat"
      element={<ProtectedRoute element={<ChatUI />} />}
    />
    <Route
      path="/itinerary"
      element={<ProtectedRoute element={<ItineraryUI />} />}
    />
    <Route
      path="/saved-trips"
      element={<ProtectedRoute element={<SavedTrips />} />}
    />
    <Route
      path="/settings"
      element={<ProtectedRoute element={<SettingsPage />} />}
    />
  </Routes>
);

export default AppRoutes;