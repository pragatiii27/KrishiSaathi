import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/hooks/use-language";
import { t } from "@/lib/i18n";
import { CloudSun, Thermometer, Droplets, Wind } from "lucide-react";
import type { WeatherInfo } from "@shared/schema";

export function WeatherWidget() {
  const { language } = useLanguage();
  
  const { data: weather, isLoading } = useQuery<WeatherInfo>({
    queryKey: ['/api/weather'],
    refetchInterval: 5 * 60 * 1000, // Refresh every 5 minutes
  });

  if (isLoading) {
    return (
      <Card className="relative overflow-hidden glass-effect shadow-green border-2 border-green-200/30 rounded-3xl">
        <div className="absolute inset-0 farmer-bg-3 opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-br from-green-50/90 to-blue-50/90" />
        <div className="relative z-10">
          <CardHeader>
            <Skeleton className="h-6 w-48" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="text-center">
                  <Skeleton className="h-8 w-16 mx-auto mb-2" />
                  <Skeleton className="h-4 w-20 mx-auto" />
                </div>
              ))}
            </div>
          </CardContent>
        </div>
      </Card>
    );
  }

  return (
    <Card className="relative overflow-hidden glass-effect shadow-green-lg border-2 border-green-200/30 rounded-3xl">
      {/* Background with farmer image and overlay */}
      <div className="absolute inset-0 farmer-bg-3 opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-br from-green-50/95 to-blue-50/95" />
      
      {/* Decorative elements */}
      <div className="absolute top-4 right-4 w-16 h-16 bg-green-300/20 rounded-full blur-xl" />
      <div className="absolute bottom-6 left-6 w-12 h-12 bg-blue-300/20 rounded-full blur-lg" />
      
      <div className="relative z-10">
        <CardHeader className="pb-4">
          <CardTitle className="text-2xl font-bold text-grey-900 flex items-center">
            <div className="bg-green-500/20 p-2 rounded-xl mr-3">
              <CloudSun className="text-green-600 h-6 w-6" />
            </div>
            {t('weather.title', language)}
          </CardTitle>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-sm border border-green-100">
              <div className="text-4xl font-bold text-grey-900 flex items-center justify-center mb-2">
                <Thermometer className="mr-2 h-8 w-8 text-red-500" />
                {weather?.temperature || 28}°C
              </div>
              <div className="text-sm font-medium text-grey-600">{t('weather.temperature', language)}</div>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-sm border border-blue-100">
              <div className="text-4xl font-bold text-blue-600 flex items-center justify-center mb-2">
                <Droplets className="mr-2 h-8 w-8" />
                {weather?.humidity || 65}%
              </div>
              <div className="text-sm font-medium text-grey-600">{t('weather.humidity', language)}</div>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-sm border border-green-100">
              <div className="text-2xl font-bold text-grey-900 mb-2">
                {weather?.rainfall || 12}mm
              </div>
              <div className="text-sm font-medium text-grey-600">{t('weather.rainfall', language)}</div>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-sm border border-grey-100">
              <div className="text-2xl font-bold text-grey-900 flex items-center justify-center mb-2">
                <Wind className="mr-2 h-6 w-6 text-grey-600" />
                {weather?.windSpeed || 8} km/h
              </div>
              <div className="text-sm font-medium text-grey-600">{t('weather.wind', language)}</div>
            </div>
          </div>
          
          {/* Enhanced forecast section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-sm border border-green-100">
            <h4 className="font-bold text-xl text-grey-900 mb-4 flex items-center">
              <span className="bg-green-500/20 p-2 rounded-xl mr-3">
                📅
              </span>
              7-Day Forecast
            </h4>
            <div className="space-y-3">
              {weather?.forecast?.map((day, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl">
                  <span className="font-medium text-grey-700">{day.day}</span>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">☀️</span>
                    <span className="font-bold text-grey-900">{day.temp}</span>
                  </div>
                </div>
              )) || [
                <div key="today" className="flex justify-between items-center p-3 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl">
                  <span className="font-medium text-grey-700">Today</span>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">☀️</span>
                    <span className="font-bold text-grey-900">28°/22°</span>
                  </div>
                </div>,
                <div key="tomorrow" className="flex justify-between items-center p-3 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl">
                  <span className="font-medium text-grey-700">Tomorrow</span>
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">🌧️</span>
                    <span className="font-bold text-grey-900">25°/19°</span>
                  </div>
                </div>
              ]}
            </div>
          </div>
        </CardContent>
      </div>
    </Card>
  );
}
