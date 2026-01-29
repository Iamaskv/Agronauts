// Comprehensive Odisha Agricultural Data
export const odishaSoilData = {
  districts: {
    Angul: {
      soilTypes: ["Red Laterite", "Alluvial", "Mixed Red and Black"],
      pH: { min: 5.5, max: 7.2, optimal: 6.5 },
      organicCarbon: { min: 0.3, max: 0.8, optimal: 0.6 },
      nitrogen: { min: 120, max: 280, optimal: 200 }, // kg/ha
      phosphorus: { min: 15, max: 35, optimal: 25 }, // kg/ha
      potassium: { min: 180, max: 320, optimal: 250 }, // kg/ha
      recommendations: [
        "Apply lime to increase pH in acidic soils",
        "Use organic manure to improve soil structure",
        "Practice crop rotation with legumes",
      ],
    },
    Balangir: {
      soilTypes: ["Red Laterite", "Mixed Red and Yellow"],
      pH: { min: 5.8, max: 7.0, optimal: 6.4 },
      organicCarbon: { min: 0.4, max: 0.9, optimal: 0.7 },
      nitrogen: { min: 140, max: 300, optimal: 220 },
      phosphorus: { min: 18, max: 40, optimal: 28 },
      potassium: { min: 200, max: 350, optimal: 275 },
      recommendations: [
        "Regular application of farmyard manure",
        "Use phosphorus-rich fertilizers",
        "Implement contour farming on slopes",
      ],
    },
    Bhadrak: {
      soilTypes: ["Alluvial", "Coastal Alluvium"],
      pH: { min: 6.2, max: 8.0, optimal: 7.0 },
      organicCarbon: { min: 0.5, max: 1.2, optimal: 0.8 },
      nitrogen: { min: 160, max: 320, optimal: 240 },
      phosphorus: { min: 20, max: 45, optimal: 32 },
      potassium: { min: 220, max: 380, optimal: 300 },
      recommendations: [
        "Manage salinity in coastal areas",
        "Use green manuring with dhaincha",
        "Apply gypsum for sodic soils",
      ],
    },
    Cuttack: {
      soilTypes: ["Alluvial", "Deltaic Alluvium"],
      pH: { min: 6.0, max: 7.8, optimal: 6.8 },
      organicCarbon: { min: 0.6, max: 1.4, optimal: 1.0 },
      nitrogen: { min: 180, max: 350, optimal: 265 },
      phosphorus: { min: 22, max: 50, optimal: 36 },
      potassium: { min: 240, max: 400, optimal: 320 },
      recommendations: [
        "Maintain proper drainage in low-lying areas",
        "Use balanced NPK fertilization",
        "Practice integrated nutrient management",
      ],
    },
    Puri: {
      soilTypes: ["Coastal Alluvium", "Sandy Loam"],
      pH: { min: 6.5, max: 8.2, optimal: 7.2 },
      organicCarbon: { min: 0.4, max: 1.0, optimal: 0.7 },
      nitrogen: { min: 150, max: 290, optimal: 220 },
      phosphorus: { min: 16, max: 38, optimal: 27 },
      potassium: { min: 190, max: 340, optimal: 265 },
      recommendations: [
        "Use salt-tolerant varieties near coast",
        "Apply organic matter regularly",
        "Install proper drainage systems",
      ],
    },
  },
}

export const odishaWeatherData = {
  seasons: {
    Kharif: {
      months: ["June", "July", "August", "September", "October"],
      rainfall: { min: 800, max: 1500, average: 1200 }, // mm
      temperature: { min: 24, max: 35, average: 29 }, // °C
      humidity: { min: 70, max: 90, average: 80 }, // %
      crops: ["Rice", "Cotton", "Sugarcane", "Jute", "Groundnut"],
    },
    Rabi: {
      months: ["November", "December", "January", "February", "March"],
      rainfall: { min: 50, max: 200, average: 125 }, // mm
      temperature: { min: 15, max: 28, average: 22 }, // °C
      humidity: { min: 50, max: 75, average: 62 }, // %
      crops: ["Wheat", "Mustard", "Gram", "Lentil", "Sunflower"],
    },
    Summer: {
      months: ["April", "May"],
      rainfall: { min: 20, max: 100, average: 60 }, // mm
      temperature: { min: 28, max: 42, average: 35 }, // °C
      humidity: { min: 40, max: 65, average: 52 }, // %
      crops: ["Fodder crops", "Green manure crops", "Vegetables"],
    },
  },
  districts: {
    Bhubaneswar: {
      annualRainfall: 1450,
      averageTemp: 27.2,
      maxTemp: 41,
      minTemp: 12,
      cycloneRisk: "Medium",
      droughtProne: false,
    },
    Cuttack: {
      annualRainfall: 1420,
      averageTemp: 26.8,
      maxTemp: 40,
      minTemp: 14,
      cycloneRisk: "High",
      droughtProne: false,
    },
    Puri: {
      annualRainfall: 1380,
      averageTemp: 27.5,
      maxTemp: 38,
      minTemp: 16,
      cycloneRisk: "Very High",
      droughtProne: false,
    },
  },
}

