import React from "react";
import { ArrowUp } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute min-w-full min-h-full object-cover"
          style={{
            filter: 'brightness(0.3) contrast(0.7)',
          }}
        >
          <source src="https://customer-assets.emergentagent.com/job_kng-enhanced-version/artifacts/fngveun7_Sports%20cafe.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center space-y-8 animate-in fade-in duration-1000">
          {/* Main Heading */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight">
            <span className="text-white drop-shadow-2xl" style={{
              textShadow: '2px 2px 8px rgba(0,0,0,0.9), 0 0 30px rgba(0,0,0,0.7)'
            }}>
              WE SHAPE SPACES
            </span>
          </h1>

          {/* Subheading */}
          <div className="space-y-2">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-[#00d4aa] animate-in slide-in-from-bottom duration-1000 delay-200"
              style={{
                textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
              }}>
              RETAIL FURNITURE SOLUTIONS
            </h2>
            <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#00d4aa] animate-in slide-in-from-bottom duration-1000 delay-300"
              style={{
                textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
              }}>
              BY K&G
            </h3>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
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
