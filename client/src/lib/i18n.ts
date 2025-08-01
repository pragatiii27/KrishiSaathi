export interface Translations {
  [key: string]: {
    [lang: string]: string;
  };
}

export const translations: Translations = {
  // Navigation
  'nav.title': {
    en: 'CropAI',
    hi: 'क्रॉपएआई',
    mr: 'क्रॉपएआय'
  },
  'nav.subtitle': {
    en: 'Climate-Resilient Agriculture',
    hi: 'जलवायु-अनुकूल कृषि',
    mr: 'हवामान-अनुकूल शेती'
  },
  
  // Hero Section
  'hero.title': {
    en: 'AI-Powered Crop Recommendations',
    hi: 'एआई-संचालित फसल सिफारिशें',
    mr: 'एआय-चालित पीक शिफारसी'
  },
  'hero.subtitle': {
    en: 'for Climate-Resilient Agriculture',
    hi: 'जलवायु-अनुकूल कृषि के लिए',
    mr: 'हवामान-अनुकूल शेतीसाठी'
  },
  'hero.description': {
    en: 'Get personalized crop recommendations based on soil data, weather patterns, and AI-driven insights. Optimized for farmers in regional languages.',
    hi: 'मिट्टी के डेटा, मौसम के पैटर्न और एआई-संचालित अंतर्दृष्टि के आधार पर व्यक्तिगत फसल सिफारिशें प्राप्त करें। क्षेत्रीय भाषाओं में किसानों के लिए अनुकूलित।',
    mr: 'मातीचा डेटा, हवामानाचे नमुने आणि एआय-चालित अंतर्दृष्टीच्या आधारे वैयक्तिक पीक शिफारसी मिळवा. प्रादेशिक भाषांमध्ये शेतकर्‍यांसाठी अनुकूलित.'
  },
  'hero.cta.primary': {
    en: 'Get Crop Recommendations',
    hi: 'फसल सिफारिशें प्राप्त करें',
    mr: 'पीक शिफारसी मिळवा'
  },
  'hero.cta.secondary': {
    en: 'Chat with AI Assistant',
    hi: 'एआई सहायक के साथ चैट करें',
    mr: 'एआय सहाय्यकाशी चर्चा करा'
  },
  
  // Form Labels
  'form.location': {
    en: 'Farm Location',
    hi: 'खेत का स्थान',
    mr: 'शेताचे स्थान'
  },
  'form.state': {
    en: 'State',
    hi: 'राज्य',
    mr: 'राज्य'
  },
  'form.district': {
    en: 'District',
    hi: 'जिला',
    mr: 'जिल्हा'
  },
  'form.soil.parameters': {
    en: 'Soil Parameters',
    hi: 'मिट्टी के पैरामीटर',
    mr: 'मातीचे घटक'
  },
  'form.soil.ph': {
    en: 'pH Level',
    hi: 'पीएच स्तर',
    mr: 'पीएच पातळी'
  },
  'form.soil.nitrogen': {
    en: 'Nitrogen (mg/kg)',
    hi: 'नाइट्रोजन (मिग्रा/किग्रा)',
    mr: 'नायट्रोजन (मिग्रा/किग्रा)'
  },
  'form.soil.phosphorus': {
    en: 'Phosphorus (mg/kg)',
    hi: 'फास्फोरस (मिग्रा/किग्रा)',
    mr: 'फॉस्फरस (मिग्रा/किग्रा)'
  },
  'form.soil.potassium': {
    en: 'Potassium (mg/kg)',
    hi: 'पोटैशियम (मिग्रा/किग्रा)',
    mr: 'पोटॅशियम (मिग्रा/किग्रा)'
  },
  'form.previous.crops': {
    en: 'Previous Crops (Last 2 Years)',
    hi: 'पिछली फसलें (पिछले 2 साल)',
    mr: 'मागील पिके (गेली 2 वर्षे)'
  },
  'form.farm.size': {
    en: 'Farm Size',
    hi: 'खेत का आकार',
    mr: 'शेताचा आकार'
  },
  'form.submit': {
    en: 'Get AI Recommendations',
    hi: 'एआई सिफारिशें प्राप्त करें',
    mr: 'एआय शिफारसी मिळवा'
  },
  
  // Weather Widget
  'weather.title': {
    en: 'Current Weather Conditions',
    hi: 'वर्तमान मौसम की स्थिति',
    mr: 'सध्याची हवामान परिस्थिती'
  },
  'weather.temperature': {
    en: 'Temperature',
    hi: 'तापमान',
    mr: 'तापमान'
  },
  'weather.humidity': {
    en: 'Humidity',
    hi: 'आर्द्रता',
    mr: 'आर्द्रता'
  },
  'weather.rainfall': {
    en: "Today's Rain",
    hi: 'आज की बारिश',
    mr: 'आजचा पाऊस'
  },
  'weather.wind': {
    en: 'Wind Speed',
    hi: 'हवा की गति',
    mr: 'वाऱ्याची गती'
  },
  
  // Chatbot
  'chat.title': {
    en: 'Chat with AI Farm Assistant',
    hi: 'एआई फार्म सहायक के साथ चैट करें',
    mr: 'एआय शेत सहाय्यकाशी चर्चा करा'
  },
  'chat.placeholder': {
    en: 'Type your farming question...',
    hi: 'अपना कृषि प्रश्न टाइप करें...',
    mr: 'तुमचा शेती प्रश्न टाइप करा...'
  },
  'chat.greeting': {
    en: 'Hello! I\'m your AI farming assistant. I can answer agricultural questions. What would you like to know?',
    hi: 'नमस्ते! मैं आपका एआई कृषि सहायक हूं। मैं कृषि संबंधी प्रश्नों के उत्तर दे सकता हूं। आप क्या जानना चाहेंगे?',
    mr: 'नमस्कार! मी तुमचा एआय कृषी सहायक आहे. मी शेती संबंधी प्रश्नांची उत्तरे देऊ शकतो. तुम्हाला काय जाणून घ्यायचे आहे?'
  }
};

export function t(key: string, lang: string = 'en'): string {
  return translations[key]?.[lang] || translations[key]?.['en'] || key;
}