export const odishaIrrigationData = {
  methods: {
    "Canal Irrigation": {
      coverage: "45%",
      majorProjects: ["Hirakud Dam", "Rengali Dam", "Upper Kolab Project"],
      suitableCrops: ["Rice", "Sugarcane", "Cotton"],
      efficiency: "60-70%",
      cost: "Low",
      maintenance: "Government managed",
    },
    "Tube Well": {
      coverage: "25%",
      depth: { shallow: "15-30m", deep: "30-100m" },
      suitableCrops: ["Rice", "Vegetables", "Wheat"],
      efficiency: "75-85%",
      cost: "Medium",
      maintenance: "Farmer managed",
    },
    "Drip Irrigation": {
      coverage: "8%",
      suitableCrops: ["Vegetables", "Fruits", "Spices"],
      efficiency: "85-95%",
      cost: "High",
      maintenance: "Farmer managed",
      subsidy: "50-75% government subsidy available",
    },
    Sprinkler: {
      coverage: "12%",
      suitableCrops: ["Wheat", "Gram", "Vegetables"],
      efficiency: "70-80%",
      cost: "Medium",
      maintenance: "Farmer managed",
      subsidy: "40-60% government subsidy available",
    },
    "Check Dam": {
      coverage: "10%",
      suitableCrops: ["Rice", "Vegetables"],
      efficiency: "50-65%",
      cost: "Low to Medium",
      maintenance: "Community managed",
    },
  },
  waterSources: {
    "Surface Water": {
      percentage: 60,
      sources: ["Rivers", "Canals", "Ponds", "Tanks"],
      quality: "Good to Moderate",
      availability: "Seasonal",
    },
    Groundwater: {
      percentage: 40,
      depth: "5-50 meters",
      quality: "Good",
      availability: "Year-round",
      rechargeRate: "Moderate",
    },
  },
  schemes: [
    {
      name: "Pradhan Mantri Krishi Sinchayee Yojana",
      subsidy: "75%",
      coverage: "Drip and Sprinkler systems",
    },
    {
      name: "Accelerated Irrigation Benefit Programme",
      subsidy: "90%",
      coverage: "Major and medium irrigation projects",
    },
    {
      name: "Odisha Millets Mission",
      subsidy: "50%",
      coverage: "Micro irrigation for millets",
    },
  ],
}

