import React from "react";

const brands = [
  { name: "Lacoste", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Lacoste.svg/200px-Lacoste.svg.png" },
  { name: "Lindt", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Lindt_Logo.svg/200px-Lindt_Logo.svg.png" },
  { name: "Ray-Ban", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Ray-Ban_logo.svg/200px-Ray-Ban_logo.svg.png" },
  { name: "UGG", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/UGG_Australia_logo.svg/200px-UGG_Australia_logo.svg.png" },
  { name: "Douglas", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Douglas_Logo.svg/200px-Douglas_Logo.svg.png" },
  { name: "Gant", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Gant_logo.svg/200px-Gant_logo.svg.png" },
  { name: "Hugo Boss", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/BOSS_logo.svg/200px-BOSS_logo.svg.png" },
  { name: "Lacoste", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Lacoste.svg/200px-Lacoste.svg.png" },
  { name: "Lindt", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Lindt_Logo.svg/200px-Lindt_Logo.svg.png" },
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
