"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import {
  Upload,
  Camera,
  Sprout,
  Droplets,
  Thermometer,
  Cloud,
  TrendingUp,
  AlertTriangle,
  Bug,
  Beaker,
  TestTube,
  Calendar,
} from "lucide-react"
import { odishaDistricts, odishaCrops } from "@/lib/data/odisha-data"
import { cropFertilizerRecommendations, getDiseaseAnalysis, type Fertilizer } from "@/lib/data/fertilizer-database"
import { CropPredictionAPI, type CropPredictionRequest } from "@/lib/api/crop-prediction-api"

export function CropPredictionPage() {
  const [selectedDistrict, setSelectedDistrict] = useState("")
  const [selectedCity, setSelectedCity] = useState("")
  const [selectedCrop, setSelectedCrop] = useState("")
  const [predictionResult, setPredictionResult] = useState<any>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [diseaseAnalysis, setDiseaseAnalysis] = useState<any>(null)
  const [soilData, setSoilData] = useState({
    ph: "",
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    organicMatter: "",
    moisture: "",
    temperature: "",
  })
  const [bookingData, setBookingData] = useState({
    farmerName: "",
    phoneNumber: "",
    address: "",
    farmSize: "",
    preferredDate: "",
  })
  const [bookingId, setBookingId] = useState("")
  const [searchBookingId, setSearchBookingId] = useState("")
  const [bookingResult, setBookingResult] = useState<any>(null)
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [apiPredictionResult, setApiPredictionResult] = useState<any>(null)
  const [isUsingExternalAPI, setIsUsingExternalAPI] = useState(true)

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>, type: "soil" | "crop") => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = async (e) => {
        setUploadedImage(e.target?.result as string)
        setIsAnalyzing(true)

        try {
          if (type === "crop") {
            const diseaseResult = await CropPredictionAPI.detectPlantDisease(file)
            setDiseaseAnalysis(diseaseResult.diseases)
          }

          if (isUsingExternalAPI) {
            const request: CropPredictionRequest = {
              image: file,
              soilData: soilData.ph
                ? {
                    ph: Number.parseFloat(soilData.ph),
                    nitrogen: Number.parseFloat(soilData.nitrogen),
                    phosphorus: Number.parseFloat(soilData.phosphorus),
                    potassium: Number.parseFloat(soilData.potassium),
                    organicMatter: soilData.organicMatter ? Number.parseFloat(soilData.organicMatter) : undefined,
                    moisture: soilData.moisture ? Number.parseFloat(soilData.moisture) : undefined,
                    temperature: soilData.temperature ? Number.parseFloat(soilData.temperature) : undefined,
                  }
                : undefined,
              location: {
                state: "Odisha",
                district: selectedDistrict,
                city: selectedCity,
              },
              cropType: selectedCrop,
              season: "Kharif",
            }

            const apiResult = await CropPredictionAPI.predictCropYield(request)
            setApiPredictionResult(apiResult)

            const mockPrediction = {
              yieldPrediction: apiResult.predictions[0]?.expectedYield || Math.floor(Math.random() * 20) + 15,
              confidence: apiResult.predictions[0]?.confidence || Math.floor(Math.random() * 20) + 80,
              soilHealth: apiResult.soilAnalysis?.healthScore || Math.floor(Math.random() * 30) + 70,
              weatherRisk: Math.floor(Math.random() * 40) + 10,
              recommendations: apiResult.recommendations,
              factors: {
                temperature: Math.floor(Math.random() * 10) + 25,
                humidity: Math.floor(Math.random() * 20) + 60,
                rainfall: Math.floor(Math.random() * 200) + 800,
                soilPH: soilData.ph || (Math.random() * 2 + 6).toFixed(1),
              },
            }
            setPredictionResult(mockPrediction)
          } else {
            if (type === "crop" && !diseaseAnalysis) {
              const analysis = getDiseaseAnalysis("crop", selectedCrop)
              setDiseaseAnalysis(analysis)
            }
            generatePrediction(type)
          }
        } catch (error) {
          console.error("Image analysis failed:", error)
          if (type === "crop") {
            const analysis = getDiseaseAnalysis("crop", selectedCrop)
            setDiseaseAnalysis(analysis)
          }
          generatePrediction(type)
        } finally {
          setIsAnalyzing(false)
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSoilDataChange = (field: string, value: string) => {
    setSoilData((prev) => ({ ...prev, [field]: value }))
  }

  const handleBookingDataChange = (field: string, value: string) => {
    setBookingData((prev) => ({ ...prev, [field]: value }))
  }

  const bookSoilTest = () => {
    if (!bookingData.farmerName || !bookingData.phoneNumber || !bookingData.address) {
      alert("Please fill in all required booking details")
      return
    }

    const generatedBookingId = `ST${Date.now().toString().slice(-6)}`
    setBookingId(generatedBookingId)
    setShowBookingForm(false)

    setBookingData({
      farmerName: "",
      phoneNumber: "",
      address: "",
      farmSize: "",
      preferredDate: "",
    })
  }

  const retrieveSoilTestResults = () => {
    if (!searchBookingId) {
      alert("Please enter a booking ID")
      return
    }

    const mockResults = {
      bookingId: searchBookingId,
      status: "Completed",
      testDate: "2024-01-15",
      results: {
        ph: (Math.random() * 2 + 6).toFixed(1),
        nitrogen: Math.floor(Math.random() * 100 + 200).toString(),
        phosphorus: Math.floor(Math.random() * 20 + 15).toString(),
        potassium: Math.floor(Math.random() * 50 + 150).toString(),
        organicMatter: (Math.random() * 2 + 1.5).toFixed(1),
        moisture: Math.floor(Math.random() * 10 + 10).toString(),
      },
      recommendations: [
        "Soil pH is optimal for most crops",
        "Nitrogen levels are adequate",
        "Consider adding phosphorus-rich fertilizers",
        "Potassium levels are good",
      ],
    }

    setBookingResult(mockResults)

    setSoilData({
      ph: mockResults.results.ph,
      nitrogen: mockResults.results.nitrogen,
      phosphorus: mockResults.results.phosphorus,
      potassium: mockResults.results.potassium,
      organicMatter: mockResults.results.organicMatter,
      moisture: mockResults.results.moisture,
      temperature: "",
    })
  }

  const analyzeSoilSample = async () => {
    if (!soilData.ph || !soilData.nitrogen || !soilData.phosphorus || !soilData.potassium) {
      alert("Please fill in all required soil parameters")
      return
    }

    setIsAnalyzing(true)

    try {
      if (isUsingExternalAPI) {
        const request: CropPredictionRequest = {
          soilData: {
            ph: Number.parseFloat(soilData.ph),
            nitrogen: Number.parseFloat(soilData.nitrogen),
            phosphorus: Number.parseFloat(soilData.phosphorus),
            potassium: Number.parseFloat(soilData.potassium),
            organicMatter: soilData.organicMatter ? Number.parseFloat(soilData.organicMatter) : undefined,
            moisture: soilData.moisture ? Number.parseFloat(soilData.moisture) : undefined,
            temperature: soilData.temperature ? Number.parseFloat(soilData.temperature) : undefined,
          },
          location: {
            state: "Odisha",
            district: selectedDistrict,
            city: selectedCity,
          },
          cropType: selectedCrop,
        }

        const apiResult = await CropPredictionAPI.predictCropYield(request)
        setApiPredictionResult(apiResult)

        if (apiResult.soilAnalysis) {
          const soilAnalysis = [
            {
              name: "Soil Health Analysis",
              severity:
                apiResult.soilAnalysis.healthScore > 80
                  ? "Low"
                  : apiResult.soilAnalysis.healthScore > 60
                    ? "Medium"
                    : "High",
              treatment: apiResult.soilAnalysis.recommendations.join(", "),
              confidence: apiResult.soilAnalysis.healthScore,
            },
          ]
          setDiseaseAnalysis(soilAnalysis)
        }

        generatePrediction("manual")
      } else {
        setTimeout(() => {
          const analysis = getDiseaseAnalysis("soil")
          setDiseaseAnalysis(analysis)
          generatePrediction("manual")
        }, 2000)
      }
    } catch (error) {
      console.error("Soil analysis failed:", error)
      setTimeout(() => {
        const analysis = getDiseaseAnalysis("soil")
        setDiseaseAnalysis(analysis)
        generatePrediction("manual")
      }, 1000)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const generatePrediction = (analysisType: "soil" | "crop" | "manual" = "manual") => {
    const mockPrediction = {
      yieldPrediction: Math.floor(Math.random() * 20) + 15,
      confidence: Math.floor(Math.random() * 20) + 80,
      soilHealth: Math.floor(Math.random() * 30) + 70,
      weatherRisk: Math.floor(Math.random() * 40) + 10,
      recommendations: {
        irrigation: "Moderate irrigation required - 2-3 times per week",
        fertilizer: "Apply NPK 120:60:40 kg/ha in 3 splits",
        pestControl: "Monitor for stem borer and leaf folder",
        bestPlantingTime: "Mid-June to July",
      },
      factors: {
        temperature: Math.floor(Math.random() * 10) + 25,
        humidity: Math.floor(Math.random() * 20) + 60,
        rainfall: Math.floor(Math.random() * 200) + 800,
        soilPH: (Math.random() * 2 + 6).toFixed(1),
      },
    }
    setPredictionResult(mockPrediction)
  }

  const cities = selectedDistrict ? odishaDistricts.find((d) => d.name === selectedDistrict)?.cities || [] : []

  const fertilizerRecommendations = selectedCrop
    ? cropFertilizerRecommendations.find((rec) => rec.crop.toLowerCase().includes(selectedCrop.toLowerCase()))
    : null

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Crop Yield Prediction</h1>
            <p className="text-muted-foreground">
              Get AI-powered predictions for your crop yields based on soil, weather, and historical data
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="api-toggle" className="text-sm">
              {isUsingExternalAPI ? "External AI" : "Mock AI"}
            </Label>
            <Switch id="api-toggle" checked={isUsingExternalAPI} onCheckedChange={setIsUsingExternalAPI} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Image Analysis
              </CardTitle>
              <CardDescription>Upload soil or crop images for AI analysis and disease detection</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="soil" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="soil">Soil Analysis</TabsTrigger>
                  <TabsTrigger value="crop">Crop Disease Detection</TabsTrigger>
                </TabsList>
                <TabsContent value="soil" className="space-y-4">
                  <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center hover:border-primary/60 transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, "soil")}
                      className="hidden"
                      id="soil-upload"
                    />
                    <label htmlFor="soil-upload" className="cursor-pointer">
                      <Camera className="h-12 w-12 text-primary mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">Upload Soil Image</h3>
                      <p className="text-muted-foreground">Click to upload or drag and drop</p>
                    </label>
                  </div>
                </TabsContent>
                <TabsContent value="crop" className="space-y-4">
                  <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center hover:border-primary/60 transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, "crop")}
                      className="hidden"
                      id="crop-upload"
                    />
                    <label htmlFor="crop-upload" className="cursor-pointer">
                      <Bug className="h-12 w-12 text-primary mx-auto mb-4" />
                      <h3 className="text-lg font-semibold mb-2">Upload Crop Image</h3>
                      <p className="text-muted-foreground">AI will detect diseases and pests</p>
                    </label>
                  </div>
                </TabsContent>
              </Tabs>

              {uploadedImage && (
                <div className="mt-4">
                  <img
                    src={uploadedImage || "/placeholder.svg"}
                    alt="Uploaded"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  {isAnalyzing && (
                    <div className="mt-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                        <span className="text-sm">Analyzing image...</span>
                      </div>
                      <Progress value={66} className="w-full" />
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TestTube className="h-5 w-5" />
                Soil Health Monitoring
              </CardTitle>
              <CardDescription>Enter soil sample analysis data or book a soil test service</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="manual" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="manual">Manual Entry</TabsTrigger>
                  <TabsTrigger value="booking">Book Soil Test</TabsTrigger>
                  <TabsTrigger value="retrieve">Retrieve Results</TabsTrigger>
                </TabsList>

                <TabsContent value="manual" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="ph">pH Level *</Label>
                      <Input
                        id="ph"
                        type="number"
                        step="0.1"
                        placeholder="6.5"
                        value={soilData.ph}
                        onChange={(e) => handleSoilDataChange("ph", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="nitrogen">Nitrogen (kg/ha) *</Label>
                      <Input
                        id="nitrogen"
                        type="number"
                        placeholder="280"
                        value={soilData.nitrogen}
                        onChange={(e) => handleSoilDataChange("nitrogen", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phosphorus">Phosphorus (kg/ha) *</Label>
                      <Input
                        id="phosphorus"
                        type="number"
                        placeholder="25"
                        value={soilData.phosphorus}
                        onChange={(e) => handleSoilDataChange("phosphorus", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="potassium">Potassium (kg/ha) *</Label>
                      <Input
                        id="potassium"
                        type="number"
                        placeholder="180"
                        value={soilData.potassium}
                        onChange={(e) => handleSoilDataChange("potassium", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="organicMatter">Organic Matter (%)</Label>
                      <Input
                        id="organicMatter"
                        type="number"
                        step="0.1"
                        placeholder="2.5"
                        value={soilData.organicMatter}
                        onChange={(e) => handleSoilDataChange("organicMatter", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="moisture">Moisture Content (%)</Label>
                      <Input
                        id="moisture"
                        type="number"
                        placeholder="15"
                        value={soilData.moisture}
                        onChange={(e) => handleSoilDataChange("moisture", e.target.value)}
                      />
                    </div>
                  </div>

                  <Button onClick={analyzeSoilSample} className="w-full bg-transparent" variant="outline">
                    <Beaker className="h-4 w-4 mr-2" />
                    Analyze Soil Sample
                  </Button>
                </TabsContent>

                <TabsContent value="booking" className="space-y-4">
                  <div className="bg-primary/5 p-4 rounded-lg mb-4">
                    <h4 className="font-semibold mb-2">Professional Soil Testing Service</h4>
                    <p className="text-sm text-muted-foreground">
                      Don't know your soil parameters? Book our professional soil testing service. Our experts will
                      collect and analyze your soil sample.
                    </p>
                  </div>

                  {bookingId ? (
                    <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-800 mb-2">Booking Confirmed!</h4>
                      <p className="text-sm text-green-700 mb-2">
                        Your soil test has been booked successfully. Our team will contact you within 24 hours.
                      </p>
                      <div className="bg-white p-3 rounded border">
                        <p className="font-mono text-lg font-bold text-center">Booking ID: {bookingId}</p>
                        <p className="text-xs text-center text-muted-foreground mt-1">
                          Save this ID to retrieve your results later
                        </p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="farmerName">Farmer Name *</Label>
                          <Input
                            id="farmerName"
                            placeholder="Enter your full name"
                            value={bookingData.farmerName}
                            onChange={(e) => handleBookingDataChange("farmerName", e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phoneNumber">Phone Number *</Label>
                          <Input
                            id="phoneNumber"
                            placeholder="Enter your phone number"
                            value={bookingData.phoneNumber}
                            onChange={(e) => handleBookingDataChange("phoneNumber", e.target.value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="address">Farm Address *</Label>
                          <Textarea
                            id="address"
                            placeholder="Enter your complete farm address"
                            value={bookingData.address}
                            onChange={(e) => handleBookingDataChange("address", e.target.value)}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="farmSize">Farm Size (Hectares)</Label>
                            <Input
                              id="farmSize"
                              type="number"
                              placeholder="Enter farm size"
                              value={bookingData.farmSize}
                              onChange={(e) => handleBookingDataChange("farmSize", e.target.value)}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="preferredDate">Preferred Date</Label>
                            <Input
                              id="preferredDate"
                              type="date"
                              value={bookingData.preferredDate}
                              onChange={(e) => handleBookingDataChange("preferredDate", e.target.value)}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                        <h5 className="font-semibold text-blue-800 mb-2">Service Details:</h5>
                        <ul className="text-sm text-blue-700 space-y-1">
                          <li>• Professional soil sample collection</li>
                          <li>• Complete nutrient analysis (NPK, pH, organic matter)</li>
                          <li>• Detailed report with recommendations</li>
                          <li>• Results available in 3-5 working days</li>
                          <li>• Service charge: ₹500 per sample</li>
                        </ul>
                      </div>

                      <Button onClick={bookSoilTest} className="w-full">
                        <Calendar className="h-4 w-4 mr-2" />
                        Book Soil Test Service
                      </Button>
                    </>
                  )}
                </TabsContent>

                <TabsContent value="retrieve" className="space-y-4">
                  <div className="bg-secondary/5 p-4 rounded-lg mb-4">
                    <h4 className="font-semibold mb-2">Retrieve Your Soil Test Results</h4>
                    <p className="text-sm text-muted-foreground">
                      Enter your booking ID to retrieve and auto-fill your soil test results.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="searchBookingId">Booking ID</Label>
                      <Input
                        id="searchBookingId"
                        placeholder="Enter your booking ID (e.g., ST123456)"
                        value={searchBookingId}
                        onChange={(e) => setSearchBookingId(e.target.value)}
                      />
                    </div>

                    <Button onClick={retrieveSoilTestResults} className="w-full bg-transparent" variant="outline">
                      <TestTube className="h-4 w-4 mr-2" />
                      Retrieve Results
                    </Button>

                    {bookingResult && (
                      <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-3">Test Results Retrieved</h4>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <span className="font-medium">Status:</span> {bookingResult.status}
                          </div>
                          <div>
                            <span className="font-medium">Test Date:</span> {bookingResult.testDate}
                          </div>
                          <div>
                            <span className="font-medium">pH:</span> {bookingResult.results.ph}
                          </div>
                          <div>
                            <span className="font-medium">Nitrogen:</span> {bookingResult.results.nitrogen} kg/ha
                          </div>
                          <div>
                            <span className="font-medium">Phosphorus:</span> {bookingResult.results.phosphorus} kg/ha
                          </div>
                          <div>
                            <span className="font-medium">Potassium:</span> {bookingResult.results.potassium} kg/ha
                          </div>
                        </div>
                        <div className="mt-3">
                          <h5 className="font-medium mb-2">Recommendations:</h5>
                          <ul className="text-sm text-green-700 space-y-1">
                            {bookingResult.recommendations.map((rec: string, index: number) => (
                              <li key={index}>• {rec}</li>
                            ))}
                          </ul>
                        </div>
                        <p className="text-xs text-green-600 mt-3">
                          ✓ Results have been automatically filled in the Manual Entry tab
                        </p>
                      </div>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Manual Input</CardTitle>
              <CardDescription>Enter your location and crop details manually</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="state">State</Label>
                  <Select value="Odisha" disabled>
                    <SelectTrigger>
                      <SelectValue placeholder="Odisha" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Odisha">Odisha</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="district">District</Label>
                  <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your district" />
                    </SelectTrigger>
                    <SelectContent>
                      {odishaDistricts.map((district) => (
                        <SelectItem key={district.name} value={district.name}>
                          {district.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Select value={selectedCity} onValueChange={setSelectedCity} disabled={!selectedDistrict}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your city" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.map((city) => (
                        <SelectItem key={city} value={city}>
                          {city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="crop">Crop Type</Label>
                  <Select value={selectedCrop} onValueChange={setSelectedCrop}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select crop type" />
                    </SelectTrigger>
                    <SelectContent>
                      {odishaCrops.map((crop) => (
                        <SelectItem key={crop} value={crop}>
                          {crop}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="area">Farm Area (Hectares)</Label>
                  <Input id="area" type="number" placeholder="Enter area in hectares" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="season">Season</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select season" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kharif">Kharif (Monsoon)</SelectItem>
                      <SelectItem value="rabi">Rabi (Winter)</SelectItem>
                      <SelectItem value="zaid">Zaid (Summer)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Additional Notes</Label>
                <Textarea id="notes" placeholder="Any additional information about your farm..." />
              </div>

              <Button
                onClick={() => generatePrediction("manual")}
                className="w-full"
                disabled={!selectedDistrict || !selectedCrop}
              >
                Generate Prediction
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {apiPredictionResult && isUsingExternalAPI && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  AI Model Predictions
                </CardTitle>
                <CardDescription>Results from external crop prediction AI model</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3">
                  {apiPredictionResult.predictions.map((pred: any, index: number) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
                      <div>
                        <div className="font-semibold">{pred.crop}</div>
                        <div className="text-sm text-muted-foreground">Expected: {pred.expectedYield} quintals/ha</div>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary">{pred.confidence}% confidence</Badge>
                        <div className="text-sm text-muted-foreground mt-1">
                          Suitability: {pred.suitabilityScore}/100
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {apiPredictionResult.soilAnalysis && (
                  <div className="mt-4 p-3 bg-secondary/5 rounded-lg">
                    <h4 className="font-semibold mb-2">
                      Soil Health Score: {apiPredictionResult.soilAnalysis.healthScore}/100
                    </h4>
                    <ul className="text-sm space-y-1">
                      {apiPredictionResult.soilAnalysis.recommendations.map((rec: string, index: number) => (
                        <li key={index} className="text-muted-foreground">
                          • {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {diseaseAnalysis && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bug className="h-5 w-5" />
                  Disease & Issue Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {diseaseAnalysis.map((issue: any, index: number) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{issue.name}</h4>
                      <Badge variant={issue.severity === "High" ? "destructive" : "secondary"}>{issue.severity}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{issue.treatment}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">Confidence:</span>
                      <Progress value={issue.confidence} className="flex-1 h-2" />
                      <span className="text-xs font-medium">{issue.confidence}%</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {fertilizerRecommendations && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Beaker className="h-5 w-5" />
                  Fertilizer Recommendations for {selectedCrop}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="primary" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="primary">Primary</TabsTrigger>
                    <TabsTrigger value="secondary">Secondary</TabsTrigger>
                    <TabsTrigger value="organic">Organic</TabsTrigger>
                  </TabsList>

                  <TabsContent value="primary" className="space-y-3">
                    {fertilizerRecommendations.primaryFertilizers.map((fertilizer: Fertilizer) => (
                      <div key={fertilizer.id} className="border rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold">{fertilizer.name}</h4>
                          <Badge variant="outline">₹{fertilizer.price}/bag</Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <span>
                            <strong>NPK:</strong> {fertilizer.npkRatio}
                          </span>
                          <span>
                            <strong>Dosage:</strong> {fertilizer.dosage}
                          </span>
                          <span>
                            <strong>Application:</strong> {fertilizer.application}
                          </span>
                          <span>
                            <strong>Timing:</strong> {fertilizer.timing}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">{fertilizer.benefits.join(", ")}</p>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="secondary" className="space-y-3">
                    {fertilizerRecommendations.secondaryFertilizers.map((fertilizer: Fertilizer) => (
                      <div key={fertilizer.id} className="border rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold">{fertilizer.name}</h4>
                          <Badge variant="outline">₹{fertilizer.price}/bag</Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <span>
                            <strong>NPK:</strong> {fertilizer.npkRatio}
                          </span>
                          <span>
                            <strong>Dosage:</strong> {fertilizer.dosage}
                          </span>
                        </div>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="organic" className="space-y-3">
                    {fertilizerRecommendations.organicAlternatives.map((fertilizer: Fertilizer) => (
                      <div key={fertilizer.id} className="border rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold">{fertilizer.name}</h4>
                          <Badge variant="secondary">₹{fertilizer.price}/tonne</Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <span>
                            <strong>NPK:</strong> {fertilizer.npkRatio}
                          </span>
                          <span>
                            <strong>Dosage:</strong> {fertilizer.dosage}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">{fertilizer.benefits.join(", ")}</p>
                      </div>
                    ))}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          )}

          {predictionResult && !diseaseAnalysis ? (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Yield Prediction
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-6">
                    <div className="text-4xl font-bold text-primary mb-2">
                      {predictionResult.yieldPrediction} quintals/ha
                    </div>
                    <Badge variant="secondary" className="text-sm">
                      {predictionResult.confidence}% Confidence
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-primary/10 rounded-lg">
                      <div className="text-2xl font-bold text-primary">{predictionResult.soilHealth}%</div>
                      <div className="text-sm text-primary/80">Soil Health</div>
                    </div>
                    <div className="text-center p-4 bg-secondary/10 rounded-lg">
                      <div className="text-2xl font-bold text-secondary">{predictionResult.weatherRisk}%</div>
                      <div className="text-sm text-secondary/80">Weather Risk</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cloud className="h-5 w-5" />
                    Environmental Factors
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <Thermometer className="h-5 w-5 text-destructive" />
                      <div>
                        <div className="font-semibold">{predictionResult.factors.temperature}°C</div>
                        <div className="text-sm text-muted-foreground">Temperature</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Droplets className="h-5 w-5 text-secondary" />
                      <div>
                        <div className="font-semibold">{predictionResult.factors.humidity}%</div>
                        <div className="text-sm text-muted-foreground">Humidity</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Cloud className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-semibold">{predictionResult.factors.rainfall}mm</div>
                        <div className="text-sm text-muted-foreground">Rainfall</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-5 w-5 bg-primary rounded-full"></div>
                      <div>
                        <div className="font-semibold">{predictionResult.factors.soilPH}</div>
                        <div className="text-sm text-muted-foreground">Soil pH</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : null}

          {predictionResult ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-secondary" />
                    Irrigation
                  </h4>
                  <p className="text-sm text-muted-foreground">{predictionResult.recommendations.irrigation}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <div className="h-4 w-4 bg-primary rounded-full"></div>
                    Fertilizer
                  </h4>
                  <p className="text-sm text-muted-foreground">{predictionResult.recommendations.fertilizer}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <div className="h-4 w-4 bg-destructive rounded-full"></div>
                    Pest Control
                  </h4>
                  <p className="text-sm text-muted-foreground">{predictionResult.recommendations.pestControl}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <div className="h-4 w-4 bg-secondary rounded-full"></div>
                    Best Planting Time
                  </h4>
                  <p className="text-sm text-muted-foreground">{predictionResult.recommendations.bestPlantingTime}</p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Sprout className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Prediction Yet</h3>
                <p className="text-muted-foreground">
                  Upload an image, analyze soil sample, or fill in the manual form to get your crop yield prediction
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
