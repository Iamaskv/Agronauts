import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Building2,
  FileText,
  DollarSign,
  Users,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  MapPin,
  Phone,
  Mail,
} from "lucide-react"
import { odishaGovernmentSchemes, odishaRegionalData } from "@/lib/data/odisha-data"

export function GovernmentPage() {
  const schemes = odishaGovernmentSchemes
  const regionalData = odishaRegionalData

  const getRiskColor = (level: string) => {
    switch (level) {
      case "Low":
        return "bg-primary/10 text-primary"
      case "Medium":
        return "bg-secondary/10 text-secondary"
      case "High":
        return "bg-destructive/10 text-destructive"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Odisha Government Dashboard</h1>
        <p className="text-muted-foreground">
          Access Odisha government schemes, regional analytics, and agricultural support services
        </p>
      </div>

      <Tabs defaultValue="schemes" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 max-w-md">
          <TabsTrigger value="schemes">Schemes</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="support">Support</TabsTrigger>
        </TabsList>

        <TabsContent value="schemes" className="space-y-6">
          {/* Schemes Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6 text-center">
                <FileText className="h-8 w-8 text-secondary mx-auto mb-2" />
                <div className="text-2xl font-bold text-secondary">15</div>
                <div className="text-sm text-muted-foreground">Active Schemes</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <DollarSign className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary">₹3.2L</div>
                <div className="text-sm text-muted-foreground">Total Benefits</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-bold text-accent">28L</div>
                <div className="text-sm text-muted-foreground">Beneficiaries</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-8 w-8 text-secondary mx-auto mb-2" />
                <div className="text-2xl font-bold text-secondary">92%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </CardContent>
            </Card>
          </div>

          {/* Available Schemes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {schemes.map((scheme, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{scheme.name}</CardTitle>
                    <Badge variant={scheme.status === "Active" ? "default" : "secondary"}>{scheme.status}</Badge>
                  </div>
                  <CardDescription>{scheme.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Benefit:</span>
                      <div className="text-primary font-semibold">{scheme.amount}</div>
                    </div>
                    <div>
                      <span className="font-medium">Deadline:</span>
                      <div className="text-muted-foreground">{scheme.applicationDeadline}</div>
                    </div>
                  </div>
                  <div>
                    <span className="font-medium text-sm">Eligibility:</span>
                    <div className="text-sm text-muted-foreground">{scheme.eligibility}</div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm">Apply Now</Button>
                    <Button size="sm" variant="outline">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Application Status */}
          <Card>
            <CardHeader>
              <CardTitle>Your Applications</CardTitle>
              <CardDescription>Track the status of your scheme applications</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <div>
                      <div className="font-medium">KALIA Application</div>
                      <div className="text-sm text-muted-foreground">Applied on March 15, 2024</div>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Approved</Badge>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-yellow-500" />
                    <div>
                      <div className="font-medium">Balaram Yojana</div>
                      <div className="text-sm text-muted-foreground">Applied on April 2, 2024</div>
                    </div>
                  </div>
                  <Badge className="bg-yellow-100 text-yellow-800">Under Review</Badge>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                    <div>
                      <div className="font-medium">Millets Mission</div>
                      <div className="text-sm text-muted-foreground">Applied on March 28, 2024</div>
                    </div>
                  </div>
                  <Badge className="bg-red-100 text-red-800">Documents Required</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Regional Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Regional Agricultural Analytics
              </CardTitle>
              <CardDescription>Odisha State Overview</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{regionalData.totalFarmers.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Total Farmers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {regionalData.registeredFarmers.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">Registered</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{regionalData.schemesAvailed.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Schemes Availed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">{regionalData.avgYield} Q/Ha</div>
                  <div className="text-sm text-muted-foreground">Avg Yield</div>
                </div>
              </div>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span>Registration Progress</span>
                  <span>{Math.round((regionalData.registeredFarmers / regionalData.totalFarmers) * 100)}%</span>
                </div>
                <Progress value={(regionalData.registeredFarmers / regionalData.totalFarmers) * 100} />
              </div>
            </CardContent>
          </Card>

          {/* Risk Zone Analysis */}
          <Card>
            <CardHeader>
              <CardTitle>District-wise Risk Analysis</CardTitle>
              <CardDescription>Agricultural risk assessment and yield forecasts for Odisha</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {regionalData.riskZones.map((zone, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <MapPin className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{zone.district}</div>
                        <div className="text-sm text-muted-foreground">{zone.farmers.toLocaleString()} farmers</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-medium">{zone.avgYield} Q/Ha</div>
                        <div className="text-sm text-muted-foreground">Avg Yield</div>
                      </div>
                      <Badge className={getRiskColor(zone.riskLevel)}>{zone.riskLevel} Risk</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle>Policy Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-destructive/10 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  <span className="font-semibold text-destructive">High Priority</span>
                </div>
                <p className="text-destructive/80 text-sm">
                  Kalahandi district shows high agricultural risk. Recommend increased irrigation support and
                  drought-resistant crop varieties.
                </p>
              </div>
              <div className="p-4 bg-secondary/10 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-5 w-5 text-secondary" />
                  <span className="font-semibold text-secondary">Growth Opportunity</span>
                </div>
                <p className="text-secondary/80 text-sm">
                  Khordha and Cuttack districts show excellent yield performance. Consider them as models for best
                  practices replication.
                </p>
              </div>
              <div className="p-4 bg-primary/10 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-primary">Success Story</span>
                </div>
                <p className="text-primary/80 text-sm">
                  80% farmer registration rate indicates effective KALIA scheme implementation. Continue current
                  outreach strategies.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="support" className="space-y-6">
          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Odisha Helpline Numbers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <div className="font-medium">KALIA Helpline</div>
                  <div className="text-lg font-bold text-primary">1800-345-6770</div>
                  <div className="text-sm text-muted-foreground">KALIA scheme support</div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="font-medium">Agriculture Helpline</div>
                  <div className="text-lg font-bold text-primary">0674-2393073</div>
                  <div className="text-sm text-muted-foreground">General agriculture queries</div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="font-medium">Balaram Yojana</div>
                  <div className="text-lg font-bold text-primary">1800-345-0770</div>
                  <div className="text-sm text-muted-foreground">Loan scheme support</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Odisha Government Offices
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <div className="font-medium">Agriculture Department</div>
                  <div className="text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 inline mr-1" />
                    Krishi Bhawan, Bhubaneswar - 751001
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <Phone className="h-4 w-4 inline mr-1" />
                    0674-2393073
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="font-medium">Collectorate Office</div>
                  <div className="text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 inline mr-1" />
                    District Collectorate, Your District
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <Phone className="h-4 w-4 inline mr-1" />
                    Contact district office
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <div className="font-medium">Block Office</div>
                  <div className="text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 inline mr-1" />
                    Local Block Office, Your Block
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <Phone className="h-4 w-4 inline mr-1" />
                    Contact local block office
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* FAQ Section */}
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border rounded-lg">
                <div className="font-medium mb-2">How do I apply for KALIA scheme?</div>
                <p className="text-sm text-muted-foreground">
                  You can apply online through the KALIA portal (kalia.odisha.gov.in) or visit your nearest Common
                  Service Center (CSC) with required documents including Aadhaar, bank details, and land records.
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="font-medium mb-2">What is Balaram Yojana?</div>
                <p className="text-sm text-muted-foreground">
                  Balaram Yojana provides interest-free crop loans up to ₹1 lakh to farmers in Odisha. Apply through
                  your nearest bank branch or cooperative society with required documents.
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="font-medium mb-2">How can I check my KALIA payment status?</div>
                <p className="text-sm text-muted-foreground">
                  You can check your KALIA payment status online using your Aadhaar number on the official KALIA portal
                  or through the KALIA mobile app.
                </p>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="font-medium mb-2">When will I receive the scheme benefits?</div>
                <p className="text-sm text-muted-foreground">
                  KALIA payments are made in installments as per government schedule. Balaram Yojana loans are processed
                  within 15 days of application approval.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button className="h-auto p-4 flex flex-col items-center gap-2">
                  <FileText className="h-6 w-6" />
                  <span>Download Forms</span>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
                  <Mail className="h-6 w-6" />
                  <span>Email Support</span>
                </Button>
                <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-transparent">
                  <Building2 className="h-6 w-6" />
                  <span>Find Nearest Office</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
