import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CalendarDays, Users, MapPin, DollarSign } from 'lucide-react';

interface Activity {
  time: string;
  title: string;
  description: string;
  location: string;
  duration: string;
  cost: number;
  image?: string;
}

interface Meal {
  type: 'breakfast' | 'lunch' | 'dinner';
  restaurant: string;
  cuisine: string;
  cost: number;
}

interface DailyItinerary {
  day: number;
  date: string;
  activities: Activity[];
  meals: Meal[];
  accommodation: string;
  notes: string;
}

interface Trip {
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  preferences: string[];
}

interface Customizations {
  rating?: number;
  language?: string;
  budget?: string;
  pace?: string;
  interests?: string[];
}

interface LocationState {
  trip?: Trip;
  itinerary?: DailyItinerary[];
  customizations?: Customizations;
}

const ItineraryUI: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const state = location.state as LocationState || {};
  const trip = state.trip;
  const itinerary = state.itinerary || [];
  const customizations = state.customizations;

  const handleBackToChat = () => {
    navigate('/');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F1F5F9', padding: '2rem' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', background: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Trip Itinerary</h1>

        {trip && (
          <>
            <p><MapPin size={18} style={{ display: 'inline-block', verticalAlign: 'middle' }} /> <strong>Destination:</strong> {trip.destination}</p>
            <p><CalendarDays size={18} style={{ display: 'inline-block', verticalAlign: 'middle' }} /> <strong>Dates:</strong> {trip.startDate} - {trip.endDate}</p>
            <p><Users size={18} style={{ display: 'inline-block', verticalAlign: 'middle' }} /> <strong>Travelers:</strong> {trip.travelers}</p>
            <p><strong>Preferences:</strong> {trip.preferences?.join(', ')}</p>
          </>
        )}

        {customizations && (
          <div style={{ marginTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Customizations</h3>
            <ul style={{ paddingLeft: '1rem' }}>
              {customizations.rating && <li>Rating: {customizations.rating} stars</li>}
              {customizations.language && <li>Language: {customizations.language}</li>}
              {customizations.budget && <li>Budget: {customizations.budget}</li>}
              {customizations.pace && <li>Pace: {customizations.pace}</li>}
            </ul>
          </div>
        )}
      </div>

      {/* Daily Itinerary Section */}
      <div style={{ maxWidth: '1200px', margin: '2rem auto' }}>
        {itinerary.map(day => (
          <div key={day.day} style={{ background: 'white', padding: '1.5rem', marginBottom: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1rem' }}>
              Day {day.day} - {day.date}
            </h2>

            {/* Activities */}
            {day.activities.map((activity, index) => (
              <div key={index} style={{ display: 'flex', marginBottom: '1rem', gap: '1rem' }}>
                {activity.image && (
                  <img src={activity.image} alt={activity.title} style={{ width: '100px', height: '75px', objectFit: 'cover', borderRadius: '8px' }} />
                )}
                <div>
                  <h4 style={{ margin: '0 0 0.25rem 0' }}>{activity.time} - {activity.title}</h4>
                  <p style={{ margin: 0, color: '#64748B' }}>{activity.location} • {activity.duration}</p>
                  <p style={{ margin: 0 }}>{activity.description}</p>
                  <p style={{ margin: 0 }}><DollarSign size={14} style={{ verticalAlign: 'middle' }} /> ${activity.cost}</p>
                </div>
              </div>
            ))}

            {/* Meals */}
            <div style={{ marginTop: '1rem' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>Meals</h4>
              {day.meals.map((meal, index) => (
                <p key={index}>
                  {meal.type.toUpperCase()}: {meal.restaurant} ({meal.cuisine}) - ${meal.cost}
                </p>
              ))}
            </div>

            {/* Accommodation & Notes */}
            <div style={{ marginTop: '1rem' }}>
              <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>Accommodation</h4>
              <p>{day.accommodation}</p>
              <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>Notes</h4>
              <p>{day.notes}</p>
            </div>
          </div>
        ))}

        {/* Back Button */}
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <button
            onClick={handleBackToChat}
            style={{
              background: '#E2E8F0',
              color: '#1E293B',
              padding: '0.75rem 2rem',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            ← Back to Chat
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItineraryUI;