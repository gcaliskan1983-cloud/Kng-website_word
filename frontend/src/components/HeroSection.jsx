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
    <section className="relative min-h-screen flex items-center justify-center bg-[#e8e8e8] overflow-hidden">
      {/* Background subtle pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center space-y-8 animate-in fade-in duration-1000">
          {/* Main Heading */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-300 [-webkit-text-stroke:2px_#333]">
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
