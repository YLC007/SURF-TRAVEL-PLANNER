import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Array of testimonials to be displayed randomly
const testimonials = [
  "I've used a lot of trip websites, but SmartTrip is the best one!",
  "Planning my vacation was never this easy. Highly recommended!",
  "The AI suggestions were spot on! Found hidden gems I would have missed.",
  "A game-changer for anyone who loves to travel.",
  "SmartTrip took all the stress out of planning my dream journey."
];

const SplashScreen = () => {
  const navigate = useNavigate();
  const [testimonial, setTestimonial] = useState('');

  // Select a random testimonial on mount
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * testimonials.length);
    setTestimonial(testimonials[randomIndex]);
  }, []);

  return (
    <div className="relative h-screen w-screen flex flex-col items-center overflow-hidden bg-black text-white">
      {/* Background Video */}
      <video
        id="bgVideo"
        className="absolute top-0 left-0 w-full h-full object-cover opacity-90"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/Splash3.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-80" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center w-full h-full">
        {/* Top Section */}
        <div className="flex-grow flex flex-col justify-center items-center text-center px-4">
          <h1 className="font-serif text-[78px] font-bold mb-8">
            Embark on your dream journey with SmartTrip
          </h1>
          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-6">
            <button
              className="bg-transparent border-2 border-white text-white font-semibold px-10 py-3 rounded-xl hover:bg-white hover:text-black transition-colors duration-300"
              onClick={() => navigate('/login')}
            >
              Login
            </button>
            <button
              className="bg-white text-black font-semibold border-2 border-white px-10 py-3 rounded-xl hover:bg-transparent hover:text-white transition-colors duration-300"
              onClick={() => navigate('/register')}
            >
              Register
            </button>
          </div>
        </div>
      </div>

      {/*  Bottom Left Testimonial - FIXED */}
      <div className="absolute bottom-0 left-0 z-10 p-6 max-w-xl w-full md:w-[500px]">
        <p className="text-lg md:text-2xl italic text-gray-200 break-words leading-relaxed">
          "{testimonial}"
        </p>
      </div>
    </div>
  );
};

export default SplashScreen;