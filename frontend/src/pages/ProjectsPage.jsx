import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Search, ArrowRight, Video } from "lucide-react";
import { allProjectsData } from "../data/projectsData";

const ProjectsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [activeSector, setActiveSector] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Get all projects from all sectors
  const allProjects = [
    ...allProjectsData.retail,
    ...allProjectsData.fashion,
    ...allProjectsData.commercial,
    ...allProjectsData.hotel,
    ...allProjectsData.sports,
    ...allProjectsData.fb,
  ];

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Check URL params for category filter
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const category = params.get("category");
    if (category) {
      setActiveSector(category);
    }
  }, [location]);

  // Sector buttons
  const sectors = [
    { id: "all", label: "All Projects", count: allProjects.length },
    { id: "retail", label: "Retail", count: allProjectsData.retail.length },
    { id: "fashion", label: "Fashion", count: allProjectsData.fashion.length },
    { id: "hotel", label: "Hotel", count: allProjectsData.hotel.length },
    { id: "commercial", label: "Commercial", count: allProjectsData.commercial.length },
    { id: "sports", label: "Sports", count: allProjectsData.sports.length },
    { id: "fb", label: "F&B", count: allProjectsData.fb.length },
  ];

  // Filter projects based on sector and search
  const filteredProjects = allProjects.filter((project) => {
    const matchesSector = activeSector === "all" || project.sector === activeSector;
    const matchesSearch =
      searchQuery === "" ||
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSector && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header scrolled={scrolled} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Projects</h1>
            <p className="text-xl text-gray-300 mb-8">
              Discover our portfolio of retail furniture solutions for leading global brands.
              From luxury fashion to sports venues, we create spaces that inspire.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  type="text"
                  placeholder="Search projects by name, location, or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-6 text-lg bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:bg-white/20"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-white border-b sticky top-20 z-40">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3">
            {sectors.map((sector) => (
              <Button
                key={sector.id}
                onClick={() => setActiveSector(sector.id)}
                variant={activeSector === sector.id ? "default" : "outline"}
                className={`${
                  activeSector === sector.id
                    ? "bg-[#00d4aa] hover:bg-[#00c199] text-white"
                    : "border-gray-300 hover:border-[#00d4aa] hover:text-[#00d4aa]"
                } transition-all duration-300`}
              >
                {sector.label}
                <Badge className="ml-2 bg-white/20">{sector.count}</Badge>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="mb-8 flex justify-between items-center">
            <p className="text-gray-600">
              Showing <span className="font-bold text-gray-900">{filteredProjects.length}</span> project
              {filteredProjects.length !== 1 ? "s" : ""}
              {searchQuery && ` for "${searchQuery}"`}
            </p>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No projects found matching your criteria.</p>
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setActiveSector("all");
                }}
                className="mt-4 bg-[#00d4aa] hover:bg-[#00c199]"
              >
                Clear Filters
              </Button>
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
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>📍 {project.location}</span>
                        </div>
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
      </section>

      <Footer />
    </div>
  );
};

export default ProjectsPage;
