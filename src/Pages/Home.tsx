// pages/Home.tsx
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <h1 className="text-4xl font-bold mb-4">Plan Smarter with AI</h1>
      <p className="text-lg text-gray-600 mb-6 max-w-xl text-center">
        SmartTrip helps you create personalized travel plans with the help of AI. Start planning your next adventure today!
      </p>
      <button
        className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800"
        onClick={() => navigate('/login')}
      >
        Get Started
      </button>
    </div>
  );
};

export default Home;