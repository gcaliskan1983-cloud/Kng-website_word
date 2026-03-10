import React from "react";
import { Card, CardContent } from "./ui/card";
import { Box, Eye, FileText } from "lucide-react";

const TechnicalCapabilities = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            FROM VISION TO REALITY
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Feasibility meets design – precisely planned, perfectly executed.
          </p>
        </div>

        <div className="max-w-6xl mx-auto space-y-16">
          {/* Intro Text */}
          <div className="text-center max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Custom Furniture, Directly from the Manufacturer.
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Every idea deserves perfect execution. We transform design specifications into tangible solutions – with
              technical precision, thoughtful material selection, and a clear focus on feasibility.
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              Through a targeted process of technical drawings, visualizations, and prototyping, we bring your project
              to life. The result is a product that not only inspires aesthetically but also sets standards in
              functionality, quality, and brand impact.
            </p>
          </div>

          {/* Technical Capabilities Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-br from-gray-50 to-white hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 group overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00d4aa]/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <CardContent className="p-8 space-y-4 relative z-10">
                <div className="bg-[#00d4aa]/10 p-4 rounded-full inline-block group-hover:bg-[#00d4aa] transition-colors duration-300">
                  <Box className="text-[#00d4aa] group-hover:text-white transition-colors duration-300" size={40} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">3D Rendering</h3>
                <p className="text-gray-700 leading-relaxed">
                  Our detailed visualizations make your design tangible before production. This allows you to optimize
                  materials, proportions, and functionality early on.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-50 to-white hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 group overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00d4aa]/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <CardContent className="p-8 space-y-4 relative z-10">
                <div className="bg-[#00d4aa]/10 p-4 rounded-full inline-block group-hover:bg-[#00d4aa] transition-colors duration-300">
                  <Eye className="text-[#00d4aa] group-hover:text-white transition-colors duration-300" size={40} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Live Object</h3>
                <p className="text-gray-700 leading-relaxed">
                  From technical drawings and 3D renderings, an exact replica of your final product is created. Every
                  form, every material, and every function is precisely planned and executed.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-50 to-white hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 group overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00d4aa]/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <CardContent className="p-8 space-y-4 relative z-10">
                <div className="bg-[#00d4aa]/10 p-4 rounded-full inline-block group-hover:bg-[#00d4aa] transition-colors duration-300">
                  <FileText className="text-[#00d4aa] group-hover:text-white transition-colors duration-300" size={40} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Technical Drawings</h3>
                <p className="text-gray-700 leading-relaxed">
                  Precise constructions that bring design and function into harmony. Our detailed technical
                  documentation ensures flawless execution from concept to reality.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnicalCapabilities;
