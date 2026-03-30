import React from "react";
import { Link } from "react-router-dom";
import { allProjectsData } from "../data/projectsData";
import { ArrowRight } from "lucide-react";

const CategoryShowcase = () => {
  const categories = [
    {
      id: "retail",
      title: "Retail",
      description: "Premium retail displays and furniture solutions",
      projects: allProjectsData.retail,
    },
    {
      id: "hotel",
      title: "Hotel",
      description: "Luxury hospitality furniture and interiors",
      projects: allProjectsData.hotel,
    },
    {
      id: "commercial",
      title: "Commercial",
      description: "Modern office and commercial spaces",
      projects: allProjectsData.commercial,
    },
    {
      id: "fashion",
      title: "Fashion",
      description: "Sophisticated fashion retail environments",
      projects: allProjectsData.fashion,
    },
    {
      id: "sports",
      title: "Sports",
      description: "Dynamic sports and entertainment venues",
      projects: allProjectsData.sports,
    },
    {
      id: "fb",
      title: "F&B",
      description: "Inviting food & beverage experiences",
      projects: allProjectsData.fb,
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our diverse portfolio across various sectors, showcasing innovative furniture solutions and interior design excellence
            </p>
          </div>

          {/* Category Sections */}
          <div className="space-y-24">
            {categories.map((category, idx) => (
              <div key={category.id} className="group">
                {/* Category Header */}
                <div className="flex items-end justify-between mb-10 border-b-2 border-gray-900 pb-4">
                  <div>
                    <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                      {category.title}
                    </h3>
                    <p className="text-lg text-gray-600">{category.description}</p>
                  </div>
                  <Link
                    to={`/projects?category=${category.id}`}
                    className="hidden md:flex items-center space-x-2 text-gray-900 hover:text-[#00d4aa] transition-colors font-semibold group"
                  >
                    <span>View All</span>
                    <ArrowRight className="group-hover:translate-x-2 transition-transform" size={20} />
                  </Link>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {category.projects.map((project) => (
                    <Link
                      key={project.id}
                      to={`/project/${project.id}`}
                      className="group relative aspect-square overflow-hidden bg-gray-100 rounded-lg hover:shadow-2xl transition-all duration-500"
                    >
                      {/* Project Image */}
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300"></div>
                      
                      {/* Project Info */}
                      <div className="absolute inset-0 flex flex-col justify-end p-6">
                        <h4 className="text-white font-bold text-xl mb-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                          {project.name}
                        </h4>
                        <p className="text-white/80 text-sm opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 delay-75">
                          {project.location}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Mobile View All Button */}
                <Link
                  to={`/projects?category=${category.id}`}
                  className="md:hidden mt-6 flex items-center justify-center space-x-2 text-gray-900 hover:text-[#00d4aa] transition-colors font-semibold py-3 border-2 border-gray-900 hover:border-[#00d4aa] rounded-lg"
                >
                  <span>View All {category.title} Projects</span>
                  <ArrowRight size={20} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
