import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Search, ArrowRight, Video } from "lucide-react";

const allProjects = [
  {
    id: "dior",
    name: "Dior",
    title: "Dior – Elegance on Time",
    description: "Luxurious spatial concept for temporary brand presence with custom furniture and elegant design.",
    category: "Luxury Retail",
    sector: "retail",
    year: "2024",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/IMG_0987.jpg",
  },
  {
    id: "ugg",
    name: "UGG",
    title: "UGG – Comfort Redefined",
    description: "Modern retail display solutions for premium footwear with integrated seating and natural materials.",
    category: "Fashion Retail",
    sector: "retail",
    year: "2024",
    image: "https://kng-visual.de/wp-content/uploads/2025/04/ugg-1024x669.jpeg",
  },
  {
    id: "gant",
    name: "Gant",
    title: "Gant – Timeless Style",
    description: "Shop-in-shop concept for classic fashion brand with modular display systems.",
    category: "Fashion Retail",
    sector: "retail",
    year: "2024",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/kng-gallery-4-768x675.jpg",
  },
  {
    id: "tilbury",
    name: "Charlotte Tilbury",
    title: "Charlotte Tilbury – Beauty Elevated",
    description: "Elegant display furniture for cosmetics retail with integrated lighting and mirror elements.",
    category: "Beauty Retail",
    sector: "retail",
    year: "2024",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/IMG_0990-768x519.jpg",
  },
  {
    id: "lindt",
    name: "Lindt",
    title: "Lindt – Sweet Experiences",
    description: "Custom displays for premium chocolate presentation with temperature-controlled cases.",
    category: "Food Retail",
    sector: "food",
    year: "2024",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/lindt7-768x428.jpg",
  },
  {
    id: "hugoboss",
    name: "Hugo Boss",
    title: "Hugo Boss – Sophisticated Spaces",
    description: "Premium retail furniture for luxury fashion with clean lines and premium materials.",
    category: "Luxury Fashion",
    sector: "retail",
    year: "2024",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/kng-bildgallery-4-768x670.jpg",
  },
  {
    id: "vfb",
    name: "VfB Stuttgart",
    title: "MHP Arena Renovation",
    description: "Functional and stylish furnishings for player cabins, gastronomy, and broadcasting rooms.",
    category: "Sports & Entertainment",
    sector: "sports",
    year: "2024",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/VFB_MB_ARENA-5-e1744614940948-1024x821.jpg",
  },
  {
    id: "bullseye",
    name: "Bullseye Sports Cafe",
    title: "Bullseye Sports Cafe",
    description: "Modern sports cafe combining contemporary design with vibrant atmosphere and flexible layouts.",
    category: "Food & Beverage",
    sector: "food",
    year: "2024",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80",
    hasVideo: true,
  },
];

const sectors = [
  { id: "all", name: "All Sectors" },
  { id: "retail", name: "Retail" },
  { id: "hotel", name: "Hotel & Hospitality" },
  { id: "commercial", name: "Commercial" },
  { id: "sports", name: "Sports & Entertainment" },
  { id: "food", name: "Food & Beverage" },
  { id: "residential", name: "Residential" },
];

const ProjectsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [activeSector, setActiveSector] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    
    // Check if there's a sector parameter in URL
    const params = new URLSearchParams(location.search);
    const sectorParam = params.get("sector");
    if (sectorParam) {
      setActiveSector(sectorParam);
    }
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location]);

  const filteredProjects = allProjects.filter((project) => {
    const matchesSector = activeSector === "all" || project.sector === activeSector;
    const matchesSearch =
      searchQuery === "" ||
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSector && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header scrolled={scrolled} />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Projects</h1>
            <p className="text-xl text-gray-300 mb-8">
              Discover our portfolio of retail furniture solutions for leading global brands.
              From luxury fashion to sports venues, we create spaces that inspire.
            </p>
            <div className="flex justify-center">
              <Badge className="bg-[#00d4aa] text-white text-lg px-6 py-2">
                {allProjects.length}+ Successful Projects
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            {/* Search */}
            <div className="mb-8">
              <div className="relative max-w-md mx-auto">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  placeholder="Search projects by name or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 py-6 text-lg"
                />
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-3">
              {sectors.map((sector) => (
                <Button
                  key={sector.id}
                  variant={activeSector === sector.id ? "default" : "outline"}
                  onClick={() => setActiveSector(sector.id)}
                  className={`${
                    activeSector === sector.id
                      ? "bg-[#00d4aa] hover:bg-[#00c199] text-white"
                      : "border-gray-300 hover:border-[#00d4aa] hover:text-[#00d4aa]"
                  } transition-all duration-300`}
                >
                  {sector.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            {filteredProjects.length === 0 ? (
              <div className="text-center py-24">
                <p className="text-gray-600 text-xl">No projects found matching your criteria.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredProjects.map((project, index) => (
                  <Card
                    key={project.id}
                    className="bg-white hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden group cursor-pointer"
                    onClick={() => navigate(`/project/${project.id}`)}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex flex-col md:flex-row">
                      {/* Image on the side */}
                      <div className="relative overflow-hidden md:w-96 flex-shrink-0">
                        <img
                          src={project.image}
                          alt={project.name}
                          className="w-full h-64 md:h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <Badge className="absolute top-4 right-4 bg-[#00d4aa] text-white">
                          {project.category}
                        </Badge>
                        {project.hasVideo && (
                          <Badge className="absolute top-4 left-4 bg-red-600 text-white flex items-center gap-1">
                            <Video size={14} />
                            Video
                          </Badge>
                        )}
                      </div>
                      
                      {/* Content on the side */}
                      <CardContent className="p-8 flex-1 flex flex-col justify-center">
                        <div className="space-y-4">
                          <div className="flex justify-between items-start">
                            <h3 className="text-2xl font-bold text-gray-900 group-hover:text-[#00d4aa] transition-colors duration-300">
                              {project.title}
                            </h3>
                            <span className="text-sm text-gray-500 ml-4">{project.year}</span>
                          </div>
                          <p className="text-gray-700 leading-relaxed line-clamp-3">{project.description}</p>
                          <Button className="bg-gray-900 hover:bg-[#00d4aa] text-white mt-4 w-fit">
                            View Project Details
                            <ArrowRight className="ml-2" size={18} />
                          </Button>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Let's create something exceptional together. Contact us to discuss your retail furniture needs.
            </p>
            <Button
              onClick={() => navigate("/#contact")}
              className="bg-[#00d4aa] hover:bg-[#00c199] text-white text-lg px-8 py-6"
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectsPage;
