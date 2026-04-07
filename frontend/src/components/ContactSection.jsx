import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { useToast } from "../hooks/use-toast";
import { Mail, Phone, MapPin } from "lucide-react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || window.location.origin;
const API = `${BACKEND_URL}/api`;

const ContactSection = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    service: "",
    message: "",
    consent: false,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.consent) {
      toast({
        title: "Privacy Policy Required",
        description: "Please accept the privacy policy to continue.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${API}/contact`, {
        name: formData.name,
        company: formData.company,
        email: formData.email,
        service: formData.service,
        message: formData.message,
      });

      if (response.data.success) {
        toast({
          title: "Message Sent!",
          description: "Thank you for contacting us. We'll get back to you soon.",
        });

        // Reset form
        setFormData({
          name: "",
          company: "",
          email: "",
          service: "",
          message: "",
          consent: false,
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error.response?.data?.detail || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">CONTACT US</h2>
            <p className="text-xl text-gray-700">Custom furniture solutions for your project.</p>
            <p className="text-gray-600 mt-2">Fast, direct, and personal – we look forward to hearing from you.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Get In Touch</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#00d4aa]/10 p-3 rounded-full">
                      <Mail className="text-[#00d4aa]" size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Email</p>
                      <a
                        href="mailto:info@kng.com.tr"
                        className="text-[#00d4aa] hover:underline"
                      >
                        info@kng.com.tr
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-[#00d4aa]/10 p-3 rounded-full">
                      <Phone className="text-[#00d4aa]" size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Phone</p>
                      <a
                        href="tel:+902164945545"
                        className="text-[#00d4aa] hover:underline"
                      >
                        (+90) 0 216 494 55 45
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-[#00d4aa]/10 p-3 rounded-full">
                      <MapPin className="text-[#00d4aa]" size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Address</p>
                      <p className="text-gray-700">
                        K&G Visual Merchandising GmbH
                        <br />
                        Merve Mah, Necip Fazil Cd. No:3/1
                        <br />
                        Sancaktepe/Istanbul-Turkey
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Company Logo */}
              <Card className="bg-gradient-to-br from-gray-50 to-white border-0">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    <span className="text-[#00d4aa]">K&G</span>
                  </div>
                  <p className="text-sm text-gray-600">VISUAL MERCHANDISING</p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <Card className="bg-gradient-to-br from-gray-50 to-white border-0 shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="border-gray-300 focus:border-[#00d4aa] focus:ring-[#00d4aa]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input
                      id="company"
                      placeholder="Your Company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="border-gray-300 focus:border-[#00d4aa] focus:ring-[#00d4aa]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="border-gray-300 focus:border-[#00d4aa] focus:ring-[#00d4aa]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Service Area</Label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) => setFormData({ ...formData, service: value })}
                    >
                      <SelectTrigger className="border-gray-300 focus:border-[#00d4aa] focus:ring-[#00d4aa]">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="shop-in-shop">Shop in Shop</SelectItem>
                        <SelectItem value="window-display">Window Display</SelectItem>
                        <SelectItem value="popup-stores">Pop Up Stores</SelectItem>
                        <SelectItem value="retail-construction">Retail Construction</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Your Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your project..."
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      className="border-gray-300 focus:border-[#00d4aa] focus:ring-[#00d4aa] resize-none"
                    />
                  </div>

                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="consent"
                      checked={formData.consent}
                      onCheckedChange={(checked) => setFormData({ ...formData, consent: checked })}
                      className="mt-1"
                    />
                    <label htmlFor="consent" className="text-sm text-gray-700 cursor-pointer">
                      I have read and accepted the privacy policy. *
                    </label>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#00d4aa] hover:bg-[#00c199] text-white font-semibold py-6 transition-all duration-300 hover:shadow-lg"
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
