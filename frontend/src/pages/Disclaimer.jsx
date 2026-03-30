import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Disclaimer = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header scrolled={true} />
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-5xl font-bold text-gray-900 mb-8">Disclaimer</h1>
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 space-y-8">
            
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">General Information</h2>
              <p className="text-gray-700 leading-relaxed">
                This disclaimer governs your use of the K&G Visual Merchandising website. By accessing this website, you accept this disclaimer in full. If you disagree with any part of this disclaimer, you must not use our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">No Warranties</h2>
              <p className="text-gray-700 leading-relaxed">
                The information provided on this website is for general informational purposes only. While we strive to keep the information accurate and up-to-date, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the website or the information, products, services, or related graphics contained on the website for any purpose.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Limitation of Liability</h2>
              <p className="text-gray-700 leading-relaxed">
                In no event will K&G Visual Merchandising be liable for any loss or damage including without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, the use of this website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">External Links</h2>
              <p className="text-gray-700 leading-relaxed">
                Through this website, you may be able to link to other websites which are not under the control of K&G Visual Merchandising. We have no control over the nature, content, and availability of those sites. The inclusion of any links does not necessarily imply a recommendation or endorse the views expressed within them.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Intellectual Property</h2>
              <p className="text-gray-700 leading-relaxed">
                All images, designs, project descriptions, and content displayed on this website are the property of K&G Visual Merchandising or used with permission from the respective copyright holders. Unauthorized use, reproduction, or distribution of any content from this website is strictly prohibited without prior written consent.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Imagery</h2>
              <p className="text-gray-700 leading-relaxed">
                Project images and descriptions are provided for portfolio purposes only. Actual results may vary. Images may show projects completed in collaboration with other parties or represent concept designs. For specific project details and actual specifications, please contact us directly.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Professional Advice</h2>
              <p className="text-gray-700 leading-relaxed">
                The information on this website is not intended to constitute professional advice. You should consult with appropriate professionals before making any decisions based on the information provided on this website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Availability</h2>
              <p className="text-gray-700 leading-relaxed">
                Every effort is made to keep the website up and running smoothly. However, K&G Visual Merchandising takes no responsibility for, and will not be liable for, the website being temporarily unavailable due to technical issues beyond our control.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to Disclaimer</h2>
              <p className="text-gray-700 leading-relaxed">
                K&G Visual Merchandising reserves the right to modify this disclaimer at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website following any changes constitutes acceptance of the updated disclaimer.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Governing Law</h2>
              <p className="text-gray-700 leading-relaxed">
                This disclaimer is governed by and construed in accordance with the laws of Turkey. Any disputes relating to this disclaimer shall be subject to the exclusive jurisdiction of the courts of Turkey.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
              <p className="text-gray-700 leading-relaxed">
                If you have any questions about this disclaimer, please contact us at:<br />
                <span className="font-semibold">info@kng.com.tr</span>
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

export default Disclaimer;
