// components/Dashboard.tsx
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <h1 className="text-3xl font-bold mb-6">Welcome back!</h1>
      <p className="text-gray-600 mb-8">Would you like to start a new trip or continue a previous one?</p>

      <div className="flex gap-6">
        <button
          onClick={() => navigate('/chat')}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
        >
          Start New Trip
        </button>
        <button
          onClick={() => navigate('/saved-trips')}
          className="bg-gray-200 text-black px-6 py-3 rounded-xl hover:bg-gray-300"
        >
          Continue Existing
        </button>
      </div>
    </div>
  );
};

export default Dashboard;