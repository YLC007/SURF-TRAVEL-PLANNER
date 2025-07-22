import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MapPin, DollarSign, Star, Clock, Users } from 'lucide-react';

type Trip = {
  id: number;
  title: string;
  destination: string;
  duration: string;
  price: string;
  rating: number;
  groupSize: string;
  highlights: string[];
  image: string;
  description: string;
};

// Mock trip data - replace with AI-generated results later
const mockSearchResults: Trip[] = [
  {
    id: 1,
    title: "Cultural Heritage Tour of East Java",
    destination: "East Java, Indonesia",
    duration: "7 days",
    price: "$1,299",
    rating: 4.8,
    groupSize: "2-8 people",
    highlights: ["Mount Bromo sunrise", "Ijen Crater blue flames", "Traditional villages"],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    description: "Experience the breathtaking volcanic landscapes and rich cultural heritage of East Java."
  },
  {
    id: 2,
    title: "Adventure & Beach Escape",
    destination: "East Java, Indonesia",
    duration: "5 days",
    price: "$899",
    rating: 4.6,
    groupSize: "2-6 people",
    highlights: ["Surfing lessons", "Island hopping", "Waterfall trekking"],
    image: "https://images.unsplash.com/photo-1555109307-f7d9da25c244?w=400&h=300&fit=crop",
    description: "Perfect blend of adventure activities and relaxation on pristine beaches."
  },
  {
    id: 3,
    title: "Luxury Java Experience",
    destination: "East Java, Indonesia",
    duration: "10 days",
    price: "$2,499",
    rating: 4.9,
    groupSize: "2-4 people",
    highlights: ["5-star resorts", "Private tours", "Spa treatments", "Fine dining"],
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&h=300&fit=crop",
    description: "Indulge in the finest accommodations and exclusive experiences across Java."
  },
  {
    id: 4,
    title: "Budget Backpacker's Journey",
    destination: "East Java, Indonesia",
    duration: "14 days",
    price: "$599",
    rating: 4.5,
    groupSize: "1-10 people",
    highlights: ["Hostels", "Local transport", "Street food tours", "Free activities"],
    image: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=400&h=300&fit=crop",
    description: "Explore Java on a budget without compromising on authentic experiences."
  },
  {
    id: 5,
    title: "Family Adventure Package",
    destination: "East Java, Indonesia",
    duration: "7 days",
    price: "$1,799",
    rating: 4.7,
    groupSize: "4-8 people",
    highlights: ["Kid-friendly activities", "Educational tours", "Safe accommodations"],
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop",
    description: "Family-friendly itinerary with activities suitable for all ages."
  }
];

const SearchResults = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [, setSelectedTrip] = useState<Trip | null>(null);;
  const [isLoading, setIsLoading] = useState(false);
  
  // Get search parameters from location state
  const { destination, duration } = location.state || { destination: '', duration: '' };

  // Filter results based on search parameters (mock filtering)
  const filteredResults = mockSearchResults.filter(trip => {
    const destinationMatch = !destination || trip.destination.toLowerCase().includes(destination.toLowerCase());
    const durationMatch = !duration || trip.duration.toLowerCase().includes(duration.toLowerCase());
    return destinationMatch && durationMatch;
  });

  const handleSelectTrip = (trip: Trip) => {
    setSelectedTrip(trip);
    setIsLoading(true);
    
    // Simulate AI processing
    setTimeout(() => {
      navigate('/chat', { 
        state: { 
          selectedTrip: trip,
          initialMessage: `I'm interested in the "${trip.title}" package. Can you tell me more about it?`
        } 
      });
    }, 1500);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        style={{
          width: '16px',
          height: '16px',
          fill: index < Math.floor(rating) ? '#FCD34D' : 'transparent',
          color: '#FCD34D'
        }}
      />
    ));
  };

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(to bottom, #F8FAFC, #E2E8F0)'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: '3px solid #E2E8F0',
            borderTopColor: '#3B82F6',
            borderRadius: '50%',
            margin: '0 auto 1rem',
            animation: 'spin 1s linear infinite'
          }} />
          <h3 style={{ color: '#1E293B', fontSize: '1.25rem' }}>
            Preparing your travel chat experience...
          </h3>
        </div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom, #F8FAFC, #E2E8F0)' }}>
      {/* Header */}
      <div style={{
        background: 'white',
        padding: '2rem',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h1 style={{
              fontSize: '2rem',
              fontWeight: '700',
              color: '#1E293B',
              marginBottom: '0.5rem'
            }}>
              AI-Curated Trip Suggestions
            </h1>
            <p style={{ color: '#64748B' }}>
              Found {filteredResults.length} trips matching your criteria
              {destination && ` for ${destination}`}
              {duration && ` (${duration})`}
            </p>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            style={{
              background: '#F1F5F9',
              color: '#64748B',
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#E2E8F0';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#F1F5F9';
            }}
          >
            Back to Search
          </button>
        </div>
      </div>

      {/* Results Grid */}
      <div style={{
        padding: '3rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {filteredResults.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            background: 'white',
            borderRadius: '16px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)'
          }}>
            <h3 style={{ color: '#64748B', marginBottom: '1rem' }}>
              No trips found matching your criteria
            </h3>
            <button
              onClick={() => navigate('/dashboard')}
              style={{
                background: '#3B82F6',
                color: 'white',
                padding: '0.75rem 2rem',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Try Another Search
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
            gap: '2rem'
          }}>
            {filteredResults.map((trip) => (
              <div
                key={trip.id}
                style={{
                  background: 'white',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  transition: 'all 0.3s',
                  cursor: 'pointer',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
                }}
              >
                {/* Image */}
                <div style={{
                  height: '200px',
                  backgroundImage: `url(${trip.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  position: 'relative'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    fontWeight: '600',
                    color: '#059669'
                  }}>
                    {trip.price}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '1.5rem' }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '1rem'
                  }}>
                    <h3 style={{
                      fontSize: '1.25rem',
                      fontWeight: '600',
                      color: '#1E293B',
                      marginBottom: '0.5rem'
                    }}>
                      {trip.title}
                    </h3>
                    <div style={{ display: 'flex', gap: '2px' }}>
                      {renderStars(trip.rating)}
                    </div>
                  </div>

                  <p style={{
                    color: '#64748B',
                    marginBottom: '1rem',
                    lineHeight: '1.6'
                  }}>
                    {trip.description}
                  </p>

                  {/* Trip Details */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '0.75rem',
                    marginBottom: '1rem'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <MapPin style={{ width: '16px', height: '16px', color: '#64748B' }} />
                      <span style={{ fontSize: '0.875rem', color: '#64748B' }}>{trip.destination}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Clock style={{ width: '16px', height: '16px', color: '#64748B' }} />
                      <span style={{ fontSize: '0.875rem', color: '#64748B' }}>{trip.duration}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Users style={{ width: '16px', height: '16px', color: '#64748B' }} />
                      <span style={{ fontSize: '0.875rem', color: '#64748B' }}>{trip.groupSize}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <DollarSign style={{ width: '16px', height: '16px', color: '#64748B' }} />
                      <span style={{ fontSize: '0.875rem', color: '#64748B' }}>Per person</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div style={{
                    borderTop: '1px solid #E2E8F0',
                    paddingTop: '1rem',
                    marginBottom: '1rem'
                  }}>
                    <p style={{
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      color: '#475569',
                      marginBottom: '0.5rem'
                    }}>
                      Highlights:
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {trip.highlights.map((highlight, index) => (
                        <span
                          key={index}
                          style={{
                            background: '#F1F5F9',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '9999px',
                            fontSize: '0.75rem',
                            color: '#64748B'
                          }}
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => handleSelectTrip(trip)}
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
                      color: 'white',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      border: 'none',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'transform 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.02)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    Chat with AI about this trip
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResults;