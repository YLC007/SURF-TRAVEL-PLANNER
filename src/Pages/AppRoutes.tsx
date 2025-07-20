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
import ErrorModal from '../components/ErrorModal';
import type { JSX } from 'react';

const ProtectedRoute = ({ element }: { element: JSX.Element }) => {
  const { user } = useUser();
  return user ? element : <Navigate to="/login" />;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<SplashScreen />} />
    <Route path="/login" element={<AuthPage />} />
<Route
  path="/dashboard"
  element={<ProtectedRoute element={<Dashboard />} />}
/>
    <Route
      path="/chat"
      element={
        <ProtectedRoute element={<ChatUI />} />
      }
    />
    <Route
      path="/itinerary"
      element={
        <ProtectedRoute element={<ItineraryUI />} />
      }
    />
    <Route
      path="/saved-trips"
      element={
        <ProtectedRoute element={<SavedTrips />} />
      }
    />
    <Route
      path="/settings"
      element={
        <ProtectedRoute element={<SettingsPage />} />
      }
    />
    <Route path="/error" element={<ErrorModal />} />
  </Routes>
);

export default AppRoutes;