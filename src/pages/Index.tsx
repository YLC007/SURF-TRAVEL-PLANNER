import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { AuthModal } from "@/components/AuthModal";
import { ItineraryResults } from "@/components/ItineraryResults";
import { ChatInterface } from "@/components/ChatInterface";
import { useToast } from "@/hooks/use-toast";

type AppView = "hero" | "results" | "chat";

interface User {
  email: string;
  name: string;
}

interface Itinerary {
  id: string;
  title: string;
  duration: string;
  highlights: string[];
  rating: number;
  travelers: string;
  price: string;
  description: string;
}

const Index = () => {
  const [currentView, setCurrentView] = useState<AppView>("hero");
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<"login" | "register">("login");
  const [user, setUser] = useState<User | null>(null);
  const [searchParams, setSearchParams] = useState({ destination: "", duration: "" });
  const [itineraries, setItineraries] = useState<Itinerary[]>([]);
  const [selectedItinerary, setSelectedItinerary] = useState<Itinerary | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleLogin = () => {
    setAuthModalTab("login");
    setIsAuthModalOpen(true);
  };

  const handleRegister = () => {
    setAuthModalTab("register");
    setIsAuthModalOpen(true);
  };

  const handleAuthLogin = (email: string, password: string) => {
    // Simple mock authentication
    setUser({ email, name: email.split("@")[0] });
    toast({
      title: "Welcome back!",
      description: "You're now logged in and can start planning your adventure.",
    });
  };

  const handleAuthRegister = (email: string, password: string, name: string) => {
    // Simple mock registration
    setUser({ email, name });
    toast({
      title: "Account created!",
      description: "Welcome to AI Travel Planner. Start exploring amazing destinations!",
    });
  };

  const generateMockItineraries = (destination: string, duration: string): Itinerary[] => {
    return [
      {
        id: "1",
        title: `Classic ${destination} Experience`,
        duration: duration,
        highlights: [
          "Visit iconic landmarks and museums",
          "Traditional local cuisine tour",
          "Cultural heritage sites",
          "Local markets and shopping districts"
        ],
        rating: 4.8,
        travelers: "Perfect for families",
        price: "$1,200 - $1,800",
        description: `A well-rounded introduction to ${destination} covering all the must-see attractions with comfortable accommodations and authentic dining experiences.`
      },
      {
        id: "2",
        title: `Adventure ${destination} Journey`,
        duration: duration,
        highlights: [
          "Outdoor activities and hiking",
          "Adventure sports and excursions",
          "Nature reserves and wildlife",
          "Off-the-beaten-path experiences"
        ],
        rating: 4.9,
        travelers: "Ideal for couples",
        price: "$1,500 - $2,200",
        description: `An action-packed adventure focusing on outdoor activities, nature exploration, and thrilling experiences in ${destination}.`
      },
      {
        id: "3",
        title: `Luxury ${destination} Retreat`,
        duration: duration,
        highlights: [
          "5-star accommodations",
          "Fine dining restaurants",
          "Spa and wellness experiences",
          "Private guided tours"
        ],
        rating: 4.7,
        travelers: "Solo travelers welcome",
        price: "$2,500 - $3,500",
        description: `Indulge in the finest ${destination} has to offer with luxury accommodations, exclusive experiences, and personalized service.`
      }
    ];
  };

  const handleSearch = async (destination: string, duration: string) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to access AI trip planning features.",
        variant: "destructive",
      });
      return;
    }

    setSearchParams({ destination, duration });
    setIsLoading(true);
    setCurrentView("results");

    // Simulate AI processing
    setTimeout(() => {
      const mockItineraries = generateMockItineraries(destination, duration);
      setItineraries(mockItineraries);
      setIsLoading(false);
      
      toast({
        title: "Trip plans ready!",
        description: `Found ${mockItineraries.length} personalized itineraries for ${destination}.`,
      });
    }, 2000);
  };

  const handleSelectItinerary = (itinerary: Itinerary) => {
    setSelectedItinerary(itinerary);
    setCurrentView("chat");
    toast({
      title: "Itinerary selected!",
      description: "Start chatting with AI to customize your perfect trip.",
    });
  };

  const handleBackToResults = () => {
    setCurrentView("results");
    setSelectedItinerary(null);
  };

  const handleBackToHero = () => {
    setCurrentView("hero");
    setItineraries([]);
    setSelectedItinerary(null);
    setSearchParams({ destination: "", duration: "" });
  };

  return (
    <>
      {currentView === "hero" && (
        <HeroSection
          onLogin={handleLogin}
          onRegister={handleRegister}
          onSearch={handleSearch}
          isAuthenticated={!!user}
        />
      )}

      {currentView === "results" && (
        <ItineraryResults
          destination={searchParams.destination}
          duration={searchParams.duration}
          itineraries={itineraries}
          onSelectItinerary={handleSelectItinerary}
          isLoading={isLoading}
        />
      )}

      {currentView === "chat" && selectedItinerary && (
        <ChatInterface
          itinerary={selectedItinerary}
          destination={searchParams.destination}
          onBack={handleBackToResults}
        />
      )}

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleAuthLogin}
        onRegister={handleAuthRegister}
        defaultTab={authModalTab}
      />
    </>
  );
};

export default Index;
