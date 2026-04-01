import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ArrowLeft, Calendar, MapPin, Users, Package, Wrench, ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { projectDetailsData } from "../data/projectDetailsData";

const projectsData = projectDetailsData;

// Legacy data for backward compatibility (can be removed if all routes updated)
const legacyProjectsData = {
  dior: {
    id: "dior",
    name: "Dior",
    title: "Dior – Elegance on Time",
    subtitle: "Luxurious Spatial Concept for Temporary Brand Presence",
    category: "Luxury Retail",
    year: "2024",
    location: "Multiple Locations, Europe",
    description:
      "For Dior, we created an exclusive pop-up store concept that captures the essence of the luxury brand. The design combines elegant materials, sophisticated lighting, and custom-made furniture to create an unforgettable shopping experience. Every detail was carefully planned to reflect Dior's brand identity and create a sense of timeless elegance.",
    challenge:
      "Creating a temporary retail space that maintains Dior's luxury brand standards while being modular and easy to install across multiple locations.",
    solution:
      "We developed a modular system with high-end finishes including wooden slats, premium display cases, and integrated lighting. The design allows for quick assembly while maintaining the sophisticated aesthetic Dior demands.",
    results: [
      "Successfully deployed in 5 European cities",
      "Increased foot traffic by 45%",
      "Achieved 98% client satisfaction rating",
      "Featured in retail design magazines",
    ],
    services: ["Shop-in-Shop Design", "Custom Furniture", "Project Management", "Installation"],
    images: [
      "https://kng-visual.de/wp-content/uploads/2025/03/IMG_0987.jpg",
      "https://kng-visual.de/wp-content/uploads/2025/03/IMG_0988-1024x685.jpg",
      "https://kng-visual.de/wp-content/uploads/2025/03/IMG_0990-768x519.jpg",
      "https://kng-visual.de/wp-content/uploads/2025/03/kng-gallery-2-768x669.jpg",
      "https://kng-visual.de/wp-content/uploads/2025/03/kng-gallery-3-768x673.jpg",
      "https://kng-visual.de/wp-content/uploads/2025/03/kng-gallery-4-768x675.jpg",
    ],
  },
  ugg: {
    id: "ugg",
    name: "UGG",
    title: "UGG – Comfort Redefined",
    subtitle: "Modern Retail Display Solutions for Premium Footwear",
    category: "Fashion Retail",
    year: "2024",
    location: "Germany",
    description:
      "For UGG, we designed and produced innovative display solutions that showcase the brand's premium footwear collection. The design emphasizes comfort and quality through natural materials, soft lighting, and ergonomic display heights that invite customers to interact with the products.",
    challenge:
      "Creating a display system that highlights the tactile quality of UGG products while maintaining a premium retail aesthetic.",
    solution:
      "We developed custom display units with integrated seating areas, allowing customers to try products comfortably. The use of natural wood and soft textiles creates a warm, inviting atmosphere.",
    results: [
      "35% increase in product try-ons",
      "Improved customer dwell time by 40%",
      "Enhanced brand perception scores",
      "Rolled out to 12 retail locations",
    ],
    services: ["Display Design", "Custom Fixtures", "Material Selection", "Rollout"],
    images: [
      "https://kng-visual.de/wp-content/uploads/2025/04/ugg-1024x669.jpeg",
      "https://kng-visual.de/wp-content/uploads/2025/03/ugg3-1024x682.jpeg",
      "https://kng-visual.de/wp-content/uploads/2025/04/render1.jpeg",
      "https://kng-visual.de/wp-content/uploads/2025/04/render2.jpeg",
    ],
  },
  gant: {
    id: "gant",
    name: "Gant",
    title: "Gant – Timeless Style",
    subtitle: "Shop-in-Shop Concept for Classic Fashion Brand",
    category: "Fashion Retail",
    year: "2024",
    location: "International",
    description:
      "For Gant, we created a sophisticated shop-in-shop system that embodies the brand's American heritage and preppy aesthetic. The design features clean lines, quality materials, and versatile display systems that work across different store formats.",
    challenge:
      "Designing a flexible system that works in various department store environments while maintaining strong brand identity.",
    solution:
      "Modular furniture system with Gant's signature navy and white color scheme, combined with natural wood elements and brass accents.",
    results: [
      "Deployed in 25+ department stores",
      "25% increase in brand visibility",
      "Improved sales per square meter",
      "Positive feedback from retail partners",
    ],
    services: ["Shop-in-Shop System", "Brand Environment", "Modular Design", "Multi-site Rollout"],
    images: [
      "https://kng-visual.de/wp-content/uploads/2025/03/kng-gallery-4-768x675.jpg",
      "https://kng-visual.de/wp-content/uploads/2025/03/kng-bildgallery-4-768x670.jpg",
      "https://kng-visual.de/wp-content/uploads/2025/03/kng-gallery-3-768x673.jpg",
    ],
  },
  tilbury: {
    id: "tilbury",
    name: "Charlotte Tilbury",
    title: "Charlotte Tilbury – Beauty Elevated",
    subtitle: "Elegant Display Furniture for Cosmetics Retail",
    category: "Beauty Retail",
    year: "2024",
    location: "Europe",
    description:
      "For Charlotte Tilbury, we designed luxurious display units that reflect the brand's glamorous aesthetic. The furniture combines elegant materials with practical functionality, creating the perfect stage for the premium beauty products.",
    challenge:
      "Creating display solutions that are both beautiful and functional for high-traffic beauty counters.",
    solution:
      "Custom-designed units with integrated lighting, mirror elements, and organized product presentation that encourages customer interaction.",
    results: [
      "Enhanced product visibility",
      "Increased counter sales by 30%",
      "Improved customer experience ratings",
      "Expanded to multiple locations",
    ],
    services: ["Counter Design", "Display Units", "Lighting Integration", "Installation"],
    images: [
      "https://kng-visual.de/wp-content/uploads/2025/03/IMG_0990-768x519.jpg",
      "https://kng-visual.de/wp-content/uploads/2025/03/IMG_0988-1024x685.jpg",
      "https://kng-visual.de/wp-content/uploads/2025/03/kng-gallery-2-768x669.jpg",
    ],
  },
  lindt: {
    id: "lindt",
    name: "Lindt",
    title: "Lindt – Sweet Experiences",
    subtitle: "Custom Displays for Premium Chocolate Presentation",
    category: "Food Retail",
    year: "2024",
    location: "Switzerland & International",
    description:
      "For Lindt, we created elegant display solutions that showcase premium chocolates in an appetizing and luxurious manner. The design emphasizes the quality and craftsmanship of Lindt products through sophisticated materials and lighting.",
    challenge:
      "Designing displays that maintain product freshness while creating an appealing presentation.",
    solution:
      "Temperature-controlled display cases with LED lighting and elegant wooden frames that create a premium shopping experience.",
    results: [
      "Improved product presentation",
      "Increased impulse purchases by 40%",
      "Enhanced brand premium positioning",
      "International rollout success",
    ],
    services: ["Display Cases", "Shop Furniture", "Lighting Design", "Global Rollout"],
    images: [
      "https://kng-visual.de/wp-content/uploads/2025/03/lindt7-768x428.jpg",
      "https://kng-visual.de/wp-content/uploads/2025/03/kng-gallery-2-768x669.jpg",
      "https://kng-visual.de/wp-content/uploads/2025/03/kng-bildgallery-4-768x670.jpg",
    ],
  },
  hugoboss: {
    id: "hugoboss",
    name: "Hugo Boss",
    title: "Hugo Boss – Sophisticated Spaces",
    subtitle: "Premium Retail Furniture for Luxury Fashion",
    category: "Luxury Fashion",
    year: "2024",
    location: "International",
    description:
      "For Hugo Boss, we developed high-end retail furniture that embodies the brand's sophisticated and modern aesthetic. Clean lines, premium materials, and attention to detail create an environment worthy of the Hugo Boss brand.",
    challenge:
      "Meeting the exacting standards of a luxury fashion brand while ensuring durability for high-traffic retail environments.",
    solution:
      "Custom furniture crafted from premium materials with meticulous finishing, combining aesthetics with commercial durability.",
    results: [
      "Premium brand environment achieved",
      "Positive feedback from brand team",
      "Extended to multiple flagship stores",
      "Industry recognition for design excellence",
    ],
    services: ["Retail Furniture", "Fixture Design", "Premium Materials", "Quality Control"],
    images: [
      "https://kng-visual.de/wp-content/uploads/2025/03/kng-bildgallery-4-768x670.jpg",
      "https://kng-visual.de/wp-content/uploads/2025/03/kng-gallery-4-768x675.jpg",
      "https://kng-visual.de/wp-content/uploads/2025/03/kng-gallery-3-768x673.jpg",
    ],
  },
  vfb: {
    id: "vfb",
    name: "VfB Stuttgart",
    title: "MHP Arena Renovation",
    subtitle: "Functional and Stylish Furnishings for VfB Stuttgart",
    category: "Sports & Entertainment",
    year: "2024",
    location: "Stuttgart, Germany",
    description:
      "For VfB Stuttgart's MHP Arena, we furnished central areas including player cabins, physio rooms, gastronomy, reception, and broadcasting rooms. Function, design, and durability were the primary focus for this prestigious sports venue.",
    challenge:
      "Creating furniture that meets the demanding requirements of a professional sports environment while maintaining design excellence.",
    solution:
      "Robust, stylish, and practical furniture precisely planned and executed to high-quality standards. Every element fulfills its task precisely.",
    results: [
      "Successfully furnished 15+ different areas",
      "Met tight installation deadlines",
      "Positive feedback from club management",
      "Featured in sports facility design publications",
    ],
    services: ["Complete Fit-Out", "Custom Furniture", "Project Management", "Fast-Track Installation"],
    images: [
      "https://kng-visual.de/wp-content/uploads/2025/03/VFB_MB_ARENA-5-e1744614940948-1024x821.jpg",
      "https://customer-assets.emergentagent.com/job_kng-enhanced-version/artifacts/cujkgj9w_stuttgart%201.jpg",
      "https://customer-assets.emergentagent.com/job_kng-enhanced-version/artifacts/y7l7mqv3_Stuttgart%202.jpg",
      "https://customer-assets.emergentagent.com/job_kng-enhanced-version/artifacts/yo30k8pi_384b9567-949f-4c82-b5e0-6ecf70d27421.jpg",
      "https://kng-visual.de/wp-content/uploads/2025/03/kng-gallery-2-768x669.jpg",
      "https://kng-visual.de/wp-content/uploads/2025/03/lindt7-768x428.jpg",
    ],
  },
  bullseye: {
    id: "bullseye",
    name: "Bullseye Sports Cafe",
    title: "Bullseye Sports Cafe",
    subtitle: "Modern Sports Cafe with Dynamic Atmosphere",
    category: "Food & Beverage",
    year: "2024",
    location: "Turkey",
    description:
      "Bullseye Sports Cafe combines contemporary design with a vibrant sports atmosphere. We created a dynamic space that serves as both a comfortable cafe and an exciting sports viewing venue. The design incorporates modern furniture, strategic lighting, and flexible layouts to accommodate both casual dining and sports entertainment.",
    challenge:
      "Designing a versatile space that functions equally well as a casual cafe during the day and an energetic sports bar during game times, while maintaining comfort and style throughout.",
    solution:
      "We implemented flexible furniture arrangements, high-quality audio-visual systems, and mood lighting that can adapt to different times of day. Custom-designed seating areas provide both intimate spaces and communal viewing zones.",
    results: [
      "Created a versatile multi-functional space",
      "Integrated modern AV technology seamlessly",
      "Designed comfortable seating for extended stays",
      "Achieved perfect balance of cafe and sports bar atmosphere",
    ],
    services: ["Interior Design", "Custom Furniture", "AV Integration", "Lighting Design"],
    video: "https://customer-assets.emergentagent.com/job_kng-enhanced-version/artifacts/fngveun7_Sports%20cafe.mp4",
    images: [],
  },
};

