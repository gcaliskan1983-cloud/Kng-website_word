import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    id: "dior",
    name: "Dior",
    title: "Dior – Elegance on Time.",
    description: "Luxurious spatial concept for temporary brand presence.",
    category: "luxury",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/IMG_0987.jpg",
    details: "Custom furniture and elegant design for Dior's pop-up stores across Europe. Premium materials and sophisticated lighting create an unforgettable luxury experience.",
  },
  {
    id: "ugg",
    name: "UGG",
    title: "UGG – Comfort Redefined.",
    description: "Modern retail display solutions for premium footwear.",
    category: "retail",
    image: "https://kng-visual.de/wp-content/uploads/2025/04/ugg-1024x669.jpeg",
    details: "Innovative display solutions with integrated seating areas and natural materials that showcase UGG's premium footwear collection.",
  },
  {
    id: "gant",
    name: "Gant",
    title: "Gant – Timeless Style.",
    description: "Shop-in-shop concept for classic fashion brand.",
    category: "fashion",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/kng-gallery-4-768x675.jpg",
    details: "Sophisticated shop-in-shop system embodying Gant's American heritage with clean lines and quality materials.",
  },
  {
    id: "tilbury",
    name: "Tilbury",
    title: "Charlotte Tilbury – Beauty Elevated.",
    description: "Elegant display furniture for cosmetics retail.",
    category: "beauty",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/IMG_0990-768x519.jpg",
    details: "Luxurious display units with integrated lighting and mirror elements for Charlotte Tilbury's premium beauty products.",
  },
  {
    id: "lindt",
    name: "Lindt",
    title: "Lindt – Sweet Experiences.",
    description: "Custom displays for premium chocolate presentation.",
    category: "food",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/lindt7-768x428.jpg",
    details: "Elegant display solutions with temperature-controlled cases and LED lighting for Lindt's premium chocolates.",
  },
  {
    id: "hugoboss",
    name: "Hugo Boss",
    title: "Hugo Boss – Sophisticated Spaces.",
    description: "Premium retail furniture for luxury fashion.",
    category: "fashion",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/kng-bildgallery-4-768x670.jpg",
    details: "High-end retail furniture with clean lines and premium materials for Hugo Boss flagship stores.",
  },
];

const categories = ["All", "Dior", "UGG", "VFB", "GANT", "Tilbury", "Lindt"];

const ProjectsGallery = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="references" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-[#00d4aa] text-lg font-semibold mb-2">References</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Our Projects</h2>
          <p className="text-gray-600 mt-4">Click on any project to see more details</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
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

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <Card
              key={project.id}
              className="bg-white hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 overflow-hidden group cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden" onClick={() => setSelectedProject(project)}>
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-semibold text-lg">Click to View</span>
                </div>
              </div>
              <CardContent className="p-6 space-y-2">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#00d4aa] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-700 text-sm">{project.description}</p>
                <Button
                  variant="link"
                  className="text-[#00d4aa] p-0 h-auto"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/project/${project.id}`);
                  }}
                >
                  View Full Project
                  <ArrowRight className="ml-1" size={16} />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            onClick={() => navigate("/references")}
            className="bg-[#00d4aa] hover:bg-[#00c199] text-white text-lg px-8 py-6"
          >
            View All References
            <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </div>

      {/* Quick View Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-3xl">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedProject.title}</DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="w-full h-96 object-cover rounded-lg"
                />
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Project Overview</h4>
                  <p className="text-gray-700 leading-relaxed">{selectedProject.details}</p>
                </div>
                <div className="flex gap-4">
                  <Button
                    onClick={() => {
                      setSelectedProject(null);
                      navigate(`/project/${selectedProject.id}`);
                    }}
                    className="flex-1 bg-[#00d4aa] hover:bg-[#00c199] text-white"
                  >
                    View Full Project Details
                    <ArrowRight className="ml-2" size={18} />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setSelectedProject(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ProjectsGallery;
