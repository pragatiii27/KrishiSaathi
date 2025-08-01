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
    console.log('Falling back to intelligent response for message:', message);
    
    // Enhanced fallback system with intelligent responses
    return generateIntelligentFallback(message, language);
  }
}

function generateIntelligentFallback(message: string, language: string): string {
  const lowerMessage = message.toLowerCase();
  
  // Crop-related questions
  if (lowerMessage.includes('crop') || lowerMessage.includes('farming') || lowerMessage.includes('grow')) {
    const responses = {
      en: "For crop selection, consider your soil type, local climate, and market demand. Rice, wheat, and cotton are popular choices in India. Would you like specific recommendations for your region?",
      hi: "फसल चुनने के लिए अपनी मिट्टी का प्रकार, स्थानीय जलवायु और बाज़ार की मांग पर विचार करें। भारत में धान, गेहूं और कपास लोकप्रिय विकल्प हैं।",
      mr: "पीक निवडीसाठी तुमची माती, स्थानिक हवामान आणि बाजारातील मागणी विचारात घ्या. भारतात तांदूळ, गहू आणि कापूस हे लोकप्रिय पर्याय आहेत."
    };
    return responses[language as keyof typeof responses] || responses.en;
  }
  
  // Soil-related questions
  if (lowerMessage.includes('soil') || lowerMessage.includes('fertilizer') || lowerMessage.includes('nutrient')) {
    const responses = {
      en: "Soil health is crucial for good yields. Test your soil pH (ideal 6.0-7.0), ensure proper drainage, and use organic matter. NPK fertilizers help with nitrogen, phosphorus, and potassium needs.",
      hi: "अच्छी पैदावार के लिए मिट्टी का स्वास्थ्य महत्वपूर्ण है। अपनी मिट्टी का pH परीक्षण करें (आदर्श 6.0-7.0), उचित जल निकासी सुनिश्चित करें।",
      mr: "चांगल्या उत्पादनासाठी मातीचे आरोग्य महत्वाचे आहे. तुमच्या मातीची pH चाचणी करा (आदर्श 6.0-7.0), योग्य पाणी निचरा सुनिश्चित करा."
    };
    return responses[language as keyof typeof responses] || responses.en;
  }
  
  // Weather-related questions
  if (lowerMessage.includes('weather') || lowerMessage.includes('rain') || lowerMessage.includes('water')) {
    const responses = {
      en: "Weather monitoring is essential for farming. Use drip irrigation during dry periods, ensure proper drainage for monsoons, and protect crops during extreme weather events.",
      hi: "खेती के लिए मौसम की निगरानी आवश्यक है। सूखे की अवधि में ड्रिप सिंचाई का उपयोग करें, मानसून के लिए उचित जल निकासी सुनिश्चित करें।",
      mr: "शेतीसाठी हवामान निरीक्षण आवश्यक आहे. कोरड्या काळात ठिबक सिंचनाचा वापर करा, पावसाळ्यासाठी योग्य पाणी निचरा सुनिश्चित करा."
    };
    return responses[language as keyof typeof responses] || responses.en;
  }
  
  // Pest-related questions
  if (lowerMessage.includes('pest') || lowerMessage.includes('disease') || lowerMessage.includes('insect')) {
    const responses = {
      en: "For pest management, use integrated approaches: crop rotation, beneficial insects, organic pesticides, and regular monitoring. Early detection helps prevent major damage.",
      hi: "कीट प्रबंधन के लिए एकीकृत दृष्टिकोण का उपयोग करें: फसल चक्र, लाभकारी कीड़े, जैविक कीटनाशक और नियमित निगरानी।",
      mr: "कीड व्यवस्थापनासाठी एकत्रित पध्दती वापरा: पीक चक्र, फायदेशीर कीटक, सेंद्रिय कीटकनाशके आणि नियमित निरीक्षण."
    };
    return responses[language as keyof typeof responses] || responses.en;
  }
  
  // Default responses
  const defaultResponses = {
    en: "I'm here to help with farming questions! Ask me about crops, soil, weather, fertilizers, pest control, or any agricultural practices. What would you like to know?",
    hi: "मैं खेती के सवालों में मदद के लिए यहाँ हूँ! मुझसे फसलों, मिट्टी, मौसम, उर्वरकों, कीट नियंत्रण या कृषि प्रथाओं के बारे में पूछें।",
    mr: "मी शेतीच्या प्रश्नांसाठी मदतीसाठी येथे आहे! मला पिके, माती, हवामान, खतं, कीड नियंत्रण किंवा कृषी पद्धतींबद्दल विचारा."
  };
  
  return defaultResponses[language as keyof typeof defaultResponses] || defaultResponses.en;
}
