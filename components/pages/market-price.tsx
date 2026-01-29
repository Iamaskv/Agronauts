import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { odishaMarketPrices } from "@/lib/data/odisha-data"

export function MarketPricePage() {
  const marketData = odishaMarketPrices

  const getPriceChange = (current: number, previous: number) => {
    const change = current - previous
    const percentage = ((change / previous) * 100).toFixed(1)
    return { change, percentage }
  }

  return (
    <div className="w-full min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="mb-6 sm:mb-8 text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2 sm:mb-3">
            📊 Odisha Market Prices
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground px-2 sm:px-0">
            Real-time crop prices from major agricultural markets across Odisha
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-3 sm:p-4 lg:p-6 text-center">
              <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">💰</div>
              <div className="text-lg sm:text-xl lg:text-2xl font-bold text-green-600">₹2,100</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Avg Rice Price</div>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-3 sm:p-4 lg:p-6 text-center">
              <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">📈</div>
              <div className="text-lg sm:text-xl lg:text-2xl font-bold text-green-600">75%</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Markets Rising</div>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-3 sm:p-4 lg:p-6 text-center">
              <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">📍</div>
              <div className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-600">30+</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Odisha Markets</div>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-3 sm:p-4 lg:p-6 text-center">
              <div className="text-2xl sm:text-3xl mb-1 sm:mb-2">🔴</div>
              <div className="text-lg sm:text-xl lg:text-2xl font-bold text-red-600">Live</div>
              <div className="text-xs sm:text-sm text-muted-foreground">Real-time Data</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {marketData.map((item, index) => {
            const priceChange = getPriceChange(item.currentPrice, item.previousPrice)
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow border-2">
                <CardHeader className="pb-2 sm:pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base sm:text-lg font-bold text-foreground">🌾 {item.crop}</CardTitle>
                    <Badge
                      variant={item.trend === "up" ? "default" : "secondary"}
                      className={`text-xs sm:text-sm font-semibold ${
                        item.trend === "up"
                          ? "bg-green-100 text-green-800 border-green-300"
                          : "bg-red-100 text-red-800 border-red-300"
                      }`}
                    >
                      {item.trend === "up" ? "📈" : "📉"} {Math.abs(Number(priceChange.percentage))}%
                    </Badge>
                  </div>
                  <CardDescription className="flex items-center gap-1 text-xs sm:text-sm">
                    📍 {item.market}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-2 sm:space-y-3">
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-green-600">
                        ₹{item.currentPrice.toLocaleString()}
                      </div>
                      <div className="text-xs sm:text-sm text-muted-foreground font-medium">{item.unit}</div>
                    </div>
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-muted-foreground font-medium">
                        Previous: ₹{item.previousPrice.toLocaleString()}
                      </span>
                      <span className={`font-bold ${item.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                        {item.trend === "up" ? "+" : ""}₹{priceChange.change}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground bg-gray-50 px-2 py-1 rounded">
                      🕒 Updated {item.lastUpdated}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Card className="border-2">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-lg sm:text-xl text-foreground">🔔 Price Alerts & Recommendations</CardTitle>
            <CardDescription className="text-sm sm:text-base">
              Get notified when prices reach your target levels in Odisha markets
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 sm:space-y-4">
            <div className="p-3 sm:p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">📈</span>
                <span className="font-semibold text-green-700 text-sm sm:text-base">Good Selling Opportunity</span>
              </div>
              <p className="text-green-600 text-xs sm:text-sm leading-relaxed">
                Turmeric prices in Kandhamal market are 3.7% higher than last week. Consider selling if you have stock
                ready.
              </p>
            </div>
            <div className="p-3 sm:p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">💰</span>
                <span className="font-semibold text-blue-700 text-sm sm:text-base">Price Forecast</span>
              </div>
              <p className="text-blue-600 text-xs sm:text-sm leading-relaxed">
                Arhar prices expected to rise by 4-6% in the next two weeks due to increased demand from neighboring
                states.
              </p>
            </div>
            <div className="p-3 sm:p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">⚠️</span>
                <span className="font-semibold text-orange-700 text-sm sm:text-base">Market Alert</span>
              </div>
              <p className="text-orange-600 text-xs sm:text-sm leading-relaxed">
                Onion prices have dropped 12.5% in Bhubaneswar APMC. Monitor closely before making selling decisions.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-3 sm:pt-4">
              <Button className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold">
                🔔 Set Price Alert
              </Button>
              <Button
                variant="outline"
                className="w-full sm:w-auto border-green-600 text-green-600 hover:bg-green-50 font-semibold bg-transparent"
              >
                📊 View Historical Data
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
