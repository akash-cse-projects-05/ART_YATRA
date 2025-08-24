import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Palette, Search, MapPin, Database, Sparkles, ArrowRight } from "lucide-react";
import FileUpload from "@/components/file-upload";
import ArtStyleCard from "@/components/art-style-card";
import LoadingSpinner from "@/components/loading-spinner";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import type { ArtStyle } from "@shared/schema";

export default function Home() {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  }
  
  const [, setLocation] = useLocation();
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isClassifying, setIsClassifying] = useState(false);
  const [animationDelay, setAnimationDelay] = useState(0);

  const { data: artStyles = [], isLoading: artStylesLoading } = useQuery<ArtStyle[]>({
    queryKey: ["/api/artstyles"],
  });

  // Add staggered animation delay for cards
  useEffect(() => {
    const timer = setTimeout(() => setAnimationDelay(200), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleImageUpload = (imageData: string) => {
    setUploadedImage(imageData);
  };

  const handleClassify = async () => {
    if (!uploadedImage) return;

    setIsClassifying(true);

    try {
      const base64Data = uploadedImage.split(",")[1];
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const file = new File([byteArray], "artwork.jpg", { type: "image/jpeg" });

      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("/api/classify", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Classification failed");
      }

      const result = await response.json();

      sessionStorage.setItem("classificationResult", JSON.stringify(result));
      sessionStorage.setItem("uploadedImage", uploadedImage);
      setLocation("/map");
    } catch (error) {
      console.error("Classification error:", error);
      alert("Failed to classify artwork. Please try again.");
    } finally {
      setIsClassifying(false);
    }
  };

  const resetUpload = () => {
    setUploadedImage(null);
  };

  if (isClassifying) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 flex items-center justify-center">
        <LoadingSpinner
          text="Analyzing your artwork..."
          subtitle="Our AI is identifying the art style and cultural origins"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50">
      {/* Enhanced Navigation */}
      <nav className="nav-enhanced shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Palette className="text-orange-500" size={32} />
                <Sparkles className="absolute -top-1 -right-1 text-yellow-400" size={16} />
              </div>
              <h1 className="text-2xl font-display font-bold text-gray-800 text-shadow">
                ArtYatra
              </h1>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#home" className="text-gray-700 hover:text-orange-500 transition-colors duration-300 font-medium">
                Home
              </a>
              <Button 
                onClick={handleLogout} 
                className="btn-enhanced bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <section className="gradient-bg text-white py-24 relative overflow-hidden">
        <div className="gradient-bg-content container mx-auto px-4 text-center">
          <div className="fade-in">
            <div className="mb-6">
              <Sparkles className="inline-block text-yellow-300 mb-4" size={48} />
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 text-shadow-lg">
              Discover India's Rich
              <span className="block text-yellow-200">Artistic Heritage</span>
            </h1>
            <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto opacity-95 leading-relaxed">
              Upload artwork images and explore their origins through AI-powered classification and interactive mapping
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                className="btn-enhanced bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                onClick={() => document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Upload className="mr-2" size={20} />
                Start Your Journey
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Upload Section */}
      <section id="upload-section" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mb-6">
                <Upload className="text-white" size={32} />
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-6 text-shadow">
                Start Your Art Journey
              </h2>
              <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
                Upload an image of Indian artwork to discover its style and cultural origins through our advanced AI
              </p>
            </div>

            <Card className="bg-gradient-to-br from-orange-50 to-white shadow-2xl border-0 overflow-hidden">
              <CardContent className="p-8">
                {!uploadedImage ? (
                  <FileUpload onImageUpload={handleImageUpload} />
                ) : (
                  <div className="text-center" data-testid="image-preview">
                    <div className="relative inline-block">
                      <img
                        src={uploadedImage}
                        alt="Uploaded artwork preview"
                        className="max-w-md mx-auto rounded-2xl shadow-2xl mb-8 border-4 border-white"
                        data-testid="preview-image"
                      />
                      <div className="absolute -top-4 -right-4 bg-green-500 text-white rounded-full p-2">
                        <Sparkles size={20} />
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                      <Button
                        onClick={handleClassify}
                        className="btn-enhanced bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                        data-testid="button-classify"
                      >
                        <Upload className="mr-2" size={20} />
                        Classify Artwork
                      </Button>
                      <Button 
                        onClick={resetUpload} 
                        variant="outline" 
                        className="border-2 border-gray-300 hover:border-orange-500 hover:bg-orange-50 px-8 py-3 text-lg font-semibold rounded-xl transition-all duration-300"
                        data-testid="button-reset"
                      >
                        Upload Different Image
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Enhanced Feature Cards */}
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              {/* Upload to Database Card */}
              <Card 
                className="card-hover bg-gradient-to-br from-blue-50 to-indigo-50 border-0 shadow-lg hover:shadow-2xl cursor-pointer group" 
                onClick={() => setLocation("/upload-db")}
                style={{ animationDelay: `${animationDelay}ms` }}
              >
                <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Database className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-gray-800 mb-3">Upload to Database</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Contribute your art to Swecha Corpus and help preserve India's cultural heritage
                  </p>
                  <div className="flex items-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                    <span>Contribute Now</span>
                    <ArrowRight className="ml-2" size={16} />
                  </div>
                </CardContent>
              </Card>

              {/* Explorer Card */}
              <Card 
                className="card-hover bg-gradient-to-br from-green-50 to-emerald-50 border-0 shadow-lg hover:shadow-2xl cursor-pointer group" 
                onClick={() => setLocation("/search")}
                style={{ animationDelay: `${animationDelay + 100}ms` }}
              >
                <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Search className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-gray-800 mb-3">Art Explorer</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Find art forms by category or location across Andhra Pradesh & Telangana
                  </p>
                  <div className="flex items-center text-green-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                    <span>Explore Now</span>
                    <ArrowRight className="ml-2" size={16} />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Art Styles Gallery Preview */}
            <div className="mt-20">
              <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full mb-6">
                  <Palette className="text-white" size={32} />
                </div>
                <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-800 mb-4 text-shadow">
                  Supported Art Styles
                </h3>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                  Discover the rich diversity of Indian art traditions recognized by our AI
                </p>
              </div>

              {artStylesLoading ? (
                <div className="flex justify-center">
                  <LoadingSpinner text="Loading art styles..." />
                </div>
              ) : (
                <div className="grid md:grid-cols-3 gap-8" data-testid="art-styles-grid">
                  {artStyles.slice(0, 3).map((artStyle, index) => (
                    <div 
                      key={artStyle.id} 
                      className="stagger-animation"
                      style={{ animationDelay: `${animationDelay + 200 + (index * 100)}ms` }}
                    >
                      <ArtStyleCard artStyle={artStyle} showFullDetails={false} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <Palette className="text-orange-500 mr-3" size={32} />
              <h3 className="text-2xl font-display font-bold text-white">ArtYatra</h3>
            </div>
            <p className="text-gray-300 mb-8 text-lg max-w-2xl mx-auto leading-relaxed">
              Discovering and preserving India's rich artistic heritage through cutting-edge technology and innovation
            </p>
            <div className="flex justify-center space-x-6 mb-8">
              <div className="flex items-center space-x-2 text-gray-400">
                <MapPin size={16} />
                <span>Cultural Mapping</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Sparkles size={16} />
                <span>AI Classification</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Database size={16} />
                <span>Heritage Preservation</span>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              &copy; 2025 ArtYatra. Preserving cultural heritage through innovation. 🇮🇳
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}