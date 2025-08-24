import { 
  type User, 
  type InsertUser,
  type ArtStyle,
  type InsertArtStyle,
  type Classification,
  type InsertClassification
} from "@shared/schema";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Art styles
  getAllArtStyles(): Promise<ArtStyle[]>;
  getArtStyleById(id: string): Promise<ArtStyle | undefined>;
  getArtStyleByName(name: string): Promise<ArtStyle | undefined>;
  getArtStylesByCategory(category: string): Promise<ArtStyle[]>;
  getArtStylesByRegion(region: string): Promise<ArtStyle[]>;
  getArtStylesByState(state: string): Promise<ArtStyle[]>;
  createArtStyle(artStyle: InsertArtStyle): Promise<ArtStyle>;
  
  // Classifications
  createClassification(classification: InsertClassification): Promise<Classification>;
  getClassificationsByArtStyle(artStyleId: string): Promise<Classification[]>;
  getClassificationsByUser(userId: string): Promise<Classification[]>;
}

// Enhanced static art styles data with comprehensive metadata
const staticArtStyles: ArtStyle[] = [
  // 🎨 Painting & Scroll Arts
  {
    id: "warli-art-001",
    name: "Warli Art",
    slug: "warli-art",
    originLocation: { lat: 19.0760, lng: 72.8777 },
    description: "Ancient tribal art form using geometric patterns in white pigment on mud walls, depicting daily life and nature.",
    shortDescription: "Tribal geometric art from Maharashtra",
    funFacts: [
      "Over 3000 years old",
      "Uses rice paste and natural gum", 
      "Traditionally painted by women",
      "No religious themes, only daily life",
      "Circle represents sun and moon"
    ],
    imageUrl: "https://artbellz.com/wp-content/uploads/2024/04/Indian-tribal-Art-Warli-Painting-of-people-dancing-Painting-home-decor-white.webp",
    galleryImages: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    ],
    culturalSignificance: "Sacred art form representing harmony between humans, animals, and nature in tribal communities.",
    state: "Maharashtra",
    region: "West",
    category: "Painting",
    subcategory: "Tribal",
    materials: ["Rice paste", "Natural gum", "Mud walls", "Cow dung"],
    techniques: ["Geometric patterns", "White pigment", "Freehand drawing"],
    historicalPeriod: "Ancient",
    artists: ["Jivya Soma Mashe", "Balu Mashe"],
    festivals: ["Harvest festivals", "Marriage ceremonies"],
    isActive: true,
    popularityScore: 95,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "pochampally-ikat-001",
    name: "Pochampally Ikat",
    slug: "pochampally-ikat",
    originLocation: { lat: 17.3850, lng: 78.4867 },
    description: "Traditional tie-dye textile art creating intricate geometric patterns through resist dyeing technique.",
    shortDescription: "Tie-dye textile art from Telangana",
    funFacts: [
      "UNESCO protected craft",
      "Takes 3-4 months per saree",
      "Known as the Silk City of India",
      "Double ikat technique",
      "Geometric patterns only"
    ],
    imageUrl: "https://mapacademy.io/wp-content/uploads/2022/04/pochampally-ikat-10Thumbnail.jpg",
    galleryImages: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    ],
    culturalSignificance: "Royal patronage art form showcasing the weaving expertise passed down through generations.",
    state: "Telangana",
    region: "South",
    category: "Textile",
    subcategory: "Traditional",
    materials: ["Silk", "Cotton", "Natural dyes", "Bamboo sticks"],
    techniques: ["Resist dyeing", "Double ikat", "Hand weaving"],
    historicalPeriod: "Medieval",
    artists: ["Master weavers of Pochampally"],
    festivals: ["Bonalu", "Bathukamma"],
    isActive: true,
    popularityScore: 88,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "thanjavur-painting-001",
    name: "Thanjavur Painting",
    slug: "thanjavur-painting",
    originLocation: { lat: 10.7905, lng: 79.1378 },
    description: "Classical South Indian painting style featuring rich colors, gold foil work, and religious themes.",
    shortDescription: "Classical gold foil paintings from Tamil Nadu",
    funFacts: [
      "Uses 22-carat gold foil",
      "Semi-precious stones embedded",
      "Maratha period origin",
      "Religious themes only",
      "Three-dimensional effect"
    ],
    imageUrl: "https://5.imimg.com/data5/SELLER/Default/2023/6/318788257/ZT/MC/AM/30597499/gaja-lakshmi-tanjore-painting.jpg",
    galleryImages: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    ],
    culturalSignificance: "Sacred art form depicting Hindu deities, essential for temple decoration and spiritual practices.",
    state: "Tamil Nadu",
    region: "South",
    category: "Painting",
    subcategory: "Classical",
    materials: ["Gold foil", "Semi-precious stones", "Natural pigments", "Wooden board"],
    techniques: ["Gold foil application", "Stone embedding", "Relief work"],
    historicalPeriod: "Medieval",
    artists: ["Traditional Thanjavur artists"],
    festivals: ["Pongal", "Tamil New Year"],
    isActive: true,
    popularityScore: 92,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "madhubani-painting-001",
    name: "Madhubani Painting",
    slug: "madhubani-painting",
    originLocation: { lat: 26.3598, lng: 86.0661 },
    description: "Vibrant folk art from Bihar featuring nature and mythology themes using fingers, twigs, and matchsticks.",
    shortDescription: "Vibrant folk art from Bihar",
    funFacts: [
      "Originally done on mud walls",
      "No blank spaces left",
      "Passed mother to daughter",
      "Five distinct styles",
      "Natural colors only"
    ],
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4sVlLc1XrhZXvPk3haP-bMeL0eqlGsZuRbQ&s",
    galleryImages: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    ],
    culturalSignificance: "Wedding and festival art form expressing folk beliefs and celebrating life events in rural communities.",
    state: "Bihar",
    region: "East",
    category: "Painting",
    subcategory: "Folk",
    materials: ["Natural pigments", "Rice paste", "Cow dung", "Twigs"],
    techniques: ["Finger painting", "Double line drawing", "Geometric patterns"],
    historicalPeriod: "Ancient",
    artists: ["Sita Devi", "Ganga Devi", "Bharati Dayal"],
    festivals: ["Chhath Puja", "Bihar Diwas"],
    isActive: true,
    popularityScore: 90,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "kalamkari-001",
    name: "Kalamkari",
    slug: "kalamkari",
    originLocation: { lat: 15.9129, lng: 79.7400 },
    description: "Hand-painted textile art using natural dyes and depicting mythological stories and nature motifs.",
    shortDescription: "Hand-painted textile art from Andhra Pradesh",
    funFacts: [
      "23-step process",
      "Uses bamboo pen",
      "Persian influence",
      "Two main styles",
      "Natural mordants"
    ],
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZEbHyRDj6i9GLO3ldR0kd1opqHAJOx7iCNw&s",
    galleryImages: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    ],
    culturalSignificance: "Storytelling tradition through cloth, preserving ancient epics and connecting communities to their heritage.",
    state: "Andhra Pradesh",
    region: "South",
    category: "Textile",
    subcategory: "Traditional",
    materials: ["Cotton cloth", "Natural dyes", "Bamboo pen", "Mordants"],
    techniques: ["Hand painting", "Block printing", "Resist dyeing"],
    historicalPeriod: "Medieval",
    artists: ["Traditional Kalamkari artists"],
    festivals: ["Ugadi", "Sankranti"],
    isActive: true,
    popularityScore: 87,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "pattachitra-001",
    name: "Pattachitra",
    slug: "pattachitra",
    originLocation: { lat: 19.8135, lng: 85.0859 },
    description: "Traditional scroll painting from Odisha featuring mythological narratives with intricate details and vibrant colors.",
    shortDescription: "Traditional scroll paintings from Odisha",
    funFacts: [
      "Cloth canvas preparation",
      "Natural stone colors",
      "No pencil sketches",
      "Jagannath temple connection",
      "Storytelling tradition"
    ],
    imageUrl: "https://hobbyindia.store/cdn/shop/products/C1195_1200x1200.jpg?v=1720769027",
    galleryImages: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    ],
    culturalSignificance: "Temple art form narrating Jagannath legends, integral to Odishan religious and cultural identity.",
    state: "Odisha",
    region: "East",
    category: "Painting",
    subcategory: "Traditional",
    materials: ["Cloth canvas", "Natural stone colors", "Gum", "Tamarind seeds"],
    techniques: ["Scroll painting", "Natural pigments", "Fine brushwork"],
    historicalPeriod: "Medieval",
    artists: ["Traditional Pattachitra artists"],
    festivals: ["Rath Yatra", "Jagannath Temple festivals"],
    isActive: true,
    popularityScore: 85,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "gond-art-001",
    name: "Gond Art",
    slug: "gond-art",
    originLocation: { lat: 22.9734, lng: 78.6569 },
    description: "Tribal art form using dots and lines to create intricate patterns depicting folklore and nature.",
    shortDescription: "Tribal dot and line art from Central India",
    funFacts: [
      "Signature dot technique",
      "Natural colors from earth",
      "Dreamtime stories",
      "Nature connection",
      "Contemporary adaptations"
    ],
    imageUrl: "https://www.memeraki.com/cdn/shop/files/Bonds-of-Beauty-Gond-Art-Expressions-by-Kailash-Pradhan-2_800x.png?v=1726338113",
    galleryImages: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    ],
    culturalSignificance: "Spiritual connection to nature and ancestors, preserving tribal wisdom and environmental knowledge.",
    state: "Madhya Pradesh",
    region: "Central",
    category: "Painting",
    subcategory: "Tribal",
    materials: ["Natural earth colors", "Cow dung", "Rice paste", "Bamboo sticks"],
    techniques: ["Dot painting", "Line work", "Pattern creation"],
    historicalPeriod: "Ancient",
    artists: ["Jangarh Singh Shyam", "Bhajju Shyam", "Durga Bai"],
    festivals: ["Tribal festivals", "Nature worship"],
    isActive: true,
    popularityScore: 89,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "pichwai-painting-001",
    name: "Pichwai Painting",
    slug: "pichwai-painting",
    originLocation: { lat: 24.5854, lng: 73.7125 },
    description: "Devotional art form depicting Lord Krishna, traditionally hung behind temple deities with seasonal themes.",
    shortDescription: "Devotional Krishna art from Rajasthan",
    funFacts: [
      "Nathdwara tradition",
      "Seasonal festivals depicted",
      "Intricate cloth work",
      "Temple decoration",
      "Devotional purpose"
    ],
    imageUrl: "https://cdn.shopify.com/s/files/1/0259/9737/7594/files/11c_a355f480-8a4e-46db-98a9-e8d4fb1e09d6_300x@2x.jpg?v=1693132118",
    galleryImages: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    ],
    culturalSignificance: "Temple worship art expressing devotion to Krishna, marking religious festivals and seasonal celebrations.",
    state: "Rajasthan",
    region: "North",
    category: "Painting",
    subcategory: "Religious",
    materials: ["Cloth", "Natural pigments", "Gold leaf", "Stone colors"],
    techniques: ["Cloth painting", "Gold work", "Fine detailing"],
    historicalPeriod: "Medieval",
    artists: ["Traditional Pichwai artists"],
    festivals: ["Janmashtami", "Holi", "Diwali"],
    isActive: true,
    popularityScore: 86,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  // Additional Regional Art Forms
  {
    id: "cheriyal-scroll-001",
    name: "Cheriyal Scroll Paintings",
    slug: "cheriyal-scroll-paintings",
    originLocation: { lat: 18.994, lng: 78.89 },
    description: "Narrative Nakashi scrolls illustrating epics and caste-based tales, traditionally used by storytellers.",
    shortDescription: "Narrative scroll paintings from Telangana",
    funFacts: [
      "Traditionally painted on khadi scrolls",
      "Commissioned for itinerant bards",
      "Bold outlines and flat fills",
      "Storytelling tradition",
      "Caste-based narratives"
    ],
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    galleryImages: [],
    culturalSignificance: "Traditional storytelling art form preserving oral narratives and cultural heritage.",
    state: "Telangana",
    region: "South",
    category: "Painting",
    subcategory: "Folk",
    materials: ["Khadi cloth", "Natural pigments", "Rice paste", "Gum"],
    techniques: ["Scroll painting", "Narrative art", "Flat perspective"],
    historicalPeriod: "Medieval",
    artists: ["Traditional Nakashi artists"],
    festivals: ["Local storytelling festivals"],
    isActive: true,
    popularityScore: 75,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "nirmal-paintings-001",
    name: "Nirmal Paintings",
    slug: "nirmal-paintings",
    originLocation: { lat: 19.095, lng: 78.344 },
    description: "Mythological and nature themes on wood panels using bright hues and a distinct golden backdrop.",
    shortDescription: "Wood panel paintings from Telangana",
    funFacts: [
      "Shares lineage with Nirmal toys",
      "Patronized by local courts",
      "Natural pigments and gold tones",
      "Wood panel base",
      "Mythological themes"
    ],
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    galleryImages: [],
    culturalSignificance: "Royal patronage art form showcasing traditional painting techniques on wooden surfaces.",
    state: "Telangana",
    region: "South",
    category: "Painting",
    subcategory: "Traditional",
    materials: ["Wood panels", "Natural pigments", "Gold leaf", "Lacquer"],
    techniques: ["Wood painting", "Gold work", "Lacquer finish"],
    historicalPeriod: "Medieval",
    artists: ["Traditional Nirmal artists"],
    festivals: ["Local cultural festivals"],
    isActive: true,
    popularityScore: 70,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "bidriware-001",
    name: "Bidriware",
    slug: "bidriware",
    originLocation: { lat: 17.385, lng: 78.486 },
    description: "Blackened metalware with silver inlay; Deccan courts popularized its patronage and trade.",
    shortDescription: "Metal inlay work from Telangana",
    funFacts: [
      "Alloy is darkened using special soil",
      "Floral and geometric inlay patterns",
      "Closely tied to Deccan sultanate",
      "Silver inlay technique",
      "Traditional metalwork"
    ],
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    galleryImages: [],
    culturalSignificance: "Traditional metalwork art form showcasing Deccan craftsmanship and cultural heritage.",
    state: "Telangana",
    region: "South",
    category: "Sculpture",
    subcategory: "Metalwork",
    materials: ["Zinc alloy", "Silver", "Copper", "Special soil"],
    techniques: ["Metal casting", "Silver inlay", "Oxidation"],
    historicalPeriod: "Medieval",
    artists: ["Traditional Bidri artisans"],
    festivals: ["Local craft festivals"],
    isActive: true,
    popularityScore: 68,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "kondapalli-toys-001",
    name: "Kondapalli Toys",
    slug: "kondapalli-toys",
    originLocation: { lat: 16.62, lng: 80.534 },
    description: "Hand-carved softwood figurines and sets; bright storytelling dioramas.",
    shortDescription: "Wooden toys from Andhra Pradesh",
    funFacts: [
      "Made from 'Tella Poniki' softwood",
      "Village tableaux and mythic sets",
      "Lightweight and collectible",
      "Traditional toy making",
      "Storytelling through toys"
    ],
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
    galleryImages: [],
    culturalSignificance: "Traditional toy-making craft preserving cultural stories and providing livelihood to artisans.",
    state: "Andhra Pradesh",
    region: "South",
    category: "Sculpture",
    subcategory: "Toy Making",
    materials: ["Tella Poniki wood", "Natural dyes", "Lacquer", "Bamboo tools"],
    techniques: ["Wood carving", "Painting", "Assembly"],
    historicalPeriod: "Medieval",
    artists: ["Traditional Kondapalli artisans"],
    festivals: ["Local toy festivals"],
    isActive: true,
    popularityScore: 72,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

export class MemStorage implements IStorage {
  private users: User[] = [];
  private artStyles: ArtStyle[] = [...staticArtStyles];
  private classifications: Classification[] = [];
  private nextId = 1;

  private generateId(): string {
    return `id-${this.nextId++}`;
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.find(user => user.id === id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return this.users.find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = {
      id: this.generateId(),
      ...insertUser
    };
    this.users.push(user);
    return user;
  }

  async getAllArtStyles(): Promise<ArtStyle[]> {
    return [...this.artStyles];
  }

  async getArtStyleById(id: string): Promise<ArtStyle | undefined> {
    return this.artStyles.find(style => style.id === id);
  }

  async getArtStyleByName(name: string): Promise<ArtStyle | undefined> {
    return this.artStyles.find(style => style.name === name);
  }

  async getArtStylesByCategory(category: string): Promise<ArtStyle[]> {
    return this.artStyles.filter(style => style.category === category);
  }

  async getArtStylesByRegion(region: string): Promise<ArtStyle[]> {
    return this.artStyles.filter(style => style.region === region);
  }

  async getArtStylesByState(state: string): Promise<ArtStyle[]> {
    return this.artStyles.filter(style => style.state === state);
  }

  async createArtStyle(insertArtStyle: InsertArtStyle): Promise<ArtStyle> {
    const artStyle: ArtStyle = {
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date(),
      ...insertArtStyle
    };
    this.artStyles.push(artStyle);
    return artStyle;
  }

  async createClassification(insertClassification: InsertClassification): Promise<Classification> {
    const classification: Classification = {
      id: this.generateId(),
      createdAt: new Date(),
      ...insertClassification
    };
    this.classifications.push(classification);
    return classification;
  }

  async getClassificationsByArtStyle(artStyleId: string): Promise<Classification[]> {
    return this.classifications.filter(c => c.artStyleId === artStyleId);
  }

  async getClassificationsByUser(userId: string): Promise<Classification[]> {
    return this.classifications.filter(c => c.userId === userId);
  }
}

export const storage = new MemStorage();
