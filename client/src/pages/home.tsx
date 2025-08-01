import { useState, useRef } from "react";
import { HeroSection } from "@/components/hero-section";
import { FarmerInputForm } from "@/components/farmer-input-form";
import { RecommendationResults } from "@/components/recommendation-results";
import { ChatbotInterface } from "@/components/chatbot-interface";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/hooks/use-language";
import { t } from "@/lib/i18n";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Sprout, 
  TrendingUp, 
  MapPin, 
  AlertTriangle, 
  University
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

      {/* Additional Features Section */}
      <section className="py-16 bg-grey-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-grey-800 mb-4">
              Additional Farm Resources
            </h2>
            <p className="text-lg text-grey-600">
              Stay updated with market prices, government schemes, and farming tools
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Market Prices */}
            <Card className="bg-white shadow-lg border-grey-200">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-grey-800 flex items-center justify-between">
                  <div className="flex items-center">
                    <TrendingUp className="text-primary-green mr-2 h-5 w-5" />
                    Market Prices
                  </div>
                  <span className="text-sm text-grey-500 font-normal">Live</span>
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-grey-50 rounded-lg">
                  <span className="font-medium">Rice (Basmati)</span>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary-green">₹2,850/quintal</div>
                    <div className="text-sm text-green-600">↗ +2.5%</div>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 bg-grey-50 rounded-lg">
                  <span className="font-medium">Wheat</span>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary-green">₹2,125/quintal</div>
                    <div className="text-sm text-red-600">↘ -1.2%</div>
                  </div>
                </div>
                <div className="flex justify-between items-center p-3 bg-grey-50 rounded-lg">
                  <span className="font-medium">Cotton</span>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary-green">₹6,200/quintal</div>
                    <div className="text-sm text-green-600">↗ +0.8%</div>
                  </div>
                </div>
                
                <Button className="w-full bg-primary-green hover:bg-green-600 text-white">
                  View All Prices
                </Button>
              </CardContent>
            </Card>

            {/* Government Schemes */}
            <Card className="bg-white shadow-lg border-grey-200">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-grey-800 flex items-center">
                  <University className="text-primary-green mr-2 h-5 w-5" />
                  Govt. Schemes
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="border-l-4 border-primary-green pl-4 py-2">
                  <h4 className="font-semibold text-grey-800">PM-KISAN</h4>
                  <p className="text-sm text-grey-600">₹6,000 annual support for farmers</p>
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Active</span>
                </div>
                <div className="border-l-4 border-blue-500 pl-4 py-2">
                  <h4 className="font-semibold text-grey-800">Crop Insurance</h4>
                  <p className="text-sm text-grey-600">PMFBY scheme for crop protection</p>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Available</span>
                </div>
                <div className="border-l-4 border-orange-500 pl-4 py-2">
                  <h4 className="font-semibold text-grey-800">KCC Loan</h4>
                  <p className="text-sm text-grey-600">Kisan Credit Card facility</p>
                  <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full">Apply</span>
                </div>
                
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Explore Schemes
                </Button>
              </CardContent>
            </Card>

            {/* Weather Alerts */}
            <Card className="bg-white shadow-lg border-grey-200">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-grey-800 flex items-center">
                  <AlertTriangle className="text-yellow-500 mr-2 h-5 w-5" />
                  Weather Alerts
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <span className="text-yellow-600 mt-1">🌧️</span>
                    <div>
                      <h4 className="font-semibold text-yellow-800">Heavy Rain Alert</h4>
                      <p className="text-sm text-yellow-700">Expected 50-80mm rainfall in next 24 hours</p>
                      <p className="text-xs text-yellow-600 mt-1">2 hours ago</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <span className="text-green-600 mt-1">🌡️</span>
                    <div>
                      <h4 className="font-semibold text-green-800">Optimal Temperature</h4>
                      <p className="text-sm text-green-700">Perfect conditions for crop growth</p>
                      <p className="text-xs text-green-600 mt-1">1 day ago</p>
                    </div>
                  </div>
                </div>
                
                <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white">
                  View All Alerts
                </Button>
              </CardContent>
            </Card>
          </div>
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
