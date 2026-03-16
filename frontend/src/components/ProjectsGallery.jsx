import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

const projects = [
  {
    id: 1,
    name: "Dior",
    title: "Dior – Elegance on Time.",
    description: "Luxurious spatial concept for temporary brand presence.",
    category: "luxury",
    image: "https://customer-assets.emergentagent.com/job_kng-enhanced-version/artifacts/7dvol3t8_IMG_0988-1024x685.jpg.webp",
  },
  {
    id: 2,
    name: "UGG",
    title: "UGG – Comfort Redefined.",
    description: "Modern retail display solutions for premium footwear.",
    category: "retail",
    image: "https://images.unsplash.com/photo-1556906918-e4ac2d5e9148?w=800&q=80",
  },
  {
    id: 3,
    name: "Gant",
    title: "Gant – Timeless Style.",
    description: "Shop-in-shop concept for classic fashion brand.",
    category: "fashion",
    image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&q=80",
  },
  {
    id: 4,
    name: "Tilbury",
    title: "Charlotte Tilbury – Beauty Elevated.",
    description: "Elegant display furniture for cosmetics retail.",
    category: "beauty",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
  },
  {
    id: 5,
    name: "Lindt",
    title: "Lindt – Sweet Experiences.",
    description: "Custom displays for premium chocolate presentation.",
    category: "food",
    image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=800&q=80",
  },
  {
    id: 6,
    name: "Hugo Boss",
    title: "Hugo Boss – Sophisticated Spaces.",
    description: "Premium retail furniture for luxury fashion.",
    category: "fashion",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80",
  },
];

const categories = ["All", "Dior", "UGG", "VFB", "GANT", "Tilbury", "Lindt"];

const ProjectsGallery = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  return (
    <section id="references" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-[#00d4aa] text-lg font-semibold mb-2">References</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Our Projects</h2>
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
              className="bg-white hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 overflow-hidden group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <CardContent className="p-6 space-y-2">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#00d4aa] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-700 text-sm">{project.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsGallery;
