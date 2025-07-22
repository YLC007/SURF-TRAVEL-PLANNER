// components/SavedTrips.tsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/useUser';
import { 
  MapPin, Calendar, DollarSign, Clock, 
  ChevronRight, Search, Filter, Trash2 
} from 'lucide-react';

interface SavedTrip {
  id: string;
  title: string;
  destination: string;
  duration: string;
  price: string;
  lastModified: Date;
  status: 'planning' | 'booked' | 'completed';
  image: string;
  progress: number;
}

const SavedTrips = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  console.log('Current User:', user); // Debugging line to check user context
  const [trips, setTrips] = useState<SavedTrip[]>([]);
  const [filteredTrips, setFilteredTrips] = useState<SavedTrip[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock saved trips data
  useEffect(() => {
    const mockTrips: SavedTrip[] = [
      {
        id: '1',
        title: 'Bali Adventure 2025',
        destination: 'Bali, Indonesia',
        duration: '7 days',
        price: '$1,299',
        lastModified: new Date('2025-01-15'),
        status: 'planning',
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=300&fit=crop',
        progress: 75
      },
      {
        id: '2',
        title: 'Tokyo Cultural Experience',
        destination: 'Tokyo, Japan',
        duration: '10 days',
        price: '$2,499',
        lastModified: new Date('2025-01-10'),
        status: 'booked',
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop',
        progress: 100
      },
      {
        id: '3',
        title: 'European Highlights',
        destination: 'Paris, Rome, Barcelona',
        duration: '14 days',
        price: '$3,999',
        lastModified: new Date('2024-12-20'),
        status: 'completed',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=300&fit=crop',
        progress: 100
      }
    ];
    
    setTrips(mockTrips);
    setFilteredTrips(mockTrips);
  }, []);

  // Filter trips based on search and status
  useEffect(() => {
    let filtered = trips;
    
    if (searchTerm) {
      filtered = filtered.filter(trip => 
        trip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        trip.destination.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (filterStatus !== 'all') {
      filtered = filtered.filter(trip => trip.status === filterStatus);
    }
    
    setFilteredTrips(filtered);
  }, [searchTerm, filterStatus, trips]);

  const handleContinueTrip = (trip: SavedTrip) => {
    // Navigate to chat with trip context
    navigate('/chat', { 
      state: { 
        selectedTrip: {
          id: trip.id,
          title: trip.title,
          destination: trip.destination,
          duration: trip.duration,
          price: trip.price
        },
        continueExisting: true
      } 
    });
  };

  const handleDeleteTrip = (tripId: string) => {
    if (window.confirm('Are you sure you want to delete this trip?')) {
      setTrips(prev => prev.filter(trip => trip.id !== tripId));
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning': return '#3B82F6';
      case 'booked': return '#10B981';
      case 'completed': return '#6B7280';
      default: return '#6B7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'planning': return 'In Progress';
      case 'booked': return 'Booked';
      case 'completed': return 'Completed';
      default: return status;
    }
  };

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
          alignItems: 'center'
        }}>
          <div>
            <h1 style={{
              fontSize: '2rem',
              fontWeight: '700',
              color: '#1E293B',
              marginBottom: '0.5rem'
            }}>
              My Saved Trips
            </h1>
            <p style={{ color: '#64748B' }}>
              Continue planning or view your travel history
            </p>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            style={{
              background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            New Trip
          </button>
        </div>
      </div>

      {/* Filters */}
      <div style={{
        maxWidth: '1200px',
        margin: '2rem auto',
        padding: '0 2rem'
      }}>
        <div style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '2rem',
          flexWrap: 'wrap'
        }}>
          {/* Search Bar */}
          <div style={{
            flex: 1,
            minWidth: '300px',
            position: 'relative'
          }}>
            <Search style={{
              position: 'absolute',
              left: '1rem',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '20px',
              height: '20px',
              color: '#94A3B8'
            }} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search trips..."
              style={{
                width: '100%',
                padding: '0.75rem 1rem 0.75rem 3rem',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none',
                background: 'white'
              }}
            />
          </div>

          {/* Status Filter */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            border: '1px solid #E2E8F0'
          }}>
            <Filter style={{ width: '16px', height: '16px', color: '#64748B' }} />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              style={{
                border: 'none',
                outline: 'none',
                background: 'transparent',
                color: '#1E293B',
                cursor: 'pointer'
              }}
            >
              <option value="all">All Trips</option>
              <option value="planning">In Progress</option>
              <option value="booked">Booked</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        {/* Trips Grid */}
        {filteredTrips.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            background: 'white',
            borderRadius: '16px',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
          }}>
            <h3 style={{ color: '#64748B', marginBottom: '1rem' }}>
              No trips found
            </h3>
            <button
              onClick={() => navigate('/dashboard')}
              style={{
                background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
                color: 'white',
                padding: '0.75rem 2rem',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Start Planning
            </button>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
            gap: '2rem'
          }}>
            {filteredTrips.map((trip) => (
              <div
                key={trip.id}
                style={{
                  background: 'white',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
                  transition: 'all 0.3s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
                }}
              >
                {/* Image with Status Badge */}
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
                    background: getStatusColor(trip.status),
                    color: 'white',
                    padding: '0.25rem 1rem',
                    borderRadius: '9999px',
                    fontSize: '0.875rem',
                    fontWeight: '500'
                  }}>
                    {getStatusText(trip.status)}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    color: '#1E293B',
                    marginBottom: '0.5rem'
                  }}>
                    {trip.title}
                  </h3>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '0.75rem',
                    marginBottom: '1rem',
                    fontSize: '0.875rem',
                    color: '#64748B'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <MapPin style={{ width: '14px', height: '14px' }} />
                      {trip.destination}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Calendar style={{ width: '14px', height: '14px' }} />
                      {trip.duration}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <DollarSign style={{ width: '14px', height: '14px' }} />
                      {trip.price}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Clock style={{ width: '14px', height: '14px' }} />
                      {trip.lastModified.toLocaleDateString()}
                    </div>
                  </div>

                  {/* Progress Bar (for planning trips) */}
                  {trip.status === 'planning' && (
                    <div style={{ marginBottom: '1rem' }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.75rem',
                        color: '#64748B',
                        marginBottom: '0.25rem'
                      }}>
                        <span>Planning Progress</span>
                        <span>{trip.progress}%</span>
                      </div>
                      <div style={{
                        height: '4px',
                        background: '#E2E8F0',
                        borderRadius: '9999px',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          width: `${trip.progress}%`,
                          height: '100%',
                          background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
                          transition: 'width 0.5s ease'
                        }} />
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div style={{
                    display: 'flex',
                    gap: '0.5rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid #E2E8F0'
                  }}>
                    <button
                      onClick={() => handleContinueTrip(trip)}
                      style={{
                        flex: 1,
                        background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
                        color: 'white',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        fontWeight: '500'
                      }}
                    >
                      {trip.status === 'completed' ? 'View Details' : 'Continue Planning'}
                      <ChevronRight style={{ width: '16px', height: '16px' }} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteTrip(trip.id);
                      }}
                      style={{
                        background: '#FEE2E2',
                        color: '#DC2626',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Trash2 style={{ width: '16px', height: '16px' }} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedTrips;