"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Droplets, Thermometer, Cloud, Sprout, Beaker } from "lucide-react"
import {
  odishaSoilData,
  odishaWeatherData,
  odishaIrrigationData,
  odishaFertilizerData,
  odishaCropCalendar,
} from "@/lib/data/odisha-agricultural-data"

export function OdishaDataDashboard() {
  const [selectedDistrict, setSelectedDistrict] = useState("Cuttack")
  const [selectedCrop, setSelectedCrop] = useState("Rice")

  const districts = Object.keys(odishaSoilData.districts)
  const crops = Object.keys(odishaCropCalendar)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Odisha Agricultural Data</h1>
        <p className="text-muted-foreground">Comprehensive agricultural information specific to Odisha state</p>
      </div>

      <div className="mb-6 flex gap-4">
        <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Select District" />
          </SelectTrigger>
          <SelectContent>
            {districts.map((district) => (
              <SelectItem key={district} value={district}>
                {district}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedCrop} onValueChange={setSelectedCrop}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Select Crop" />
          </SelectTrigger>
          <SelectContent>
            {crops.map((crop) => (
              <SelectItem key={crop} value={crop}>
                {crop}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="soil" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="soil">Soil Data</TabsTrigger>
          <TabsTrigger value="weather">Weather</TabsTrigger>
          <TabsTrigger value="irrigation">Irrigation</TabsTrigger>
          <TabsTrigger value="fertilizer">Fertilizers</TabsTrigger>
        </TabsList>

        <TabsContent value="soil" className="space-y-6">
          {odishaSoilData.districts[selectedDistrict] && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Beaker className="h-5 w-5" />
                    Soil Types
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {odishaSoilData.districts[selectedDistrict].soilTypes.map((type, index) => (
                      <Badge key={index} variant="secondary" className="mr-2 mb-2">
                        {type}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>pH Levels</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Current Range:</span>
                      <span>
                        {odishaSoilData.districts[selectedDistrict].pH.min} -{" "}
                        {odishaSoilData.districts[selectedDistrict].pH.max}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Optimal:</span>
                      <span className="font-semibold text-primary">
                        {odishaSoilData.districts[selectedDistrict].pH.optimal}
                      </span>
                    </div>
                    <Progress value={65} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Nutrient Levels (kg/ha)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Nitrogen:</span>
                      <span>{odishaSoilData.districts[selectedDistrict].nitrogen.optimal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Phosphorus:</span>
                      <span>{odishaSoilData.districts[selectedDistrict].phosphorus.optimal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Potassium:</span>
                      <span>{odishaSoilData.districts[selectedDistrict].potassium.optimal}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="md:col-span-2 lg:col-span-3">
                <CardHeader>
                  <CardTitle>Soil Management Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {odishaSoilData.districts[selectedDistrict].recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          )}
        </TabsContent>

        <TabsContent value="weather" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(odishaWeatherData.seasons).map(([season, data]) => (
              <Card key={season}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Cloud className="h-5 w-5" />
                    {season} Season
                  </CardTitle>
                  <CardDescription>{data.months.join(", ")}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-blue-500" />
                    <span>Rainfall: {data.rainfall.average}mm</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Thermometer className="h-4 w-4 text-red-500" />
                    <span>Temp: {data.temperature.average}°C</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-2">Suitable Crops:</p>
                    <div className="flex flex-wrap gap-1">
                      {data.crops.map((crop, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {crop}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="irrigation" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(odishaIrrigationData.methods).map(([method, data]) => (
              <Card key={method}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Droplets className="h-5 w-5" />
                    {method}
                  </CardTitle>
                  <CardDescription>Coverage: {data.coverage}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span>Efficiency:</span>
                    <Badge variant="secondary">{data.efficiency}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Cost:</span>
                    <Badge
                      variant={data.cost === "Low" ? "default" : data.cost === "Medium" ? "secondary" : "destructive"}
                    >
                      {data.cost}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Suitable Crops:</p>
                    <p className="text-sm text-muted-foreground">{data.suitableCrops.join(", ")}</p>
                  </div>
                  {data.subsidy && <div className="p-2 bg-green-50 rounded text-sm text-green-700">{data.subsidy}</div>}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="fertilizer" className="space-y-6">
          {odishaFertilizerData.cropSpecific[selectedCrop] && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sprout className="h-5 w-5" />
                    {selectedCrop} Fertilizer Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {typeof odishaFertilizerData.cropSpecific[selectedCrop] === "object" &&
                  "NPK" in odishaFertilizerData.cropSpecific[selectedCrop] ? (
                    <>
                      <div className="flex justify-between">
                        <span>NPK Ratio:</span>
                        <Badge variant="secondary">{odishaFertilizerData.cropSpecific[selectedCrop].NPK}</Badge>
                      </div>
                      {odishaFertilizerData.cropSpecific[selectedCrop].organic && (
                        <div className="flex justify-between">
                          <span>Organic:</span>
                          <span className="text-sm">{odishaFertilizerData.cropSpecific[selectedCrop].organic}</span>
                        </div>
                      )}
                      {odishaFertilizerData.cropSpecific[selectedCrop].timing && (
                        <div>
                          <p className="text-sm font-medium mb-1">Application Timing:</p>
                          <p className="text-sm text-muted-foreground">
                            {odishaFertilizerData.cropSpecific[selectedCrop].timing}
                          </p>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="space-y-3">
                      {Object.entries(odishaFertilizerData.cropSpecific[selectedCrop]).map(([variety, data]) => (
                        <div key={variety} className="p-3 border rounded">
                          <p className="font-medium">{variety}</p>
                          <p className="text-sm text-muted-foreground">NPK: {data.NPK}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Organic Alternatives</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(odishaFertilizerData.organicAlternatives).map(([nutrient, sources]) => (
                      <div key={nutrient}>
                        <p className="font-medium text-sm mb-2">{nutrient}:</p>
                        <div className="space-y-1">
                          {sources.slice(0, 3).map((source, index) => (
                            <p key={index} className="text-xs text-muted-foreground">
                              • {source}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Government Schemes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {odishaFertilizerData.governmentSchemes.map((scheme, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">{scheme.name}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{scheme.benefit}</p>
                    {scheme.subsidy && (
                      <Badge variant="secondary" className="text-xs">
                        {scheme.subsidy}
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
