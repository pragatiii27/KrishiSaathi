import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useLanguage } from "@/hooks/use-language";
import { t } from "@/lib/i18n";
import { insertFarmDataSchema } from "@shared/schema";
import { WeatherWidget } from "./weather-widget";
import { MapPin, FlaskConical, History, Expand, Mic, Bot, X } from "lucide-react";
import { z } from "zod";

const formSchema = insertFarmDataSchema.extend({
  previousCrops: z.array(z.string()).default([]),
});

type FormData = z.infer<typeof formSchema>;

interface FarmerInputFormProps {
  onRecommendations: (data: any) => void;
}

export function FarmerInputForm({ onRecommendations }: FarmerInputFormProps) {
  const { language } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [previousCrops, setPreviousCrops] = useState<string[]>([]);
  const [newCrop, setNewCrop] = useState("");
  const [phValue, setPhValue] = useState([7.0]);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      state: "",
      district: "",
      farmSize: 0,
      farmSizeUnit: "acres",
      soilPh: 7.0,
      nitrogen: 0,
      phosphorus: 0,
      potassium: 0,
      previousCrops: [],
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await apiRequest('POST', '/api/crop-recommendations', {
        ...data,
        previousCrops: previousCrops,
        soilPh: phValue[0],
      });
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Success!",
        description: "Crop recommendations generated successfully.",
      });
      onRecommendations(data);
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to get recommendations. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: FormData) => {
    mutation.mutate(data);
  };

  const addCrop = () => {
    if (newCrop.trim() && !previousCrops.includes(newCrop.trim())) {
      setPreviousCrops([...previousCrops, newCrop.trim()]);
      setNewCrop("");
    }
  };

  const removeCrop = (cropToRemove: string) => {
    setPreviousCrops(previousCrops.filter(crop => crop !== cropToRemove));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCrop();
    }
  };

  return (
    <section id="input-form" className="relative py-20 overflow-hidden">
      {/* Background with farmer image and overlay */}
      <div className="absolute inset-0 farmer-bg-2" />
      <div className="absolute inset-0 bg-gradient-to-br from-grey-50/95 via-white/90 to-green-50/95" />
      <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
      
      {/* Decorative elements */}
      <div className="absolute top-16 right-10 w-24 h-24 bg-green-200/30 rounded-full blur-xl" />
      <div className="absolute bottom-20 left-8 w-32 h-32 bg-earth-brown/20 rounded-full blur-2xl" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-grey-900 mb-6 tracking-tight">
            Tell Us About Your Farm
          </h2>
          <p className="text-xl md:text-2xl text-grey-700 max-w-3xl mx-auto leading-relaxed font-light">
            Provide details about your soil, location, and farming history to get personalized AI-powered crop recommendations
          </p>
          <div className="mt-6 h-1 w-24 bg-green-gradient mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Enhanced Input Form */}
          <Card className="glass-effect shadow-green-lg border-2 border-green-200/30 rounded-3xl overflow-hidden">
            <div className="bg-green-gradient p-6">
              <h3 className="text-2xl font-bold text-white mb-2">Farm Information Form</h3>
              <p className="text-green-100">Share your farm details for personalized recommendations</p>
            </div>
            <CardContent className="p-8 bg-white/95">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Location Input */}
                  <div className="bg-gradient-to-r from-green-50 to-grey-50 p-6 rounded-2xl border border-green-200/50">
                    <Label className="block text-xl font-bold text-grey-800 mb-4 flex items-center">
                      <MapPin className="text-primary-green mr-3 h-6 w-6" />
                      {t('form.location', language)}
                    </Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="state"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input 
                                placeholder={t('form.state', language)}
                                className="focus:ring-primary-green focus:border-green-300 border-2 text-lg p-4 rounded-xl bg-white/80 backdrop-blur-sm shadow-sm"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="district"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input 
                                placeholder={t('form.district', language)}
                                className="focus:ring-primary-green focus:border-transparent text-lg"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  {/* Soil Parameters */}
                  <div>
                    <Label className="block text-lg font-semibold text-grey-700 mb-3 flex items-center">
                      <FlaskConical className="text-primary-green mr-2 h-5 w-5" />
                      {t('form.soil.parameters', language)}
                    </Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="block text-sm text-grey-600 mb-2">
                          {t('form.soil.ph', language)} (6-8)
                        </Label>
                        <Slider
                          value={phValue}
                          onValueChange={setPhValue}
                          max={8}
                          min={6}
                          step={0.1}
                          className="mb-2"
                        />
                        <div className="text-center text-sm text-grey-500">
                          pH: {phValue[0].toFixed(1)}
                        </div>
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="nitrogen"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm text-grey-600">
                              {t('form.soil.nitrogen', language)}
                            </FormLabel>
                            <FormControl>
                              <Input 
                                type="number"
                                placeholder="e.g., 200"
                                className="focus:ring-primary-green"
                                {...field}
                                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="phosphorus"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm text-grey-600">
                              {t('form.soil.phosphorus', language)}
                            </FormLabel>
                            <FormControl>
                              <Input 
                                type="number"
                                placeholder="e.g., 50"
                                className="focus:ring-primary-green"
                                {...field}
                                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="potassium"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm text-grey-600">
                              {t('form.soil.potassium', language)}
                            </FormLabel>
                            <FormControl>
                              <Input 
                                type="number"
                                placeholder="e.g., 300"
                                className="focus:ring-primary-green"
                                {...field}
                                onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  {/* Previous Crops */}
                  <div>
                    <Label className="block text-lg font-semibold text-grey-700 mb-3 flex items-center">
                      <History className="text-primary-green mr-2 h-5 w-5" />
                      {t('form.previous.crops', language)}
                    </Label>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {previousCrops.map((crop) => (
                        <Badge key={crop} className="bg-primary-green text-white px-3 py-1 text-sm">
                          {crop}
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="ml-1 h-4 w-4 p-0 text-white hover:bg-green-600"
                            onClick={() => removeCrop(crop)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </Badge>
                      ))}
                    </div>
                    <Input
                      value={newCrop}
                      onChange={(e) => setNewCrop(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Add crop (press Enter)"
                      className="focus:ring-primary-green focus:border-transparent"
                    />
                  </div>

                  {/* Farm Size */}
                  <div>
                    <Label className="block text-lg font-semibold text-grey-700 mb-3 flex items-center">
                      <Expand className="text-primary-green mr-2 h-5 w-5" />
                      {t('form.farm.size', language)}
                    </Label>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="farmSize"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input 
                                type="number"
                                placeholder="Area"
                                className="focus:ring-primary-green"
                                {...field}
                                onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="farmSizeUnit"
                        render={({ field }) => (
                          <FormItem>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="focus:ring-primary-green">
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="acres">Acres</SelectItem>
                                <SelectItem value="hectares">Hectares</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  {/* Voice Input Option */}
                  <Card className="bg-primary-green/5 border-primary-green/20">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-grey-700 flex items-center">
                          <Mic className="text-primary-green mr-2 h-5 w-5" />
                          Can't type? Use voice input
                        </span>
                        <Button 
                          type="button"
                          className="bg-primary-green hover:bg-green-600 text-white"
                          size="sm"
                        >
                          <Mic className="mr-1 h-4 w-4" />
                          Speak
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Submit Button */}
                  <Button 
                    type="submit"
                    disabled={mutation.isPending}
                    className="w-full bg-primary-green hover:bg-green-600 text-white py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    <Bot className="mr-2 h-5 w-5" />
                    {mutation.isPending ? "Generating..." : t('form.submit', language)}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          {/* Weather Widget */}
          <div className="space-y-6">
            <WeatherWidget />
            
            {/* Seasonal Tips */}
            <Card className="bg-green-50 border-l-4 border-primary-green">
              <CardContent className="p-6">
                <h4 className="font-bold text-grey-800 mb-3 flex items-center">
                  <span className="text-primary-green mr-2">💡</span>
                  Seasonal Tip
                </h4>
                <p className="text-grey-700">
                  Monsoon season is approaching. Consider crops like rice, sugarcane, or cotton that thrive in high moisture conditions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
