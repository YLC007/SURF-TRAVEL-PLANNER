// components/Dashboard.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, MapPin, Sparkles, Clock, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState('');
  const [showError, setShowError] = useState(false);

  // Popular destinations for quick selection
  const popularDestinations = [
    { name: 'Bali, Indonesia', icon: '🏝️' },
    { name: 'Tokyo, Japan', icon: '🗾' },
    { name: 'Paris, France', icon: '🗼' },
    { name: 'New York, USA', icon: '🗽' },
    { name: 'Dubai, UAE', icon: '🏙️' },
    { name: 'Sydney, Australia', icon: '🦘' }
  ];

  const durationOptions = [
    '3 days', '5 days', '7 days', '10 days', '14 days', '21 days'
  ];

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
        duration 
      } 
    });
  };

  const handleQuickSelect = (dest: string) => {
    setDestination(dest);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom, #0F172A, #1E293B)' }}>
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
            {/* Destination Input */}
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
                <MapPin style={{ width: '16px', height: '16px' }} />
                Destination
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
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
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                }}
              />
            </div>

            {/* Duration Select */}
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
                Trip Duration
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                style={{
                  width: '100%',
                  padding: '1rem',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '1rem',
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                <option value="" style={{ background: '#1E293B' }}>Select duration</option>
                {durationOptions.map(option => (
                  <option key={option} value={option} style={{ background: '#1E293B' }}>
                    {option}
                  </option>
                ))}
              </select>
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
              Please select both destination and duration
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