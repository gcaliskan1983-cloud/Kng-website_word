import React from "react";
import { Card, CardContent } from "./ui/card";

const VFBProject = () => {
  return (
    <section className="py-24 bg-[#f5f5f5]">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              RENOVATION OF THE MHP ARENA:
            </h2>
            <p className="text-xl text-gray-700">
              Functional and stylish furnishings for VfB Stuttgart.
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <img
                src="https://kng-visual.de/wp-content/uploads/2025/03/VFB_MB_ARENA-5-e1744614940948-1024x821.jpg"
                alt="VFB Stuttgart Arena"
                className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>

            {/* Description */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Quality and Design United.</h3>
                <p className="text-gray-700 leading-relaxed">
                  For a leading sports club, we furnished central areas – including player cabins, physio rooms,
                  gastronomy, reception, and broadcasting rooms. Function, design, and durability were the focus.
                </p>
              </div>

              <p className="text-gray-700 leading-relaxed">
                The furniture was precisely planned and executed to high quality standards – robust, stylish, and
                practical. Whether bar area or cabin: every element fulfills its task precisely and contributes to the
                overall effect.
              </p>

              <p className="text-gray-700 leading-relaxed">
                The result is furnishing that radiates professionalism, inspires users, and gives the location a clear
                identity.
              </p>

              <Card className="bg-gradient-to-br from-[#00d4aa]/10 to-[#00a88a]/10 border-0">
                <CardContent className="p-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-2">Live Object</h4>
                  <p className="text-gray-700 text-sm">
                    Precisely planned, clearly furnished – the cabin combines function, materiality, and brand-strong
                    spatial design.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Gallery Section */}
          <div className="pt-12">
            <h3 className="text-3xl font-bold text-gray-900 text-center mb-8">
              Insights Into Our Projects
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "https://customer-assets.emergentagent.com/job_kng-enhanced-version/artifacts/cujkgj9w_stuttgart%201.jpg",
                "https://customer-assets.emergentagent.com/job_kng-enhanced-version/artifacts/y7l7mqv3_Stuttgart%202.jpg",
                "https://customer-assets.emergentagent.com/job_kng-enhanced-version/artifacts/yo30k8pi_384b9567-949f-4c82-b5e0-6ecf70d27421.jpg",
                "https://kng-visual.de/wp-content/uploads/2025/03/VFB_MB_ARENA-5-e1744614940948-1024x821.jpg",
                "https://kng-visual.de/wp-content/uploads/2025/03/kng-gallery-2-768x669.jpg",
                "https://kng-visual.de/wp-content/uploads/2025/03/lindt7-768x428.jpg",
              ].map((img, index) => (
                <div
                  key={index}
                  className="relative rounded-lg overflow-hidden shadow-lg group cursor-pointer"
                >
                  <img
                    src={img}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VFBProject;
