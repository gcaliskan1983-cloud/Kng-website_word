import React, { useState } from "react";
import { Menu, X, Linkedin } from "lucide-react";
import { Button } from "./ui/button";

const Header = ({ scrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-sm shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-gray-900">
              <span className="text-[#00d4aa]">K&G</span>
              <div className="text-[10px] font-normal tracking-wider">VISUAL MERCHANDISING</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("about")}
              className="text-gray-700 hover:text-[#00d4aa] transition-colors duration-200 font-medium"
            >
              ABOUT US
            </button>
            <button
              onClick={() => scrollToSection("references")}
              className="text-gray-700 hover:text-[#00d4aa] transition-colors duration-200 font-medium"
            >
              REFERENCES
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-gray-700 hover:text-[#00d4aa] transition-colors duration-200 font-medium"
            >
              CONTACT
            </button>
          </nav>

          {/* Social & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-[#00d4aa] transition-colors duration-200"
            >
              <Linkedin size={20} />
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700 hover:text-[#00d4aa] transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4 animate-in slide-in-from-top">
            <button
              onClick={() => scrollToSection("about")}
              className="block w-full text-left text-gray-700 hover:text-[#00d4aa] transition-colors duration-200 font-medium py-2"
            >
              ABOUT US
            </button>
            <button
              onClick={() => scrollToSection("references")}
              className="block w-full text-left text-gray-700 hover:text-[#00d4aa] transition-colors duration-200 font-medium py-2"
            >
              REFERENCES
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left text-gray-700 hover:text-[#00d4aa] transition-colors duration-200 font-medium py-2"
            >
              CONTACT
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
