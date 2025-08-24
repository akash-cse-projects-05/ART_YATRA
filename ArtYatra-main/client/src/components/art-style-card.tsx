import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, MapPin, Star } from "lucide-react";
import type { ArtStyle } from "@shared/schema";

interface ArtStyleCardProps {
  artStyle: ArtStyle;
  isHighlighted?: boolean;
  showFullDetails?: boolean;
}

// Sample image URLs for different art styles
const getArtStyleImage = (artStyleName: string): string => {
  const imageMap: Record<string, string> = {
    'Warli Art': 'https://artbellz.com/wp-content/uploads/2024/04/Indian-tribal-Art-Warli-Painting-of-people-dancing-Painting-home-decor-white.webp',
    'Pochampally Ikat': 'https://mapacademy.io/wp-content/uploads/2022/04/pochampally-ikat-10Thumbnail.jpg',
    'Thanjavur Painting': 'https://5.imimg.com/data5/SELLER/Default/2023/6/318788257/ZT/MC/AM/30597499/gaja-lakshmi-tanjore-painting.jpg',
    'Madhubani Painting': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4sVlLc1XrhZXvPk3haP-bMeL0eqlGsZuRbQ&s',
    'Kalamkari': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZEbHyRDj6i9GLO3ldR0kd1opqHAJOx7iCNw&s',
    'Pattachitra': 'https://hobbyindia.store/cdn/shop/products/C1195_1200x1200.jpg?v=1720769027',
    'Gond Art': 'https://www.memeraki.com/cdn/shop/files/Bonds-of-Beauty-Gond-Art-Expressions-by-Kailash-Pradhan-2_800x.png?v=1726338113',
    'Pichwai Painting': 'https://cdn.shopify.com/s/files/1/0259/9737/7594/files/11c_a355f480-8a4e-46db-98a9-e8d4fb1e09d6_300x@2x.jpg?v=1693132118',
  };
  
  return imageMap[artStyleName] || 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400';
};

const getMarkerColor = (artStyleName: string) => {
  const colorMap: Record<string, string> = {
    'Warli Art': 'bg-orange-500',
    'Pochampally Ikat': 'bg-orange-600',
    'Thanjavur Painting': 'bg-orange-400',
    'Madhubani Painting': 'bg-orange-700',
    'Kalamkari': 'bg-orange-300',
    'Pattachitra': 'bg-blue-500',
    'Gond Art': 'bg-green-600',
    'Pichwai Painting': 'bg-orange-500',
  };
  
  return colorMap[artStyleName] || 'bg-orange-500';
};

const getGradientClass = (artStyleName: string) => {
  const gradientMap: Record<string, string> = {
    'Warli Art': 'gradient-warli',
    'Pochampally Ikat': 'gradient-pochampally',
    'Thanjavur Painting': 'gradient-thanjavur',
    'Madhubani Painting': 'gradient-madhubani',
    'Kalamkari': 'gradient-kalamkari',
    'Pattachitra': 'gradient-pattachitra',
    'Gond Art': 'gradient-gond',
    'Pichwai Painting': 'gradient-pichwai',
  };
  
  return gradientMap[artStyleName] || 'gradient-warli';
};

export default function ArtStyleCard({ 
  artStyle, 
  isHighlighted = false, 
  showFullDetails = false 
}: ArtStyleCardProps) {
  const markerColorClass = getMarkerColor(artStyle.name);
  const gradientClass = getGradientClass(artStyle.name);
  const imageUrl = artStyle.imageUrl || getArtStyleImage(artStyle.name);
  
  return (
    <Card 
      className={`card-hover bg-white shadow-lg overflow-hidden border-0 ${
        isHighlighted ? 'ring-4 ring-yellow-400 ring-offset-2 shadow-2xl' : ''
      }`}
      data-testid={`card-art-style-${artStyle.id}`}
    >
      {/* Image with overlay */}
      <div className="relative overflow-hidden">
        <img 
          src={imageUrl} 
          alt={`${artStyle.name} example`}
          className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
          data-testid={`img-art-style-${artStyle.id}`}
        />
        
        {/* Gradient overlay */}
        <div className={`absolute inset-0 ${gradientClass} opacity-20`}></div>
        
        {/* Highlighted badge */}
        {isHighlighted && (
          <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold flex items-center shadow-lg">
            <Star className="mr-1" size={14} />
            Matched!
          </div>
        )}
        
        {/* Location badge */}
        <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-gray-800 flex items-center shadow-lg">
          <MapPin className="mr-1 text-orange-500" size={14} />
          {artStyle.state}
        </div>
      </div>
      
      <CardContent className="p-6">
        {/* Header with marker */}
        <div className="flex items-center mb-4">
          <div className={`w-4 h-4 ${markerColorClass} rounded-full mr-3 shadow-lg`} />
          <h4 className="text-xl font-display font-bold text-gray-800" data-testid={`text-name-${artStyle.id}`}>
            {artStyle.name}
          </h4>
          {isHighlighted && (
            <Sparkles className="ml-2 text-yellow-500" size={20} />
          )}
        </div>
        
        {/* Location */}
        <p className="text-gray-600 text-sm mb-4 flex items-center" data-testid={`text-location-${artStyle.id}`}>
          <MapPin className="mr-1 text-orange-500" size={14} />
          {artStyle.state}, India
        </p>
        
        {/* Description */}
        <p className="text-gray-700 mb-6 leading-relaxed" data-testid={`text-description-${artStyle.id}`}>
          {artStyle.description}
        </p>
        
        {/* Fun Facts */}
        <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-4 rounded-xl border border-orange-100">
          <h5 className="font-semibold text-gray-800 mb-3 flex items-center">
            <Sparkles className="mr-2 text-orange-500" size={16} />
            Fun Facts
          </h5>
          <ul className="text-sm text-gray-700 space-y-2" data-testid={`list-fun-facts-${artStyle.id}`}>
            {Array.isArray(artStyle.funFacts) ? (
              artStyle.funFacts.map((fact, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-orange-500 mr-2 mt-1">•</span>
                  <span>{fact}</span>
                </li>
              ))
            ) : (
              <li className="flex items-start">
                <span className="text-orange-500 mr-2 mt-1">•</span>
                <span>Rich cultural heritage and traditional significance</span>
              </li>
            )}
          </ul>
        </div>
        
        {/* Cultural Significance (if showFullDetails) */}
        {showFullDetails && artStyle.culturalSignificance && (
          <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
            <h5 className="font-semibold text-gray-800 mb-2 flex items-center">
              <Star className="mr-2 text-blue-500" size={16} />
              Cultural Significance
            </h5>
            <p className="text-sm text-gray-700 leading-relaxed" data-testid={`text-cultural-significance-${artStyle.id}`}>
              {artStyle.culturalSignificance}
            </p>
          </div>
        )}
        
        {/* Style indicator */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 ${markerColorClass} rounded-full`}></div>
            <span className="text-xs text-gray-500 font-medium">Traditional Indian Art</span>
          </div>
          {isHighlighted && (
            <div className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full font-medium">
              AI Matched
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
