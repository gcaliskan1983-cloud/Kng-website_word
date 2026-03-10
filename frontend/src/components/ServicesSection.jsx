import React from "react";
import { Card, CardContent } from "./ui/card";
import { Lightbulb, Factory, Truck, Wrench } from "lucide-react";

const services = [
  {
    number: "1",
    icon: Lightbulb,
    title: "Development",
    description:
      "We translate design specifications into realizable solutions. With technical expertise, we define materiality, functionality, and feasibility. Technical drawings, constructions, and prototypes ensure that creative concepts become market-ready furniture and objects.",
  },
  {
    number: "2",
    icon: Factory,
    title: "Production",
    description:
      "Our manufacturing combines high-quality materials with precise processing. Whether wood, metal, or composite materials – we focus on quality and efficiency. Customized solutions, from individual pieces to series production, are created in close coordination with our customers.",
  },
  {
    number: "3",
    icon: Truck,
    title: "Rollout",
    description:
      "We coordinate logistics, storage, and timely delivery to ensure all locations are equipped on time. This makes your furniture project a success.",
  },
  {
    number: "4",
    icon: Wrench,
    title: "Assembly",
    description:
      "Whether independently by your shop personnel with clear documentation or with the support of our experienced assembly teams on site. This makes the implementation of your furniture project a success.",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#00d4aa] text-lg font-semibold mb-4">Visioneering</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Services</h2>
          <p className="text-gray-700 mt-4 max-w-3xl mx-auto">
            From technical development to final implementation – we accompany projects with comprehensive services.
            Our focus is on precise planning, high-quality production, efficient rollout, and professional assembly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00d4aa] to-[#00a88a]"></div>
              <CardContent className="p-8 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="bg-[#00d4aa]/10 p-4 rounded-full group-hover:bg-[#00d4aa] transition-colors duration-300">
                    <service.icon className="text-[#00d4aa] group-hover:text-white transition-colors duration-300" size={32} />
                  </div>
                  <span className="text-5xl font-bold text-gray-200 group-hover:text-gray-300 transition-colors duration-300">
                    {service.number}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
