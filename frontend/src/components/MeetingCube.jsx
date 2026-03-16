import React from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Video } from "lucide-react";

const MeetingCube = () => {
  return (
    <section id="meeting-cube" className="py-24 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold">
                Meeting Cube:
              </h2>
              <h3 className="text-3xl font-bold text-[#00d4aa]">
                Transforming Your Business Meetings
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Imagine: your meetings are just a click away, filled with efficiency and convenience. Leave the chaos
                of traditional meeting rooms behind and welcome Meeting Cube: a revolutionary invention for the
                business world.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Our Meeting Cube provides a private, soundproof space for video conferences, phone calls, and focused
                work. Perfect for modern offices, co-working spaces, and retail environments.
              </p>
              <Button className="bg-[#00d4aa] hover:bg-[#00c199] text-white mt-4 group">
                <Video className="mr-2 group-hover:scale-110 transition-transform" size={20} />
                Learn More
              </Button>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <img
                  src="https://kng-visual.de/wp-content/uploads/2025/03/kng-meeting-cube-cta.jpg"
                  alt="Meeting Cube"
                  className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#00d4aa]/20 to-transparent"></div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#00d4aa]/20 rounded-full blur-3xl"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#00c199]/20 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetingCube;
