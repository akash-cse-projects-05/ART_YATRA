import type { ArtStyle, ArtCategory, ArtSubcategory } from "./schema";

// Art Categories with metadata
export const ART_CATEGORIES: ArtCategory[] = [
  {
    id: "painting-001",
    name: "Painting",
    description: "Traditional and contemporary painting styles from across India",
    icon: "Palette",
    color: "#FF6B6B",
    sortOrder: 1,
    isActive: true,
    createdAt: new Date()
  },
  {
    id: "textile-001",
    name: "Textile",
    description: "Traditional textile arts including weaving, dyeing, and embroidery",
    icon: "Scissors",
    color: "#4ECDC4",
    sortOrder: 2,
    isActive: true,
    createdAt: new Date()
  },
  {
    id: "sculpture-001",
    name: "Sculpture",
    description: "Three-dimensional art forms including carving, metalwork, and pottery",
    icon: "Hammer",
    color: "#45B7D1",
    sortOrder: 3,
    isActive: true,
    createdAt: new Date()
  },
  {
    id: "craft-001",
    name: "Craft",
    description: "Traditional crafts and handmade objects",
    icon: "Tool",
    color: "#96CEB4",
    sortOrder: 4,
    isActive: true,
    createdAt: new Date()
  }
];

// Art Subcategories
export const ART_SUBCATEGORIES: ArtSubcategory[] = [
  // Painting subcategories
  {
    id: "folk-painting-001",
    categoryId: "painting-001",
    name: "Folk",
    description: "Traditional folk painting styles",
    sortOrder: 1,
    isActive: true,
    createdAt: new Date()
  },
  {
    id: "classical-painting-001",
    categoryId: "painting-001",
    name: "Classical",
    description: "Classical and traditional painting styles",
    sortOrder: 2,
    isActive: true,
    createdAt: new Date()
  },
  {
    id: "tribal-painting-001",
    categoryId: "painting-001",
    name: "Tribal",
    description: "Tribal and indigenous painting styles",
    sortOrder: 3,
    isActive: true,
    createdAt: new Date()
  },
  {
    id: "religious-painting-001",
    categoryId: "painting-001",
    name: "Religious",
    description: "Religious and devotional painting styles",
    sortOrder: 4,
    isActive: true,
    createdAt: new Date()
  },
  // Textile subcategories
  {
    id: "traditional-textile-001",
    categoryId: "textile-001",
    name: "Traditional",
    description: "Traditional textile techniques",
    sortOrder: 1,
    isActive: true,
    createdAt: new Date()
  },
  {
    id: "embroidery-textile-001",
    categoryId: "textile-001",
    name: "Embroidery",
    description: "Embroidery and needlework",
    sortOrder: 2,
    isActive: true,
    createdAt: new Date()
  },
  // Sculpture subcategories
  {
    id: "metalwork-sculpture-001",
    categoryId: "sculpture-001",
    name: "Metalwork",
    description: "Metal crafting and inlay work",
    sortOrder: 1,
    isActive: true,
    createdAt: new Date()
  },
  {
    id: "toy-making-sculpture-001",
    categoryId: "sculpture-001",
    name: "Toy Making",
    description: "Traditional toy making crafts",
    sortOrder: 2,
    isActive: true,
    createdAt: new Date()
  }
];

