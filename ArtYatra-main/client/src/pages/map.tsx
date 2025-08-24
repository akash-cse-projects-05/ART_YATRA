import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle, MapPin, Sparkles, Star, Palette } from "lucide-react";
import IndiaMap from "@/components/india-map";
import ArtStyleCard from "@/components/art-style-card";
import LoadingSpinner from "@/components/loading-spinner";
import { useQuery } from "@tanstack/react-query";
import type { ArtStyle } from "@shared/schema";

interface ClassificationResult {
  classification: {
    id: string;
    confidence: number;
    reasoning: string;
  };
  artStyle: ArtStyle;
}

export default function Map() {
  const [, setLocation] = useLocation();
  const [classificationResult, setClassificationResult] = useState<ClassificationResult | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const { data: artStyles = [], isLoading: artStylesLoading } = useQuery<ArtStyle[]>({
    queryKey: ["/api/artstyles"],
  });

  useEffect(() => {
    const storedResult = sessionStorage.getItem('classificationResult');
    const storedImage = sessionStorage.getItem('uploadedImage');
    
    if (storedResult) {
      setClassificationResult(JSON.parse(storedResult));
    }
    
    if (storedImage) {
      setUploadedImage(storedImage);
    }
    
    if (!storedResult) {
      setLocation('/');
    }
  }, [setLocation]);

  const handleBackToUpload = () => {
    sessionStorage.removeItem('classificationResult');
    sessionStorage.removeItem('uploadedImage');
    setLocation('/');
  };

  if (artStylesLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 flex items-center justify-center">
        <LoadingSpinner text="Loading map data..." />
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
                <Palette className="text-orange-500" size={28} />
                <Sparkles className="absolute -top-1 -right-1 text-yellow-400" size={14} />
              </div>
              <h1 className="text-2xl font-display font-bold text-gray-800 text-shadow">
                ArtYatra
              </h1>
            </div>
            <Button 
              onClick={handleBackToUpload}
              variant="outline"
              className="btn-enhanced border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-6 py-2 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              data-testid="button-back-home"
            >
              <ArrowLeft className="mr-2" size={16} />
              Back to Upload
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        {/* Enhanced Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mb-6 shadow-lg">
            <MapPin className="text-white" size={40} />
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-800 mb-6 text-shadow">
            Art Heritage Map of India
          </h2>
          <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
            Explore the geographical origins of different Indian art styles and discover their cultural significance
          </p>
        </div>

        {/* Enhanced Classification Result Card */}
        {classificationResult && (
          <Card className="max-w-4xl mx-auto mb-12 bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 text-white shadow-2xl border-0 overflow-hidden">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
                {/* Image preview */}
                {uploadedImage && (
                  <div className="relative flex-shrink-0">
                    <img
                      src={uploadedImage}
                      alt="Uploaded artwork"
                      className="w-32 h-32 rounded-2xl object-cover border-4 border-white shadow-lg"
                    />
                    <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full p-2">
                      <CheckCircle size={20} />
                    </div>
                  </div>
                )}
                
                {/* Classification details */}
                <div className="flex-1 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start mb-4">
                    <Star className="text-yellow-300 mr-2" size={24} />
                    <h3 className="text-2xl font-display font-bold" data-testid="text-art-style">
                      {classificationResult.artStyle.name}
                    </h3>
                    <Sparkles className="text-yellow-300 ml-2" size={24} />
                  </div>
                  
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mb-4">
                    <p className="text-sm opacity-90 mb-2" data-testid="text-confidence">
                      <span className="font-semibold">AI Confidence:</span> {classificationResult.classification.confidence}%
                    </p>
                    <p className="text-sm opacity-90" data-testid="text-description">
                      Your artwork has been classified as <span className="font-semibold">{classificationResult.artStyle.name}</span> from <span className="font-semibold">{classificationResult.artStyle.state}</span>
                    </p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                    <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
                      <MapPin className="mr-2" size={16} />
                      {classificationResult.artStyle.state}
                    </div>
                    <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
                      <Palette className="mr-2" size={16} />
                      Traditional Art
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Enhanced Map Container */}
        <Card className="bg-white shadow-2xl border-0 overflow-hidden mb-16">
          <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
            <h3 className="text-xl font-display font-bold text-gray-800 flex items-center">
              <MapPin className="mr-2 text-orange-500" size={24} />
              Interactive Art Heritage Map
            </h3>
            <p className="text-gray-600 mt-2">
              Click on the map markers to explore different art styles and their origins
            </p>
          </div>
          <IndiaMap 
            artStyles={artStyles} 
            highlightedArtStyle={classificationResult?.artStyle}
          />
        </Card>

        {/* Enhanced Art Style Details Section */}
        <div className="mb-12">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full mb-6">
              <Palette className="text-white" size={32} />
            </div>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-800 mb-4 text-shadow">
              Discover All Art Styles
            </h3>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Explore the rich diversity of Indian art traditions recognized by our AI system
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artStyles.map((artStyle, index) => (
              <div 
                key={artStyle.id}
                className="stagger-animation"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ArtStyleCard 
                  artStyle={artStyle}
                  isHighlighted={classificationResult?.artStyle.id === artStyle.id}
                  showFullDetails={true}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Call to Action */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-orange-50 to-yellow-50 border-0 shadow-xl">
            <CardContent className="p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mb-6">
                <Sparkles className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold text-gray-800 mb-4">
                Ready to Discover More?
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Upload another artwork and continue your journey through India's rich artistic heritage
              </p>
              <Button 
                onClick={handleBackToUpload}
                className="btn-enhanced bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                data-testid="button-upload-another"
              >
                <ArrowLeft className="mr-2" size={20} />
                Upload Another Artwork
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
