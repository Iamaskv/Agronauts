export interface CropRecommendation {
  irrigation: string
  fertilizer: string
  pestControl: string
  bestPlantingTime: string
  soilRequirements: string
  climateRequirements: string
  expectedYield: string
  marketPrice: string
}

export const cropRecommendations: Record<string, CropRecommendation> = {
  Rice: {
    irrigation:
      "Flood irrigation during vegetative stage, reduce water 2 weeks before harvest. Maintain 2-5cm water depth.",
    fertilizer:
      "NPK 120:60:40 kg/ha. Apply urea in 3 splits: 50% at transplanting, 25% at tillering, 25% at panicle initiation.",
    pestControl:
      "Monitor for stem borer, leaf folder, and brown plant hopper. Use IPM approach with pheromone traps and neem-based pesticides.",
    bestPlantingTime: "Kharif: June-July, Rabi: November-December",
    soilRequirements: "Clay or clay loam soil with pH 5.5-7.0. Good water retention capacity essential.",
    climateRequirements: "Temperature 20-35°C, annual rainfall 1000-2000mm, high humidity during growing season.",
    expectedYield: "25-35 quintals/hectare",
    marketPrice: "₹2,800-3,200 per quintal",
  },
  Wheat: {
    irrigation:
      "4-6 irrigations at critical stages: crown root initiation, tillering, jointing, flowering, grain filling.",
    fertilizer: "NPK 120:60:40 kg/ha. Full P&K at sowing, nitrogen in 2-3 splits based on soil test.",
    pestControl:
      "Watch for aphids, termites, and rust diseases. Use resistant varieties and timely fungicide application.",
    bestPlantingTime: "November-December (Rabi season)",
    soilRequirements: "Well-drained loamy soil with pH 6.0-7.5. Avoid waterlogged conditions.",
    climateRequirements: "Cool, moist weather during growth (10-25°C), warm dry weather during maturity.",
    expectedYield: "30-45 quintals/hectare",
    marketPrice: "₹2,600-2,900 per quintal",
  },
  Cotton: {
    irrigation:
      "Drip irrigation preferred. Critical stages: squaring, flowering, and boll development. Avoid excess water.",
    fertilizer: "NPK 120:60:60 kg/ha. Higher potassium requirement during boll formation. Apply in splits.",
    pestControl: "IPM for bollworm, whitefly, and thrips. Use Bt cotton varieties and biological control agents.",
    bestPlantingTime: "May-June (Kharif season)",
    soilRequirements: "Deep, well-drained black cotton soil with pH 5.8-8.0. Good organic matter content.",
    climateRequirements: "Temperature 21-30°C, moderate rainfall 500-1000mm, bright sunshine during boll development.",
    expectedYield: "15-25 quintals/hectare",
    marketPrice: "₹6,000-7,500 per quintal",
  },
  Sugarcane: {
    irrigation: "Heavy water requirement 1500-2500mm annually. Frequent light irrigations better than heavy watering.",
    fertilizer: "NPK 280:92:140 kg/ha. Apply in multiple splits throughout the crop cycle.",
    pestControl:
      "Monitor for early shoot borer, top borer, and red rot. Use resistant varieties and proper sanitation.",
    bestPlantingTime: "February-March (Spring), October-November (Autumn)",
    soilRequirements: "Deep, fertile, well-drained soil with pH 6.0-7.5. High organic matter content preferred.",
    climateRequirements: "Temperature 20-35°C, annual rainfall 1000-1500mm, high humidity beneficial.",
    expectedYield: "600-1000 quintals/hectare",
    marketPrice: "₹350-400 per quintal",
  },
  Groundnut: {
    irrigation: "Light irrigations at flowering and pod development. Avoid waterlogging during harvest.",
    fertilizer: "NPK 25:50:75 kg/ha. Groundnut fixes nitrogen, so lower N requirement. Add gypsum 200-400 kg/ha.",
    pestControl: "Monitor for leaf spot, rust, and pod borer. Use disease-resistant varieties and crop rotation.",
    bestPlantingTime: "June-July (Kharif), November-December (Rabi)",
    soilRequirements: "Well-drained sandy loam soil with pH 6.0-7.0. Calcium-rich soil preferred for pod development.",
    climateRequirements: "Temperature 20-30°C, moderate rainfall 500-750mm, dry weather during maturity.",
    expectedYield: "20-30 quintals/hectare",
    marketPrice: "₹5,500-6,500 per quintal",
  },
  Maize: {
    irrigation: "Critical stages: knee-high, tasseling, and grain filling. Maintain adequate soil moisture.",
    fertilizer: "NPK 120:60:40 kg/ha. Apply nitrogen in splits: 50% at sowing, 25% at knee-high, 25% at tasseling.",
    pestControl: "Monitor for stem borer, fall armyworm, and leaf blight. Use integrated pest management.",
    bestPlantingTime: "June-July (Kharif), November-December (Rabi), February-March (Summer)",
    soilRequirements: "Well-drained fertile soil with pH 5.5-7.5. Good organic matter content beneficial.",
    climateRequirements: "Temperature 21-27°C, annual rainfall 600-1200mm, bright sunshine during grain filling.",
    expectedYield: "40-60 quintals/hectare",
    marketPrice: "₹2,000-2,400 per quintal",
  },
  Soybean: {
    irrigation: "Rainfed crop, supplemental irrigation during dry spells. Critical at flowering and pod filling.",
    fertilizer: "NPK 30:75:30 kg/ha. Being a legume, requires less nitrogen. Inoculate seeds with Rhizobium.",
    pestControl: "Monitor for pod borer, defoliators, and rust. Use IPM with biological control agents.",
    bestPlantingTime: "June-July (Kharif season)",
    soilRequirements: "Well-drained black or red soil with pH 6.0-7.5. Good organic matter content preferred.",
    climateRequirements: "Temperature 20-30°C, annual rainfall 450-700mm, moderate humidity.",
    expectedYield: "15-25 quintals/hectare",
    marketPrice: "₹4,200-4,800 per quintal",
  },
  Onion: {
    irrigation: "Frequent light irrigations. Stop irrigation 2-3 weeks before harvest for better storage quality.",
    fertilizer: "NPK 100:50:50 kg/ha. Apply in splits with emphasis on nitrogen during bulb development.",
    pestControl: "Monitor for thrips, purple blotch, and downy mildew. Use resistant varieties and proper spacing.",
    bestPlantingTime: "Kharif: June-July, Rabi: November-December, Summer: January-February",
    soilRequirements: "Well-drained sandy loam soil with pH 6.0-7.5. Rich in organic matter.",
    climateRequirements: "Cool weather during growth, warm dry weather during bulb development and curing.",
    expectedYield: "200-400 quintals/hectare",
    marketPrice: "₹1,500-3,000 per quintal",
  },
  Tomato: {
    irrigation: "Regular irrigation maintaining consistent soil moisture. Drip irrigation recommended.",
    fertilizer: "NPK 150:100:100 kg/ha. Higher potassium during fruiting. Apply in multiple splits.",
    pestControl: "Monitor for early blight, late blight, and fruit borer. Use IPM with resistant varieties.",
    bestPlantingTime: "Kharif: June-July, Rabi: October-November, Summer: January-February",
    soilRequirements: "Well-drained loamy soil with pH 6.0-7.0. Rich in organic matter with good drainage.",
    climateRequirements:
      "Temperature 20-25°C, moderate rainfall, high humidity during growth, dry weather during harvest.",
    expectedYield: "300-500 quintals/hectare",
    marketPrice: "₹800-2,000 per quintal",
  },
  Potato: {
    irrigation: "Regular irrigation maintaining soil moisture. Avoid waterlogging and drought stress.",
    fertilizer: "NPK 180:80:100 kg/ha. Apply in splits with higher potassium for tuber development.",
    pestControl: "Monitor for late blight, early blight, and tuber moth. Use certified seed and crop rotation.",
    bestPlantingTime: "October-November (Rabi season)",
    soilRequirements: "Well-drained sandy loam soil with pH 5.5-6.5. Good organic matter content essential.",
    climateRequirements: "Cool weather 15-20°C during tuber formation, moderate rainfall, bright sunshine.",
    expectedYield: "200-350 quintals/hectare",
    marketPrice: "₹800-1,500 per quintal",
  },
}

