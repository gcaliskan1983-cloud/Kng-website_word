import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Imprint = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header scrolled={true} />
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-5xl font-bold text-gray-900 mb-8">Imprint</h1>
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 space-y-8">
            
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Company Information</h2>
              <p className="text-gray-700 leading-relaxed">
                <strong>K&G Visual Merchandising</strong><br />
                Premium Retail Furniture Solutions<br />
                Turkey
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact</h2>
              <p className="text-gray-700 leading-relaxed">
                Email: info@kng.com.tr<br />
                Website: www.kng.com.tr
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Represented By</h2>
              <p className="text-gray-700 leading-relaxed">
                Managing Directors: K&G Management
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">VAT Identification Number</h2>
              <p className="text-gray-700 leading-relaxed">
                VAT ID: [To be provided]<br />
                Commercial Register: [To be provided]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Responsible for Content</h2>
              <p className="text-gray-700 leading-relaxed">
                K&G Visual Merchandising<br />
                According to § 55 Abs. 2 RStV (German Interstate Broadcasting Treaty)
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Disclaimer</h2>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">Liability for Content</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                The content of our pages has been created with the utmost care. However, we cannot guarantee the accuracy, completeness, or timeliness of the content. As a service provider, we are responsible for our own content on these pages under general law. However, we are not obligated to monitor transmitted or stored third-party information or to investigate circumstances that indicate illegal activity.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">Liability for Links</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our website contains links to external third-party websites over whose content we have no control. Therefore, we cannot assume any liability for this external content. The respective provider or operator of the pages is always responsible for the content of the linked pages.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">Copyright</h3>
              <p className="text-gray-700 leading-relaxed">
                The content and works created by the site operators on these pages are subject to Turkish and international copyright law. Duplication, processing, distribution, and any kind of exploitation outside the limits of copyright require the written consent of the respective author or creator.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">EU Dispute Resolution</h2>
              <p className="text-gray-700 leading-relaxed">
                The European Commission provides a platform for online dispute resolution (ODR): <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-[#00d4aa] hover:underline">https://ec.europa.eu/consumers/odr</a><br />
                We are not willing or obliged to participate in dispute resolution proceedings before a consumer arbitration board.
              </p>
            </section>

            <section>
              <p className="text-sm text-gray-500 italic">
                Last updated: December 2025
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Imprint;
