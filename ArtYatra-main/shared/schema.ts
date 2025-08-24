import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, jsonb, timestamp, uuid, integer, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  phone: text("phone").unique(),
  email: text("email").unique(),
  createdAt: timestamp("created_at").defaultNow(),
  lastLoginAt: timestamp("last_login_at"),
});

export const artStyles = pgTable("art_styles", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(), // URL-friendly identifier
  originLocation: jsonb("origin_location").notNull(), // {lat: number, lng: number}
  description: text("description").notNull(),
  shortDescription: text("short_description"), // For cards and previews
  funFacts: jsonb("fun_facts").notNull(), // string[]
  imageUrl: text("image_url"),
  galleryImages: jsonb("gallery_images"), // string[] - multiple images
  culturalSignificance: text("cultural_significance").notNull(),
  state: text("state").notNull(),
  region: text("region"), // North, South, East, West, Central
  category: text("category").notNull(), // Painting, Textile, Sculpture, etc.
  subcategory: text("subcategory"), // Folk, Classical, Tribal, etc.
  materials: jsonb("materials"), // string[] - materials used
  techniques: jsonb("techniques"), // string[] - techniques employed
  historicalPeriod: text("historical_period"), // Ancient, Medieval, Modern
  artists: jsonb("artists"), // string[] - famous artists
  festivals: jsonb("festivals"), // string[] - associated festivals
  isActive: boolean("is_active").default(true),
  popularityScore: integer("popularity_score").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const artCategories = pgTable("art_categories", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull().unique(),
  description: text("description"),
  icon: text("icon"), // Icon identifier
  color: text("color"), // Hex color code
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const artSubcategories = pgTable("art_subcategories", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  categoryId: uuid("category_id").references(() => artCategories.id),
  name: text("name").notNull(),
  description: text("description"),
  sortOrder: integer("sort_order").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const classifications = pgTable("classifications", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  artStyleId: uuid("art_style_id").notNull().references(() => artStyles.id),
  userId: varchar("user_id").references(() => users.id),
  imageData: text("image_data").notNull(), // base64 encoded image
  imageUrl: text("image_url"), // Optional: stored image URL
  confidence: decimal("confidence", { precision: 5, scale: 2 }).notNull(),
  reasoning: text("reasoning"), // AI reasoning for classification
  metadata: jsonb("metadata"), // Additional metadata
  isVerified: boolean("is_verified").default(false),
  verifiedBy: varchar("verified_by").references(() => users.id),
  verifiedAt: timestamp("verified_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const artCollections = pgTable("art_collections", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  userId: varchar("user_id").references(() => users.id),
  isPublic: boolean("is_public").default(false),
  coverImage: text("cover_image"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const collectionItems = pgTable("collection_items", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  collectionId: uuid("collection_id").notNull().references(() => artCollections.id),
  classificationId: uuid("classification_id").notNull().references(() => classifications.id),
  addedAt: timestamp("added_at").defaultNow(),
});

export const artEvents = pgTable("art_events", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  location: jsonb("location"), // {lat: number, lng: number, address: string}
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  artStyleIds: jsonb("art_style_ids"), // uuid[]
  imageUrl: text("image_url"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const artWorkshops = pgTable("art_workshops", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  artStyleId: uuid("art_style_id").references(() => artStyles.id),
  instructor: text("instructor"),
  location: jsonb("location"),
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  maxParticipants: integer("max_participants"),
  currentParticipants: integer("current_participants").default(0),
  price: decimal("price", { precision: 10, scale: 2 }),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const artStylesRelations = relations(artStyles, ({ many }) => ({
  classifications: many(classifications),
}));

export const classificationsRelations = relations(classifications, ({ one }) => ({
  artStyle: one(artStyles, {
    fields: [classifications.artStyleId],
    references: [artStyles.id],
  }),
  user: one(users, {
    fields: [classifications.userId],
    references: [users.id],
  }),
}));

export const artCategoriesRelations = relations(artCategories, ({ many }) => ({
  subcategories: many(artSubcategories),
}));

export const artSubcategoriesRelations = relations(artSubcategories, ({ one }) => ({
  category: one(artCategories, {
    fields: [artSubcategories.categoryId],
    references: [artCategories.id],
  }),
}));

export const artCollectionsRelations = relations(artCollections, ({ many, one }) => ({
  items: many(collectionItems),
  user: one(users, {
    fields: [artCollections.userId],
    references: [users.id],
  }),
}));

export const collectionItemsRelations = relations(collectionItems, ({ one }) => ({
  collection: one(artCollections, {
    fields: [collectionItems.collectionId],
    references: [artCollections.id],
  }),
  classification: one(classifications, {
    fields: [collectionItems.classificationId],
    references: [classifications.id],
  }),
}));

// Zod schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  phone: true,
  email: true,
});

export const insertArtStyleSchema = createInsertSchema(artStyles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertClassificationSchema = createInsertSchema(classifications).omit({
  id: true,
  createdAt: true,
});

export const insertArtCategorySchema = createInsertSchema(artCategories).omit({
  id: true,
  createdAt: true,
});

export const insertArtSubcategorySchema = createInsertSchema(artSubcategories).omit({
  id: true,
  createdAt: true,
});

export const insertArtCollectionSchema = createInsertSchema(artCollections).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertArtEventSchema = createInsertSchema(artEvents).omit({
  id: true,
  createdAt: true,
});

export const insertArtWorkshopSchema = createInsertSchema(artWorkshops).omit({
  id: true,
  createdAt: true,
});

// Type exports
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertArtStyle = z.infer<typeof insertArtStyleSchema>;
export type ArtStyle = typeof artStyles.$inferSelect;

export type InsertClassification = z.infer<typeof insertClassificationSchema>;
export type Classification = typeof classifications.$inferSelect;

export type InsertArtCategory = z.infer<typeof insertArtCategorySchema>;
export type ArtCategory = typeof artCategories.$inferSelect;

export type InsertArtSubcategory = z.infer<typeof insertArtSubcategorySchema>;
export type ArtSubcategory = typeof artSubcategories.$inferSelect;

export type InsertArtCollection = z.infer<typeof insertArtCollectionSchema>;
export type ArtCollection = typeof artCollections.$inferSelect;

export type InsertArtEvent = z.infer<typeof insertArtEventSchema>;
export type ArtEvent = typeof artEvents.$inferSelect;

export type InsertArtWorkshop = z.infer<typeof insertArtWorkshopSchema>;
export type ArtWorkshop = typeof artWorkshops.$inferSelect;
