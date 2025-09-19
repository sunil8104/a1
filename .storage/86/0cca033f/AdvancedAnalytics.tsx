import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import AnalyticsDashboard from '../components/AnalyticsDashboard';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Target, 
  Brain, 
  Zap, 
  Award, 
  Activity,
  Settings,
  Download,
  Share2,
  Filter,
  Calendar,
  MapPin,
  Star,
  Clock,
  Eye,
  MessageCircle,
  Heart,
  CheckCircle,
  AlertTriangle,
  Info,
  Lightbulb,
  Sparkles
} from 'lucide-react';

interface AnalyticsPageProps {
  userType?: 'admin' | 'vendor' | 'client';
  userId?: string;
}

const AdvancedAnalytics: React.FC<AnalyticsPageProps> = ({ 
  userType = 'admin', 
  userId 
}) => {
  const [selectedView, setSelectedView] = useState('dashboard');
  const [dateRange, setDateRange] = useState('30d');

  const analyticsViews = [
    {
      id: 'dashboard',
      name: 'Executive Dashboard',
      description: 'High-level platform metrics and KPIs',
      icon: BarChart3,
      color: 'blue'
    },
    {
      id: 'performance',
      name: 'Performance Analytics',
      description: 'Detailed performance metrics and trends',
      icon: TrendingUp,
      color: 'green'
    },
    {
      id: 'insights',
      name: 'AI Insights',
      description: 'Machine learning powered business insights',
      icon: Brain,
      color: 'purple'
    },
    {
      id: 'reports',
      name: 'Custom Reports',
      description: 'Generate and export custom analytics reports',
      icon: FileText,
      color: 'orange'
    }
  ];

  const quickStats = [
    {
      label: 'Platform Health Score',
      value: '94%',
      change: '+2%',
      trend: 'up',
      icon: Activity,
      color: 'green'
    },
    {
      label: 'Customer Satisfaction',
      value: '4.8/5',
      change: '+0.2',
      trend: 'up',
      icon: Star,
      color: 'yellow'
    },
    {
      label: 'Vendor Success Rate',
      value: '89%',
      change: '+5%',
      trend: 'up',
      icon: Award,
      color: 'blue'
    },
    {
      label: 'AI Accuracy',
      value: '92%',
      change: '+3%',
      trend: 'up',
      icon: Brain,
      color: 'purple'
    }
  ];

  const getIconColor = (color: string) => {
    const colors = {
      blue: 'text-blue-600 bg-blue-100',
      green: 'text-green-600 bg-green-100',
      purple: 'text-purple-600 bg-purple-100',
      orange: 'text-orange-600 bg-orange-100',
      yellow: 'text-yellow-600 bg-yellow-100'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                <BarChart3 className="h-8 w-8 mr-3 text-blue-600" />
                Advanced Analytics Hub
                <Badge className="ml-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                  <Sparkles className="h-3 w-3 mr-1" />
                  AI Powered
                </Badge>
              </h1>
              <p className="text-gray-600 mt-2">
                Comprehensive business intelligence and data-driven insights for the UTSAVA platform
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm bg-white"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
                <option value="custom">Custom range</option>
              </select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button>
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <Card key={stat.label}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                      <div className="flex items-center mt-2">
                        {stat.trend === 'up' ? (
                          <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-red-600 mr-1" />
                        )}
                        <span className={`text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                          {stat.change} vs last period
                        </span>
                      </div>
                    </div>
                    <div className={`p-3 rounded-full ${getIconColor(stat.color)}`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Analytics Views */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {analyticsViews.map((view) => {
            const IconComponent = view.icon;
            return (
              <Card 
                key={view.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedView === view.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''
                }`}
                onClick={() => setSelectedView(view.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-full ${getIconColor(view.color)}`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{view.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">{view.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Main Analytics Dashboard */}
        {selectedView === 'dashboard' && (
          <AnalyticsDashboard userType={userType} userId={userId} />
        )}

        {/* Performance Analytics */}
        {selectedView === 'performance' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-6 w-6 mr-2 text-green-600" />
                  Performance Analytics
                </CardTitle>
                <CardDescription>
                  Detailed performance metrics and operational efficiency analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">Booking Conversion</h4>
                      <Badge className="bg-green-100 text-green-800">Excellent</Badge>
                    </div>
                    <div className="text-2xl font-bold text-green-600">68.5%</div>
                    <p className="text-sm text-gray-600">+5.2% from last month</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">Avg Response Time</h4>
                      <Badge className="bg-blue-100 text-blue-800">Good</Badge>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">2.4h</div>
                    <p className="text-sm text-gray-600">-0.3h improvement</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">Customer Retention</h4>
                      <Badge className="bg-purple-100 text-purple-800">High</Badge>
                    </div>
                    <div className="text-2xl font-bold text-purple-600">84%</div>
                    <p className="text-sm text-gray-600">+2% increase</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Vendor Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: 'Royal Palace Gardens', score: 94, bookings: 45, rating: 4.9 },
                      { name: 'Capture Moments Studio', score: 91, bookings: 38, rating: 4.8 },
                      { name: 'Spice Garden Catering', score: 88, bookings: 52, rating: 4.7 },
                      { name: 'Glamour Makeup Studio', score: 85, bookings: 29, rating: 4.6 }
                    ].map((vendor, index) => (
                      <div key={vendor.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-blue-600">#{index + 1}</span>
                          </div>
                          <div>
                            <p className="font-medium">{vendor.name}</p>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <Star className="h-3 w-3 text-yellow-500 fill-current" />
                              <span>{vendor.rating}</span>
                              <span>•</span>
                              <span>{vendor.bookings} bookings</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-green-600">{vendor.score}</div>
                          <div className="text-xs text-gray-500">Performance Score</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Operational Efficiency</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Booking Processing Time</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                        <span className="text-sm font-medium">85%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Payment Success Rate</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-600 h-2 rounded-full" style={{ width: '92%' }}></div>
                        </div>
                        <span className="text-sm font-medium">92%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Customer Support Resolution</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-600 h-2 rounded-full" style={{ width: '78%' }}></div>
                        </div>
                        <span className="text-sm font-medium">78%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Platform Uptime</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div className="bg-green-600 h-2 rounded-full" style={{ width: '99%' }}></div>
                        </div>
                        <span className="text-sm font-medium">99.9%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* AI Insights */}
        {selectedView === 'insights' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="h-6 w-6 mr-2 text-purple-600" />
                  AI-Powered Business Insights
                </CardTitle>
                <CardDescription>
                  Machine learning analysis and predictive recommendations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                    <div className="flex items-center space-x-3 mb-3">
                      <Zap className="h-5 w-5 text-blue-600" />
                      <h4 className="font-medium text-blue-900">Peak Demand Prediction</h4>
                    </div>
                    <p className="text-sm text-blue-800">
                      AI predicts 45% increase in bookings during March-May wedding season. 
                      Recommend scaling vendor capacity.
                    </p>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                    <div className="flex items-center space-x-3 mb-3">
                      <Target className="h-5 w-5 text-green-600" />
                      <h4 className="font-medium text-green-900">Optimization Opportunity</h4>
                    </div>
                    <p className="text-sm text-green-800">
                      Photography vendors show 23% higher conversion when responding within 1 hour. 
                      Implement response time alerts.
                    </p>
                  </div>
                  
                  <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                    <div className="flex items-center space-x-3 mb-3">
                      <Lightbulb className="h-5 w-5 text-purple-600" />
                      <h4 className="font-medium text-purple-900">Revenue Insight</h4>
                    </div>
                    <p className="text-sm text-purple-800">
                      Bundled services (venue + catering) generate 34% higher average order value. 
                      Promote package deals.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Market Trend Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                      <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-blue-900">Growing Demand for Eco-Friendly Venues</p>
                        <p className="text-sm text-blue-700">
                          15% increase in searches for sustainable wedding venues. Consider adding eco-friendly filters.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                      <Star className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-green-900">Premium Service Preference</p>
                        <p className="text-sm text-green-700">
                          Clients willing to pay 20% more for verified, high-rated vendors. Expand verification program.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3 p-3 bg-purple-50 rounded-lg">
                      <Clock className="h-5 w-5 text-purple-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-purple-900">Booking Timeline Shift</p>
                        <p className="text-sm text-purple-700">
                          Average booking lead time increased to 8 months. Adjust marketing campaigns accordingly.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Predictive Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border-l-4 border-blue-500 bg-blue-50">
                      <h4 className="font-medium text-blue-900 mb-2">Vendor Acquisition Strategy</h4>
                      <p className="text-sm text-blue-800">
                        AI recommends targeting makeup artists in Delhi and Bangalore. 
                        Current supply-demand ratio: 1:4.2
                      </p>
                      <div className="mt-2">
                        <Badge className="bg-blue-100 text-blue-800">High Priority</Badge>
                      </div>
                    </div>
                    
                    <div className="p-4 border-l-4 border-green-500 bg-green-50">
                      <h4 className="font-medium text-green-900 mb-2">Pricing Optimization</h4>
                      <p className="text-sm text-green-800">
                        Photography services can increase prices by 8-12% without affecting demand. 
                        Market analysis shows price elasticity of 0.3.
                      </p>
                      <div className="mt-2">
                        <Badge className="bg-green-100 text-green-800">Revenue Impact</Badge>
                      </div>
                    </div>
                    
                    <div className="p-4 border-l-4 border-purple-500 bg-purple-50">
                      <h4 className="font-medium text-purple-900 mb-2">Feature Development</h4>
                      <p className="text-sm text-purple-800">
                        Virtual venue tours requested by 67% of clients. 
                        Implementation could increase conversion by 15%.
                      </p>
                      <div className="mt-2">
                        <Badge className="bg-purple-100 text-purple-800">Product Roadmap</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Custom Reports */}
        {selectedView === 'reports' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-6 w-6 mr-2 text-orange-600" />
                  Custom Report Builder
                </CardTitle>
                <CardDescription>
                  Create and export customized analytics reports
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center space-x-3 mb-3">
                      <DollarSign className="h-6 w-6 text-green-600" />
                      <h4 className="font-medium">Revenue Report</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      Comprehensive revenue analysis with breakdowns by category, vendor, and time period.
                    </p>
                    <Button size="sm" className="w-full">Generate Report</Button>
                  </div>
                  
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center space-x-3 mb-3">
                      <Users className="h-6 w-6 text-blue-600" />
                      <h4 className="font-medium">User Analytics</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      Detailed user behavior analysis, retention metrics, and engagement patterns.
                    </p>
                    <Button size="sm" className="w-full">Generate Report</Button>
                  </div>
                  
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center space-x-3 mb-3">
                      <Award className="h-6 w-6 text-purple-600" />
                      <h4 className="font-medium">Vendor Performance</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      Complete vendor performance metrics, ratings analysis, and success rates.
                    </p>
                    <Button size="sm" className="w-full">Generate Report</Button>
                  </div>
                  
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center space-x-3 mb-3">
                      <MapPin className="h-6 w-6 text-red-600" />
                      <h4 className="font-medium">Geographic Analysis</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      City-wise performance metrics, market penetration, and growth opportunities.
                    </p>
                    <Button size="sm" className="w-full">Generate Report</Button>
                  </div>
                  
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center space-x-3 mb-3">
                      <Brain className="h-6 w-6 text-indigo-600" />
                      <h4 className="font-medium">AI Insights Report</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      Machine learning insights, predictions, and automated recommendations.
                    </p>
                    <Button size="sm" className="w-full">Generate Report</Button>
                  </div>
                  
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center space-x-3 mb-3">
                      <Settings className="h-6 w-6 text-gray-600" />
                      <h4 className="font-medium">Custom Report</h4>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      Build your own custom report with specific metrics and date ranges.
                    </p>
                    <Button size="sm" className="w-full" variant="outline">Build Custom</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Reports</CardTitle>
                <CardDescription>Your recently generated analytics reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: 'Q4 2024 Revenue Analysis', date: '2024-01-15', type: 'Revenue', status: 'Ready' },
                    { name: 'Vendor Performance December', date: '2024-01-10', type: 'Performance', status: 'Ready' },
                    { name: 'User Growth Report', date: '2024-01-08', type: 'Users', status: 'Processing' },
                    { name: 'Geographic Expansion Study', date: '2024-01-05', type: 'Geographic', status: 'Ready' }
                  ].map((report, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{report.name}</p>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <span>{report.type}</span>
                          <span>•</span>
                          <span>{report.date}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge 
                          className={
                            report.status === 'Ready' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }
                        >
                          {report.status}
                        </Badge>
                        {report.status === 'Ready' && (
                          <Button size="sm" variant="outline">
                            <Download className="h-3 w-3 mr-1" />
                            Download
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdvancedAnalytics;