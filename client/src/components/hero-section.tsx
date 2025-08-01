import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import { t } from "@/lib/i18n";
import { Sprout, MessageCircle, Brain, Languages, CloudSun } from "lucide-react";

interface HeroSectionProps {
  onScrollToForm: () => void;
  onOpenChat: () => void;
}

export function HeroSection({ onScrollToForm, onOpenChat }: HeroSectionProps) {
  const { language } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced black and white farmer background with multiple overlays */}
      <div className="absolute inset-0 farmer-bg" />
      <div className="absolute inset-0 bg-gradient-to-br from-green-900/85 via-green-700/75 to-green-600/65" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      
      {/* Animated floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-green-400/20 rounded-full blur-xl float" />
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-green-300/15 rounded-full blur-2xl float" style={{animationDelay: '1s'}} />
      <div className="absolute top-1/3 right-8 w-16 h-16 bg-harvest-gold/20 rounded-full blur-lg float" style={{animationDelay: '2s'}} />
      
      <div className="relative z-10 text-center max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced title with better typography */}
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight tracking-tight">
            {t('hero.title', language)}
          </h1>
          <h2 className="text-2xl md:text-4xl font-semibold text-green-200 mb-6 tracking-wide">
            {t('hero.subtitle', language)}
          </h2>
        </div>
        
        <p className="text-xl md:text-2xl text-grey-100 mb-10 max-w-4xl mx-auto leading-relaxed font-light">
          {t('hero.description', language)}
        </p>
        
        {/* Enhanced CTA buttons with better styling */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <Button 
            onClick={onScrollToForm}
            className="bg-primary-green hover:bg-green-600 text-white px-10 py-5 rounded-2xl text-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-green-lg pulse-green border-2 border-green-400/30"
            size="lg"
          >
            <Sprout className="mr-3 h-6 w-6" />
            {t('hero.cta.primary', language)}
            <span className="ml-3 text-2xl">→</span>
          </Button>
          
          <Button 
            onClick={onOpenChat}
            variant="outline"
            className="glass-effect border-2 border-white/30 text-white hover:bg-white/20 hover:border-white/50 px-10 py-5 rounded-2xl text-xl font-semibold transition-all duration-300 backdrop-blur-md"
            size="lg"
          >
            <MessageCircle className="mr-3 h-6 w-6" />
            {t('hero.cta.secondary', language)}
          </Button>
        </div>

        {/* Enhanced feature cards with better design */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="glass-effect rounded-2xl p-8 text-center transform hover:scale-105 transition-all duration-300 shadow-green">
            <div className="bg-green-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Brain className="text-green-200 h-10 w-10" />
            </div>
            <h3 className="text-white font-bold text-xl mb-3">AI-Powered Insights</h3>
            <p className="text-grey-200 text-base leading-relaxed">Advanced machine learning models provide precise crop recommendations based on your unique soil and climate conditions</p>
          </div>
          
          <div className="glass-effect rounded-2xl p-8 text-center transform hover:scale-105 transition-all duration-300 shadow-green">
            <div className="bg-green-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Languages className="text-green-200 h-10 w-10" />
            </div>
            <h3 className="text-white font-bold text-xl mb-3">Multi-Language Support</h3>
            <p className="text-grey-200 text-base leading-relaxed">Available in English, Hindi, and Marathi to serve farmers across different regions with localized advice</p>
          </div>
          
          <div className="glass-effect rounded-2xl p-8 text-center transform hover:scale-105 transition-all duration-300 shadow-green">
            <div className="bg-green-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CloudSun className="text-green-200 h-10 w-10" />
            </div>
            <h3 className="text-white font-bold text-xl mb-3">Weather Integration</h3>
            <p className="text-grey-200 text-base leading-relaxed">Real-time weather data and climate forecasts integrated with crop recommendations for optimal timing</p>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8 opacity-80">
          <div className="text-white/70 text-sm font-medium flex items-center">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
            Trusted by 10,000+ farmers
          </div>
          <div className="text-white/70 text-sm font-medium flex items-center">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
            95% accuracy in recommendations
          </div>
          <div className="text-white/70 text-sm font-medium flex items-center">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
            Available 24/7 AI support
          </div>
        </div>
      </div>
    </section>
  );
}
