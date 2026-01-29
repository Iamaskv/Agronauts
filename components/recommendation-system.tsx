"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RecommendationEngine, type FarmInput, type FarmingRecommendation } from "@/lib/utils/recommendation-engine"
import { Sprout, TrendingUp, AlertTriangle, Calendar, Droplets, DollarSign } from "lucide-react"
import { odishaDistricts, odishaCrops } from "@/lib/data/odisha-data"

const soilTypes = [
  "Alluvial Soil",
  "Black Cotton Soil",
  "Red Soil",
  "Laterite Soil",
  "Desert Soil",
  "Mountain Soil",
  "Forest Soil",
  "Saline Soil",
]

export function RecommendationSystem() {
  const [farmInput, setFarmInput] = useState<FarmInput>({
    state: "Odisha",
    district: "",
    city: "",
    soilType: "",
    farmSize: 0,
    season: "Kharif",
    irrigationAvailable: false,
  })

  const [recommendations, setRecommendations] = useState<FarmingRecommendation[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleInputChange = (field: keyof FarmInput, value: any) => {
    setFarmInput((prev) => ({ ...prev, [field]: value }))
  }

  const generateRecommendations = () => {
    if (!farmInput.district || !farmInput.soilType || farmInput.farmSize <= 0) {
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      const results = RecommendationEngine.generateRecommendations(farmInput)
      setRecommendations(results)
      setIsLoading(false)
    }, 1500)
  }

  const getSuitabilityColor = (score: number) => {
    if (score >= 85) return "bg-primary/10 text-primary"
    if (score >= 70) return "bg-secondary/10 text-secondary"
    if (score >= 50) return "bg-accent/10 text-accent"
    return "bg-destructive/10 text-destructive"
  }

  const getSuitabilityLabel = (score: number) => {
    if (score >= 85) return "Excellent"
    if (score >= 70) return "Good"
    if (score >= 50) return "Moderate"
    return "Low"
  }

  const cities = farmInput.district ? odishaDistricts.find((d) => d.name === farmInput.district)?.cities || [] : []

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">AI Crop Recommendations</h1>
        <p className="text-muted-foreground">
          Get personalized crop recommendations based on your location, soil, and farming conditions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Form */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sprout className="h-5 w-5" />
                Farm Details
              </CardTitle>
              <CardDescription>Enter your farming conditions to get recommendations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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
                <Select
                  value={farmInput.district || ""}
                  onValueChange={(value) => handleInputChange("district", value)}
                >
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

              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Select
                  value={farmInput.city || ""}
                  onValueChange={(value) => handleInputChange("city", value)}
                  disabled={!farmInput.district}
                >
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
                <Label htmlFor="soilType">Soil Type</Label>
                <Select value={farmInput.soilType} onValueChange={(value) => handleInputChange("soilType", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select soil type" />
                  </SelectTrigger>
                  <SelectContent>
                    {soilTypes.map((soil) => (
                      <SelectItem key={soil} value={soil}>
                        {soil}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="farmSize">Farm Size (Hectares)</Label>
                <Input
                  id="farmSize"
                  type="number"
                  placeholder="Enter farm size"
                  value={farmInput.farmSize || ""}
                  onChange={(e) => handleInputChange("farmSize", Number(e.target.value))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="season">Season</Label>
                <Select value={farmInput.season} onValueChange={(value) => handleInputChange("season", value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Kharif">Kharif (Monsoon)</SelectItem>
                    <SelectItem value="Rabi">Rabi (Winter)</SelectItem>
                    <SelectItem value="Zaid">Zaid (Summer)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="previousCrop">Previous Crop (Optional)</Label>
                <Select
                  value={farmInput.previousCrop || ""}
                  onValueChange={(value) => handleInputChange("previousCrop", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select previous crop" />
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

              <div className="flex items-center justify-between">
                <Label htmlFor="irrigation">Irrigation Available</Label>
                <Switch
                  id="irrigation"
                  checked={farmInput.irrigationAvailable}
                  onCheckedChange={(checked) => handleInputChange("irrigationAvailable", checked)}
                />
              </div>

              <Button
                onClick={generateRecommendations}
                className="w-full"
                disabled={!farmInput.district || !farmInput.soilType || farmInput.farmSize <= 0 || isLoading}
              >
                {isLoading ? "Generating Recommendations..." : "Get Recommendations"}
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recommendations */}
        <div className="lg:col-span-2">
          {isLoading ? (
            <Card>
              <CardContent className="p-12 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <h3 className="text-lg font-semibold mb-2">Analyzing Your Farm Conditions</h3>
                <p className="text-muted-foreground">
                  Our AI is processing your inputs to generate personalized crop recommendations...
                </p>
                <Progress value={66} className="w-full mt-4" />
              </CardContent>
            </Card>
          ) : recommendations.length > 0 ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Recommended Crops</h2>
                <Badge variant="outline">{recommendations.length} recommendations</Badge>
              </div>

              {recommendations.map((rec, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">{rec.crop}</CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge className={getSuitabilityColor(rec.suitabilityScore)}>
                          {getSuitabilityLabel(rec.suitabilityScore)}
                        </Badge>
                        <div className="text-sm font-medium">{rec.suitabilityScore}/100</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="overview" className="w-full">
                      <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="recommendations">Practices</TabsTrigger>
                        <TabsTrigger value="economics">Economics</TabsTrigger>
                        <TabsTrigger value="risks">Risks</TabsTrigger>
                      </TabsList>

                      <TabsContent value="overview" className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex items-center gap-3">
                            <TrendingUp className="h-5 w-5 text-primary" />
                            <div>
                              <div className="font-medium">Expected Yield</div>
                              <div className="text-sm text-muted-foreground">{rec.expectedYield}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <DollarSign className="h-5 w-5 text-secondary" />
                            <div>
                              <div className="font-medium">Market Price</div>
                              <div className="text-sm text-muted-foreground">{rec.marketPrice}</div>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2">Why this crop is suitable:</h4>
                          <ul className="space-y-1">
                            {rec.reasons.map((reason, idx) => (
                              <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                                <span className="text-green-500 mt-1">•</span>
                                {reason}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </TabsContent>

                      <TabsContent value="recommendations" className="space-y-4">
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium mb-2 flex items-center gap-2">
                              <Droplets className="h-4 w-4 text-secondary" />
                              Irrigation
                            </h4>
                            <p className="text-sm text-muted-foreground">{rec.recommendations.irrigation}</p>
                          </div>
                          <div>
                            <h4 className="font-medium mb-2 flex items-center gap-2">
                              <div className="h-4 w-4 bg-primary rounded-full"></div>
                              Fertilizer
                            </h4>
                            <p className="text-sm text-muted-foreground">{rec.recommendations.fertilizer}</p>
                          </div>
                          <div>
                            <h4 className="font-medium mb-2 flex items-center gap-2">
                              <div className="h-4 w-4 bg-destructive rounded-full"></div>
                              Pest Control
                            </h4>
                            <p className="text-sm text-muted-foreground">{rec.recommendations.pestControl}</p>
                          </div>
                          <div>
                            <h4 className="font-medium mb-2 flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-secondary" />
                              Best Planting Time
                            </h4>
                            <p className="text-sm text-muted-foreground">{rec.recommendations.bestPlantingTime}</p>
                          </div>
                        </div>
                      </TabsContent>

                      <TabsContent value="economics" className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="p-4 bg-primary/10 rounded-lg">
                            <div className="font-medium text-primary">Expected Revenue</div>
                            <div className="text-2xl font-bold text-primary">
                              ₹{(farmInput.farmSize * 25 * 2800).toLocaleString()}
                            </div>
                            <div className="text-sm text-primary/80">Per season estimate</div>
                          </div>
                          <div className="p-4 bg-secondary/10 rounded-lg">
                            <div className="font-medium text-secondary">Input Costs</div>
                            <div className="text-2xl font-bold text-secondary">
                              ₹{(farmInput.farmSize * 15000).toLocaleString()}
                            </div>
                            <div className="text-sm text-secondary/80">Seeds, fertilizer, labor</div>
                          </div>
                        </div>
                        <div className="p-4 bg-accent/10 rounded-lg">
                          <div className="font-medium text-accent mb-2">Profit Potential</div>
                          <div className="text-lg font-bold text-accent">
                            ₹{(farmInput.farmSize * 25 * 2800 - farmInput.farmSize * 15000).toLocaleString()}
                          </div>
                          <div className="text-sm text-accent/80">Net profit estimate per season</div>
                        </div>
                      </TabsContent>

                      <TabsContent value="risks" className="space-y-4">
                        {rec.riskFactors.length > 0 ? (
                          <div className="space-y-3">
                            {rec.riskFactors.map((risk, idx) => (
                              <div key={idx} className="flex items-start gap-3 p-3 bg-destructive/10 rounded-lg">
                                <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
                                <div>
                                  <div className="font-medium text-destructive">Risk Factor</div>
                                  <div className="text-sm text-destructive/80">{risk}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-8">
                            <div className="text-primary mb-2">✓</div>
                            <div className="font-medium">Low Risk Crop</div>
                            <div className="text-sm text-muted-foreground">
                              This crop has minimal risk factors for your conditions
                            </div>
                          </div>
                        )}
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Sprout className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Recommendations Yet</h3>
                <p className="text-muted-foreground">
                  Fill in your farm details to get personalized crop recommendations powered by AI
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
