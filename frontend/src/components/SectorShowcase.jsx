import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { ArrowRight, Building2, Store, Hotel, Briefcase, Trophy, Home } from "lucide-react";

const sectors = [
  {
    id: "retail",
    name: "Retail",
    icon: Store,
    description: "Fashion, Luxury Brands, Beauty & Cosmetics",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/IMG_0987.jpg",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "hotel",
    name: "Hotel & Hospitality",
    icon: Hotel,
    description: "Hotels, Restaurants, Lounges & Bars",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/kng-meeting-cube-cta.jpg",
    color: "from-purple-500 to-purple-600",
  },
  {
    id: "commercial",
    name: "Commercial",
    icon: Building2,
    description: "Offices, Showrooms & Business Spaces",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/kng-gallery-2-768x669.jpg",
    color: "from-green-500 to-green-600",
  },
  {
    id: "sports",
    name: "Sports & Entertainment",
    icon: Trophy,
    description: "Stadiums, Sports Facilities & Venues",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/VFB_MB_ARENA-5-e1744614940948-1024x821.jpg",
    color: "from-red-500 to-red-600",
  },
  {
    id: "food",
    name: "Food & Beverage",
    icon: Briefcase,
    description: "Cafes, Food Retail & Gastronomy",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/lindt7-768x428.jpg",
    color: "from-orange-500 to-orange-600",
  },
  {
    id: "residential",
    name: "Residential",
    icon: Home,
    description: "Private Homes & Luxury Living",
    image: "https://kng-visual.de/wp-content/uploads/2025/03/kng-gallery-4-768x675.jpg",
    color: "from-teal-500 to-teal-600",
  },
];

const SectorShowcase = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#00d4aa] text-lg font-semibold mb-2">Our Expertise</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Projects by Sector
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Explore our portfolio across different industries. Click on any sector to see relevant projects.
          </p>
        </div>

        {/* Large Image Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-12">
          {sectors.map((sector) => (
            <Card
              key={sector.id}
              className="bg-white hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 overflow-hidden group cursor-pointer"
              onClick={() => navigate(`/references?sector=${sector.id}`)}
            >
              {/* Large Image */}
              <div className="relative overflow-hidden h-72">
                <img
                  src={sector.image}
                  alt={sector.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                
                {/* Icon Badge */}
                <div className={`absolute top-4 right-4 bg-gradient-to-br ${sector.color} p-3 rounded-full shadow-lg`}>
                  <sector.icon className="text-white" size={24} />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#00d4aa]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white px-6">
                    <sector.icon className="mx-auto mb-4" size={48} />
                    <p className="text-lg font-semibold">View {sector.name} Projects</p>
                  </div>
                </div>
              </div>

              {/* Content Below Image */}
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-[#00d4aa] transition-colors">
                    {sector.name}
                  </h3>
                  <ArrowRight className="text-[#00d4aa] opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
                </div>
                <p className="text-gray-600">{sector.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button
            onClick={() => navigate("/references")}
            size="lg"
            className="bg-[#00d4aa] hover:bg-[#00c199] text-white text-lg px-12 py-6 shadow-lg hover:shadow-xl transition-all"
          >
            View All Projects
            <ArrowRight className="ml-2" size={24} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SectorShowcase;
