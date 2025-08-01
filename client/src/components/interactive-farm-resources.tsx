import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  University, 
  AlertTriangle, 
  MapPin,
  Calendar,
  DollarSign,
  FileText,
  ExternalLink,
  Crop,
  Target
} from "lucide-react";

export function InteractiveFarmResources() {
  const [selectedCrop, setSelectedCrop] = useState("rice");
  const [selectedRegion, setSelectedRegion] = useState("maharashtra");

  const marketPrices = {
    rice: { price: 2850, change: 2.5, trend: "up" },
    wheat: { price: 2125, change: -1.2, trend: "down" },
    cotton: { price: 6200, change: 0.8, trend: "up" },
    sugarcane: { price: 3100, change: 1.5, trend: "up" },
    soybean: { price: 4500, change: -0.5, trend: "down" },
    maize: { price: 1950, change: 3.2, trend: "up" }
  };

  const govSchemes = [
    {
      id: "pm-kisan",
      name: "PM-KISAN",
      description: "₹6,000 annual income support to eligible farmer families",
      status: "Active",
      eligibility: "All farmer families with cultivable land",
      benefits: "₹2,000 per installment, 3 times a year",
      applyLink: "https://pmkisan.gov.in",
      color: "green"
    },
    {
      id: "pmfby",
      name: "PM Fasal Bima Yojana",
      description: "Comprehensive crop insurance scheme",
      status: "Open",
      eligibility: "All farmers (loanee & non-loanee)",
      benefits: "Up to 2% premium for kharif crops",
      applyLink: "https://pmfby.gov.in",
      color: "blue"
    },
    {
      id: "kcc",
      name: "Kisan Credit Card",
      description: "Flexible credit facility for farmers",
      status: "Available",
      eligibility: "Farmers with valid land documents",
      benefits: "Interest subvention up to 3 lakh",
      applyLink: "https://kcc.gov.in",
      color: "orange"
    },
    {
      id: "soil-health",
      name: "Soil Health Card",
      description: "Free soil testing and nutrient management advice",
      status: "Active",
      eligibility: "All farmers",
      benefits: "Free soil analysis and recommendations",
      applyLink: "https://soilhealth.dac.gov.in",
      color: "purple"
    }
  ];

  const alerts = [
    {
      type: "weather",
      title: "Heavy Rainfall Alert",
      description: "Expected 50-80mm rainfall in next 24-48 hours in Maharashtra region",
      severity: "high",
      time: "2 hours ago",
      action: "Ensure proper field drainage and protect harvested crops"
    },
    {
      type: "disease",
      title: "Brown Plant Hopper Alert",
      description: "Increased pest activity reported in rice fields across Punjab",
      severity: "medium",
      time: "6 hours ago",
      action: "Monitor crops closely and apply preventive measures"
    },
    {
      type: "market",
      title: "Price Surge Expected",
      description: "Cotton prices likely to increase by 5-8% due to export demand",
      severity: "low",
      time: "1 day ago",
      action: "Consider holding harvest for better prices"
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'default';
      default: return 'default';
    }
  };

  const getSchemeColor = (color: string) => {
    switch (color) {
      case 'green': return 'bg-green-100 text-green-800 border-green-200';
      case 'blue': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'orange': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'purple': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-8">
      <Tabs defaultValue="market-prices" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="market-prices" className="flex items-center space-x-2">
            <TrendingUp className="h-4 w-4" />
            <span>Market Prices</span>
          </TabsTrigger>
          <TabsTrigger value="govt-schemes" className="flex items-center space-x-2">
            <University className="h-4 w-4" />
            <span>Govt. Schemes</span>
          </TabsTrigger>
          <TabsTrigger value="alerts" className="flex items-center space-x-2">
            <AlertTriangle className="h-4 w-4" />
            <span>Alerts & Updates</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="market-prices" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                  <span>Live Market Prices</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <MapPin className="h-4 w-4" />
                  <span>Maharashtra Mandis</span>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(marketPrices).map(([crop, data]) => (
                  <div key={crop} className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold capitalize text-gray-800">{crop}</h3>
                      <Crop className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="space-y-2">
                      <div className="text-2xl font-bold text-gray-900">
                        ₹{data.price.toLocaleString()}/quintal
                      </div>
                      <div className={`flex items-center space-x-1 text-sm ${
                        data.trend === 'up' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        <span>{data.trend === 'up' ? '↗' : '↘'}</span>
                        <span>{Math.abs(data.change)}%</span>
                      </div>
                      <div className="text-xs text-gray-500">
                        Updated: 30 mins ago
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex justify-center">
                <Button className="bg-green-600 hover:bg-green-700">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View Detailed Market Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="govt-schemes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <University className="h-6 w-6 text-blue-600" />
                <span>Government Schemes & Benefits</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {govSchemes.map((scheme) => (
                  <div key={scheme.id} className="border rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">{scheme.name}</h3>
                      <Badge className={getSchemeColor(scheme.color)}>
                        {scheme.status}
                      </Badge>
                    </div>
                    
                    <p className="text-gray-600 mb-4">{scheme.description}</p>
                    
                    <div className="space-y-3">
                      <div>
                        <span className="text-sm font-medium text-gray-700">Eligibility: </span>
                        <span className="text-sm text-gray-600">{scheme.eligibility}</span>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-700">Benefits: </span>
                        <span className="text-sm text-gray-600">{scheme.benefits}</span>
                      </div>
                    </div>
                    
                    <div className="mt-4 flex space-x-2">
                      <Button size="sm" className="flex-1">
                        <FileText className="h-4 w-4 mr-2" />
                        Learn More
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Apply Now
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-6 w-6 text-yellow-600" />
                <span>Alerts & Important Updates</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {alerts.map((alert, index) => (
                  <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <Badge variant={getSeverityColor(alert.severity)}>
                          {alert.severity.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-semibold text-gray-900">{alert.title}</h4>
                          <span className="text-xs text-gray-500">{alert.time}</span>
                        </div>
                        <p className="text-gray-600 mb-3">{alert.description}</p>
                        <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded">
                          <div className="flex items-center space-x-2">
                            <Target className="h-4 w-4 text-blue-600" />
                            <span className="text-sm font-medium text-blue-800">Recommended Action:</span>
                          </div>
                          <p className="text-sm text-blue-700 mt-1">{alert.action}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Button variant="outline">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  View All Alerts
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}