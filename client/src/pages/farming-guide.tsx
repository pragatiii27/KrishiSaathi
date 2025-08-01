import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, Leaf, Droplets, Sun, Bug } from "lucide-react";

export default function FarmingGuide() {
  const guides = [
    {
      icon: Leaf,
      title: "Soil Management",
      description: "Learn about soil testing, nutrient management, and organic farming practices.",
      topics: ["pH Testing", "Organic Fertilizers", "Crop Rotation", "Soil Conservation"]
    },
    {
      icon: Droplets,
      title: "Water Management", 
      description: "Efficient irrigation techniques and water conservation methods.",
      topics: ["Drip Irrigation", "Rainwater Harvesting", "Water Conservation", "Drainage Systems"]
    },
    {
      icon: Sun,
      title: "Climate Adaptation",
      description: "Adapting your farming practices to changing weather patterns.",
      topics: ["Weather Monitoring", "Drought Management", "Heat Stress", "Climate-Resilient Crops"]
    },
    {
      icon: Bug,
      title: "Pest Management",
      description: "Integrated pest management and sustainable crop protection.",
      topics: ["Biological Control", "Organic Pesticides", "Early Detection", "Prevention Strategies"]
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
            <h1 className="text-xl font-bold text-grey-800">Farming Guide</h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-grey-900 mb-6">Farming Guide</h1>
          <p className="text-xl text-grey-700 max-w-3xl mx-auto">
            Comprehensive guides and best practices for modern sustainable farming
          </p>
        </div>

        {/* Guide Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {guides.map((guide, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center">
                    <guide.icon className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle className="text-xl">{guide.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-grey-600 mb-4">{guide.description}</p>
                <div className="space-y-2">
                  <h4 className="font-semibold text-grey-900">Topics Covered:</h4>
                  <ul className="space-y-1">
                    {guide.topics.map((topic, topicIndex) => (
                      <li key={topicIndex} className="text-sm text-grey-600 flex items-center">
                        <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button className="w-full mt-4 bg-green-600 hover:bg-green-700">
                  Read Guide
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Content */}
        <Card className="mb-12">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold text-grey-900 mb-6">Quick Tips for Better Farming</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-grey-900 mb-4">🌱 Soil Health</h3>
                <ul className="space-y-2 text-grey-700">
                  <li>• Test soil pH every 6 months</li>
                  <li>• Add organic matter regularly</li>
                  <li>• Practice crop rotation</li>
                  <li>• Avoid over-tilling</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-grey-900 mb-4">💧 Water Efficiency</h3>
                <ul className="space-y-2 text-grey-700">
                  <li>• Install drip irrigation systems</li>
                  <li>• Monitor soil moisture levels</li>
                  <li>• Collect and use rainwater</li>
                  <li>• Mulch to reduce evaporation</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-grey-900 mb-4">🌾 Crop Selection</h3>
                <ul className="space-y-2 text-grey-700">
                  <li>• Choose climate-appropriate varieties</li>
                  <li>• Consider market demand</li>
                  <li>• Plan for seasonal changes</li>
                  <li>• Diversify crop portfolio</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold text-grey-900 mb-4">🛡️ Plant Protection</h3>
                <ul className="space-y-2 text-grey-700">
                  <li>• Monitor crops regularly</li>
                  <li>• Use integrated pest management</li>
                  <li>• Encourage beneficial insects</li>
                  <li>• Apply preventive measures</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-grey-900 mb-4">Need Personalized Guidance?</h2>
          <p className="text-xl text-grey-700 mb-8">Get AI-powered recommendations tailored to your specific farming conditions</p>
          <Link href="/">
            <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg">
              Get AI Recommendations
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}