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
import { allProjectsData } from "../data/projectsData";

// Use actual projects from projectsData
const projects = [
  {
    id: "dior",
    name: "Dior",
    title: "Dior – Luxury Beauty Pop-Up",
    description: "Elegant retail experience with curved wooden design.",
    category: "fashion",
    image: allProjectsData.fashion.find(p => p.id === "dior")?.image || "",
    details: "Custom furniture and elegant design for Dior's beauty pop-ups. Premium materials and sophisticated lighting create an unforgettable luxury experience.",
  },
  {
    id: "ugg",
    name: "UGG",
    title: "UGG – Urban Pop-Up Experience",
    description: "Bold retail installation with vibrant colors.",
    category: "retail",
    image: allProjectsData.retail.find(p => p.id === "ugg")?.image || "",
    details: "Innovative pop-up installation with neon colors and modular display systems that showcase UGG's contemporary style.",
  },
  {
    id: "sensai",
    name: "Sensai",
    title: "Sensai – Luxury Beauty Sanctuary",
    description: "Premium displays for Japanese cosmetics.",
    category: "beauty",
    image: allProjectsData.retail.find(p => p.id === "sensai")?.image || "",
    details: "Refined retail displays with 'LIFT INTO BEAUTY' branding and illuminated white counters for Sensai's premium skincare.",
  },
  {
    id: "lindt",
    name: "Lindt",
    title: "Lindt – Premium Chocolate Excellence",
    description: "Luxury retail displays for Swiss chocolate.",
    category: "food",
    image: allProjectsData.fb.find(p => p.id === "lindt")?.image || "",
    details: "Premium retail displays with gold accents and multi-tiered presentation for Lindt's chocolate collections.",
  },
  {
    id: "hugoboss",
    name: "Hugo Boss",
    title: "Hugo Boss – Sophisticated Retail",
    description: "Premium window displays and installations.",
    category: "fashion",
    image: allProjectsData.fashion.find(p => p.id === "hugoboss")?.image || "",
    details: "Striking window displays and fragrance installations with bold geometric branding for Hugo Boss.",
  },
  {
    id: "vfb",
    name: "VfB Stuttgart",
    title: "MHP Arena – Stadium Renovation",
    description: "Complete stadium interior furnishing.",
    category: "sports",
    image: allProjectsData.sports.find(p => p.id === "vfb")?.image || "",
    details: "Professional locker rooms, VIP lounges with undulating canopy, and gastronomy areas for VfB Stuttgart's MHP Arena.",
  },
];

const categories = ["All", "Dior", "UGG", "Sensai", "VFB", "Lindt", "Hugo Boss"];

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
            onClick={() => navigate("/projects")}
            className="bg-[#00d4aa] hover:bg-[#00c199] text-white text-lg px-8 py-6"
          >
            View All Projects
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
