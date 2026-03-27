import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import IntroSection from "../components/IntroSection";
import CategoryShowcase from "../components/CategoryShowcase";
import PortfolioSection from "../components/PortfolioSection";
import ServicesSection from "../components/ServicesSection";
import ProductionDetails from "../components/ProductionDetails";
import TechnicalCapabilities from "../components/TechnicalCapabilities";
import VideoShowcase from "../components/VideoShowcase";
import ProjectsGallery from "../components/ProjectsGallery";
import VFBProject from "../components/VFBProject";
import BrandsSection from "../components/BrandsSection";
import MeetingCube from "../components/MeetingCube";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

const HomePage = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header scrolled={scrolled} />
      <HeroSection />
      <IntroSection />
      <CategoryShowcase />
      <PortfolioSection />
      <ServicesSection />
      <ProductionDetails />
      <TechnicalCapabilities />
      <VideoShowcase />
      <ProjectsGallery />
      <VFBProject />
      <BrandsSection />
      <MeetingCube />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default HomePage;
