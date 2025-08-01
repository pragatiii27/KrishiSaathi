import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, User, TrendingUp, Award } from "lucide-react";

export default function SuccessStories() {
  const stories = [
    {
      name: "Rajesh Patel",
      location: "Gujarat, India",
      crop: "Cotton & Groundnut",
      increase: "+35% yield",
      story: "Using CropAI's recommendations, I switched to drought-resistant varieties and improved my irrigation timing. The AI suggested groundnut rotation which increased my soil fertility naturally."
    },
    {
      name: "Priya Sharma",
      location: "Punjab, India", 
      crop: "Wheat & Rice",
      increase: "+28% profit",
      story: "The weather alerts helped me protect my crops from unexpected rain. The AI chatbot guided me through organic fertilizer usage, reducing costs while maintaining yield."
    },
    {
      name: "Suresh Kamble",
      location: "Maharashtra, India",
      crop: "Sugarcane & Soybean",
      increase: "+42% income",
      story: "CropAI helped me diversify from sugarcane to soybean during drought years. The multilingual support in Marathi made it easy for me to understand all recommendations."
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
            <h1 className="text-xl font-bold text-grey-800">Success Stories</h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-grey-900 mb-6">Success Stories</h1>
          <p className="text-xl text-grey-700 max-w-3xl mx-auto">
            Real farmers sharing their journey with CropAI and the remarkable results they achieved
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold text-green-600 mb-2">10,000+</div>
              <div className="text-grey-600">Farmers Helped</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold text-green-600 mb-2">35%</div>
              <div className="text-grey-600">Average Yield Increase</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold text-green-600 mb-2">₹50L+</div>
              <div className="text-grey-600">Additional Income Generated</div>
            </CardContent>
          </Card>
        </div>

        {/* Success Stories */}
        <div className="space-y-8">
          {stories.map((story, index) => (
            <Card key={index} className="overflow-hidden">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/3">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <User className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-grey-900">{story.name}</h3>
                        <p className="text-grey-600">{story.location}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-grey-600">
                        <Award className="h-4 w-4 mr-2" />
                        <span>Crops: {story.crop}</span>
                      </div>
                      <div className="flex items-center text-sm font-semibold text-green-600">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        <span>{story.increase}</span>
                      </div>
                    </div>
                  </div>
                  <div className="md:w-2/3">
                    <blockquote className="text-grey-700 text-lg leading-relaxed italic">
                      "{story.story}"
                    </blockquote>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold text-grey-900 mb-4">Ready to Write Your Success Story?</h2>
          <p className="text-xl text-grey-700 mb-8">Join thousands of farmers who have transformed their agriculture with CropAI</p>
          <Link href="/">
            <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg">
              Start Your Journey
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}