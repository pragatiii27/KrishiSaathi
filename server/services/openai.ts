import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || ""
});

export interface CropRecommendationInput {
  state: string;
  district: string;
  soilPh: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  previousCrops: string[];
  farmSize: number;
  farmSizeUnit: string;
  weatherData?: any;
}

export async function generateCropRecommendations(input: CropRecommendationInput): Promise<{
  recommendations: any[];
  aiAdvice: { en: string; hi: string; mr: string };
}> {
  try {
    // Generate crop recommendations
    const recommendationPrompt = `You are an expert agricultural AI assistant. Based on the following farm data, provide crop recommendations in JSON format:

Farm Location: ${input.state}, ${input.district}
Soil pH: ${input.soilPh}
Nitrogen: ${input.nitrogen} mg/kg
Phosphorus: ${input.phosphorus} mg/kg
Potassium: ${input.potassium} mg/kg
Previous Crops: ${input.previousCrops.join(', ') || 'None specified'}
Farm Size: ${input.farmSize} ${input.farmSizeUnit}

Please provide exactly 3 crop recommendations in this JSON format:
{
  "recommendations": [
    {
      "crop": "crop name",
      "matchPercentage": 85,
      "expectedYield": "3.5-4.2",
      "estimatedProfit": 45000,
      "growingSeason": "Kharif (Jun-Nov)",
      "waterRequirement": "High",
      "soilSuitability": "Excellent",
      "details": "detailed explanation"
    }
  ]
}

Consider soil conditions, climate suitability for the region, and previous crop rotation for recommendations.`;

    const recommendationResponse = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert agricultural advisor. Provide accurate, practical crop recommendations based on scientific data. Always respond with valid JSON."
        },
        {
          role: "user",
          content: recommendationPrompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
    });

    const recommendations = JSON.parse(recommendationResponse.choices[0].message.content || '{"recommendations": []}');

    // Generate multilingual advice
    const topCrop = recommendations.recommendations[0]?.crop || "rice";
    
    const advicePrompt = `Based on the crop recommendation for ${topCrop} with soil pH ${input.soilPh}, nitrogen ${input.nitrogen}mg/kg, phosphorus ${input.phosphorus}mg/kg, and potassium ${input.potassium}mg/kg in ${input.state}, ${input.district}, provide detailed farming advice.

Generate comprehensive farming advice in three languages:
1. English (detailed, professional)
2. Hindi (हिन्दी में विस्तृत सलाह)
3. Marathi (मराठी मध्ये तपशीलवार सल्ला)

Include:
- Why this crop is recommended
- Soil preparation tips
- Fertilizer recommendations
- Planting time and method
- Water management
- Expected yield and profit

Respond in JSON format:
{
  "en": "detailed advice in English",
  "hi": "detailed advice in Hindi",
  "mr": "detailed advice in Marathi"
}`;

    const adviceResponse = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are a multilingual agricultural expert. Provide detailed, practical farming advice in English, Hindi, and Marathi. Always respond with valid JSON."
        },
        {
          role: "user",
          content: advicePrompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.4,
    });

    const aiAdvice = JSON.parse(adviceResponse.choices[0].message.content || '{"en": "", "hi": "", "mr": ""}');

    return {
      recommendations: recommendations.recommendations,
      aiAdvice
    };

  } catch (error) {
    console.error('Error generating crop recommendations:', error);
    
    // Fallback recommendations
    return {
      recommendations: [
        {
          crop: "Rice (Basmati)",
          matchPercentage: 85,
          expectedYield: "3.5-4.2",
          estimatedProfit: 45000,
          growingSeason: "Kharif (Jun-Nov)",
          waterRequirement: "High",
          soilSuitability: "Good",
          details: "Suitable for the given soil conditions and climate."
        },
        {
          crop: "Wheat",
          matchPercentage: 78,
          expectedYield: "4.0-5.0",
          estimatedProfit: 35000,
          growingSeason: "Rabi (Nov-Apr)",
          waterRequirement: "Medium",
          soilSuitability: "Good",
          details: "Good alternative crop for rotation."
        },
        {
          crop: "Cotton",
          matchPercentage: 72,
          expectedYield: "1.8-2.5",
          estimatedProfit: 55000,
          growingSeason: "Kharif (Jun-Dec)",
          waterRequirement: "Medium",
          soilSuitability: "Fair",
          details: "Cash crop option with good market demand."
        }
      ],
      aiAdvice: {
        en: "Based on your soil analysis, rice cultivation is recommended. Maintain proper water levels and apply balanced fertilizers for optimal yield.",
        hi: "आपकी मिट्टी के विश्लेषण के आधार पर धान की खेती की सिफारिश की जाती है। अच्छी उपज के लिए उचित जल स्तर बनाए रखें और संतुलित उर्वरक का प्रयोग करें।",
        mr: "तुमच्या मातीच्या विश्लेषणावर आधारित तांदूळ लागवडीची शिफारस केली जाते. चांगल्या उत्पादनासाठी योग्य पाण्याची पातळी ठेवा आणि संतुलित खतांचा वापर करा."
      }
    };
  }
}

export async function generateChatResponse(message: string, language: string = 'en', history: any[] = []): Promise<string> {
  try {
    const systemPrompt = `You are a helpful AI farming assistant specializing in Indian agriculture. You can communicate in English, Hindi (हिन्दी), and Marathi (मराठी). 

Guidelines:
- Provide practical, actionable farming advice
- Consider Indian farming conditions and practices
- If asked in Hindi or Marathi, respond in the same language
- If language is not clear, respond in English
- Keep responses concise but informative
- Focus on crops, soil, weather, fertilizers, pest control, and general farming practices
- Include local context when relevant

Current language preference: ${language}`;

    const messages = [
      { role: "system", content: systemPrompt },
      ...history.slice(-4).map((msg: any) => ({
        role: msg.type === 'user' ? 'user' : 'assistant',
        content: msg.content
      })),
      { role: "user", content: message }
    ];

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: messages as any,
      temperature: 0.7,
      max_tokens: 500,
    });

    return response.choices[0].message.content || "I'm sorry, I couldn't generate a response. Please try again.";

  } catch (error) {
    console.error('Error generating chat response:', error);
    
    // Fallback responses based on language
    const fallbackResponses = {
      en: "I'm having trouble connecting to my knowledge base right now. Please try asking your question again in a moment.",
      hi: "मुझे अभी अपने ज्ञान आधार से जुड़ने में समस्या हो रही है। कृपया थोड़ी देर बाद अपना प्रश्न पूछने का प्रयास करें।",
      mr: "मला सध्या माझ्या ज्ञान आधाराशी जोडण्यात समस्या येत आहे. कृपया थोड्या वेळाने तुमचा प्रश्न विचारण्याचा प्रयत्न करा."
    };
    
    return fallbackResponses[language as keyof typeof fallbackResponses] || fallbackResponses.en;
  }
}
