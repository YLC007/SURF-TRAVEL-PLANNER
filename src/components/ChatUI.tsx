// components/ChatUI.tsx
import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Send, Bot, User, MapPin, Calendar, DollarSign } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  tripData?: unknown; // Optional trip data for context-aware responses
}

const ChatUI = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedTrip] = useState(location.state?.selectedTrip || null);

  useEffect(() => {
    // Initialize chat with trip context if coming from search results
    if (selectedTrip && location.state?.initialMessage) {
      const welcomeMessage: Message = {
        id: 1,
        text: `I see you're interested in the "${selectedTrip.title}"! This ${selectedTrip.duration} trip to ${selectedTrip.destination} includes amazing experiences like ${selectedTrip.highlights.join(', ')}. The package is priced at ${selectedTrip.price} per person. What would you like to know more about?`,
        sender: 'ai',
        timestamp: new Date(),
        tripData: selectedTrip
      };
      setMessages([welcomeMessage]);
    } else {
      // General welcome message
      const welcomeMessage: Message = {
        id: 1,
        text: "Hello! I'm your AI travel assistant. I can help you plan your perfect trip, answer questions about destinations, or modify existing itineraries. What would you like to explore today?",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }
  }, [selectedTrip, location.state]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const simulateAIResponse = (userMessage: string) => {
    setIsTyping(true);
    
    setTimeout(() => {
      let aiResponse = '';
      
      // Context-aware responses based on selected trip and user input
      if (selectedTrip) {
        if (userMessage.toLowerCase().includes('price') || userMessage.toLowerCase().includes('cost')) {
          aiResponse = `The "${selectedTrip.title}" is priced at ${selectedTrip.price} per person for ${selectedTrip.duration}. This includes:\n\n• All accommodations\n• Daily breakfast\n• Guided tours to all major attractions\n• Transportation between destinations\n• 24/7 support\n\nWould you like me to break down the daily costs or explain what's not included?`;
        } else if (userMessage.toLowerCase().includes('customize') || userMessage.toLowerCase().includes('change')) {
          aiResponse = `I'd be happy to customize this trip for you! Here are some options:\n\n1. **Duration**: Currently ${selectedTrip.duration}, we can extend or shorten it\n2. **Activities**: Add or remove specific experiences\n3. **Accommodation**: Upgrade or downgrade hotels\n4. **Group size**: Adjust for your party size\n\nWhat aspect would you like to modify?`;
        } else if (userMessage.toLowerCase().includes('itinerary') || userMessage.toLowerCase().includes('schedule')) {
          aiResponse = `Here's a sample day-by-day itinerary for the ${selectedTrip.title}:\n\n**Day 1**: Arrival & Welcome\n- Airport pickup\n- Check-in to hotel\n- Welcome dinner\n\n**Day 2-3**: Main attractions\n- ${selectedTrip.highlights[0]}\n- ${selectedTrip.highlights[1]}\n\n**Day 4-5**: Adventure activities\n- ${selectedTrip.highlights[2] || 'Local experiences'}\n\nWould you like the complete detailed itinerary?`;
        } else {
          aiResponse = `Based on your interest in "${selectedTrip.title}", I can help you with:\n\n• Detailed daily itinerary\n• Packing suggestions\n• Best time to visit\n• Local customs and tips\n• Restaurant recommendations\n• Optional add-on activities\n\nWhat information would be most helpful for you?`;
        }
      } else {
        // General responses when no trip is selected
        if (userMessage.toLowerCase().includes('hello') || userMessage.toLowerCase().includes('hi')) {
          aiResponse = "Hello! I'm here to help plan your perfect trip. You can ask me about destinations, create custom itineraries, or get travel tips. Where would you like to go?";
        } else if (userMessage.toLowerCase().includes('beach')) {
          aiResponse = "I can recommend amazing beach destinations! Some popular options include:\n\n• Bali, Indonesia - Perfect for surfing and sunset views\n• Maldives - Luxury overwater bungalows\n• Thailand - Beautiful islands and vibrant culture\n• Philippines - Hidden beaches and island hopping\n\nWhat's your ideal beach vacation like?";
        } else {
          aiResponse = `I understand you're interested in "${userMessage}". Let me help you explore travel options! Could you tell me:\n\n• Your preferred destination or region?\n• Travel dates or duration?\n• Budget range?\n• Type of experience you're looking for?\n\nThis will help me provide personalized recommendations!`;
        }
      }

      const newMessage: Message = {
        id: messages.length + 2,
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, newMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    
    simulateAIResponse(input);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleViewItinerary = () => {
    navigate('/itinerary', { 
      state: { 
        trip: selectedTrip,
        messages: messages,
        customizations: [] // Add any customizations made during chat
      } 
    });
  };

  return (
    <div style={{ 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      background: 'linear-gradient(to bottom, #F8FAFC, #E2E8F0)'
    }}>
      {/* Header */}
      <div style={{
        background: 'white',
        padding: '1rem 2rem',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Bot style={{ width: '24px', height: '24px', color: 'white' }} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#1E293B' }}>
              AI Travel Assistant
            </h2>
            {selectedTrip && (
              <p style={{ fontSize: '0.875rem', color: '#64748B' }}>
                Discussing: {selectedTrip.title}
              </p>
            )}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {selectedTrip && (
            <button
              onClick={handleViewItinerary}
              style={{
                background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
                color: 'white',
                padding: '0.5rem 1.5rem',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              View Full Itinerary
            </button>
          )}
          <button
            onClick={() => navigate('/dashboard')}
            style={{
              background: '#F1F5F9',
              color: '#64748B',
              padding: '0.5rem 1.5rem',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Back to Dashboard
          </button>
        </div>
      </div>

      {/* Selected Trip Info */}
      {selectedTrip && (
        <div style={{
          background: 'white',
          margin: '1rem 2rem 0',
          padding: '1rem',
          borderRadius: '12px',
          border: '1px solid #E2E8F0',
          display: 'flex',
          gap: '2rem',
          alignItems: 'center'
        }}>
          <img 
            src={selectedTrip.image} 
            alt={selectedTrip.title}
            style={{
              width: '120px',
              height: '80px',
              objectFit: 'cover',
              borderRadius: '8px'
            }}
          />
          <div style={{ flex: 1 }}>
            <h3 style={{ fontWeight: '600', color: '#1E293B', marginBottom: '0.5rem' }}>
              {selectedTrip.title}
            </h3>
            <div style={{ display: 'flex', gap: '2rem', fontSize: '0.875rem', color: '#64748B' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <MapPin style={{ width: '14px', height: '14px' }} />
                {selectedTrip.destination}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Calendar style={{ width: '14px', height: '14px' }} />
                {selectedTrip.duration}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <DollarSign style={{ width: '14px', height: '14px' }} />
                {selectedTrip.price}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Messages Area */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        {messages.map((message) => (
          <div
            key={message.id}
            style={{
              display: 'flex',
              justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
              marginBottom: '1rem'
            }}
          >
            <div style={{
              display: 'flex',
              gap: '0.75rem',
              maxWidth: '70%',
              flexDirection: message.sender === 'user' ? 'row-reverse' : 'row'
            }}>
              {/* Avatar */}
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: message.sender === 'user' ? '#E2E8F0' : 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                {message.sender === 'user' ? 
                  <User style={{ width: '20px', height: '20px', color: '#64748B' }} /> :
                  <Bot style={{ width: '20px', height: '20px', color: 'white' }} />
                }
              </div>
              
              {/* Message Bubble */}
              <div style={{
                background: message.sender === 'user' ? '#3B82F6' : 'white',
                color: message.sender === 'user' ? 'white' : '#1E293B',
                padding: '1rem 1.25rem',
                borderRadius: '16px',
                borderBottomRightRadius: message.sender === 'user' ? '4px' : '16px',
                borderBottomLeftRadius: message.sender === 'user' ? '16px' : '4px',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.08)',
                whiteSpace: 'pre-line'
              }}>
                {message.text}
                <div style={{
                  fontSize: '0.75rem',
                  marginTop: '0.5rem',
                  opacity: 0.7
                }}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div style={{
            display: 'flex',
            gap: '0.75rem',
            alignItems: 'center'
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Bot style={{ width: '20px', height: '20px', color: 'white' }} />
            </div>
            <div style={{
              background: 'white',
              padding: '1rem 1.25rem',
              borderRadius: '16px',
              borderBottomLeftRadius: '4px',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.08)'
            }}>
              <div style={{ display: 'flex', gap: '0.25rem' }}>
                <span style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#64748B',
                  animation: 'bounce 1.4s infinite ease-in-out both'
                }}></span>
                <span style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#64748B',
                  animation: 'bounce 1.4s infinite ease-in-out both',
                  animationDelay: '-0.32s'
                }}></span>
                <span style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#64748B',
                  animation: 'bounce 1.4s infinite ease-in-out both',
                  animationDelay: '-0.16s'
                }}></span>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div style={{
        background: 'white',
        padding: '1.5rem 2rem',
        borderTop: '1px solid #E2E8F0',
        display: 'flex',
        gap: '1rem',
        alignItems: 'flex-end'
      }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask me anything about your trip..."
          style={{
            flex: 1,
            padding: '0.75rem 1rem',
            border: '1px solid #E2E8F0',
            borderRadius: '12px',
            resize: 'none',
            outline: 'none',
            fontSize: '1rem',
            minHeight: '50px',
            maxHeight: '120px',
            fontFamily: 'inherit'
          }}
          rows={1}
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isTyping}
          style={{
            background: input.trim() && !isTyping ? 
              'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)' : '#E2E8F0',
            color: input.trim() && !isTyping ? 'white' : '#94A3B8',
            padding: '0.75rem',
            borderRadius: '12px',
            border: 'none',
            cursor: input.trim() && !isTyping ? 'pointer' : 'not-allowed',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.3s'
          }}
        >
          <Send style={{ width: '20px', height: '20px' }} />
        </button>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0);
          }
          40% {
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default ChatUI;