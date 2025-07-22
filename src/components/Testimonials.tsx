import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const testimonialsPerPage = 6;

  const allTestimonials = [
    {
      id: 1,
      quote: "I've used a lot of trip agencies, but EZ is the best one!",
      author: "Jay Gurinjay",
      title: "CEO of Wanjay Music",
      rating: 5,
      location: "Jakarta, Indonesia",
      tripType: "Business Travel"
    },
    {
      id: 2,
      quote: "Planning my vacation was never this easy. The AI suggestions were spot-on and saved me hours of research!",
      author: "Sarah Chen",
      title: "Travel Blogger",
      rating: 5,
      location: "Singapore",
      tripType: "Solo Adventure"
    },
    {
      id: 3,
      quote: "The AI suggestions were spot on! Found hidden gems I would have missed. Best family vacation ever!",
      author: "Mike Thompson",
      title: "Adventure Enthusiast",
      rating: 5,
      location: "Sydney, Australia",
      tripType: "Family Vacation"
    },
    {
      id: 4,
      quote: "A game-changer for anyone who loves to travel. The itinerary was perfectly optimized for our group.",
      author: "Lisa Park",
      title: "Digital Nomad",
      rating: 5,
      location: "Seoul, South Korea",
      tripType: "Group Travel"
    },
    {
      id: 5,
      quote: "EZ took all the stress out of planning my dream journey. Everything was perfectly organized!",
      author: "David Lee",
      title: "Business Traveler",
      rating: 5,
      location: "Tokyo, Japan",
      tripType: "Business & Leisure"
    },
    {
      id: 6,
      quote: "The AI understood exactly what I wanted - romantic spots, great food, and perfect timing for everything.",
      author: "Emma Wilson",
      title: "Marketing Director",
      rating: 5,
      location: "London, UK",
      tripType: "Honeymoon"
    },
    {
      id: 7,
      quote: "As a solo traveler, safety was my priority. The AI suggested safe areas and even local emergency contacts!",
      author: "Priya Sharma",
      title: "Software Engineer",
      rating: 5,
      location: "Mumbai, India",
      tripType: "Solo Travel"
    },
    {
      id: 8,
      quote: "Traveling with kids is challenging, but the AI planned activities that kept everyone happy. Amazing!",
      author: "Carlos Rodriguez",
      title: "Teacher",
      rating: 5,
      location: "Barcelona, Spain",
      tripType: "Family Travel"
    },
    {
      id: 9,
      quote: "The budget optimization feature is incredible. Stayed within budget without compromising on experiences.",
      author: "Ahmed Hassan",
      title: "Financial Analyst",
      rating: 5,
      location: "Dubai, UAE",
      tripType: "Luxury Travel"
    },
    {
      id: 10,
      quote: "From hiking trails to city tours, the AI perfectly balanced adventure and relaxation in my itinerary.",
      author: "Nina Petrov",
      title: "Photographer",
      rating: 5,
      location: "Moscow, Russia",
      tripType: "Adventure Travel"
    }
  ];

  const totalPages = Math.ceil(allTestimonials.length / testimonialsPerPage);
  const currentTestimonials = allTestimonials.slice(
    currentPage * testimonialsPerPage,
    (currentPage + 1) * testimonialsPerPage
  );

  const renderStars = (Value: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        style={{
          width: '20px',
          height: '20px',
          fill: index < Value ? '#FCD34D' : 'transparent',
          color: '#FCD34D'
        }}
      />
    ));
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom, #F8FAFC, #E2E8F0)' }}>
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
        padding: '6rem 2rem 4rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
          borderRadius: '50%'
        }} />
        <h1 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: '700',
          color: 'white',
          marginBottom: '1.5rem',
          lineHeight: '1.2',
          position: 'relative',
          zIndex: 1
        }}>
          What Our Travelers Say
        </h1>
        <p style={{
          fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
          color: '#CBD5E1',
          maxWidth: '800px',
          margin: '0 auto',
          lineHeight: '1.6',
          position: 'relative',
          zIndex: 1
        }}>
          Real stories from real travelers who transformed their trips with our AI-powered planning
        </p>
      </div>

      {/* Stats Bar */}
      <div style={{
        background: 'white',
        padding: '2rem',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
        marginBottom: '4rem'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          textAlign: 'center'
        }}>
          <div>
            <h3 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#1E293B' }}>4.9/5</h3>
            <p style={{ color: '#64748B' }}>Average Rating</p>
          </div>
          <div>
            <h3 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#1E293B' }}>50K+</h3>
            <p style={{ color: '#64748B' }}>Happy Travelers</p>
          </div>
          <div>
            <h3 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#1E293B' }}>98%</h3>
            <p style={{ color: '#64748B' }}>Would Recommend</p>
          </div>
          <div>
            <h3 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#1E293B' }}>150+</h3>
            <p style={{ color: '#64748B' }}>Countries Visited</p>
          </div>
        </div>
      </div>

      {/* Testimonials Grid */}
      <div style={{
        padding: '0 2rem 4rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {currentTestimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              style={{
                background: 'white',
                borderRadius: '16px',
                padding: '2rem',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                position: 'relative',
                cursor: 'pointer'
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
              {/* Quote Icon */}
              <Quote style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                width: '40px',
                height: '40px',
                color: '#E2E8F0',
                transform: 'rotate(180deg)'
              }} />

              {/* Rating */}
              <div style={{
                display: 'flex',
                gap: '4px',
                marginBottom: '1rem'
              }}>
                {renderStars(testimonial.rating)}
              </div>

              {/* Quote */}
              <p style={{
                fontSize: '1.125rem',
                color: '#334155',
                lineHeight: '1.6',
                marginBottom: '1.5rem',
                fontStyle: 'italic'
              }}>
                "{testimonial.quote}"
              </p>

              {/* Author Info */}
              <div style={{
                borderTop: '1px solid #E2E8F0',
                paddingTop: '1rem'
              }}>
                <h4 style={{
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  color: '#1E293B',
                  marginBottom: '0.25rem'
                }}>
                  {testimonial.author}
                </h4>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#64748B',
                  marginBottom: '0.5rem'
                }}>
                  {testimonial.title}
                </p>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.875rem',
                  color: '#94A3B8'
                }}>
                  <span>{testimonial.location}</span>
                  <span style={{
                    background: '#F1F5F9',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    color: '#64748B'
                  }}>
                    {testimonial.tripType}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '1rem'
          }}>
            <button
              onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
              style={{
                background: currentPage === 0 ? '#E2E8F0' : '#3B82F6',
                color: currentPage === 0 ? '#94A3B8' : 'white',
                border: 'none',
                borderRadius: '8px',
                padding: '0.5rem',
                cursor: currentPage === 0 ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s'
              }}
            >
              <ChevronLeft style={{ width: '24px', height: '24px' }} />
            </button>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index)}
                  style={{
                    width: '40px',
                    height: '40px',
                    border: 'none',
                    borderRadius: '8px',
                    background: currentPage === index ? '#3B82F6' : '#F1F5F9',
                    color: currentPage === index ? 'white' : '#64748B',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
              disabled={currentPage === totalPages - 1}
              style={{
                background: currentPage === totalPages - 1 ? '#E2E8F0' : '#3B82F6',
                color: currentPage === totalPages - 1 ? '#94A3B8' : 'white',
                border: 'none',
                borderRadius: '8px',
                padding: '0.5rem',
                cursor: currentPage === totalPages - 1 ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s'
              }}
            >
              <ChevronRight style={{ width: '24px', height: '24px' }} />
            </button>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div style={{
        background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
        padding: '4rem 2rem',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '2.5rem',
          fontWeight: '600',
          color: 'white',
          marginBottom: '1rem'
        }}>
          Join Thousands of Happy Travelers
        </h2>
        <p style={{
          color: 'rgba(255, 255, 255, 0.9)',
          fontSize: '1.25rem',
          marginBottom: '2rem',
          maxWidth: '600px',
          margin: '0 auto 2rem'
        }}>
          Start planning your perfect trip with AI today
        </p>
        <button
          style={{
            background: 'white',
            color: '#3B82F6',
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
            e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          Start Your Journey
        </button>
      </div>
    </div>
  );
};

export default Testimonials;