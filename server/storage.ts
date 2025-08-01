import { type User, type InsertUser, type FarmData, type InsertFarmData, type CropRecommendation, type InsertCropRecommendation, type ChatSession, type InsertChatSession } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Farm data methods
  createFarmData(farmData: InsertFarmData & { userId?: string }): Promise<FarmData>;
  getFarmData(id: string): Promise<FarmData | undefined>;
  
  // Crop recommendation methods
  createCropRecommendation(recommendation: InsertCropRecommendation): Promise<CropRecommendation>;
  getCropRecommendation(id: string): Promise<CropRecommendation | undefined>;
  getCropRecommendationsByFarmData(farmDataId: string): Promise<CropRecommendation[]>;
  
  // Chat session methods
  createChatSession(session: InsertChatSession & { userId?: string }): Promise<ChatSession>;
  getChatSession(id: string): Promise<ChatSession | undefined>;
  updateChatSession(id: string, updates: Partial<ChatSession>): Promise<ChatSession | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private farmData: Map<string, FarmData>;
  private cropRecommendations: Map<string, CropRecommendation>;
  private chatSessions: Map<string, ChatSession>;

  constructor() {
    this.users = new Map();
    this.farmData = new Map();
    this.cropRecommendations = new Map();
    this.chatSessions = new Map();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Farm data methods
  async createFarmData(insertFarmData: InsertFarmData & { userId?: string }): Promise<FarmData> {
    const id = randomUUID();
    const farmData: FarmData = {
      ...insertFarmData,
      id,
      userId: insertFarmData.userId || null,
      createdAt: new Date(),
    };
    this.farmData.set(id, farmData);
    return farmData;
  }

  async getFarmData(id: string): Promise<FarmData | undefined> {
    return this.farmData.get(id);
  }

  // Crop recommendation methods
  async createCropRecommendation(insertRecommendation: InsertCropRecommendation): Promise<CropRecommendation> {
    const id = randomUUID();
    const recommendation: CropRecommendation = {
      ...insertRecommendation,
      id,
      createdAt: new Date(),
      weatherData: insertRecommendation.weatherData || null,
    };
    this.cropRecommendations.set(id, recommendation);
    return recommendation;
  }

  async getCropRecommendation(id: string): Promise<CropRecommendation | undefined> {
    return this.cropRecommendations.get(id);
  }

  async getCropRecommendationsByFarmData(farmDataId: string): Promise<CropRecommendation[]> {
    return Array.from(this.cropRecommendations.values()).filter(
      (rec) => rec.farmDataId === farmDataId
    );
  }

  // Chat session methods
  async createChatSession(insertSession: InsertChatSession & { userId?: string }): Promise<ChatSession> {
    const id = randomUUID();
    const session: ChatSession = {
      ...insertSession,
      id,
      userId: insertSession.userId || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.chatSessions.set(id, session);
    return session;
  }

  async getChatSession(id: string): Promise<ChatSession | undefined> {
    return this.chatSessions.get(id);
  }

  async updateChatSession(id: string, updates: Partial<ChatSession>): Promise<ChatSession | undefined> {
    const session = this.chatSessions.get(id);
    if (!session) return undefined;

    const updatedSession = {
      ...session,
      ...updates,
      updatedAt: new Date(),
    };
    this.chatSessions.set(id, updatedSession);
    return updatedSession;
  }
}

export const storage = new MemStorage();
