import React from "react";

const brands = [
  { name: "Lacoste", logo: "https://kng-visual.de/wp-content/uploads/2025/03/kng-logo-lacoste.svg" },
  { name: "Lindt", logo: "https://kng-visual.de/wp-content/uploads/2025/04/Lindt_logo.svg" },
  { name: "Ray-Ban", logo: "https://kng-visual.de/wp-content/uploads/2025/04/ray-ban.svg" },
  { name: "UGG", logo: "https://kng-visual.de/wp-content/uploads/2025/04/UGG_logo.svg" },
  { name: "VfB Stuttgart", logo: "https://kng-visual.de/wp-content/uploads/2025/04/VfB-Stuttgart-Emblem-768x432.png" },
  { name: "Charlotte Tilbury", logo: "https://kng-visual.de/wp-content/uploads/2025/04/Charlotte_Tilbury_logo.svg" },
  { name: "Douglas", logo: "https://kng-visual.de/wp-content/uploads/2025/04/Douglas_Logo_06.2018.svg" },
  { name: "Gant", logo: "https://kng-visual.de/wp-content/uploads/2025/04/Gant_logo.svg" },
  { name: "Hugo Boss", logo: "https://kng-visual.de/wp-content/uploads/2025/03/kng-hugo-boss.svg" },
  { name: "Lacoste", logo: "https://kng-visual.de/wp-content/uploads/2025/03/kng-logo-lacoste.svg" },
  { name: "Lindt", logo: "https://kng-visual.de/wp-content/uploads/2025/04/Lindt_logo.svg" },
  { name: "Ray-Ban", logo: "https://kng-visual.de/wp-content/uploads/2025/04/ray-ban.svg" },
];

const BrandsSection = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Brands</h2>
          <p className="text-gray-700 mt-4">Trusted by leading global brands</p>
        </div>

        {/* Infinite Scroll Animation */}
        <div className="relative">
          <div className="flex animate-scroll">
            {/* First set */}
            {brands.map((brand, index) => (
              <div
                key={`first-${index}`}
                className="flex-shrink-0 mx-8 grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
              >
                <div className="w-32 h-24 flex items-center justify-center">
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='60'%3E%3Crect width='100' height='60' fill='%23e5e5e5'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='12' fill='%23999'%3E" + brand.name + "%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {brands.map((brand, index) => (
              <div
                key={`second-${index}`}
                className="flex-shrink-0 mx-8 grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
              >
                <div className="w-32 h-24 flex items-center justify-center">
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='60'%3E%3Crect width='100' height='60' fill='%23e5e5e5'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='12' fill='%23999'%3E" + brand.name + "%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
