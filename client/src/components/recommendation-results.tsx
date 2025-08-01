import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/hooks/use-language";
import { t } from "@/lib/i18n";
import { useState } from "react";
import { FileText, Share, Printer, Bot } from "lucide-react";
import type { CropPrediction } from "@shared/schema";

interface RecommendationResultsProps {
  recommendations: CropPrediction[];
  aiAdvice: {
    en: string;
    hi: string;
    mr: string;
  };
}

export function RecommendationResults({ recommendations, aiAdvice }: RecommendationResultsProps) {
  const { language } = useLanguage();
  const [selectedLang, setSelectedLang] = useState(language);

  const getRankBadge = (index: number) => {
    const ranks = ['#1 Best', '#2 Good', '#3 Fair'];
    const colors = ['bg-primary-green', 'bg-green-600', 'bg-green-700'];
    return { text: ranks[index] || `#${index + 1}`, color: colors[index] || 'bg-green-800' };
  };

  const getGradientClass = (index: number) => {
    const gradients = [
      'from-primary-green to-green-600',
      'from-green-600 to-green-700',
      'from-green-700 to-green-800'
    ];
    return gradients[index] || 'from-green-800 to-green-900';
  };

  const getSuitabilityColor = (suitability: string) => {
    switch (suitability.toLowerCase()) {
      case 'excellent': return 'text-primary-green';
      case 'very good': return 'text-green-600';
      case 'good': return 'text-yellow-600';
      default: return 'text-grey-600';
    }
  };

  const getWaterRequirementColor = (requirement: string) => {
    switch (requirement.toLowerCase()) {
      case 'high': return 'text-blue-600';
      case 'medium': return 'text-orange-600';
      case 'low': return 'text-green-600';
      default: return 'text-grey-600';
    }
  };

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Enhanced background with farmer image */}
      <div className="absolute inset-0 farmer-bg-3 opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-green-50/95 to-grey-50/90" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-green-200/30 rounded-full blur-2xl" />
      <div className="absolute bottom-16 right-8 w-24 h-24 bg-earth-brown/20 rounded-full blur-xl" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-grey-900 mb-6 tracking-tight">
            Your Personalized Crop Recommendations
          </h2>
          <p className="text-xl md:text-2xl text-grey-700 max-w-3xl mx-auto leading-relaxed font-light">
            Based on your soil data, weather patterns, and advanced AI analysis
          </p>
          <div className="mt-6 h-1 w-32 bg-green-gradient mx-auto rounded-full" />
        </div>

        {/* Enhanced Top 3 Crop Recommendations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {recommendations.slice(0, 3).map((crop, index) => {
            const rank = getRankBadge(index);
            return (
              <Card key={crop.crop} className="glass-effect shadow-green-lg border-2 border-green-200/30 overflow-hidden rounded-3xl hover:scale-105 transition-all duration-300">
                <div className={`bg-gradient-to-r ${getGradientClass(index)} p-8 text-white relative`}>
                  {/* Rank indicator with enhanced styling */}
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-white/20 text-white border-white/30 text-sm font-bold px-3 py-1">
                      {rank.text}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold">{crop.crop}</h3>
                    <Badge className={`${rank.color} text-white px-3 py-1 text-sm font-medium`}>
                      {rank.text}
                    </Badge>
                  </div>
                  <div className="text-2xl font-bold mb-2">{crop.matchPercentage}% Match</div>
                  <Progress value={crop.matchPercentage} className="bg-white/20" />
                </div>
                
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary-green">
                        {crop.expectedYield}
                      </div>
                      <div className="text-sm text-grey-600">Tons/Hectare</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">
                        ₹{crop.estimatedProfit.toLocaleString()}
                      </div>
                      <div className="text-sm text-grey-600">Est. Profit</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-grey-600">Growing Season:</span>
                      <span className="font-medium">{crop.growingSeason}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-grey-600">Water Requirement:</span>
                      <span className={`font-medium ${getWaterRequirementColor(crop.waterRequirement)}`}>
                        {crop.waterRequirement}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-grey-600">Soil Suitability:</span>
                      <span className={`font-medium ${getSuitabilityColor(crop.soilSuitability)}`}>
                        {crop.soilSuitability}
                      </span>
                    </div>
                  </div>
                  
                  <Button 
                    className={`w-full ${getGradientClass(index).replace('from-', 'bg-').replace(' to-green-600', '').replace(' to-green-700', '').replace(' to-green-800', '')} hover:opacity-90 text-white font-semibold transition-colors`}
                  >
                    View Detailed Guide
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* AI-Generated Advice Section */}
        <Card className="bg-white shadow-lg border-grey-200">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-grey-800 flex items-center">
              <Bot className="text-primary-green mr-2" />
              AI-Generated Farming Advice
            </CardTitle>
            
            {/* Language Toggle for Advice */}
            <div className="flex space-x-2">
              {[
                { code: 'en', label: 'English' },
                { code: 'hi', label: 'हिन्दी' },
                { code: 'mr', label: 'मराठी' }
              ].map((lang) => (
                <Button
                  key={lang.code}
                  variant={selectedLang === lang.code ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedLang(lang.code as any)}
                  className={selectedLang === lang.code ? "bg-primary-green text-white" : ""}
                >
                  {lang.label}
                </Button>
              ))}
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="prose max-w-none">
              <div className="bg-green-50 border-l-4 border-primary-green p-6 rounded-r-xl">
                <div className="text-grey-700 text-lg leading-relaxed whitespace-pre-line">
                  {aiAdvice[selectedLang as keyof typeof aiAdvice] || aiAdvice.en}
                </div>
              </div>
            </div>
            
            {/* Export Options */}
            <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-grey-200">
              <Button className="bg-primary-green hover:bg-green-600 text-white">
                <FileText className="mr-2 h-4 w-4" />
                Download PDF Report
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Share className="mr-2 h-4 w-4" />
                Share on WhatsApp
              </Button>
              <Button className="bg-grey-600 hover:bg-grey-700 text-white">
                <Printer className="mr-2 h-4 w-4" />
                Print Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