export const getRecommendationsByState = (state: string, crop: string) => {
  const baseRecommendation = cropRecommendations[crop]
  if (!baseRecommendation) return null

  // State-specific modifications
  const stateModifications: Record<string, Record<string, Partial<CropRecommendation>>> = {
    Maharashtra: {
      Cotton: {
        bestPlantingTime: "May-June, prefer early sowing to avoid pink bollworm",
        irrigation: "Drip irrigation mandatory in Vidarbha region. 8-10 irrigations required.",
      },
      Sugarcane: {
        bestPlantingTime: "January-March for better yield in Maharashtra conditions",
        fertilizer: "NPK 340:170:170 kg/ha for high-yielding varieties in Maharashtra",
      },
    },
    Punjab: {
      Rice: {
        bestPlantingTime: "Mid-June to avoid heat stress and optimize water use",
        irrigation: "Alternate wetting and drying (AWD) method recommended to save water",
      },
      Wheat: {
        fertilizer: "NPK 150:75:60 kg/ha for high-yielding varieties in Punjab conditions",
        bestPlantingTime: "November 1-15 for optimal yield in Punjab",
      },
    },
    "Uttar Pradesh": {
      Wheat: {
        irrigation: "5-6 irrigations required in western UP, 4-5 in eastern UP",
        fertilizer: "NPK 120:60:40 kg/ha, adjust based on soil test recommendations",
      },
      Rice: {
        bestPlantingTime: "June 15-July 15 for transplanting in UP conditions",
        fertilizer: "NPK 120:60:40 kg/ha with zinc sulfate 25 kg/ha",
      },
    },
  }

  const stateSpecific = stateModifications[state]?.[crop]
  return stateSpecific ? { ...baseRecommendation, ...stateSpecific } : baseRecommendation
}

