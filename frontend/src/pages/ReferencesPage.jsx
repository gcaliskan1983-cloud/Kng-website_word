import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Search, ArrowRight } from "lucide-react";

const allProjects = [
  {
    id: "dior",
    name: "Dior",
    title: "Dior – Elegance on Time",
    description: "Luxurious spatial concept for temporary brand presence with custom furniture and elegant design.",
    category: "Luxury Retail",
    year: "2024",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/IMG_0987.jpg",
  },
  {
    id: "ugg",
    name: "UGG",
    title: "UGG – Comfort Redefined",
    description: "Modern retail display solutions for premium footwear with integrated seating and natural materials.",
    category: "Fashion Retail",
    year: "2024",
    image: "https://kng-visual.de/wp-content/uploads/2025/04/ugg-1024x669.jpeg",
  },
  {
    id: "gant",
    name: "Gant",
    title: "Gant – Timeless Style",
    description: "Shop-in-shop concept for classic fashion brand with modular display systems.",
    category: "Fashion Retail",
    year: "2024",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/kng-gallery-4-768x675.jpg",
  },
  {
    id: "tilbury",
    name: "Charlotte Tilbury",
    title: "Charlotte Tilbury – Beauty Elevated",
    description: "Elegant display furniture for cosmetics retail with integrated lighting and mirror elements.",
    category: "Beauty Retail",
    year: "2024",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/IMG_0990-768x519.jpg",
  },
  {
    id: "lindt",
    name: "Lindt",
    title: "Lindt – Sweet Experiences",
    description: "Custom displays for premium chocolate presentation with temperature-controlled cases.",
    category: "Food Retail",
    year: "2024",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/lindt7-768x428.jpg",
  },
  {
    id: "hugoboss",
    name: "Hugo Boss",
    title: "Hugo Boss – Sophisticated Spaces",
    description: "Premium retail furniture for luxury fashion with clean lines and premium materials.",
    category: "Luxury Fashion",
    year: "2024",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/kng-bildgallery-4-768x670.jpg",
  },
  {
    id: "vfb",
    name: "VfB Stuttgart",
    title: "MHP Arena Renovation",
    description: "Functional and stylish furnishings for player cabins, gastronomy, and broadcasting rooms.",
    category: "Sports & Entertainment",
    year: "2024",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/VFB_MB_ARENA-5-e1744614940948-1024x821.jpg",
  },
];

const categories = ["All", "Luxury Retail", "Fashion Retail", "Beauty Retail", "Food Retail", "Luxury Fashion", "Sports & Entertainment"];

const ReferencesPage = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredProjects = allProjects.filter((project) => {
    const matchesCategory = activeFilter === "All" || project.category === activeFilter;
    const matchesSearch =
      searchQuery === "" ||
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header scrolled={scrolled} />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our References</h1>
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
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeFilter === category ? "default" : "outline"}
                  onClick={() => setActiveFilter(category)}
                  className={`${
                    activeFilter === category
                      ? "bg-[#00d4aa] hover:bg-[#00c199] text-white"
                      : "border-gray-300 hover:border-[#00d4aa] hover:text-[#00d4aa]"
                  } transition-all duration-300`}
                >
                  {category}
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
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((project, index) => (
                  <Card
                    key={project.id}
                    className="bg-white hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 overflow-hidden group cursor-pointer"
                    onClick={() => navigate(`/project/${project.id}`)}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <Button className="bg-white text-gray-900 hover:bg-gray-100">
                          View Project
                          <ArrowRight className="ml-2" size={18} />
                        </Button>
                      </div>
                      <Badge className="absolute top-4 right-4 bg-[#00d4aa] text-white">
                        {project.category}
                      </Badge>
                    </div>
                    <CardContent className="p-6 space-y-3">
                      <div className="flex justify-between items-start">
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#00d4aa] transition-colors duration-300">
                          {project.title}
                        </h3>
                        <span className="text-sm text-gray-500">{project.year}</span>
                      </div>
                      <p className="text-gray-700 text-sm leading-relaxed">{project.description}</p>
                    </CardContent>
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

export default ReferencesPage;
