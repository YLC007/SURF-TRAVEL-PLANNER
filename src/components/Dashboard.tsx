// components/Dashboard.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, MapPin, Sparkles, Clock, TrendingUp, ChevronDown } from 'lucide-react';
console.log(ChevronDown)

const Dashboard = () => {
  const navigate = useNavigate();
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [duration, setDuration] = useState('');
  const [showError, setShowError] = useState(false);
  const [showDestinationSuggestions, setShowDestinationSuggestions] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([]);

  // All available destinations for autocomplete
  const allDestinations = [
    'Jakarta, Indonesia',
    'Bali, Indonesia',
    'East Java, Indonesia',
    'Yogyakarta, Indonesia',
    'Bandung, Indonesia',
    'Surabaya, Indonesia',
    'Tokyo, Japan',
    'Osaka, Japan',
    'Kyoto, Japan',
    'Paris, France',
    'London, UK',
    'New York, USA',
    'Los Angeles, USA',
    'Dubai, UAE',
    'Sydney, Australia',
    'Singapore',
    'Bangkok, Thailand',
    'Kuala Lumpur, Malaysia',
    'Seoul, South Korea',
    'Beijing, China',
    'Shanghai, China',
    'Hong Kong',
    'Barcelona, Spain',
    'Rome, Italy',
    'Amsterdam, Netherlands'
  ];

  // Popular destinations for quick selection
  const popularDestinations = [
    { name: 'Bali, Indonesia', icon: '🏝️' },
    { name: 'Tokyo, Japan', icon: '🗾' },
    { name: 'Paris, France', icon: '🗼' },
    { name: 'New York, USA', icon: '🗽' },
    { name: 'Dubai, UAE', icon: '🏙️' },
    { name: 'Sydney, Australia', icon: '🦘' }
  ];

  // Handle destination input change
  const handleDestinationChange = (value: string) => {
    setDestination(value);
    
    if (value.length > 0) {
      const filtered = allDestinations.filter(dest =>
        dest.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredSuggestions(filtered);
      setShowDestinationSuggestions(true);
    } else {
      setShowDestinationSuggestions(false);
    }
  };

  // Calculate duration when dates change
  const calculateDuration = (start: string, end: string) => {
    if (start && end) {
      const startDate = new Date(start);
      const endDate = new Date(end);
      const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDuration(`${diffDays} days`);
    }
  };

  const handleStartDateChange = (date: string) => {
    setStartDate(date);
    calculateDuration(date, endDate);
  };

  const handleEndDateChange = (date: string) => {
    setEndDate(date);
    calculateDuration(startDate, date);
  };

  const handleSearch = () => {
    if (!destination || !duration) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
      return;
    }

    // Navigate to search results with search parameters
    navigate('/search-results', { 
      state: { 
        destination, 
        duration,
        startDate,
        endDate
      } 
    });
  };

  const handleQuickSelect = (dest: string) => {
    setDestination(dest);
    setShowDestinationSuggestions(false);
  };

  // Get today's date for min date attribute
  const today = new Date().toISOString().split('T')[0];

  return (
    <div style={{ 
      minHeight: '100vh', 
      width: '100vw',
      background: 'linear-gradient(to bottom, #0F172A, #1E293B)',
      overflowX: 'hidden'
    }}>
      {/* Header */}
      <div style={{
        padding: '2rem',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h1 style={{ color: 'white', fontSize: '2rem', fontWeight: '700' }}>
            Welcome back!
          </h1>
          <button
            onClick={() => navigate('/settings')}
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              color: 'white',
              padding: '0.5rem 1.5rem',
              borderRadius: '8px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            }}
          >
            Settings
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{
        padding: '4rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Hero Section */}
        <div style={{
          textAlign: 'center',
          marginBottom: '4rem'
        }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: '700',
            color: 'white',
            marginBottom: '1rem',
            lineHeight: '1.2'
          }}>
            Where would you like to explore today?
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: '#94A3B8',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Let our AI create the perfect itinerary tailored just for you
          </p>
        </div>

        {/* Search Form */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          borderRadius: '24px',
          padding: '3rem',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          marginBottom: '4rem'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginBottom: '2rem'
          }}>
            {/* Destination Input with Autocomplete */}
            <div style={{ position: 'relative' }}>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'white',
                marginBottom: '0.75rem',
                fontSize: '0.875rem',
                fontWeight: '500'
              }}>
                <MapPin style={{ width: '16px', height: '16px' }} />
                Destination
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => handleDestinationChange(e.target.value)}
                onFocus={() => {
                  if (destination.length > 0) {
                    setShowDestinationSuggestions(true);
                  }
                }}
                placeholder="Where do you want to go?"
                style={{
                  width: '100%',
                  padding: '1rem',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '1rem',
                  outline: 'none',
                  transition: 'all 0.3s'
                }}
              />
              
              {/* Autocomplete Dropdown */}
              {showDestinationSuggestions && filteredSuggestions.length > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  background: '#1E293B',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '8px',
                  marginTop: '0.5rem',
                  maxHeight: '200px',
                  overflowY: 'auto',
                  zIndex: 10,
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
                }}>
                  {filteredSuggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      onClick={() => {
                        setDestination(suggestion);
                        setShowDestinationSuggestions(false);
                      }}
                      style={{
                        padding: '0.75rem 1rem',
                        color: 'white',
                        cursor: 'pointer',
                        transition: 'background 0.2s',
                        borderBottom: index < filteredSuggestions.length - 1 ? '1px solid rgba(255, 255, 255, 0.1)' : 'none'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                      }}
                    >
                      {suggestion}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Date Range Picker */}
            <div>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'white',
                marginBottom: '0.75rem',
                fontSize: '0.875rem',
                fontWeight: '500'
              }}>
                <Calendar style={{ width: '16px', height: '16px' }} />
                Travel Dates
              </label>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => handleStartDateChange(e.target.value)}
                  min={today}
                  style={{
                    flex: 1,
                    padding: '1rem',
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '12px',
                    color: 'white',
                    fontSize: '1rem',
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                />
                <span style={{ color: 'white' }}>to</span>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => handleEndDateChange(e.target.value)}
                  min={startDate || today}
                  style={{
                    flex: 1,
                    padding: '1rem',
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '12px',
                    color: 'white',
                    fontSize: '1rem',
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                />
              </div>
              {duration && (
                <p style={{
                  color: '#10B981',
                  fontSize: '0.875rem',
                  marginTop: '0.5rem'
                }}>
                  Trip duration: {duration}
                </p>
              )}
            </div>
          </div>

          {/* Error Message */}
          {showError && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '8px',
              padding: '0.75rem',
              marginBottom: '1rem',
              color: '#FCA5A5',
              fontSize: '0.875rem'
            }}>
              Please select both destination and travel dates
            </div>
          )}

          {/* Search Button */}
          <button
            onClick={handleSearch}
            style={{
              width: '100%',
              background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
              color: 'white',
              padding: '1rem 2rem',
              borderRadius: '12px',
              border: 'none',
              fontSize: '1.125rem',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              transition: 'transform 0.2s',
              boxShadow: '0 4px 20px rgba(59, 130, 246, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.02)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <Sparkles style={{ width: '20px', height: '20px' }} />
            Find AI-Curated Trips
          </button>
        </div>

        {/* Popular Destinations */}
        <div style={{ marginBottom: '4rem' }}>
          <h3 style={{
            color: 'white',
            fontSize: '1.5rem',
            fontWeight: '600',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <TrendingUp style={{ width: '24px', height: '24px' }} />
            Popular Destinations
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem'
          }}>
            {popularDestinations.map((dest, index) => (
              <button
                key={index}
                onClick={() => handleQuickSelect(dest.name)}
                style={{
                  background: destination === dest.name ? 
                    'rgba(59, 130, 246, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                  border: destination === dest.name ?
                    '1px solid rgba(59, 130, 246, 0.5)' : '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                  padding: '1rem',
                  color: 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  fontSize: '1rem'
                }}
                onMouseEnter={(e) => {
                  if (destination !== dest.name) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (destination !== dest.name) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                  }
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>{dest.icon}</span>
                {dest.name}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          <button
            onClick={() => navigate('/saved-trips')}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '16px',
              padding: '2rem',
              color: 'white',
              cursor: 'pointer',
              transition: 'all 0.3s',
              textAlign: 'left'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <Clock style={{ width: '32px', height: '32px', marginBottom: '1rem', color: '#3B82F6' }} />
            <h4 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>
              Continue Previous Trip
            </h4>
            <p style={{ color: '#94A3B8' }}>
              Resume planning where you left off
            </p>
          </button>

          <button
            onClick={() => navigate('/chat')}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '16px',
              padding: '2rem',
              color: 'white',
              cursor: 'pointer',
              transition: 'all 0.3s',
              textAlign: 'left'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <Search style={{ width: '32px', height: '32px', marginBottom: '1rem', color: '#8B5CF6' }} />
            <h4 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>
              Custom Trip Planning
            </h4>
            <p style={{ color: '#94A3B8' }}>
              Chat with AI to create a unique itinerary
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;