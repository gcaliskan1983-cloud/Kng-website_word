import React from "react";
import { Card, CardContent } from "./ui/card";

const portfolioItems = [
  {
    title: "Shop in Shop:",
    subtitle: "Brand Worlds That Convince.",
    description:
      "With custom-made furniture for shop-in-shop concepts, we create unique brand presentations in retail. Functional, modular, and flexible – our solutions integrate perfectly into existing sales areas and enhance brand perception at the point of sale.",
  },
  {
    title: "Window Display:",
    subtitle: "The First Impression Counts.",
    description:
      "Window displays are the business card of a store – we design them with individual furniture and objects that generate attention. Whether seasonal staging or permanent concepts, our designs attract attention and make brands tangible.",
  },
  {
    title: "Pop-Up Stores:",
    subtitle: "Temporary But Unforgettable.",
    description:
      "Flexibility and quick implementation are crucial for pop-up stores. We develop modular furniture that is easy to assemble and disassemble while providing a high-quality brand experience. This creates temporary stores with maximum impact.",
  },
  {
    title: "Retail Construction:",
    subtitle: "CUSTOM INTERIOR CONCEPTS.",
    description:
      "From the first draft to the finished retail space – we realize individual furniture and interior concepts for stationary retail. Our designs combine aesthetics and functionality to optimally use sales areas and improve customer experiences.",
  },
];

const PortfolioSection = () => {
  return (
    <section className="py-24 bg-[#f5f5f5]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Portfolio.
          </h2>
          <p className="text-xl text-gray-700">Furniture for Strong Brands.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {portfolioItems.map((item, index) => (
            <Card
              key={index}
              className="bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0"
            >
              <CardContent className="p-8 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{item.title}</h3>
                  <p className="text-lg font-semibold text-[#00d4aa] mt-1">{item.subtitle}</p>
                </div>
                <p className="text-gray-700 leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
