import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import { t } from "@/lib/i18n";
import { ArrowLeft, Database, Brain, TrendingUp, Users } from "lucide-react";

export default function HowItWorks() {
  const { language } = useLanguage();

  const steps = [
    {
      icon: Database,
      title: "1. Input Your Data",
      description: "Share your soil conditions, location, and farming history through our simple form."
    },
    {
      icon: Brain,
      title: "2. AI Analysis",
      description: "Our advanced AI algorithms analyze your data along with weather patterns and market trends."
    },
    {
      icon: TrendingUp,
      title: "3. Get Recommendations",
      description: "Receive personalized crop suggestions with yield predictions and profit estimates."
    },
    {
      icon: Users,
      title: "4. Expert Support",
      description: "Chat with our AI assistant for ongoing guidance and farming tips."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-grey-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <Button variant="ghost" className="flex items-center space-x-2">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Home</span>
              </Button>
            </Link>
            <h1 className="text-xl font-bold text-grey-800">How It Works</h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-grey-900 mb-6">How CropAI Works</h1>
          <p className="text-xl text-grey-700 max-w-3xl mx-auto">
            Our simple 4-step process helps you get personalized crop recommendations in minutes
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="h-10 w-10 text-green-600" />
                </div>
                <CardTitle className="text-lg">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-grey-600">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detailed Explanation */}
        <Card className="mb-12">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-grey-900 mb-6">The Science Behind CropAI</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-grey-900 mb-4">Data Collection</h3>
                <p className="text-grey-700 mb-4">
                  We gather comprehensive data including soil pH, nutrient levels, moisture content, 
                  local weather patterns, historical climate data, and market prices.
                </p>
                
                <h3 className="text-xl font-bold text-grey-900 mb-4">AI Processing</h3>
                <p className="text-grey-700">
                  Our machine learning models process millions of data points to identify patterns 
                  and correlations that determine crop suitability and success probability.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-grey-900 mb-4">Recommendation Engine</h3>
                <p className="text-grey-700 mb-4">
                  The AI generates personalized recommendations considering your specific conditions, 
                  local market demands, and sustainable farming practices.
                </p>
                
                <h3 className="text-xl font-bold text-grey-900 mb-4">Continuous Learning</h3>
                <p className="text-grey-700">
                  Our system continuously learns from farmer feedback and seasonal outcomes to 
                  improve recommendation accuracy over time.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="text-center">
          <Link href="/">
            <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg">
              Try CropAI Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}