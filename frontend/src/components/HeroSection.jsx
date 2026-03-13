import React from "react";
import { ArrowUp } from "lucide-react";

const HeroSection = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1765009433753-c7462637d21f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODl8MHwxfHNlYXJjaHwzfHxyZXRhaWwlMjBzdG9yZSUyMGludGVyaW9yfGVufDB8fHx8MTc3MzQxNTM5OHww&ixlib=rb-4.1.0&q=85&w=1920')`
        }}
      >
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center space-y-8 animate-in fade-in duration-1000">
          {/* Main Heading */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight">
            <span className="text-white drop-shadow-2xl" style={{
              textShadow: '2px 2px 4px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.5)'
            }}>
              WE SHAPE SPACES
            </span>
          </h1>

          {/* Subheading */}
          <div className="space-y-2">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-[#00d4aa] animate-in slide-in-from-bottom duration-1000 delay-200">
              RETAIL FURNITURE SOLUTIONS
            </h2>
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#00d4aa] animate-in slide-in-from-bottom duration-1000 delay-300">
              BY K&G
            </h3>
          </div>
        </div>
      </div>

      {/* Scroll to top button (appears on bottom right) */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 bg-[#00d4aa] text-white p-3 rounded-full shadow-lg hover:bg-[#00c199] transition-all duration-300 hover:scale-110 z-50"
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </button>
    </section>
  );
};

export default HeroSection;
