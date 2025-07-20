// components/ItineraryUI.tsx
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ItineraryUI = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const itinerary = location.state?.itinerary;

  useEffect(() => {
    if (!itinerary) navigate('/chat'); // If accessed directly without data
  }, [itinerary, navigate]);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Your Itinerary</h2>
      <pre className="bg-gray-100 p-4 rounded-xl whitespace-pre-wrap">{itinerary}</pre>
      <div className="flex justify-end mt-6 gap-4">
        <button
          onClick={() => navigate('/chat')}
          className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
        >
          Back to Chat
        </button>
        <button
          onClick={() => navigate('/settings')}
          className="px-4 py-2 bg-black text-white rounded-md"
        >
          Save & Exit
        </button>
      </div>
    </div>
  );
};

export default ItineraryUI;