const ProjectDetailPage = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const project = projectsData[projectId];

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleImageClick = (index) => {
    setCurrentImageIndex(index);
    setSelectedImage(project.images[index]);
  };

  const handleNextImage = (e) => {
    if (e) e.stopPropagation();
    const nextIndex = (currentImageIndex + 1) % project.images.length;
    setCurrentImageIndex(nextIndex);
    setSelectedImage(project.images[nextIndex]);
  };

  const handlePrevImage = (e) => {
    if (e) e.stopPropagation();
    const prevIndex = (currentImageIndex - 1 + project.images.length) % project.images.length;
    setCurrentImageIndex(prevIndex);
    setSelectedImage(project.images[prevIndex]);
  };

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Project Not Found</h1>
          <Button onClick={() => navigate("/")}>Back to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header scrolled={scrolled} />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-6">
          <Button
            variant="outline"
            onClick={() => navigate("/projects")}
            className="mb-8 text-white border-white hover:bg-white/10"
          >
            <ArrowLeft className="mr-2" size={18} />
            Back to Projects
          </Button>

          <div className="max-w-4xl">
            <Badge className="bg-[#00d4aa] text-white mb-4">{project.category}</Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">{project.title}</h1>
            <p className="text-xl text-gray-300 mb-8">{project.subtitle}</p>

            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center space-x-2">
                <Calendar size={18} className="text-[#00d4aa]" />
                <span>{project.year}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={18} className="text-[#00d4aa]" />
                <span>{project.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users size={18} className="text-[#00d4aa]" />
                <span>{project.name}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Image or Video */}
      <section className="-mt-16 relative z-10">
        <div className="container mx-auto px-6">
          {project.video ? (
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <video
                controls
                autoPlay
                muted
                className="w-full h-[600px] object-cover"
              >
                <source src={project.video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          ) : (
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group cursor-pointer"
              onClick={() => setSelectedImage(project.images[0])}>
              <img
                src={project.images[0]}
                alt={project.name}
                className="w-full max-h-[600px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          )}
        </div>
      </section>

      {/* Project Details */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 max-w-7xl mx-auto">
            {/* Main Content */}
            <div className="md:col-span-2 space-y-12">
              {/* Description */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Project Overview</h2>
                <p className="text-gray-700 leading-relaxed text-lg">{project.description}</p>
              </div>

              {/* Challenge */}
              <Card className="bg-white border-l-4 border-[#00d4aa]">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">The Challenge</h3>
                  <p className="text-gray-700 leading-relaxed">{project.challenge}</p>
                </CardContent>
              </Card>

              {/* Solution */}
              <Card className="bg-gradient-to-br from-[#00d4aa]/5 to-[#00a88a]/5 border-0">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Solution</h3>
                  <p className="text-gray-700 leading-relaxed">{project.solution}</p>
                </CardContent>
              </Card>

              {/* Results */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Results & Impact</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {project.results.map((result, index) => (
                    <Card key={index} className="bg-white hover:shadow-lg transition-shadow">
                      <CardContent className="p-6 flex items-start space-x-3">
                        <div className="bg-[#00d4aa] text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-1">
                          ✓
                        </div>
                        <p className="text-gray-700">{result}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Project Brief */}
              {(project.materials || project.scope) && (
                <Card className="bg-gradient-to-br from-[#00d4aa]/10 to-[#00a88a]/10 border-[#00d4aa]/20">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Project Brief</h3>
                    <div className="space-y-4">
                      {project.scope && (
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <Package size={18} className="text-[#00d4aa]" />
                            <span className="font-semibold text-gray-900">Scope</span>
                          </div>
                          <p className="text-sm text-gray-700 leading-relaxed">{project.scope}</p>
                        </div>
                      )}
                      {project.materials && (
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <Wrench size={18} className="text-[#00d4aa]" />
                            <span className="font-semibold text-gray-900">Key Materials</span>
                          </div>
                          <ul className="text-sm text-gray-700 space-y-1">
                            {project.materials.map((material, idx) => (
                              <li key={idx} className="flex items-start space-x-2">
                                <span className="text-[#00d4aa] mt-1">•</span>
                                <span>{material}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Services */}
              <Card className="bg-white">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Services Provided</h3>
                  <div className="space-y-3">
                    {project.services.map((service, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-[#00d4aa] rounded-full"></div>
                        <span className="text-gray-700">{service}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-4">Interested in Similar Work?</h3>
                  <p className="text-gray-300 mb-6 text-sm">
                    Let's discuss how we can bring your retail vision to life.
                  </p>
                  <Button
                    onClick={() => {
                      navigate("/");
                      setTimeout(() => {
                        const contactSection = document.getElementById("contact");
                        if (contactSection) {
                          contactSection.scrollIntoView({ behavior: "smooth" });
                        }
                      }, 300);
                    }}
                    className="w-full bg-[#00d4aa] hover:bg-[#00c199] text-white"
                  >
                    Get In Touch
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Project Gallery</h2>
            {project.images && project.images.length > 0 ? (
              <div className="grid md:grid-cols-3 gap-6">
                {project.images.map((image, index) => (
                  <div
                    key={index}
                    className="relative rounded-xl overflow-hidden shadow-lg group cursor-pointer"
                    onClick={() => handleImageClick(index)}
                  >
                    <img
                      src={image}
                      alt={`${project.name} ${index + 1}`}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <span className="text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        View Larger
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-xl">
                <p className="text-gray-600 text-lg">More images coming soon! Contact us to learn more about this project.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Image Modal with Arrow Navigation */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden p-0 bg-black/95">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="text-white" size={24} />
          </button>
          
          {selectedImage && project.images && project.images.length > 1 && (
            <>
              {/* Previous Arrow */}
              <button
                onClick={handlePrevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-sm"
              >
                <ChevronLeft className="text-white" size={32} />
              </button>
              
              {/* Next Arrow */}
              <button
                onClick={handleNextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-sm"
              >
                <ChevronRight className="text-white" size={32} />
              </button>
            </>
          )}
          
          {selectedImage && (
            <div className="flex items-center justify-center min-h-[80vh] p-4">
              <img
                src={selectedImage}
                alt={project.name}
                className="max-w-full max-h-[80vh] w-auto h-auto object-contain"
              />
            </div>
          )}
          
          {/* Image Counter */}
          {project.images && project.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm">
              <span className="text-white text-sm font-medium">
                {currentImageIndex + 1} / {project.images.length}
              </span>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default ProjectDetailPage;
