import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const farmData = pgTable("farm_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  state: text("state").notNull(),
  district: text("district").notNull(),
  farmSize: real("farm_size").notNull(),
  farmSizeUnit: text("farm_size_unit").notNull().default('acres'),
  soilPh: real("soil_ph").notNull(),
  nitrogen: integer("nitrogen").notNull(),
  phosphorus: integer("phosphorus").notNull(),
  potassium: integer("potassium").notNull(),
  previousCrops: text("previous_crops").array().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const cropRecommendations = pgTable("crop_recommendations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  farmDataId: varchar("farm_data_id").references(() => farmData.id),
  recommendations: jsonb("recommendations").notNull(),
  aiAdvice: jsonb("ai_advice").notNull(),
  weatherData: jsonb("weather_data"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const chatSessions = pgTable("chat_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  messages: jsonb("messages").notNull().default([]),
  language: text("language").notNull().default('en'),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertFarmDataSchema = createInsertSchema(farmData).omit({
  id: true,
  userId: true,
  createdAt: true,
});

export const insertCropRecommendationSchema = createInsertSchema(cropRecommendations).omit({
  id: true,
  createdAt: true,
});

export const insertChatSessionSchema = createInsertSchema(chatSessions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertFarmData = z.infer<typeof insertFarmDataSchema>;
export type FarmData = typeof farmData.$inferSelect;
export type InsertCropRecommendation = z.infer<typeof insertCropRecommendationSchema>;
export type CropRecommendation = typeof cropRecommendations.$inferSelect;
export type InsertChatSession = z.infer<typeof insertChatSessionSchema>;
export type ChatSession = typeof chatSessions.$inferSelect;

export interface CropPrediction {
  crop: string;
  matchPercentage: number;
  expectedYield: string;
  estimatedProfit: number;
  growingSeason: string;
  waterRequirement: string;
  soilSuitability: string;
  details: string;
}

export interface WeatherInfo {
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  visibility?: number;
  description?: string;
  forecast: Array<{
    day: string;
    temp: string;
    condition: string;
    icon: string;
  }>;
  alerts?: Array<{
    title: string;
    description: string;
    severity: string;
    time: string;
  }>;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  language?: string;
}
