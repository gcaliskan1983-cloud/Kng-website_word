import React from "react";

const IntroSection = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Main Title */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              CUSTOM FURNITURE FOR THE RETAIL SECTOR.
            </h2>
          </div>

          {/* Description */}
          <div className="grid md:grid-cols-2 gap-8 text-gray-700 leading-relaxed">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Tailored Solutions for Retail Spaces, Window Displays, Shop-in-Shop Systems & Pop Up Stores.
              </h3>
              <p>
                Whether furniture for retail spaces, window displays, or shop-in-shop concepts – we create
                individual solutions that make brands tangible. K&G develops and produces custom-made furniture
                and objects for the retail sector, perfectly combining functionality and design.
              </p>
            </div>
            <div className="space-y-4">
              <p>
                From the initial idea through planning to implementation, we support our customers with innovative
                concepts and high-quality materials. Whether instore displays, counters, or complete retail
                construction systems – we create unique shopping experiences that convince.
              </p>
              <p className="font-medium text-gray-900">
                Transform your vision into reality. As K&G, we bring together superior quality, reliability, and
                aesthetics, producing customized solutions tailored to your needs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
