import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { 
  Cloud, 
  CloudRain, 
  Sun, 
  Wind, 
  Droplets, 
  Thermometer,
  Eye,
  ArrowDown,
  ArrowUp,
  AlertTriangle
} from "lucide-react";

interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  visibility: number;
  description: string;
  forecast: Array<{
    date: string;
    temp: number;
    condition: string;
    rainfall: number;
  }>;
  alerts: Array<{
    title: string;
    description: string;
    severity: string;
    time: string;
  }>;
}

export function WeatherDashboard() {
  const [location, setLocation] = useState("Delhi, India");
  
  const { data: weatherData, isLoading, refetch } = useQuery<WeatherData>({
    queryKey: ['/api/weather', location],
    refetchInterval: 300000, // Refresh every 5 minutes
  });

  const getWeatherIcon = (condition: string) => {
    const lowerCondition = condition.toLowerCase();
    if (lowerCondition.includes('rain')) return <CloudRain className="h-8 w-8 text-blue-500" />;
    if (lowerCondition.includes('cloud')) return <Cloud className="h-8 w-8 text-gray-500" />;
    if (lowerCondition.includes('sun') || lowerCondition.includes('clear')) return <Sun className="h-8 w-8 text-yellow-500" />;
    return <Cloud className="h-8 w-8 text-gray-500" />;
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'high': return 'bg-red-50 border-red-200 text-red-800';
      case 'medium': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'low': return 'bg-green-50 border-green-200 text-green-800';
      default: return 'bg-blue-50 border-blue-200 text-blue-800';
    }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="animate-pulse">
          <CardContent className="p-6">
            <div className="h-32 bg-gray-200 rounded"></div>
          </CardContent>
        </Card>
        <Card className="animate-pulse">
          <CardContent className="p-6">
            <div className="h-32 bg-gray-200 rounded"></div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Current Weather */}
      <Card className="bg-gradient-to-br from-blue-50 to-indigo-100">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Thermometer className="h-6 w-6 text-blue-600" />
              <span>Current Weather - {location}</span>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => refetch()}
              className="text-blue-600 border-blue-300"
            >
              Refresh
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              {getWeatherIcon(weatherData?.description || "clear")}
              <div className="mt-2 text-3xl font-bold text-gray-800">
                {weatherData?.temperature || 28}°C
              </div>
              <div className="text-sm text-gray-600 capitalize">
                {weatherData?.description || "Clear Sky"}
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Droplets className="h-4 w-4 text-blue-500" />
                <span className="text-sm">Humidity: {weatherData?.humidity || 65}%</span>
              </div>
              <div className="flex items-center space-x-2">
                <Wind className="h-4 w-4 text-gray-500" />
                <span className="text-sm">Wind: {weatherData?.windSpeed || 12} km/h</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <CloudRain className="h-4 w-4 text-blue-600" />
                <span className="text-sm">Rainfall: {weatherData?.rainfall || 0}mm</span>
              </div>
              <div className="flex items-center space-x-2">
                <Eye className="h-4 w-4 text-gray-500" />
                <span className="text-sm">Visibility: {weatherData?.visibility || 10}km</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="text-sm text-gray-600">Farming Status</div>
              <div className="text-sm font-medium text-green-600">
                {weatherData?.temperature && weatherData.temperature > 35 
                  ? "Heat Stress Risk" 
                  : weatherData?.rainfall && weatherData.rainfall > 50 
                  ? "Heavy Rain Alert" 
                  : "Good for Farming"}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 5-Day Forecast */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Cloud className="h-6 w-6 text-blue-600" />
            <span>5-Day Forecast</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {(weatherData?.forecast || [
              { date: "Today", temp: 28, condition: "sunny", rainfall: 0 },
              { date: "Tomorrow", temp: 30, condition: "cloudy", rainfall: 5 },
              { date: "Thu", temp: 26, condition: "rainy", rainfall: 15 },
              { date: "Fri", temp: 25, condition: "rainy", rainfall: 20 },
              { date: "Sat", temp: 29, condition: "sunny", rainfall: 0 }
            ]).map((day, index) => (
              <div key={index} className="text-center p-3 bg-gray-50 rounded-lg">
                <div className="text-sm font-medium text-gray-800 mb-2">{day.date}</div>
                <div className="flex justify-center mb-2">
                  {getWeatherIcon(day.condition)}
                </div>
                <div className="text-lg font-bold text-gray-800">{day.temp}°C</div>
                <div className="text-xs text-blue-600">{day.rainfall}mm rain</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Weather Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="h-6 w-6 text-yellow-600" />
            <span>Weather Alerts & Recommendations</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {(weatherData?.alerts || [
              {
                title: "Heavy Rainfall Expected",
                description: "50-80mm rainfall expected in next 24-48 hours. Ensure proper drainage in fields.",
                severity: "high",
                time: "2 hours ago"
              },
              {
                title: "Optimal Growing Conditions",
                description: "Temperature and humidity levels are perfect for crop growth. Good time for planting.",
                severity: "low",
                time: "1 day ago"
              },
              {
                title: "Wind Advisory",
                description: "Strong winds expected tomorrow. Secure young plants and check irrigation systems.",
                severity: "medium",
                time: "6 hours ago"
              }
            ]).map((alert, index) => (
              <div key={index} className={`p-4 rounded-lg border ${getSeverityColor(alert.severity)}`}>
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-semibold">{alert.title}</h4>
                    <p className="text-sm mt-1">{alert.description}</p>
                    <p className="text-xs mt-2 opacity-75">{alert.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}