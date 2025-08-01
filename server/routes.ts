import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFarmDataSchema, insertChatSessionSchema } from "@shared/schema";
import { generateCropRecommendations, generateChatResponse } from "./services/openai";
import { getWeatherData } from "./services/weather";
import { calculateCropSuitability, predictYield } from "./services/crop-ml";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get weather data endpoint
  app.get("/api/weather", async (req, res) => {
    try {
      const { state = "Maharashtra", district = "Pune" } = req.query;
      const weatherData = await getWeatherData(state as string, district as string);
      res.json(weatherData);
    } catch (error) {
      console.error('Weather API error:', error);
      res.status(500).json({ error: "Failed to fetch weather data" });
    }
  });

  // Crop recommendations endpoint
  app.post("/api/crop-recommendations", async (req, res) => {
    try {
      const validatedData = insertFarmDataSchema.parse(req.body);
      
      // Save farm data
      const farmData = await storage.createFarmData(validatedData);
      
      // Get weather data for the location
      const weatherData = await getWeatherData(validatedData.state, validatedData.district);
      
      // Calculate ML-based crop suitability scores
      const cropScores = calculateCropSuitability({
        ph: validatedData.soilPh,
        nitrogen: validatedData.nitrogen,
        phosphorus: validatedData.phosphorus,
        potassium: validatedData.potassium
      }, {
        state: validatedData.state,
        district: validatedData.district
      });

      // Generate AI recommendations
      const aiResult = await generateCropRecommendations({
        state: validatedData.state,
        district: validatedData.district,
        soilPh: validatedData.soilPh,
        nitrogen: validatedData.nitrogen,
        phosphorus: validatedData.phosphorus,
        potassium: validatedData.potassium,
        previousCrops: validatedData.previousCrops || [],
        farmSize: validatedData.farmSize,
        farmSizeUnit: validatedData.farmSizeUnit || 'acres',
        weatherData
      });

      // Enhance recommendations with ML predictions
      const enhancedRecommendations = aiResult.recommendations.map((rec: any) => {
        const yieldPrediction = predictYield(rec.crop, {
          ph: validatedData.soilPh,
          nitrogen: validatedData.nitrogen,
          phosphorus: validatedData.phosphorus,
          potassium: validatedData.potassium
        }, validatedData.farmSize);

        return {
          ...rec,
          expectedYield: yieldPrediction.yieldRange,
          estimatedProfit: yieldPrediction.profitEstimate,
          matchPercentage: cropScores[rec.crop] || rec.matchPercentage
        };
      });

      // Sort by match percentage
      enhancedRecommendations.sort((a: any, b: any) => b.matchPercentage - a.matchPercentage);

      // Save recommendation to storage
      const recommendation = await storage.createCropRecommendation({
        farmDataId: farmData.id,
        recommendations: enhancedRecommendations,
        aiAdvice: aiResult.aiAdvice,
        weatherData
      });

      res.json({
        id: recommendation.id,
        recommendations: enhancedRecommendations,
        aiAdvice: aiResult.aiAdvice,
        weatherData,
        farmDataId: farmData.id
      });

    } catch (error) {
      console.error('Crop recommendation error:', error);
      res.status(500).json({ error: "Failed to generate crop recommendations" });
    }
  });

  // Chat endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, language = 'en', history = [] } = req.body;
      
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: "Message is required" });
      }

      // Generate AI response
      const aiResponse = await generateChatResponse(message, language, history);
      
      // For now, we'll create a session for each chat (in production, you'd manage sessions)
      const chatSession = await storage.createChatSession({
        messages: [
          ...history,
          { id: Date.now().toString(), type: 'user', content: message, timestamp: new Date() },
          { id: (Date.now() + 1).toString(), type: 'ai', content: aiResponse, timestamp: new Date() }
        ],
        language
      });

      res.json({
        message: aiResponse,
        sessionId: chatSession.id
      });

    } catch (error) {
      console.error('Chat error:', error);
      res.status(500).json({ error: "Failed to process chat message" });
    }
  });

  // Get chat session
  app.get("/api/chat/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const session = await storage.getChatSession(sessionId);
      
      if (!session) {
        return res.status(404).json({ error: "Session not found" });
      }

      res.json(session);
    } catch (error) {
      console.error('Get chat session error:', error);
      res.status(500).json({ error: "Failed to retrieve chat session" });
    }
  });

  // Get farm data
  app.get("/api/farm-data/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const farmData = await storage.getFarmData(id);
      
      if (!farmData) {
        return res.status(404).json({ error: "Farm data not found" });
      }

      res.json(farmData);
    } catch (error) {
      console.error('Get farm data error:', error);
      res.status(500).json({ error: "Failed to retrieve farm data" });
    }
  });

  // Get crop recommendations
  app.get("/api/crop-recommendations/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const recommendation = await storage.getCropRecommendation(id);
      
      if (!recommendation) {
        return res.status(404).json({ error: "Recommendation not found" });
      }

      res.json(recommendation);
    } catch (error) {
      console.error('Get crop recommendation error:', error);
      res.status(500).json({ error: "Failed to retrieve crop recommendation" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