export const getCropsByClimate = (climate: string) => {
  const climateMap: Record<string, string[]> = {
    Tropical: ["Rice", "Sugarcane", "Cotton", "Groundnut", "Maize", "Coconut"],
    Subtropical: ["Rice", "Wheat", "Maize", "Sugarcane", "Cotton", "Soybean"],
    Arid: ["Bajra", "Jowar", "Cotton", "Groundnut", "Mustard"],
    "Semi-arid": ["Cotton", "Groundnut", "Jowar", "Bajra", "Wheat"],
    Temperate: ["Wheat", "Barley", "Apple", "Potato", "Maize"],
    Alpine: ["Barley", "Wheat", "Potato", "Apple"],
  }
  return climateMap[climate] || []
}

export const getSoilSuitability = (soilType: string) => {
  const soilMap: Record<string, { suitable: string[]; marginal: string[]; unsuitable: string[] }> = {
    "Alluvial Soil": {
      suitable: ["Rice", "Wheat", "Sugarcane", "Maize", "Potato"],
      marginal: ["Cotton", "Groundnut"],
      unsuitable: ["Tea", "Coffee"],
    },
    "Black Cotton Soil": {
      suitable: ["Cotton", "Sugarcane", "Wheat", "Jowar"],
      marginal: ["Rice", "Maize"],
      unsuitable: ["Tea", "Potato"],
    },
    "Red Soil": {
      suitable: ["Groundnut", "Cotton", "Maize", "Millets"],
      marginal: ["Rice", "Wheat"],
      unsuitable: ["Sugarcane"],
    },
    "Laterite Soil": {
      suitable: ["Coconut", "Cashew", "Tea", "Coffee"],
      marginal: ["Rice", "Groundnut"],
      unsuitable: ["Wheat", "Cotton"],
    },
  }
  return soilMap[soilType] || { suitable: [], marginal: [], unsuitable: [] }
}
