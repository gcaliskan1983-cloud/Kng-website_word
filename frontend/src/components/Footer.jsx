import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Separator } from "./ui/separator";

const Footer = () => {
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
      }, 300);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <img 
              src="https://kng-visual.de/wp-content/uploads/2025/03/kng-logo-weiss.svg" 
              alt="K&G Visual Merchandising" 
              className="h-12 w-auto cursor-pointer"
              onClick={() => navigate("/")}
            />
            <p className="text-sm text-gray-400 leading-relaxed">
              Creating exceptional retail experiences through innovative furniture solutions and design excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-gray-400 hover:text-[#00d4aa] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="text-gray-400 hover:text-[#00d4aa] transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-gray-400 hover:text-[#00d4aa] transition-colors"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("meeting-cube")}
                  className="text-gray-400 hover:text-[#00d4aa] transition-colors"
                >
                  Meeting Cube
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Shop in Shop</li>
              <li>Window Display</li>
              <li>Pop Up Stores</li>
              <li>Retail Construction</li>
              <li>3D Rendering</li>
              <li>Prototype Production</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <p>
                <a href="mailto:info@kng.com.tr" className="hover:text-[#00d4aa] transition-colors">
                  info@kng.com.tr
                </a>
              </p>
              <p>
                <a href="tel:+902164945545" className="hover:text-[#00d4aa] transition-colors">
                  (+90) 0 216 494 55 45
                </a>
              </p>
              <p className="leading-relaxed">
                Merve Mah, Necip Fazil Cd. No:3/1<br />
                Sancaktepe/Istanbul-Turkey
              </p>
            </div>
          </div>
        </div>

        <Separator className="bg-gray-800 mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} K&G Visual Merchandising. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link to="/privacy-policy" className="hover:text-[#00d4aa] transition-colors">Privacy Policy</Link>
            <Link to="/imprint" className="hover:text-[#00d4aa] transition-colors">Imprint</Link>
            <Link to="/disclaimer" className="hover:text-[#00d4aa] transition-colors">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
