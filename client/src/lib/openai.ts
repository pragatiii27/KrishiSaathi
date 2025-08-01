// Client-side OpenAI utility functions
// Note: In this architecture, OpenAI calls are made server-side for security
// This file provides client-side types and utilities if needed

export interface CropRecommendationResponse {
  id: string;
  recommendations: CropPrediction[];
  aiAdvice: {
    en: string;
    hi: string;
    mr: string;
  };
  weatherData: any;
  farmDataId: string;
}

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

export interface ChatResponse {
  message: string;
  sessionId: string;
}

// Client-side utility functions for OpenAI integration
// All actual API calls are made server-side for security

export function formatCropRecommendationRequest(formData: any) {
  return {
    state: formData.state,
    district: formData.district,
    farmSize: formData.farmSize,
    farmSizeUnit: formData.farmSizeUnit,
    soilPh: formData.soilPh,
    nitrogen: formData.nitrogen,
    phosphorus: formData.phosphorus,
    potassium: formData.potassium,
    previousCrops: formData.previousCrops || [],
  };
}

export function formatChatRequest(message: string, language: string, history: any[] = []) {
  return {
    message: message.trim(),
    language,
    history: history.slice(-5), // Send last 5 messages for context
  };
}

// Validation helpers
export function validateSoilParameters(data: any): string[] {
  const errors: string[] = [];
  
  if (!data.soilPh || data.soilPh < 4 || data.soilPh > 10) {
    errors.push('Soil pH must be between 4 and 10');
  }
  
  if (!data.nitrogen || data.nitrogen < 0 || data.nitrogen > 1000) {
    errors.push('Nitrogen content must be between 0 and 1000 mg/kg');
  }
  
  if (!data.phosphorus || data.phosphorus < 0 || data.phosphorus > 200) {
    errors.push('Phosphorus content must be between 0 and 200 mg/kg');
  }
  
  if (!data.potassium || data.potassium < 0 || data.potassium > 1000) {
    errors.push('Potassium content must be between 0 and 1000 mg/kg');
  }
  
  return errors;
}

export function validateFarmData(data: any): string[] {
  const errors: string[] = [];
  
  if (!data.state || data.state.trim().length === 0) {
    errors.push('State is required');
  }
  
  if (!data.district || data.district.trim().length === 0) {
    errors.push('District is required');
  }
  
  if (!data.farmSize || data.farmSize <= 0) {
    errors.push('Farm size must be greater than 0');
  }
  
  errors.push(...validateSoilParameters(data));
  
  return errors;
}

// Response processors
export function processCropRecommendations(response: CropRecommendationResponse) {
  return {
    ...response,
    recommendations: response.recommendations.map(rec => ({
      ...rec,
      matchPercentage: Math.min(100, Math.max(0, rec.matchPercentage)),
      estimatedProfit: Math.max(0, rec.estimatedProfit),
    }))
  };
}

export function extractRecommendationSummary(recommendations: CropPrediction[]) {
  if (!recommendations || recommendations.length === 0) {
    return {
      topCrop: 'No recommendations available',
      averageMatch: 0,
      totalProfit: 0,
    };
  }
  
  const topCrop = recommendations[0];
  const averageMatch = recommendations.reduce((sum, rec) => sum + rec.matchPercentage, 0) / recommendations.length;
  const totalProfit = recommendations.reduce((sum, rec) => sum + rec.estimatedProfit, 0);
  
  return {
    topCrop: topCrop.crop,
    averageMatch: Math.round(averageMatch),
    totalProfit: Math.round(totalProfit),
  };
}

// Language utilities for AI responses
export function getLanguageCode(language: string): string {
  const langMap: { [key: string]: string } = {
    'english': 'en',
    'hindi': 'hi',
    'marathi': 'mr',
    'en': 'en',
    'hi': 'hi',
    'mr': 'mr'
  };
  
  return langMap[language.toLowerCase()] || 'en';
}

export function formatAIAdvice(advice: { en: string; hi: string; mr: string }, language: string): string {
  const langCode = getLanguageCode(language);
  return advice[langCode as keyof typeof advice] || advice.en || 'No advice available';
}

// Error handling utilities
export function handleOpenAIError(error: any): string {
  if (error.response?.status === 429) {
    return 'Service is temporarily busy. Please try again in a moment.';
  }
  
  if (error.response?.status === 401) {
    return 'Authentication error. Please contact support.';
  }
  
  if (error.message?.includes('network')) {
    return 'Network error. Please check your connection and try again.';
  }
  
  return 'An unexpected error occurred. Please try again.';
}

// Export types for use in components
export type { CropRecommendationResponse as CropRecommendationResponseType, CropPrediction as CropPredictionType, ChatResponse as ChatResponseType };
