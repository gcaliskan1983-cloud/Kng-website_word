import React from "react";
import { Link } from "react-router-dom";
import { allProjectsData } from "../data/projectsData";

const CategoryShowcase = () => {
  const categories = [
    {
      id: "retail",
      title: "Retail",
      description: "Premium retail displays and furniture solutions",
      color: "bg-gradient-to-br from-[#00d4aa] to-[#00c199]", // Consistent K&G color
      projects: allProjectsData.retail,
    },
    {
      id: "hotel",
      title: "Hotel",
      description: "Luxury hospitality furniture and interiors",
      color: "bg-gradient-to-br from-[#00d4aa] to-[#00c199]", // Consistent K&G color
      projects: allProjectsData.hotel,
    },
    {
      id: "commercial",
      title: "Commercial",
      description: "Modern office and commercial spaces",
      color: "bg-gradient-to-br from-[#00d4aa] to-[#00c199]", // Consistent K&G color
      projects: allProjectsData.commercial,
    },
    {
      id: "fashion",
      title: "Fashion",
      description: "Sophisticated fashion retail environments",
      color: "bg-gradient-to-br from-[#00d4aa] to-[#00c199]", // Consistent K&G color
      projects: allProjectsData.fashion,
    },
    {
      id: "sports",
      title: "Sports",
      description: "Dynamic sports and entertainment venues",
      color: "bg-gradient-to-br from-[#00d4aa] to-[#00c199]", // Consistent K&G color
      projects: allProjectsData.sports,
    },
    {
      id: "fb",
      title: "F&B",
      description: "Inviting food & beverage experiences",
      color: "bg-gradient-to-br from-[#00d4aa] to-[#00c199]", // Consistent K&G color
      projects: allProjectsData.fb,
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Projects
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our diverse portfolio across various sectors
            </p>
          </div>

          {/* Category Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category) => (
              <div
                key={category.id}
                className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 flex flex-col h-full"
              >
                {/* Category Header with Color */}
                <div className={`${category.color} p-8 text-white relative`}>
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500"></div>
                  <h3 className="text-3xl font-bold mb-2 relative z-10">
                    {category.title}
                  </h3>
                  <p className="text-white/90 relative z-10">
                    {category.description}
                  </p>
                  <div className="mt-4 text-sm font-semibold relative z-10">
                    {category.projects.length} Project{category.projects.length !== 1 ? 's' : ''}
                  </div>
                </div>

                {/* Projects Preview */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="space-y-4 flex-1">
                    {/* Show first 3 projects */}
                    {category.projects.slice(0, 3).map((project, idx) => (
                      <Link
                        key={project.id}
                        to={`/project/${project.id}`}
                        className="flex items-center space-x-3 text-gray-700 hover:text-[#00d4aa] transition-colors"
                      >
                        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                          <img
                            src={project.image}
                            alt={project.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold truncate">{project.name}</p>
                          <p className="text-sm text-gray-500 truncate">
                            {project.location}
                          </p>
                        </div>
                      </Link>
                    ))}

                    {/* Show more indicator if there are more than 3 projects */}
                    {category.projects.length > 3 && (
                      <p className="text-sm text-gray-500 italic">
                        + {category.projects.length - 3} more project{category.projects.length - 3 !== 1 ? 's' : ''}
                      </p>
                    )}
                  </div>

                  {/* View All Button - Always at bottom */}
                  <Link
                    to={`/projects?category=${category.id}`}
                    className="mt-6 block w-full text-center bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-[#00d4aa] transition-colors duration-300"
                  >
                    View All {category.title} Projects
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
