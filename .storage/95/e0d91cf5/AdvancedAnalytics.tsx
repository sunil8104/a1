import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Calendar, 
  Target, 
  Download, 
  Filter, 
  RefreshCw,
  Star,
  MessageCircle,
  Clock,
  Award,
  Zap,
  Brain,
  Globe,
  Smartphone,
  CreditCard,
  ShoppingCart,
  Heart,
  Camera,
  Music,
  ChefHat,
  Building,
  Palette,
  CheckCircle,
  FileText,
  MapPin
} from 'lucide-react';

const AdvancedAnalytics: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [dateRange, setDateRange] = useState('30d');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="p-8 text-center">
            <div className="animate-spin h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold mb-2">Loading Analytics...</h3>
            <p className="text-gray-600">Processing platform data and generating insights</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                <BarChart3 className="h-6 w-6 mr-2 text-blue-600" />
                Advanced Analytics Dashboard
              </h1>
              <p className="text-gray-600">Comprehensive business insights and performance metrics</p>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button>
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
            <TabsTrigger value="clients">Clients</TabsTrigger>
            <TabsTrigger value="operations">Operations</TabsTrigger>
            <TabsTrigger value="predictions">Predictions</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                      <p className="text-3xl font-bold text-green-600">{formatCurrency(12500000)}</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-sm text-green-600">+18.2% vs last period</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-full bg-green-100">
                      <DollarSign className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Bookings</p>
                      <p className="text-3xl font-bold text-blue-600">1,847</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-sm text-green-600">+12.8% vs last period</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-full bg-blue-100">
                      <Calendar className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Active Users</p>
                      <p className="text-3xl font-bold text-purple-600">15,420</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-sm text-green-600">+25.4% vs last period</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-full bg-purple-100">
                      <Users className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Conversion Rate</p>
                      <p className="text-3xl font-bold text-yellow-600">23.5%</p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                        <span className="text-sm text-green-600">+3.2% vs last period</span>
                      </div>
                    </div>
                    <div className="p-3 rounded-full bg-yellow-100">
                      <Target className="h-6 w-6 text-yellow-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Performance Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Platform Performance Summary</CardTitle>
                <CardDescription>Key insights and trends from the selected period</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <h3 className="font-semibold text-green-900">Strong Growth</h3>
                    <p className="text-sm text-green-700">Revenue up 18.2% compared to last period</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <h3 className="font-semibold text-blue-900">User Acquisition</h3>
                    <p className="text-sm text-blue-700">25.4% increase in active users</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                    <h3 className="font-semibold text-purple-900">High Conversion</h3>
                    <p className="text-sm text-purple-700">23.5% inquiry to booking conversion rate</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Analytics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-full bg-blue-100">
                      <BarChart3 className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Revenue Analytics</h3>
                      <p className="text-sm text-gray-600">Financial performance tracking</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-full bg-green-100">
                      <TrendingUp className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Performance Metrics</h3>
                      <p className="text-sm text-gray-600">Operational efficiency analysis</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-full bg-purple-100">
                      <Brain className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">AI Insights</h3>
                      <p className="text-sm text-gray-600">Machine learning predictions</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 rounded-full bg-orange-100">
                      <FileText className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Custom Reports</h3>
                      <p className="text-sm text-gray-600">Generate analytics reports</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Revenue Tab */}
          <TabsContent value="revenue" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
                    <p className="text-3xl font-bold text-green-600">{formatCurrency(1041667)}</p>
                    <Badge className="mt-2 bg-green-100 text-green-800">+18.2% Growth</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Average Order Value</p>
                    <p className="text-3xl font-bold text-blue-600">{formatCurrency(6768)}</p>
                    <Badge className="mt-2 bg-blue-100 text-blue-800">Premium</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Commission Earned</p>
                    <p className="text-3xl font-bold text-purple-600">{formatCurrency(1250000)}</p>
                    <Badge className="mt-2 bg-purple-100 text-purple-800">10% Rate</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Revenue by Category</CardTitle>
                <CardDescription>Breakdown of revenue across service categories</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { category: 'Venue', bookings: 456, revenue: 4500000, icon: Building },
                    { category: 'Photography', bookings: 523, revenue: 2100000, icon: Camera },
                    { category: 'Catering', bookings: 498, revenue: 3200000, icon: ChefHat },
                    { category: 'Decoration', bookings: 234, revenue: 1800000, icon: Palette },
                    { category: 'Music', bookings: 189, revenue: 950000, icon: Music },
                    { category: 'Makeup', bookings: 167, revenue: 750000, icon: Heart }
                  ].map((item) => {
                    const IconComponent = item.icon;
                    const percentage = (item.revenue / 12500000) * 100;
                    
                    return (
                      <div key={item.category} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <IconComponent className="h-5 w-5 text-gray-500" />
                          <div>
                            <p className="font-medium">{item.category}</p>
                            <p className="text-sm text-gray-600">{item.bookings} bookings</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">{formatCurrency(item.revenue)}</p>
                          <p className="text-sm text-gray-500">{percentage.toFixed(1)}%</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Total Users</p>
                    <p className="text-3xl font-bold text-blue-600">15,420</p>
                    <Badge className="mt-2 bg-blue-100 text-blue-800">+25.4% Growth</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">New Signups</p>
                    <p className="text-3xl font-bold text-green-600">2,313</p>
                    <Badge className="mt-2 bg-green-100 text-green-800">This month</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Active Clients</p>
                    <p className="text-3xl font-bold text-purple-600">11,565</p>
                    <Badge className="mt-2 bg-purple-100 text-purple-800">75% of users</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Active Vendors</p>
                    <p className="text-3xl font-bold text-yellow-600">3,855</p>
                    <Badge className="mt-2 bg-yellow-100 text-yellow-800">25% of users</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Vendors Tab */}
          <TabsContent value="vendors" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Total Vendors</p>
                    <p className="text-3xl font-bold text-blue-600">3,855</p>
                    <Badge className="mt-2 bg-blue-100 text-blue-800">Active</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Average Rating</p>
                    <p className="text-3xl font-bold text-yellow-600">4.7</p>
                    <Badge className="mt-2 bg-yellow-100 text-yellow-800">Platform average</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Response Rate</p>
                    <p className="text-3xl font-bold text-green-600">94%</p>
                    <Badge className="mt-2 bg-green-100 text-green-800">Excellent</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Avg Response Time</p>
                    <p className="text-3xl font-bold text-purple-600">2.3 hrs</p>
                    <Badge className="mt-2 bg-purple-100 text-purple-800">Fast</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Top Performing Vendors</CardTitle>
                <CardDescription>Highest rated and most booked vendors</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: 'Royal Palace Gardens', rating: 4.8, bookings: 45, revenue: 1250000 },
                    { name: 'Capture Moments Studio', rating: 4.9, bookings: 67, revenue: 890000 },
                    { name: 'Spice Garden Catering', rating: 4.7, bookings: 52, revenue: 1100000 },
                    { name: 'Elite Decorators', rating: 4.6, bookings: 38, revenue: 750000 },
                    { name: 'Melodic Beats', rating: 4.5, bookings: 29, revenue: 580000 }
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
                        <p className="font-semibold">{formatCurrency(vendor.revenue)}</p>
                        <Badge className="bg-green-100 text-green-800">Excellent</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Clients Tab */}
          <TabsContent value="clients" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Total Clients</p>
                    <p className="text-3xl font-bold text-purple-600">11,565</p>
                    <Badge className="mt-2 bg-purple-100 text-purple-800">Active</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Repeat Clients</p>
                    <p className="text-3xl font-bold text-green-600">34%</p>
                    <Badge className="mt-2 bg-green-100 text-green-800">High retention</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Avg Wedding Budget</p>
                    <p className="text-3xl font-bold text-blue-600">{formatCurrency(676800)}</p>
                    <Badge className="mt-2 bg-blue-100 text-blue-800">Premium</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Satisfaction Score</p>
                    <p className="text-3xl font-bold text-yellow-600">4.6</p>
                    <Badge className="mt-2 bg-yellow-100 text-yellow-800">Out of 5.0</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Operations Tab */}
          <TabsContent value="operations" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Booking Success Rate</p>
                    <p className="text-3xl font-bold text-green-600">87%</p>
                    <Badge className="mt-2 bg-green-100 text-green-800">High success</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Platform Uptime</p>
                    <p className="text-3xl font-bold text-blue-600">99.9%</p>
                    <Badge className="mt-2 bg-blue-100 text-blue-800">Excellent</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Mobile Usage</p>
                    <p className="text-3xl font-bold text-purple-600">68%</p>
                    <Badge className="mt-2 bg-purple-100 text-purple-800">Mobile-first</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Support Tickets</p>
                    <p className="text-3xl font-bold text-red-600">23</p>
                    <Badge className="mt-2 bg-red-100 text-red-800">Open tickets</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Predictions Tab */}
          <TabsContent value="predictions" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Predicted Revenue</p>
                    <p className="text-3xl font-bold text-green-600">{formatCurrency(15625000)}</p>
                    <Badge className="mt-2 bg-green-100 text-green-800">Next quarter</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Expected Bookings</p>
                    <p className="text-3xl font-bold text-blue-600">2,124</p>
                    <Badge className="mt-2 bg-blue-100 text-blue-800">Next quarter</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">User Growth</p>
                    <p className="text-3xl font-bold text-purple-600">28%</p>
                    <Badge className="mt-2 bg-purple-100 text-purple-800">Predicted growth</Badge>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-600">Market Expansion</p>
                    <p className="text-3xl font-bold text-yellow-600">3</p>
                    <Badge className="mt-2 bg-yellow-100 text-yellow-800">New cities</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-purple-600" />
                  AI-Powered Predictions
                </CardTitle>
                <CardDescription>Machine learning insights and forecasts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Zap className="h-4 w-4 text-yellow-500" />
                      Revenue Forecasting
                    </h4>
                    <div className="space-y-3">
                      <div className="p-3 bg-green-50 rounded-lg">
                        <p className="font-medium text-green-900">Q1 2024 Projection</p>
                        <p className="text-2xl font-bold text-green-600">{formatCurrency(15625000)}</p>
                        <p className="text-sm text-green-700">25% growth expected</p>
                      </div>
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="font-medium text-blue-900">Peak Season Impact</p>
                        <p className="text-sm text-blue-700">November-February expected to drive 40% of annual revenue</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Target className="h-4 w-4 text-blue-500" />
                      Market Trends
                    </h4>
                    <div className="space-y-3">
                      <div className="p-3 bg-purple-50 rounded-lg">
                        <p className="font-medium text-purple-900">Emerging Categories</p>
                        <p className="text-sm text-purple-700">Destination weddings showing 45% growth</p>
                      </div>
                      <div className="p-3 bg-orange-50 rounded-lg">
                        <p className="font-medium text-orange-900">Technology Adoption</p>
                        <p className="text-sm text-orange-700">AI recommendations increasing conversion by 23%</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdvancedAnalytics;