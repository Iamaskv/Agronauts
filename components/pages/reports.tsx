import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { FileText, Download, Calendar, TrendingUp, BarChart3, PieChart } from "lucide-react"

export function ReportsPage() {
  // Mock reports data
  const reports = [
    {
      title: "Monthly Crop Analysis",
      description: "Detailed analysis of crop performance and yield predictions",
      date: "April 2024",
      status: "Ready",
      type: "PDF",
      size: "2.3 MB",
    },
    {
      title: "Soil Health Report",
      description: "Comprehensive soil analysis and recommendations",
      date: "March 2024",
      status: "Ready",
      type: "PDF",
      size: "1.8 MB",
    },
    {
      title: "Weather Impact Assessment",
      description: "Analysis of weather patterns on crop yield",
      date: "March 2024",
      status: "Ready",
      type: "PDF",
      size: "3.1 MB",
    },
    {
      title: "Market Price Trends",
      description: "Historical and predicted market price analysis",
      date: "April 2024",
      status: "Generating",
      type: "PDF",
      size: "Pending",
    },
  ]

  // Mock analytics data
  const analytics = {
    totalReports: 24,
    thisMonth: 6,
    avgYield: 28.5,
    yieldImprovement: 12.3,
    soilHealthScore: 78,
    weatherRiskScore: 23,
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Reports & Analytics</h1>
        <p className="text-muted-foreground">
          Access detailed reports and analytics about your farming operations and performance
        </p>
      </div>

      {/* Analytics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6 text-center">
            <FileText className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-600">{analytics.totalReports}</div>
            <div className="text-sm text-muted-foreground">Total Reports</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Calendar className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-600">{analytics.thisMonth}</div>
            <div className="text-sm text-muted-foreground">This Month</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <TrendingUp className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-purple-600">{analytics.avgYield} Q/Ha</div>
            <div className="text-sm text-muted-foreground">Avg Yield</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <BarChart3 className="h-8 w-8 text-orange-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-orange-600">+{analytics.yieldImprovement}%</div>
            <div className="text-sm text-muted-foreground">Improvement</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Reports List */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Available Reports</CardTitle>
              <CardDescription>Download and view your farming reports</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {reports.map((report, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <FileText className="h-8 w-8 text-primary" />
                    <div>
                      <div className="font-medium">{report.title}</div>
                      <div className="text-sm text-muted-foreground">{report.description}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">
                          {report.date}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {report.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{report.size}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={report.status === "Ready" ? "default" : "secondary"}>{report.status}</Badge>
                    {report.status === "Ready" && (
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                    )}
                    {report.status === "Generating" && <Progress value={65} className="w-20" />}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Generate New Report */}
          <Card>
            <CardHeader>
              <CardTitle>Generate New Report</CardTitle>
              <CardDescription>Create custom reports based on your requirements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button className="h-auto p-4 flex flex-col items-center gap-2">
                  <BarChart3 className="h-6 w-6" />
                  <span>Yield Analysis Report</span>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
                  <PieChart className="h-6 w-6" />
                  <span>Soil Health Report</span>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
                  <TrendingUp className="h-6 w-6" />
                  <span>Market Analysis</span>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
                  <FileText className="h-6 w-6" />
                  <span>Custom Report</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Metrics */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Soil Health Score</span>
                  <span>{analytics.soilHealthScore}/100</span>
                </div>
                <Progress value={analytics.soilHealthScore} className="mb-1" />
                <div className="text-xs text-muted-foreground">Good soil health maintained</div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Weather Risk Score</span>
                  <span>{analytics.weatherRiskScore}/100</span>
                </div>
                <Progress value={analytics.weatherRiskScore} className="mb-1" />
                <div className="text-xs text-muted-foreground">Low weather risk detected</div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Yield Efficiency</span>
                  <span>85/100</span>
                </div>
                <Progress value={85} className="mb-1" />
                <div className="text-xs text-muted-foreground">Above average performance</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="text-sm font-medium text-green-800">Yield Improvement</div>
                <div className="text-xs text-green-700">Your yield has improved by 12.3% compared to last season</div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="text-sm font-medium text-blue-800">Soil Health</div>
                <div className="text-xs text-blue-700">Soil health score is above regional average</div>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <div className="text-sm font-medium text-orange-800">Market Opportunity</div>
                <div className="text-xs text-orange-700">Current market prices are 8% above average</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Report Schedule</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span>Weekly Summary</span>
                <Badge variant="outline">Enabled</Badge>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span>Monthly Analysis</span>
                <Badge variant="outline">Enabled</Badge>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span>Seasonal Report</span>
                <Badge variant="secondary">Disabled</Badge>
              </div>
              <Button size="sm" variant="outline" className="w-full mt-4 bg-transparent">
                Manage Schedule
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