export const odishaFertilizerData = {
  soilBasedRecommendations: {
    "Red Laterite": {
      NPK: "120:60:40",
      organic: "5-7 tonnes FYM/ha",
      micronutrients: ["Zinc", "Boron", "Iron"],
      pH_management: "Apply lime @ 2-3 tonnes/ha if pH < 5.5",
      timing: "Split application - 50% basal, 25% at tillering, 25% at panicle initiation",
    },
    Alluvial: {
      NPK: "100:50:50",
      organic: "4-6 tonnes FYM/ha",
      micronutrients: ["Zinc", "Sulphur"],
      pH_management: "Generally well balanced",
      timing: "Split application - 50% basal, 30% at tillering, 20% at flowering",
    },
    "Coastal Alluvium": {
      NPK: "80:40:60",
      organic: "6-8 tonnes FYM/ha + green manure",
      micronutrients: ["Zinc", "Iron", "Manganese"],
      pH_management: "Apply gypsum @ 500 kg/ha for sodic soils",
      timing: "Split application with emphasis on potassium for salt tolerance",
    },
  },
  cropSpecific: {
    Rice: {
      varieties: {
        "High Yielding": { NPK: "120:60:40", yield: "5-6 tonnes/ha" },
        Hybrid: { NPK: "150:75:50", yield: "7-8 tonnes/ha" },
        Traditional: { NPK: "80:40:30", yield: "3-4 tonnes/ha" },
      },
      organicOptions: ["Vermicompost @ 2.5 tonnes/ha", "Neem cake @ 200 kg/ha", "Azolla cultivation in rice fields"],
    },
    Cotton: {
      NPK: "120:60:60",
      micronutrients: "Boron @ 10 kg/ha, Zinc @ 25 kg/ha",
      organic: "FYM @ 7.5 tonnes/ha",
      timing: "30% basal, 35% at square formation, 35% at flowering",
    },
    Sugarcane: {
      NPK: "280:90:140",
      micronutrients: "Zinc @ 25 kg/ha, Iron @ 10 kg/ha",
      organic: "FYM @ 25 tonnes/ha + press mud @ 5 tonnes/ha",
      timing: "Split in 3-4 doses throughout growing season",
    },
    Vegetables: {
      Tomato: { NPK: "150:100:100", organic: "20-25 tonnes FYM/ha" },
      Brinjal: { NPK: "120:80:80", organic: "15-20 tonnes FYM/ha" },
      Okra: { NPK: "100:60:60", organic: "10-15 tonnes FYM/ha" },
    },
  },
  organicAlternatives: {
    "Nitrogen Sources": [
      "Farmyard Manure (0.5-1.5% N)",
      "Vermicompost (1.5-2.5% N)",
      "Poultry Manure (3-4% N)",
      "Neem Cake (5-6% N)",
      "Azolla (3-4% N)",
    ],
    "Phosphorus Sources": ["Rock Phosphate (16-20% P2O5)", "Bone Meal (20-25% P2O5)", "Fish Meal (4-6% P2O5)"],
    "Potassium Sources": [
      "Wood Ash (5-10% K2O)",
      "Banana Pseudostem Ash (40-45% K2O)",
      "Coconut Coir Pith Compost (1-2% K2O)",
    ],
  },
  governmentSchemes: [
    {
      name: "Soil Health Card Scheme",
      benefit: "Free soil testing and fertilizer recommendations",
      coverage: "All farmers",
    },
    {
      name: "Nutrient Based Subsidy",
      benefit: "50-75% subsidy on fertilizers",
      coverage: "All registered farmers",
    },
    {
      name: "Organic Farming Mission",
      benefit: "Financial assistance for organic inputs",
      subsidy: "50% of cost up to ₹10,000/ha",
    },
  ],
}

export const odishaCropCalendar = {
  Rice: {
    varieties: ["Swarna", "MTU-1010", "Lalat", "Konark", "Improved Lalat"],
    kharif: {
      sowing: "June-July",
      transplanting: "July-August",
      harvesting: "November-December",
      duration: "120-150 days",
    },
    rabi: {
      sowing: "December-January",
      harvesting: "April-May",
      duration: "110-130 days",
    },
    irrigation: "Continuous flooding during vegetative stage, intermittent during reproductive stage",
    fertilizer: "120:60:40 NPK kg/ha",
    pestManagement: ["Stem borer", "Brown plant hopper", "Blast disease"],
  },
  Cotton: {
    varieties: ["Suraj", "Bunny Bt", "RCH-2"],
    sowing: "June-July",
    harvesting: "December-February",
    duration: "180-200 days",
    irrigation: "Critical stages - square formation, flowering, boll development",
    fertilizer: "120:60:60 NPK kg/ha",
    pestManagement: ["Bollworm", "Aphids", "Whitefly"],
  },
  Groundnut: {
    varieties: ["Smruti", "Devi", "TAG-24"],
    kharif: {
      sowing: "June-July",
      harvesting: "October-November",
      duration: "110-120 days",
    },
    rabi: {
      sowing: "November-December",
      harvesting: "March-April",
      duration: "100-110 days",
    },
    irrigation: "Light irrigation at flowering and pod development",
    fertilizer: "20:40:40 NPK kg/ha + gypsum 400 kg/ha",
    pestManagement: ["Leaf spot", "Rust", "Pod borer"],
  },
}
