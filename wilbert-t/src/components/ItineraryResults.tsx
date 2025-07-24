import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Users, Star } from "lucide-react";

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

interface ItineraryResultsProps {
  destination: string;
  duration: string;
  itineraries: Itinerary[];
  onSelectItinerary: (itinerary: Itinerary) => void;
  isLoading: boolean;
}

export const ItineraryResults = ({ 
  destination, 
  duration, 
  itineraries, 
  onSelectItinerary, 
  isLoading 
}: ItineraryResultsProps) => {
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-adventure-primary mx-auto mb-4"></div>
            <h2 className="text-2xl font-semibold mb-2">Planning Your Perfect Trip</h2>
            <p className="text-muted-foreground">Our AI is crafting personalized itineraries for {destination}...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Travel Plans for {destination}</h1>
          <p className="text-muted-foreground flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            {duration} • AI-curated itineraries
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {itineraries.map((itinerary) => (
            <Card 
              key={itinerary.id} 
              className="hover:shadow-lg transition-shadow cursor-pointer border border-border"
              onClick={() => onSelectItinerary(itinerary)}
            >
              <CardHeader>
                <CardTitle className="text-lg">{itinerary.title}</CardTitle>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {itinerary.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {itinerary.travelers}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    {itinerary.rating}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{itinerary.description}</p>
                
                <div className="space-y-2 mb-4">
                  <h4 className="text-sm font-semibold">Highlights:</h4>
                  <ul className="text-sm space-y-1">
                    {itinerary.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-adventure-primary">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-adventure-primary">{itinerary.price}</span>
                  <Button size="sm" className="bg-adventure-gradient">
                    Select Plan
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};