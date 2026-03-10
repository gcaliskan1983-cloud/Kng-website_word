import React from "react";
import { Card, CardContent } from "./ui/card";
import { CheckCircle2, Package, Microscope, Shield, Clock, Users } from "lucide-react";

const productionDetails = [
  {
    icon: Package,
    title: "Materials & Techniques",
    description:
      "We work with premium materials including solid wood, engineered wood products, metals (steel, aluminum, brass), acrylics, and composite materials. Our advanced techniques include CNC machining, laser cutting, powder coating, and hand-finishing for exceptional quality.",
  },
  {
    icon: Clock,
    title: "Production Timeline",
    description:
      "Concept Development: 1-2 weeks | Prototype Creation: 2-3 weeks | Client Approval & Refinement: 1 week | Series Production: 3-6 weeks | Quality Control & Finishing: 1 week | Delivery & Installation: 1-2 weeks. Total timeline: 9-15 weeks depending on project complexity.",
  },
  {
    icon: Microscope,
    title: "Quality Control",
    description:
      "Every piece undergoes rigorous multi-stage quality control. We inspect material integrity, dimensional accuracy, finish quality, structural stability, and functionality. Each product is tested under real-world conditions before leaving our facility.",
  },
  {
    icon: Shield,
    title: "Certifications & Standards",
    description:
      "Our production facility adheres to ISO 9001 quality management standards. We comply with EU safety regulations, REACH compliance for materials, FSC certification for wood products, and fire safety ratings (B1/M1) for retail environments.",
  },
  {
    icon: Users,
    title: "Engineering Expertise",
    description:
      "Our engineering team specializes in scalable and culturally adaptable concepts. We consider local community dynamics and regional requirements, creating unique atmospheres that blend with global standards for sustainable customer experiences.",
  },
  {
    icon: CheckCircle2,
    title: "Project Management",
    description:
      "We coordinate every phase from planning to implementation, ensuring seamless progress. Our strategic planning and detailed tracking mechanisms guarantee professional execution, timely delivery, and complete client satisfaction throughout the project lifecycle.",
  },
];

const ProductionDetails = () => {
  return (
    <section className="py-24 bg-[#f5f5f5]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Production Excellence
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Detailed insights into our manufacturing process, quality standards, and commitment to excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {productionDetails.map((detail, index) => (
            <Card
              key={index}
              className="bg-white hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 group"
            >
              <CardContent className="p-8 space-y-4">
                <div className="bg-gradient-to-br from-[#00d4aa]/10 to-[#00a88a]/10 p-4 rounded-lg inline-block group-hover:scale-110 transition-transform duration-300">
                  <detail.icon className="text-[#00d4aa]" size={40} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{detail.title}</h3>
                <p className="text-gray-700 leading-relaxed text-sm">{detail.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Production Info */}
        <div className="mt-16 max-w-5xl mx-auto">
          <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-0">
            <CardContent className="p-12 text-white">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-[#00d4aa]">Our Manufacturing Philosophy</h3>
                  <p className="leading-relaxed">
                    We believe in transparency and excellence. Every piece of furniture tells a story of craftsmanship,
                    innovation, and dedication. From material selection to final assembly, we maintain the highest
                    standards to deliver products that exceed expectations.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-[#00d4aa]">Sustainable Practices</h3>
                  <p className="leading-relaxed">
                    Sustainability is at our core. We source materials responsibly, minimize waste through efficient
                    production methods, use eco-friendly finishes, and design for longevity. Our commitment extends
                    beyond production to include recyclable packaging and carbon-neutral shipping options.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ProductionDetails;