// Indian States and Regions mapping
export const INDIAN_REGIONS = {
  NORTH: {
    name: "North",
    states: ["Jammu & Kashmir", "Himachal Pradesh", "Punjab", "Uttarakhand", "Haryana", "Delhi", "Rajasthan", "Uttar Pradesh"],
    color: "#FF6B6B"
  },
  SOUTH: {
    name: "South", 
    states: ["Andhra Pradesh", "Telangana", "Karnataka", "Kerala", "Tamil Nadu", "Puducherry"],
    color: "#4ECDC4"
  },
  EAST: {
    name: "East",
    states: ["Bihar", "Jharkhand", "Odisha", "West Bengal", "Sikkim", "Assam", "Arunachal Pradesh", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Tripura"],
    color: "#45B7D1"
  },
  WEST: {
    name: "West",
    states: ["Maharashtra", "Gujarat", "Goa", "Dadra and Nagar Haveli", "Daman and Diu"],
    color: "#96CEB4"
  },
  CENTRAL: {
    name: "Central",
    states: ["Madhya Pradesh", "Chhattisgarh"],
    color: "#FFEAA7"
  }
};

// Historical Periods
export const HISTORICAL_PERIODS = [
  { name: "Ancient", years: "Before 500 CE", color: "#DDA0DD" },
  { name: "Medieval", years: "500 CE - 1500 CE", color: "#98D8C8" },
  { name: "Early Modern", years: "1500 CE - 1800 CE", color: "#F7DC6F" },
  { name: "Modern", years: "1800 CE - Present", color: "#BB8FCE" }
];

// Utility functions for data management
export function getRegionByState(state: string): string | null {
  for (const [region, data] of Object.entries(INDIAN_REGIONS)) {
    if (data.states.includes(state)) {
      return data.name;
    }
  }
  return null;
}

export function getRegionColor(region: string): string {
  for (const [key, data] of Object.entries(INDIAN_REGIONS)) {
    if (data.name === region) {
      return data.color;
    }
  }
  return "#CCCCCC"; // Default color
}

export function getHistoricalPeriodColor(period: string): string {
  const found = HISTORICAL_PERIODS.find(p => p.name === period);
  return found ? found.color : "#CCCCCC";
}

export function getCategoryColor(category: string): string {
  const found = ART_CATEGORIES.find(c => c.name === category);
  return found ? found.color : "#CCCCCC";
}

export function filterArtStylesByCategory(artStyles: ArtStyle[], category: string): ArtStyle[] {
  return artStyles.filter(style => style.category === category);
}

export function filterArtStylesByRegion(artStyles: ArtStyle[], region: string): ArtStyle[] {
  return artStyles.filter(style => style.region === region);
}

export function filterArtStylesByState(artStyles: ArtStyle[], state: string): ArtStyle[] {
  return artStyles.filter(style => style.state === state);
}

export function filterArtStylesBySubcategory(artStyles: ArtStyle[], subcategory: string): ArtStyle[] {
  return artStyles.filter(style => style.subcategory === subcategory);
}

export function filterArtStylesByHistoricalPeriod(artStyles: ArtStyle[], period: string): ArtStyle[] {
  return artStyles.filter(style => style.historicalPeriod === period);
}

export function sortArtStylesByPopularity(artStyles: ArtStyle[]): ArtStyle[] {
  return [...artStyles].sort((a, b) => (b.popularityScore || 0) - (a.popularityScore || 0));
}

export function sortArtStylesByName(artStyles: ArtStyle[]): ArtStyle[] {
  return [...artStyles].sort((a, b) => a.name.localeCompare(b.name));
}

export function searchArtStyles(artStyles: ArtStyle[], query: string): ArtStyle[] {
  const lowerQuery = query.toLowerCase();
  return artStyles.filter(style => 
    style.name.toLowerCase().includes(lowerQuery) ||
    style.description.toLowerCase().includes(lowerQuery) ||
    style.state.toLowerCase().includes(lowerQuery) ||
    style.category.toLowerCase().includes(lowerQuery) ||
    style.subcategory?.toLowerCase().includes(lowerQuery) ||
    style.materials?.some(material => material.toLowerCase().includes(lowerQuery)) ||
    style.techniques?.some(technique => technique.toLowerCase().includes(lowerQuery))
  );
}

export function getArtStyleStats(artStyles: ArtStyle[]) {
  const stats = {
    total: artStyles.length,
    byCategory: {} as Record<string, number>,
    byRegion: {} as Record<string, number>,
    byState: {} as Record<string, number>,
    byHistoricalPeriod: {} as Record<string, number>,
    active: artStyles.filter(s => s.isActive).length,
    inactive: artStyles.filter(s => !s.isActive).length
  };

  artStyles.forEach(style => {
    // Category stats
    stats.byCategory[style.category] = (stats.byCategory[style.category] || 0) + 1;
    
    // Region stats
    if (style.region) {
      stats.byRegion[style.region] = (stats.byRegion[style.region] || 0) + 1;
    }
    
    // State stats
    stats.byState[style.state] = (stats.byState[style.state] || 0) + 1;
    
    // Historical period stats
    if (style.historicalPeriod) {
      stats.byHistoricalPeriod[style.historicalPeriod] = (stats.byHistoricalPeriod[style.historicalPeriod] || 0) + 1;
    }
  });

  return stats;
}

export function getPopularArtStyles(artStyles: ArtStyle[], limit: number = 5): ArtStyle[] {
  return sortArtStylesByPopularity(artStyles).slice(0, limit);
}

export function getRecentArtStyles(artStyles: ArtStyle[], limit: number = 5): ArtStyle[] {
  return [...artStyles]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
}

export function getArtStylesByMaterials(artStyles: ArtStyle[], materials: string[]): ArtStyle[] {
  return artStyles.filter(style => 
    style.materials?.some(material => 
      materials.some(searchMaterial => 
        material.toLowerCase().includes(searchMaterial.toLowerCase())
      )
    )
  );
}

export function getArtStylesByTechniques(artStyles: ArtStyle[], techniques: string[]): ArtStyle[] {
  return artStyles.filter(style => 
    style.techniques?.some(technique => 
      techniques.some(searchTechnique => 
        technique.toLowerCase().includes(searchTechnique.toLowerCase())
      )
    )
  );
}

export function getArtStylesByFestivals(artStyles: ArtStyle[], festivals: string[]): ArtStyle[] {
  return artStyles.filter(style => 
    style.festivals?.some(festival => 
      festivals.some(searchFestival => 
        festival.toLowerCase().includes(searchFestival.toLowerCase())
      )
    )
  );
}

// Data validation utilities
export function validateArtStyle(artStyle: Partial<ArtStyle>): string[] {
  const errors: string[] = [];

  if (!artStyle.name) errors.push("Name is required");
  if (!artStyle.slug) errors.push("Slug is required");
  if (!artStyle.description) errors.push("Description is required");
  if (!artStyle.state) errors.push("State is required");
  if (!artStyle.category) errors.push("Category is required");
  if (!artStyle.originLocation) errors.push("Origin location is required");
  if (!artStyle.funFacts || artStyle.funFacts.length === 0) errors.push("At least one fun fact is required");
  if (!artStyle.culturalSignificance) errors.push("Cultural significance is required");

  return errors;
}

export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

// Export constants for easy access
export const CATEGORIES = ART_CATEGORIES.map(c => c.name);
export const SUBCATEGORIES = ART_SUBCATEGORIES.map(s => s.name);
export const REGIONS = Object.values(INDIAN_REGIONS).map(r => r.name);
export const STATES = Object.values(INDIAN_REGIONS).flatMap(r => r.states);
export const PERIODS = HISTORICAL_PERIODS.map(p => p.name);


