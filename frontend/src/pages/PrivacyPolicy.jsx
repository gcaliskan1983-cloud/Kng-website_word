import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header scrolled={true} />
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="text-5xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 space-y-8">
            
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Data Controller</h2>
              <p className="text-gray-700 leading-relaxed">
                K&G Visual Merchandising<br />
                Responsible for data processing<br />
                Contact: info@kng.com.tr
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Collection of Personal Data</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We collect personal data when you:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Contact us through our contact form</li>
                <li>Subscribe to our newsletter</li>
                <li>Request project information</li>
                <li>Visit our website (technical data)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Types of Data Collected</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Personal data we may collect includes:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Name and contact information (email, phone)</li>
                <li>Company name and position</li>
                <li>IP address and browser information</li>
                <li>Cookies and usage data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Purpose of Data Processing</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We process your personal data for:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Responding to your inquiries</li>
                <li>Providing information about our services</li>
                <li>Improving our website and user experience</li>
                <li>Complying with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Legal Basis</h2>
              <p className="text-gray-700 leading-relaxed">
                We process personal data based on:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Your consent (GDPR Art. 6(1)(a))</li>
                <li>Contract performance (GDPR Art. 6(1)(b))</li>
                <li>Legal obligations (GDPR Art. 6(1)(c))</li>
                <li>Legitimate interests (GDPR Art. 6(1)(f))</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Data Retention</h2>
              <p className="text-gray-700 leading-relaxed">
                We retain your personal data only as long as necessary for the purposes stated or as required by law. Contact form data is typically retained for up to 2 years unless you request earlier deletion.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Your Rights</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Under GDPR and applicable data protection laws, you have the right to:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Access your personal data</li>
                <li>Rectify inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Restrict or object to processing</li>
                <li>Data portability</li>
                <li>Withdraw consent at any time</li>
                <li>Lodge a complaint with supervisory authorities</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Cookies</h2>
              <p className="text-gray-700 leading-relaxed">
                Our website uses cookies to improve user experience and analyze website traffic. You can control cookie settings through your browser preferences.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Data Security</h2>
              <p className="text-gray-700 leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, loss, or misuse.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Third-Party Services</h2>
              <p className="text-gray-700 leading-relaxed">
                We may use third-party services (e.g., analytics, hosting) that process data on our behalf. These providers are contractually obligated to protect your data.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Contact</h2>
              <p className="text-gray-700 leading-relaxed">
                For questions about data protection or to exercise your rights, please contact us at:<br />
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

export default PrivacyPolicy;
