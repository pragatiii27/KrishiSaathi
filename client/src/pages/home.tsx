import { useState, useRef } from "react";
import { HeroSection } from "@/components/hero-section";
import { FarmerInputForm } from "@/components/farmer-input-form";
import { RecommendationResults } from "@/components/recommendation-results";
import { ChatbotInterface } from "@/components/chatbot-interface";
import { LanguageSwitcher } from "@/components/language-switcher";
import { WeatherDashboard } from "@/components/weather-dashboard";
import { InteractiveFarmResources } from "@/components/interactive-farm-resources";
import { useLanguage } from "@/hooks/use-language";
import { t } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Sprout
} from "lucide-react";

export default function Home() {
  const { language } = useLanguage();
  const [recommendations, setRecommendations] = useState<any>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRecommendations = (data: any) => {
    setRecommendations(data);
    // Auto-scroll to results
    setTimeout(() => {
      const resultsElement = document.getElementById('results-section');
      resultsElement?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-grey-50">
      {/* Navigation Header */}
      <header className="bg-white shadow-sm border-b border-grey-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Sprout className="text-primary-green h-8 w-8" />
                <h1 className="text-xl font-bold text-grey-800">{t('nav.title', language)}</h1>
              </div>
              <span className="text-sm text-grey-500">{t('nav.subtitle', language)}</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/about" className="text-grey-600 hover:text-primary-green transition-colors">About</Link>
              <Link href="/how-it-works" className="text-grey-600 hover:text-primary-green transition-colors">How It Works</Link>
              <Link href="/success-stories" className="text-grey-600 hover:text-primary-green transition-colors">Success Stories</Link>
              <Link href="/contact" className="text-grey-600 hover:text-primary-green transition-colors">Contact</Link>
              <LanguageSwitcher />
            </div>
            
            <div className="md:hidden flex items-center space-x-4">
              <LanguageSwitcher />
              <Button
                variant="ghost"
                size="sm"
                className="text-grey-500"
              >
                ☰
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <HeroSection 
        onScrollToForm={scrollToForm}
        onOpenChat={() => setIsChatOpen(true)}
      />

      {/* Farmer Input Form */}
      <div ref={formRef}>
        <FarmerInputForm onRecommendations={handleRecommendations} />
      </div>

      {/* Recommendation Results */}
      {recommendations && (
        <div id="results-section">
          <RecommendationResults 
            recommendations={recommendations.recommendations}
            aiAdvice={recommendations.aiAdvice}
          />
        </div>
      )}

      {/* Real-time Weather Dashboard */}
      <section id="weather-section" className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-grey-800 mb-4">
              Weather Dashboard & Forecasts
            </h2>
            <p className="text-lg text-grey-600">
              Real-time weather data, forecasts, and alerts for your farming location
            </p>
          </div>
          <WeatherDashboard />
        </div>
      </section>

      {/* Interactive Farm Resources */}
      <section id="market-section" className="py-16 bg-grey-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-grey-800 mb-4">
              Farm Resources & Market Intelligence
            </h2>
            <p className="text-lg text-grey-600">
              Live market prices, government schemes, and important farming alerts
            </p>
          </div>
          <InteractiveFarmResources />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-grey-800 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Sprout className="text-primary-green h-8 w-8" />
                <h3 className="text-2xl font-bold">CropAI</h3>
              </div>
              <p className="text-grey-300 mb-6 max-w-md">
                AI-powered crop recommendation platform helping farmers make informed decisions for climate-resilient agriculture.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-grey-300 hover:text-primary-green transition-colors">About Us</Link></li>
                <li><Link href="/how-it-works" className="text-grey-300 hover:text-primary-green transition-colors">How It Works</Link></li>
                <li><Link href="/success-stories" className="text-grey-300 hover:text-primary-green transition-colors">Success Stories</Link></li>
                <li><Link href="/contact" className="text-grey-300 hover:text-primary-green transition-colors">Contact Support</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Resources</h4>
              <ul className="space-y-2">
                <li><Link href="/farming-guide" className="text-grey-300 hover:text-primary-green transition-colors">Farming Guide</Link></li>
                <li><a href="#weather-section" className="text-grey-300 hover:text-primary-green transition-colors">Weather Updates</a></li>
                <li><a href="#market-section" className="text-grey-300 hover:text-primary-green transition-colors">Market Prices</a></li>
                <li><a href="#alerts-section" className="text-grey-300 hover:text-primary-green transition-colors">Govt. Schemes</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-grey-700 mt-8 pt-8 text-center">
            <p className="text-grey-400">
              &copy; 2025 CropAI - AI-Powered Agriculture Platform. Made with ❤️ for farmers.
            </p>
          </div>
        </div>
      </footer>

      {/* Chatbot Interface */}
      <ChatbotInterface 
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />
    </div>
  );
}
