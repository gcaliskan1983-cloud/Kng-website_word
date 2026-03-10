import React from "react";

const VideoShowcase = () => {
  return (
    <section className="py-24 bg-[#f5f5f5]">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              EVERY GREAT DESIGN BEGINS
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-700">
              WITH AN EVEN BETTER STORY.
            </h3>
          </div>

          {/* Video Embed */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
            <div className="aspect-video bg-gray-900">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/nvkAPgaQr1E"
                title="KNG Showreel"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;
