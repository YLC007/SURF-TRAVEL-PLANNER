import React from 'react';
import { Brain, Map, Calendar, Users, Sparkles, Globe } from 'lucide-react';

const AboutUs = () => {
  const features = [
    {
      icon: <Brain style={{ width: '48px', height: '48px', color: '#3B82F6' }} />,
      title: "AI-Powered Recommendations",
      description: "Our advanced AI analyzes millions of travel data points to suggest personalized destinations that match your preferences, budget, and travel style."
    },
    {
      icon: <Map style={{ width: '48px', height: '48px', color: '#10B981' }} />,
      title: "Smart Itinerary Planning",
      description: "Generate detailed day-by-day itineraries optimized for your interests, with intelligent routing to maximize your time and minimize travel hassles."
    },
    {
      icon: <Calendar style={{ width: '48px', height: '48px', color: '#8B5CF6' }} />,
      title: "Real-Time Scheduling",
      description: "Dynamic scheduling that adapts to weather, local events, and real-time conditions to ensure you never miss out on the best experiences."
    },
    {
      icon: <Users style={{ width: '48px', height: '48px', color: '#F59E0B' }} />,
      title: "Group Travel Optimization",
      description: "Perfect for families and groups - our AI considers everyone's preferences to create itineraries that keep the whole group happy."
    },
    {
      icon: <Sparkles style={{ width: '48px', height: '48px', color: '#EC4899' }} />,
      title: "Hidden Gems Discovery",
      description: "Discover off-the-beaten-path locations and local favorites that traditional travel guides miss, curated by our AI's deep local knowledge."
    },
    {
      icon: <Globe style={{ width: '48px', height: '48px', color: '#14B8A6' }} />,
      title: "Global Coverage",
      description: "From bustling cities to remote islands, our AI covers destinations worldwide with up-to-date information and local insights."
    }
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom, #0F172A, #1E293B)' }}>
      {/* Hero Section */}
      <div style={{
        padding: '6rem 2rem 4rem',
        textAlign: 'center',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <h1 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: '700',
          color: 'white',
          marginBottom: '1.5rem',
          lineHeight: '1.2'
        }}>
          Your AI-Powered Travel Companion
        </h1>
        <p style={{
          fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
          color: '#94A3B8',
          maxWidth: '800px',
          margin: '0 auto',
          lineHeight: '1.6'
        }}>
          We revolutionize trip planning by combining cutting-edge artificial intelligence 
          with comprehensive travel data to create perfectly tailored adventures just for you.
        </p>
      </div>

      {/* Mission Section */}
      <div style={{
        background: 'rgba(30, 41, 59, 0.5)',
        padding: '4rem 2rem',
        marginBottom: '4rem'
      }}>
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '600',
            color: 'white',
            marginBottom: '1.5rem'
          }}>
            Our Mission
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: '#CBD5E1',
            lineHeight: '1.8'
          }}>
            To democratize travel planning by making expert-level trip organization accessible to everyone. 
            Our AI technology eliminates the hours of research, planning, and coordination traditionally 
            required to create the perfect trip, letting you focus on what matters most - enjoying your journey.
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <div style={{
        padding: '0 2rem 4rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <h2 style={{
          fontSize: '3rem',
          fontWeight: '600',
          color: 'white',
          textAlign: 'center',
          marginBottom: '3rem'
        }}>
          How We Help You Travel Smarter
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem'
        }}>
          {features.map((feature, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(30, 41, 59, 0.8)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                borderRadius: '16px',
                padding: '2rem',
                transition: 'transform 0.3s, box-shadow 0.3s',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ marginBottom: '1.5rem' }}>
                {feature.icon}
              </div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: 'white',
                marginBottom: '1rem'
              }}>
                {feature.title}
              </h3>
              <p style={{
                color: '#94A3B8',
                lineHeight: '1.6',
                fontSize: '1rem'
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div style={{
        background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
        padding: '4rem 2rem',
        marginTop: '4rem'
      }}>
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '3rem',
          textAlign: 'center'
        }}>
          <div>
            <h3 style={{ fontSize: '3rem', fontWeight: '700', color: 'white', marginBottom: '0.5rem' }}>1M+</h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.25rem' }}>Trips Planned</p>
          </div>
          <div>
            <h3 style={{ fontSize: '3rem', fontWeight: '700', color: 'white', marginBottom: '0.5rem' }}>150+</h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.25rem' }}>Countries Covered</p>
          </div>
          <div>
            <h3 style={{ fontSize: '3rem', fontWeight: '700', color: 'white', marginBottom: '0.5rem' }}>98%</h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.25rem' }}>Satisfaction Rate</p>
          </div>
          <div>
            <h3 style={{ fontSize: '3rem', fontWeight: '700', color: 'white', marginBottom: '0.5rem' }}>24/7</h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.25rem' }}>AI Support</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div style={{
        padding: '4rem 2rem',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '2.5rem',
          fontWeight: '600',
          color: 'white',
          marginBottom: '1.5rem'
        }}>
          Ready to Start Your Adventure?
        </h2>
        <p style={{
          color: '#94A3B8',
          fontSize: '1.25rem',
          marginBottom: '2rem',
          maxWidth: '600px',
          margin: '0 auto 2rem'
        }}>
          Let our AI create your perfect travel itinerary in minutes, not hours.
        </p>
        <button
          style={{
            background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
            color: 'white',
            padding: '1rem 3rem',
            fontSize: '1.25rem',
            fontWeight: '600',
            border: 'none',
            borderRadius: '9999px',
            cursor: 'pointer',
            transition: 'transform 0.3s, box-shadow 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0 20px 40px rgba(59, 130, 246, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          Get Started Now
        </button>
      </div>
    </div>
  );
};

export default AboutUs;