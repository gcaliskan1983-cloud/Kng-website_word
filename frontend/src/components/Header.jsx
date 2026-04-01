import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X, Linkedin } from "lucide-react";
import { Button } from "./ui/button";

const Header = ({ scrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (id) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setMobileMenuOpen(false);
  };

  const navigateToProjects = () => {
    navigate("/projects");
    setMobileMenuOpen(false);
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
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate("/")}>
            <img 
              src="https://kng-visual.de/wp-content/uploads/2025/03/kng-logo-sw.svg" 
              alt="K&G Visual Merchandising" 
              className="h-12 w-auto"
            />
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
              onClick={navigateToProjects}
              className="text-gray-700 hover:text-[#00d4aa] transition-colors duration-200 font-medium"
            >
              PROJECTS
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
              href="https://www.linkedin.com/company/72168484/admin/dashboard/"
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
              onClick={navigateToProjects}
              className="block w-full text-left text-gray-700 hover:text-[#00d4aa] transition-colors duration-200 font-medium py-2"
            >
              PROJECTS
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
