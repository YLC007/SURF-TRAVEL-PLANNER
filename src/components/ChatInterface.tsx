import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Send, ArrowLeft, MapPin, Clock, Calendar } from "lucide-react";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatInterfaceProps {
  itinerary: {
    id: string;
    title: string;
    duration: string;
    highlights: string[];
    rating: number;
    travelers: string;
    price: string;
    description: string;
  };
  destination: string;
  onBack: () => void;
}

export const ChatInterface = ({ itinerary, destination, onBack }: ChatInterfaceProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: `Great choice! I've prepared a detailed ${itinerary.duration} itinerary for ${destination}. Feel free to ask me anything about the destinations, modify the plan, or get recommendations for activities, restaurants, or accommodations.`,
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateAIResponse(inputValue, destination, itinerary),
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const generateAIResponse = (question: string, dest: string, plan: any): string => {
    const lowerQuestion = question.toLowerCase();
    
    if (lowerQuestion.includes("restaurant") || lowerQuestion.includes("food")) {
      return `For ${dest}, I recommend trying local specialties! Here are some great dining options that fit your itinerary: authentic local restaurants near your planned attractions, popular food markets for breakfast, and upscale dining for special evenings. Would you like specific restaurant names and reservations tips?`;
    }
    
    if (lowerQuestion.includes("budget") || lowerQuestion.includes("cost")) {
      return `Based on your ${plan.duration} trip to ${dest}, here's a detailed budget breakdown: accommodation (40%), food & dining (25%), activities & attractions (20%), transportation (10%), and miscellaneous (5%). The estimated ${plan.price} includes most major expenses. Would you like me to adjust the budget for specific categories?`;
    }
    
    if (lowerQuestion.includes("weather") || lowerQuestion.includes("pack")) {
      return `For ${dest} during your travel period, I recommend packing layers for varying temperatures. Check the seasonal weather patterns and pack accordingly. Don't forget comfortable walking shoes for sightseeing! Would you like a detailed packing checklist?`;
    }
    
    if (lowerQuestion.includes("change") || lowerQuestion.includes("modify")) {
      return `Absolutely! I can help you customize this itinerary. What specific changes would you like to make? We can adjust the pace, swap activities, add more cultural experiences, or focus on specific interests like adventure, relaxation, or local experiences.`;
    }
    
    return `That's a great question about your ${dest} trip! Based on your ${plan.duration} itinerary, I can provide detailed information about any aspect of your journey. Feel free to ask about specific attractions, local tips, transportation, or any modifications you'd like to make to the plan.`;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border p-4">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Results
          </Button>
          <div className="flex-1">
            <h1 className="text-xl font-semibold">{itinerary.title}</h1>
            <p className="text-sm text-muted-foreground flex items-center gap-4">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {destination}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {itinerary.duration}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {itinerary.travelers}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 h-[calc(100vh-120px)] flex flex-col">
        {/* Itinerary Summary */}
        <Card className="mb-4">
          <CardHeader>
            <CardTitle className="text-lg">Your Itinerary Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">{itinerary.description}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2">Highlights:</h4>
                <ul className="text-sm space-y-1">
                  {itinerary.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-adventure-primary">•</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Trip Details:</h4>
                <div className="text-sm space-y-1">
                  <p><strong>Duration:</strong> {itinerary.duration}</p>
                  <p><strong>Travelers:</strong> {itinerary.travelers}</p>
                  <p><strong>Estimated Cost:</strong> {itinerary.price}</p>
                  <p><strong>Rating:</strong> ⭐ {itinerary.rating}/5</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                  message.isUser
                    ? "bg-adventure-primary text-white"
                    : "bg-muted text-foreground"
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p className="text-xs opacity-70 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input */}
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask me anything about your trip or request modifications..."
            className="flex-1"
          />
          <Button type="submit" className="bg-adventure-gradient">
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  );
};