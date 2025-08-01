// Mock ML service for crop recommendations
// In production, this would integrate with actual ML models

export interface SoilData {
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
}

export interface CropScores {
  [cropName: string]: number;
}

export function calculateCropSuitability(soilData: SoilData, location: { state: string; district: string }): CropScores {
  const { ph, nitrogen, phosphorus, potassium } = soilData;
  const scores: CropScores = {};

  // Rice scoring algorithm
  let riceScore = 0;
  if (ph >= 5.5 && ph <= 7.0) riceScore += 30;
  if (nitrogen >= 150) riceScore += 25;
  if (phosphorus >= 30) riceScore += 20;
  if (potassium >= 150) riceScore += 25;
  scores['Rice (Basmati)'] = Math.min(100, riceScore);

  // Wheat scoring algorithm
  let wheatScore = 0;
  if (ph >= 6.0 && ph <= 7.5) wheatScore += 30;
  if (nitrogen >= 120) wheatScore += 25;
  if (phosphorus >= 25) wheatScore += 20;
  if (potassium >= 120) wheatScore += 25;
  scores['Wheat'] = Math.min(100, wheatScore);

  // Cotton scoring algorithm
  let cottonScore = 0;
  if (ph >= 5.8 && ph <= 8.0) cottonScore += 30;
  if (nitrogen >= 100) cottonScore += 20;
  if (phosphorus >= 20) cottonScore += 25;
  if (potassium >= 100) cottonScore += 25;
  scores['Cotton'] = Math.min(100, cottonScore);

  // Sugarcane scoring algorithm
  let sugarcaneScore = 0;
  if (ph >= 6.0 && ph <= 7.5) sugarcaneScore += 30;
  if (nitrogen >= 200) sugarcaneScore += 25;
  if (phosphorus >= 40) sugarcaneScore += 20;
  if (potassium >= 200) sugarcaneScore += 25;
  scores['Sugarcane'] = Math.min(100, sugarcaneScore);

  // Maize scoring algorithm
  let maizeScore = 0;
  if (ph >= 5.8 && ph <= 7.8) maizeScore += 30;
  if (nitrogen >= 120) maizeScore += 25;
  if (phosphorus >= 30) maizeScore += 20;
  if (potassium >= 120) maizeScore += 25;
  scores['Maize'] = Math.min(100, maizeScore);

  // Regional adjustments based on location
  if (location.state.toLowerCase().includes('maharashtra')) {
    scores['Cotton'] = Math.min(100, scores['Cotton'] + 10);
    scores['Sugarcane'] = Math.min(100, scores['Sugarcane'] + 15);
  }
  
  if (location.state.toLowerCase().includes('punjab') || location.state.toLowerCase().includes('haryana')) {
    scores['Wheat'] = Math.min(100, scores['Wheat'] + 15);
    scores['Rice (Basmati)'] = Math.min(100, scores['Rice (Basmati)'] + 10);
  }

  if (location.state.toLowerCase().includes('west bengal') || location.state.toLowerCase().includes('odisha')) {
    scores['Rice (Basmati)'] = Math.min(100, scores['Rice (Basmati)'] + 20);
  }

  return scores;
}

export function predictYield(crop: string, soilData: SoilData, farmSize: number): {
  yieldRange: string;
  profitEstimate: number;
} {
  const yieldData: { [key: string]: { min: number; max: number; pricePerTon: number } } = {
    'Rice (Basmati)': { min: 3.5, max: 4.2, pricePerTon: 25000 },
    'Wheat': { min: 4.0, max: 5.0, pricePerTon: 20000 },
    'Cotton': { min: 1.8, max: 2.5, pricePerTon: 45000 },
    'Sugarcane': { min: 60, max: 80, pricePerTon: 3000 },
    'Maize': { min: 5.0, max: 7.0, pricePerTon: 18000 }
  };

  const cropData = yieldData[crop] || yieldData['Rice (Basmati)'];
  
  // Calculate yield based on soil conditions
  const soilQualityFactor = Math.min(1.2, Math.max(0.7, 
    (soilData.nitrogen / 200 + soilData.phosphorus / 50 + soilData.potassium / 300) / 3
  ));
  
  const adjustedMin = (cropData.min * soilQualityFactor).toFixed(1);
  const adjustedMax = (cropData.max * soilQualityFactor).toFixed(1);
  
  const avgYield = (parseFloat(adjustedMin) + parseFloat(adjustedMax)) / 2;
  const grossIncome = avgYield * farmSize * cropData.pricePerTon;
  
  // Estimate costs (30-40% of gross income typically)
  const estimatedCosts = grossIncome * 0.35;
  const profitEstimate = Math.round(grossIncome - estimatedCosts);

  return {
    yieldRange: `${adjustedMin}-${adjustedMax}`,
    profitEstimate
  };
}
