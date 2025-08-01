import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import { t } from "@/lib/i18n";
import { ArrowLeft, Users, Target, Award, Leaf } from "lucide-react";

export default function About() {
  const { language } = useLanguage();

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
            <h1 className="text-xl font-bold text-grey-800">About CropAI</h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-grey-900 mb-6">About CropAI</h1>
          <p className="text-xl text-grey-700 max-w-3xl mx-auto">
            Empowering farmers with AI-driven insights for sustainable and profitable agriculture
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <Card className="text-center">
            <CardHeader>
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle>10,000+ Farmers</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-grey-600">Trusted by farmers across multiple regions</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle>95% Accuracy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-grey-600">Precise crop recommendations using AI</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle>Award Winning</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-grey-600">Recognized for innovation in agriculture</p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle>Sustainable</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-grey-600">Promoting climate-resilient farming</p>
            </CardContent>
          </Card>
        </div>

        <div className="prose max-w-4xl mx-auto">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold text-grey-900 mb-6">Our Mission</h2>
              <p className="text-grey-700 mb-6 text-lg leading-relaxed">
                CropAI is dedicated to transforming agriculture through artificial intelligence and data-driven insights. 
                We help farmers make informed decisions about crop selection, optimize yields, and build resilient farming practices 
                that adapt to changing climate conditions.
              </p>
              
              <h3 className="text-2xl font-bold text-grey-900 mb-4">What We Do</h3>
              <ul className="text-grey-700 space-y-2 mb-6">
                <li>• Provide AI-powered crop recommendations based on soil, weather, and market data</li>
                <li>• Offer multi-language support in English, Hindi, and Marathi</li>
                <li>• Deliver real-time weather updates and farming alerts</li>
                <li>• Connect farmers with agricultural experts through our AI chatbot</li>
                <li>• Support sustainable and climate-resilient farming practices</li>
              </ul>

              <h3 className="text-2xl font-bold text-grey-900 mb-4">Our Vision</h3>
              <p className="text-grey-700 text-lg leading-relaxed">
                To create a world where every farmer has access to the best agricultural insights and technology, 
                enabling sustainable food production and prosperous farming communities globally.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}