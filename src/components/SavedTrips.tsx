// components/SavedTrips.tsx
import { useNavigate } from 'react-router-dom';

const SavedTrips = () => {
  const navigate = useNavigate();

  const mockTrips = [
    { id: 1, summary: 'Trip to Suzhou - June 2025' },
    { id: 2, summary: '3-Day Shanghai Itinerary' },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Saved Trips</h2>
      <ul className="space-y-4">
        {mockTrips.map((trip) => (
          <li
            key={trip.id}
            className="bg-white p-4 border rounded-md cursor-pointer hover:shadow"
            onClick={() => navigate('/chat', { state: { tripId: trip.id } })}
          >
            {trip.summary}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SavedTrips;