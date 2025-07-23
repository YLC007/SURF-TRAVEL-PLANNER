import { useState, useEffect } from 'react';
import { Search, Calendar, MapPin, LogIn, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/useUser';

// CSS animations as a string to inject into a style tag
const animationStyles = `
  @keyframes progress {
    from { transform: translateX(-100%); }
    to { transform: translateX(0); }
  }
  
  @keyframes fade-in {
    from { 
      opacity: 0;
      transform: translateY(20px);
    }
    to { 
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .animate-fade-in {
    animation: fade-in 1.5s ease-out;
  }
`;

// Array of destinations with backgrounds and testimonials
const destinations = [
  {
    location: "East Java, Indonesia",
    backgroundImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop&auto=format&q=90",
    testimonial: {
      quote: "I've used a lot of trip agencies, but this AI planner is the best one!",
      author: "Jay Gurinjay",
      title: "CEO of Wanjay Music"
    }
  },
  {
    location: "Beijing, China",
    backgroundImage: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=1920&h=1080&fit=crop&auto=format&q=90",
    testimonial: {
      quote: "Planning my vacation was never this easy. Highly recommended!",
      author: "Sarah Chen",
      title: "Travel Blogger"
    }
  },
  {
    location: "Paris, Europe",
    backgroundImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1920&h=1080&fit=crop&auto=format&q=90",
    testimonial: {
      quote: "The AI suggestions were spot on! Found hidden gems I would have missed.",
      author: "Mike Thompson",
      title: "Adventure Enthusiast"
    }
  },
  {
    location: "New York, USA",
    backgroundImage: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1920&h=1080&fit=crop&auto=format&q=90",
    testimonial: {
      quote: "A game-changer for anyone who loves to travel.",
      author: "Lisa Park",
      title: "Digital Nomad"
    }
  },
  {
    location: "Tokyo, Japan",
    backgroundImage: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1920&h=1080&fit=crop&auto=format&q=90",
    testimonial: {
      quote: "This AI took all the stress out of planning my dream journey.",
      author: "David Lee",
      title: "Business Traveler"
    }
  }
];

const SplashScreen = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [bgLoaded, setBgLoaded] = useState(true);
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState('');
  const [showError, setShowError] = useState(false);

  // Inject CSS animations on mount
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.textContent = animationStyles;
    document.head.appendChild(styleSheet);
    
    return () => {
      document.head.removeChild(styleSheet);
    };
  }, []);

  // Rotate destinations and testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setBgLoaded(false);
      
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % destinations.length);
        setIsVisible(true);
        setTimeout(() => setBgLoaded(true), 100);
      }, 500);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Preload next image
  useEffect(() => {
    const nextIndex = (currentIndex + 1) % destinations.length;
    const img = new Image();
    img.src = destinations[nextIndex].backgroundImage;
  }, [currentIndex]);

  const currentDestination = destinations[currentIndex];

  const handleSearch = () => {
    if (!destination || !duration) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
      return;
    }

    // Check if user is logged in
    if (!user) {
      // Save search params and redirect to login
      sessionStorage.setItem('pendingSearch', JSON.stringify({ destination, duration }));
      navigate('/auth');
      return;
    }

    // User is logged in, proceed to search
    navigate('/search-results', { 
      state: { destination, duration } 
    });
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', width: '100%', overflow: 'hidden' }}>
      {/* Background Image with Transition */}
      <div style={{ position: 'absolute', inset: 0 }}>
        {destinations.map((destination, index) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url('${destination.backgroundImage}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              opacity: index === currentIndex && bgLoaded ? 1 : 0,
              transition: 'opacity 1s ease-in-out'
            }}
          >
            {/* Gradient Overlay */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), transparent, rgba(0,0,0,0.6))'
            }} />
          </div>
        ))}
      </div>

      {/* Navigation Header */}
      <nav style={{
        position: 'relative',
        zIndex: 20,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1.5rem 2rem'
      }}>
        <div style={{
          display: 'flex',
          gap: '2rem',
          alignItems: 'center'
        }}>
          <a href="/about" style={{ color: 'white', textDecoration: 'none', transition: 'opacity 0.3s', cursor: 'pointer' }}>About Us</a>
          <a href="/testimonials" style={{ color: 'white', textDecoration: 'none', transition: 'opacity 0.3s', cursor: 'pointer' }}>Testimonials</a>
        </div>
        
        {/* Login/Register Buttons */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          {user ? (
            <button
              onClick={() => navigate('/dashboard')}
              style={{
                background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
                color: 'white',
                padding: '0.5rem 1.5rem',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'transform 0.2s'
              }}
            >
              Dashboard
            </button>
          ) : (
            <>
              <button
                onClick={() => navigate('/auth')}
                style={{
                  background: 'transparent',
                  color: 'white',
                  padding: '0.5rem 1.5rem',
                  borderRadius: '6px',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <LogIn style={{ width: '16px', height: '16px' }} />
                Login
              </button>
              <button
                onClick={() => navigate('/auth')}
                style={{
                  background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
                  color: 'white',
                  padding: '0.5rem 1.5rem',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'transform 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <UserPlus style={{ width: '16px', height: '16px' }} />
                Register
              </button>
            </>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 200px)',
        padding: '0 2rem',
        textAlign: 'center'
      }}>
        <h1 className="animate-fade-in" style={{
          color: 'white',
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          fontWeight: '300',
          lineHeight: '1.2',
          maxWidth: '1200px',
          marginBottom: '3rem'
        }}>
          Discover Your Perfect Adventure<br />
          with AI-Powered Trip Planning
        </h1>

        {/* Search Controls */}
        <div style={{
          background: 'rgba(0, 0, 0, 0.3)',
          backdropFilter: 'blur(10px)',
          borderRadius: '16px',
          padding: '2rem',
          maxWidth: '500px',
          width: '100%'
        }}>
          {showError && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.2)',
              border: '1px solid rgba(239, 68, 68, 0.5)',
              borderRadius: '8px',
              padding: '0.75rem',
              marginBottom: '1rem',
              color: '#FCA5A5',
              fontSize: '0.875rem'
            }}>
              Please enter both destination and duration
            </div>
          )}
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            marginBottom: '1.5rem'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '12px',
              padding: '0.75rem 1rem',
              transition: 'all 0.3s'
            }}>
              <Search style={{ width: '20px', height: '20px', color: 'white', marginRight: '0.75rem' }} />
              <input 
                type="text" 
                placeholder="Where do you want to go?" 
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                style={{
                  background: 'transparent',
                  color: 'white',
                  border: 'none',
                  outline: 'none',
                  width: '100%',
                  fontSize: '16px'
                }}
              />
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '12px',
              padding: '0.75rem 1rem',
              transition: 'all 0.3s'
            }}>
              <Calendar style={{ width: '20px', height: '20px', color: 'white', marginRight: '0.75rem' }} />
              <input 
                type="text" 
                placeholder="How many days? (e.g., 7 days)" 
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                style={{
                  background: 'transparent',
                  color: 'white',
                  border: 'none',
                  outline: 'none',
                  width: '100%',
                  fontSize: '16px'
                }}
              />
            </div>
          </div>

          <button 
            onClick={handleSearch}
            style={{
              width: '100%',
              background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
              color: 'white',
              padding: '1rem 2rem',
              borderRadius: '12px',
              border: 'none',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              fontSize: '1.125rem',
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
            <Search style={{ width: '20px', height: '20px' }} />
            Search AI-Curated Trips
          </button>

          {!user && (
            <p style={{
              color: 'rgba(255, 255, 255, 0.7)',
              fontSize: '0.875rem',
              marginTop: '1rem'
            }}>
              Please login to access personalized trip planning
            </p>
          )}
        </div>
      </div>

      {/* Testimonial Section */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 20
      }}>
        <div style={{
          position: 'relative',
          padding: '3rem 2rem'
        }}>
          {/* Progress Bar */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: '2rem',
            right: '2rem',
            height: '4px',
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '9999px',
            overflow: 'hidden'
          }}>
            <div 
              style={{ 
                height: '100%',
                background: 'white',
                animation: 'progress 5s linear infinite',
                transformOrigin: 'left center'
              }}
            />
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '1rem',
            marginTop: '2rem'
          }}>
            <div style={{
              color: 'rgba(255, 255, 255, 0.6)',
              fontSize: '14px'
            }}>
              {String(currentIndex + 1).padStart(2, '0')}
            </div>
            <div style={{
              opacity: isVisible ? 1 : 0,
              transition: 'opacity 0.5s ease-in-out'
            }}>
              <p style={{
                color: 'white',
                fontSize: '20px',
                fontWeight: '300',
                marginBottom: '1rem',
                lineHeight: '1.5'
              }}>
                "{currentDestination.testimonial.quote}"
              </p>
              <p style={{
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '14px'
              }}>
                {currentDestination.testimonial.author}, {currentDestination.testimonial.title}
              </p>
            </div>
          </div>

          <div style={{
            color: 'rgba(255, 255, 255, 0.6)',
            fontSize: '14px',
            marginTop: '1.5rem'
          }}>
            200+ family & company trust us
          </div>
        </div>

        {/* Location Badge */}
        <div style={{
          position: 'absolute',
          bottom: '2rem',
          right: '2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'rgba(0, 0, 0, 0.3)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '9999px',
          padding: '0.5rem 1rem',
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.5s ease-in-out'
        }}>
          <MapPin style={{ width: '16px', height: '16px', color: 'white' }} />
          <span style={{ color: 'white', fontSize: '14px' }}>{currentDestination.location}</span>
        </div>
      </div>

      {/* Thumbnail Navigation / Dots */}
      <div style={{
        position: 'absolute',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '0.75rem',
        zIndex: 20
      }}>
        {destinations.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsVisible(false);
              setBgLoaded(false);
              setTimeout(() => {
                setCurrentIndex(index);
                setIsVisible(true);
                setTimeout(() => setBgLoaded(true), 100);
              }, 300);
            }}
            style={{
              width: index === currentIndex ? '48px' : '8px',
              height: '8px',
              background: index === currentIndex ? 'white' : 'rgba(255, 255, 255, 0.5)',
              borderRadius: '9999px',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease-in-out',
              padding: 0
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default SplashScreen;