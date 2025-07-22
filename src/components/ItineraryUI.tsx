// components/ItineraryUI.tsx
import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  MapPin, Calendar, DollarSign, Clock, Users, 
  Download, Share2, Edit3, Check, X, Plus,
  Sun, Cloud, Utensils, Hotel, Camera
} from 'lucide-react';

console.log(useEffect, Clock, X, Cloud);

interface ItineraryDay {
  day: number;
  date: string;
  activities: Activity[];
  meals: Meal[];
  accommodation: string;
  notes: string;
}

interface Activity {
  time: string;
  title: string;
  location: string;
  duration: string;
  cost: number;
  description: string;
  image?: string;
}

interface Meal {
  type: 'breakfast' | 'lunch' | 'dinner';
  restaurant: string;
  cuisine: string;
  cost: number;
}

const ItineraryUI = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { trip, customizations } = location.state || {};
  console.log(customizations)
  const [activeDay, setActiveDay] = useState(1);
  const [isEditing, setIsEditing] = useState(false);
  const [showPriceBreakdown, setShowPriceBreakdown] = useState(false);

  // Mock itinerary data - in real app, this would come from AI
  const [itinerary] = useState<ItineraryDay[]>([
    {
      day: 1,
      date: 'May 15, 2025',
      activities: [
        {
          time: '09:00 AM',
          title: 'Airport Arrival & Transfer',
          location: 'Ngurah Rai International Airport',
          duration: '1 hour',
          cost: 25,
          description: 'Private car transfer to hotel with English-speaking driver',
          image: 'https://images.unsplash.com/photo-1551918120-9739cb430a6d?w=400&h=300&fit=crop'
        },
        {
          time: '02:00 PM',
          title: 'Uluwatu Temple Visit',
          location: 'Uluwatu, South Bali',
          duration: '3 hours',
          cost: 15,
          description: 'Clifftop temple with stunning ocean views and traditional Kecak dance performance',
          image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=300&fit=crop'
        }
      ],
      meals: [
        { type: 'breakfast', restaurant: 'Hotel Buffet', cuisine: 'International', cost: 0 },
        { type: 'lunch', restaurant: 'Warung Local', cuisine: 'Indonesian', cost: 8 },
        { type: 'dinner', restaurant: 'Jimbaran Beach Seafood', cuisine: 'Seafood', cost: 35 }
      ],
      accommodation: 'The Laguna Resort & Spa (5-star)',
      notes: 'Remember to dress modestly for temple visit. Sarongs provided at entrance.'
    },
    {
      day: 2,
      date: 'May 16, 2025',
      activities: [
        {
          time: '04:30 AM',
          title: 'Mount Batur Sunrise Trek',
          location: 'Mount Batur, Central Bali',
          duration: '6 hours',
          cost: 45,
          description: 'Guided trek to active volcano summit for spectacular sunrise views',
          image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=400&h=300&fit=crop'
        },
        {
          time: '02:00 PM',
          title: 'Tegallalang Rice Terraces',
          location: 'Ubud',
          duration: '2 hours',
          cost: 5,
          description: 'Iconic rice paddies with swing experiences and photo opportunities',
          image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop'
        }
      ],
      meals: [
        { type: 'breakfast', restaurant: 'Summit Breakfast', cuisine: 'Local', cost: 10 },
        { type: 'lunch', restaurant: 'Terrace Cafe Ubud', cuisine: 'Fusion', cost: 15 },
        { type: 'dinner', restaurant: 'Locavore', cuisine: 'Fine Dining', cost: 65 }
      ],
      accommodation: 'The Laguna Resort & Spa (5-star)',
      notes: 'Bring warm clothes for early morning trek. Temperature at summit can be cold.'
    }
  ]);

  const calculateTotalCost = () => {
    let total = 0;
    itinerary.forEach(day => {
      day.activities.forEach(activity => total += activity.cost);
      day.meals.forEach(meal => total += meal.cost);
    });
    // Add accommodation cost (mock calculation)
    total += 200 * itinerary.length; // $200 per night
    return total;
  };

  const handleShare = () => {
    // Mock share functionality
    alert('Itinerary link copied to clipboard!');
  };

  const handleDownload = () => {
    // Mock download functionality
    alert('Downloading itinerary as PDF...');
  };

  const handleBackToChat = () => {
    navigate('/chat', { 
      state: { 
        selectedTrip: trip,
        returnFromItinerary: true 
      } 
    });
  };

  if (!trip) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(to bottom, #F8FAFC, #E2E8F0)'
      }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#64748B', marginBottom: '1rem' }}>No itinerary data found</h2>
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
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC' }}>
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
          alignItems: 'flex-start'
        }}>
          <div>
            <h1 style={{
              fontSize: '2rem',
              fontWeight: '700',
              color: '#1E293B',
              marginBottom: '0.5rem'
            }}>
              {trip.title}
            </h1>
            <div style={{
              display: 'flex',
              gap: '2rem',
              color: '#64748B',
              fontSize: '0.875rem'
            }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <MapPin style={{ width: '16px', height: '16px' }} />
                {trip.destination}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Calendar style={{ width: '16px', height: '16px' }} />
                {trip.duration}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Users style={{ width: '16px', height: '16px' }} />
                {trip.groupSize}
              </span>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              onClick={handleShare}
              style={{
                background: '#F1F5F9',
                color: '#64748B',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <Share2 style={{ width: '16px', height: '16px' }} />
              Share
            </button>
            <button
              onClick={handleDownload}
              style={{
                background: '#F1F5F9',
                color: '#64748B',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <Download style={{ width: '16px', height: '16px' }} />
              Download
            </button>
            <button
              onClick={() => setIsEditing(!isEditing)}
              style={{
                background: isEditing ? '#3B82F6' : '#F1F5F9',
                color: isEditing ? 'white' : '#64748B',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              {isEditing ? <Check style={{ width: '16px', height: '16px' }} /> : <Edit3 style={{ width: '16px', height: '16px' }} />}
              {isEditing ? 'Done' : 'Edit'}
            </button>
          </div>
        </div>
      </div>

      {/* Price Summary Bar */}
      <div style={{
        background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
        padding: '1.5rem 2rem',
        color: 'white'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.25rem' }}>
              Total Estimated Cost
            </h3>
            <p style={{ opacity: 0.9 }}>
              Per person, including accommodation and activities
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '2rem', fontWeight: '700' }}>
              ${calculateTotalCost()}
            </div>
            <button
              onClick={() => setShowPriceBreakdown(!showPriceBreakdown)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'white',
                textDecoration: 'underline',
                cursor: 'pointer',
                fontSize: '0.875rem'
              }}
            >
              {showPriceBreakdown ? 'Hide' : 'View'} breakdown
            </button>
          </div>
        </div>
      </div>

      {/* Price Breakdown (if visible) */}
      {showPriceBreakdown && (
        <div style={{
          background: 'white',
          padding: '1.5rem 2rem',
          borderTop: '1px solid #E2E8F0'
        }}>
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem'
          }}>
            <div>
              <h4 style={{ color: '#64748B', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Accommodation</h4>
              <p style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1E293B' }}>${200 * itinerary.length}</p>
            </div>
            <div>
              <h4 style={{ color: '#64748B', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Activities</h4>
              <p style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1E293B' }}>
                ${itinerary.reduce((sum, day) => sum + day.activities.reduce((s, a) => s + a.cost, 0), 0)}
              </p>
            </div>
            <div>
              <h4 style={{ color: '#64748B', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Meals</h4>
              <p style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1E293B' }}>
                ${itinerary.reduce((sum, day) => sum + day.meals.reduce((s, m) => s + m.cost, 0), 0)}
              </p>
            </div>
            <div>
              <h4 style={{ color: '#64748B', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Transportation</h4>
              <p style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1E293B' }}>Included</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem',
        display: 'grid',
        gridTemplateColumns: '250px 1fr',
        gap: '2rem'
      }}>
        {/* Day Navigation Sidebar */}
        <div>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '1.5rem',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
            position: 'sticky',
            top: '2rem'
          }}>
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              color: '#1E293B',
              marginBottom: '1rem'
            }}>
              Itinerary Days
            </h3>
            {itinerary.map((day) => (
              <button
                key={day.day}
                onClick={() => setActiveDay(day.day)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  marginBottom: '0.5rem',
                  background: activeDay === day.day ? 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)' : '#F8FAFC',
                  color: activeDay === day.day ? 'white' : '#64748B',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.3s'
                }}
              >
                <div style={{ fontWeight: '600' }}>Day {day.day}</div>
                <div style={{ fontSize: '0.875rem', opacity: 0.8 }}>{day.date}</div>
              </button>
            ))}
            
            {isEditing && (
              <button
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  marginTop: '1rem',
                  background: 'transparent',
                  color: '#3B82F6',
                  border: '2px dashed #3B82F6',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
              >
                <Plus style={{ width: '16px', height: '16px' }} />
                Add Day
              </button>
            )}
          </div>
        </div>

        {/* Day Details */}
        <div>
          {itinerary.filter(day => day.day === activeDay).map(day => (
            <div key={day.day}>
              {/* Day Header */}
              <div style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                marginBottom: '2rem',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1rem'
                }}>
                  <h2 style={{
                    fontSize: '1.75rem',
                    fontWeight: '700',
                    color: '#1E293B'
                  }}>
                    Day {day.day} - {day.date}
                  </h2>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: '#64748B'
                  }}>
                    <Sun style={{ width: '16px', height: '16px' }} />
                    28°C Sunny
                  </div>
                </div>
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem',
                  background: '#F8FAFC',
                  borderRadius: '8px'
                }}>
                  <Hotel style={{ width: '16px', height: '16px', color: '#3B82F6' }} />
                  <span style={{ color: '#1E293B' }}>
                    <strong>Accommodation:</strong> {day.accommodation}
                  </span>
                </div>
              </div>

              {/* Activities Timeline */}
              <div style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                marginBottom: '2rem',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
              }}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  color: '#1E293B',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <Camera style={{ width: '20px', height: '20px' }} />
                  Activities & Experiences
                </h3>

                {day.activities.map((activity, index) => (
                  <div
                    key={index}
                    style={{
                      display: 'flex',
                      gap: '1.5rem',
                      marginBottom: '2rem',
                      paddingBottom: '2rem',
                      borderBottom: index < day.activities.length - 1 ? '1px solid #E2E8F0' : 'none'
                    }}
                  >
                    {/* Time */}
                    <div style={{
                      minWidth: '80px',
                      textAlign: 'right',
                      paddingTop: '0.5rem'
                    }}>
                      <div style={{
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#3B82F6'
                      }}>
                        {activity.time}
                      </div>
                      <div style={{
                        fontSize: '0.75rem',
                        color: '#94A3B8'
                      }}>
                        {activity.duration}
                      </div>
                    </div>

                    {/* Activity Details */}
                    <div style={{ flex: 1 }}>
                      <div style={{
                        display: 'flex',
                        gap: '1rem',
                        marginBottom: '1rem'
                      }}>
                        {activity.image && (
                          <img
                            src={activity.image}
                            alt={activity.title}
                            style={{
                              width: '120px',
                              height: '80px',
                              objectFit: 'cover',
                              borderRadius: '8px'
                            }}
                          />
                        )}
                        <div style={{ flex: 1 }}>
                          <h4 style={{
                            fontSize: '1.125rem',
                            fontWeight: '600',
                            color: '#1E293B',
                            marginBottom: '0.25rem'
                          }}>
                            {activity.title}
                          </h4>
                          <div style={{
                            display: 'flex',
                            gap: '1rem',
                            fontSize: '0.875rem',
                            color: '#64748B',
                            marginBottom: '0.5rem'
                          }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                              <MapPin style={{ width: '14px', height: '14px' }} />
                              {activity.location}
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                              <DollarSign style={{ width: '14px', height: '14px' }} />
                              ${activity.cost}
                            </span>
                          </div>
                          <p style={{
                            color: '#475569',
                            lineHeight: '1.5'
                          }}>
                            {activity.description}
                          </p>
                        </div>
                      </div>
                      
                      {isEditing && (
                        <div style={{
                          display: 'flex',
                          gap: '0.5rem',
                          marginTop: '0.5rem'
                        }}>
                          <button style={{
                            background: '#F1F5F9',
                            color: '#64748B',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '6px',
                            border: 'none',
                            cursor: 'pointer',
                            fontSize: '0.875rem'
                          }}>
                            Edit
                          </button>
                          <button style={{
                            background: '#FEE2E2',
                            color: '#DC2626',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '6px',
                            border: 'none',
                            cursor: 'pointer',
                            fontSize: '0.875rem'
                          }}>
                            Remove
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {isEditing && (
                  <button
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      background: 'transparent',
                      color: '#3B82F6',
                      border: '2px dashed #3B82F6',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    <Plus style={{ width: '16px', height: '16px' }} />
                    Add Activity
                  </button>
                )}
              </div>

              {/* Meals */}
              <div style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                marginBottom: '2rem',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
              }}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  color: '#1E293B',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <Utensils style={{ width: '20px', height: '20px' }} />
                  Meals
                </h3>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '1rem'
                }}>
                  {day.meals.map((meal, index) => (
                    <div
                      key={index}
                      style={{
                        padding: '1rem',
                        background: '#F8FAFC',
                        borderRadius: '8px',
                        border: '1px solid #E2E8F0'
                      }}
                    >
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '0.5rem'
                      }}>
                        <span style={{
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          color: '#3B82F6',
                          textTransform: 'capitalize'
                        }}>
                          {meal.type}
                        </span>
                        <span style={{
                          fontSize: '0.875rem',
                          color: '#059669',
                          fontWeight: '600'
                        }}>
                          ${meal.cost}
                        </span>
                      </div>
                      <h5 style={{
                        fontWeight: '600',
                        color: '#1E293B',
                        marginBottom: '0.25rem'
                      }}>
                        {meal.restaurant}
                      </h5>
                      <p style={{
                        fontSize: '0.875rem',
                        color: '#64748B'
                      }}>
                        {meal.cuisine}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Notes */}
              {day.notes && (
                <div style={{
                  background: '#FEF3C7',
                  border: '1px solid #FCD34D',
                  borderRadius: '8px',
                  padding: '1rem',
                  marginBottom: '2rem'
                }}>
                  <strong style={{ color: '#92400E' }}>Note:</strong>{' '}
                  <span style={{ color: '#78350F' }}>{day.notes}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={handleBackToChat}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
          color: 'white',
          padding: '1rem 2rem',
          borderRadius: '9999px',
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 4px 20px rgba(59, 130, 246, 0.3)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontWeight: '600',
          transition: 'transform 0.2s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        Continue Chatting with AI
      </button>
    </div>
  );
};

export default ItineraryUI;