import { AuthButtons } from "./AuthButtons";
import { SearchForm } from "./SearchForm";
import heroBackground from "@/assets/hero-background.jpg";

interface HeroSectionProps {
  onLogin: () => void;
  onRegister: () => void;
  onSearch: (destination: string, duration: string) => void;
  isAuthenticated: boolean;
}

export const HeroSection = ({ onLogin, onRegister, onSearch, isAuthenticated }: HeroSectionProps) => {
  return (
    <div 
      className="min-h-screen flex flex-col relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroBackground})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Navigation */}
      <nav className="relative z-10 flex justify-between items-center p-6">
        <div className="flex gap-8">
          <a href="#about" className="text-white hover:text-gray-300 transition-colors">
            About Us
          </a>
          <a href="#testimonials" className="text-white hover:text-gray-300 transition-colors">
            Testimonials
          </a>
        </div>
        <AuthButtons onLogin={onLogin} onRegister={onRegister} />
      </nav>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="max-w-4xl mx-auto mb-12">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Discover Your Perfect Adventure
          </h1>
          <h2 className="text-2xl md:text-3xl lg:text-4xl text-white mb-8 font-light">
            with AI-Powered Trip Planning
          </h2>
        </div>

        <SearchForm onSearch={onSearch} isAuthenticated={isAuthenticated} />
      </div>

      {/* Testimonials section */}
      <div className="relative z-10 px-6 pb-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-glass-bg backdrop-blur-sm border border-glass-border rounded-lg p-6">
            <div className="flex items-start gap-4">
              <div className="text-4xl font-bold text-adventure-primary">01</div>
              <div>
                <blockquote className="text-white text-lg mb-2">
                  "I've used a lot of trip agencies, but this AI planner is the best one!"
                </blockquote>
                <cite className="text-gray-300">
                  Jay Gutinjay, CEO of Wanjay Music
                </cite>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-6">
            <p className="text-white text-sm mb-2">200+ family & company trust us</p>
            <div className="flex justify-center gap-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <div 
                  key={i} 
                  className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-white' : 'bg-white/30'}`} 
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Location indicator */}
      <div className="absolute bottom-6 right-6 z-10">
        <div className="bg-glass-bg backdrop-blur-sm border border-glass-border rounded-lg px-3 py-2">
          <span className="text-white text-sm">📍 East Java, Indonesia</span>
        </div>
      </div>
    </div>
  );
};