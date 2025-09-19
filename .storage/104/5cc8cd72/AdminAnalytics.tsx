import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Calendar, 
  Download, 
  Filter, 
  RefreshCw,
  Star,
  MapPin,
  Clock,
  Award,
  Brain,
  Sparkles,
  Target,
  Zap,
  Eye,
  MessageCircle,
  Phone,
  Building,
  Camera,
  ChefHat,
  Music,
  Palette,
  Heart,
  AlertCircle,
  CheckCircle,
  XCircle,
  Activity,
  PieChart,
  LineChart,
  TrendingDown
} from 'lucide-react';

interface AnalyticsData {
  revenue: {
    total: number;
    growth: number;
    monthly: number[];
    categories: { name: string; value: number; percentage: number }[];
  };
  bookings: {
    total: number;
    growth: number;
    confirmed: number;
    pending: number;
    cancelled: number;
    conversionRate: number;
  };
  users: {
    total: number;
    growth: number;
    clients: number;
    vendors: number;
    activeUsers: number;
    newSignups: number;
  };
  vendors: {
    total: number;
    verified: number;
    topRated: number;
    averageRating: number;
    responseRate: number;
    averageResponseTime: string;
  };
  platform: {
    uptime: number;
    mobileUsage: number;
    supportTickets: number;
    successRate: number;
  };
  predictions: {
    nextQuarterRevenue: number;
    expectedBookings: number;
    userGrowth: number;
    marketExpansion: number;
  };
}

const AdminAnalytics: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [dateRange, setDateRange] = useState('30d');

  // Mock analytics data
  const generateAnalyticsData = (): AnalyticsData => {
    return {
      revenue: {
        total: 12500000,
        growth: 18.2,
        monthly: [850000, 920000, 1100000, 1250000, 1180000, 1320000],
        categories: [
          { name: 'Venue Bookings', value: 4500000, percentage: 36 },
          { name: 'Photography', value: 2800000, percentage: 22.4 },
          { name: 'Catering', value: 2200000, percentage: 17.6 },
          { name: 'Decoration', value: 1800000, percentage: 14.4 },
          { name: 'Music & Entertainment', value: 1200000, percentage: 9.6 }
        ]
      },
      bookings: {
        total: 1847,
        growth: 12.8,
        confirmed: 1456,
        pending: 312,
        cancelled: 79,
        conversionRate: 23.5
      },
      users: {
        total: 15420,
        growth: 25.4,
        clients: 11565,
        vendors: 3855,
        activeUsers: 12340,
        newSignups: 2313
      },
      vendors: {
        total: 3855,
        verified: 3467,
        topRated: 1234,
        averageRating: 4.7,
        responseRate: 94,
        averageResponseTime: '2.3 hrs'
      },
      platform: {
        uptime: 99.9,
        mobileUsage: 68,
        supportTickets: 23,
        successRate: 87
      },
      predictions: {
        nextQuarterRevenue: 15625000,
        expectedBookings: 2124,
        userGrowth: 28,
        marketExpansion: 3
      }
    };
  };

  useEffect(() => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setAnalyticsData(generateAnalyticsData());
      setIsLoading(false);
    }, 1000);
  }, [dateRange]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    if (num >= 100000) {
      return `${(num / 100000).toFixed(1)}L`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  if (isLoading || !analyticsData) {
    return (
      <div className="space-y-6">
        <Card>
          <CardContent className="p-8 text-center">
            <div className="animate-spin h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold mb-2">Loading Analytics...</h3>
            <p className="text-gray-600">Fetching comprehensive platform insights</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            Advanced Analytics Dashboard
            <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <Sparkles className="h-3 w-3 mr-1" />
              Admin View
            </Badge>
          </h1>
          <p className="text-gray-600 mt-1">Comprehensive business insights and performance metrics</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 3 months</option>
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

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-3xl font-bold text-green-600">{formatCurrency(analyticsData.revenue.total)}</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">+{analyticsData.revenue.growth}% vs last period</span>
                </div>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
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
                <p className="text-3xl font-bold text-blue-600">{analyticsData.bookings.total}</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">+{analyticsData.bookings.growth}% increase</span>
                </div>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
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
                <p className="text-3xl font-bold text-purple-600">{formatNumber(analyticsData.users.total)}</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">+{analyticsData.users.growth}% growth</span>
                </div>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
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
                <p className="text-3xl font-bold text-orange-600">{analyticsData.bookings.conversionRate}%</p>
                <div className="flex items-center mt-1">
                  <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                  <span className="text-sm text-green-600">+3.2% improvement</span>
                </div>
              </div>
              <div className="p-3 bg-orange-100 rounded-full">
                <Target className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="vendors">Vendors</TabsTrigger>
          <TabsTrigger value="bookings">Bookings</TabsTrigger>
          <TabsTrigger value="platform">Platform</TabsTrigger>
          <TabsTrigger value="predictions">Predictions</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Revenue Breakdown</CardTitle>
                <CardDescription>Revenue distribution by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analyticsData.revenue.categories.map((category, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{category.name}</span>
                        <span className="text-sm text-gray-600">{formatCurrency(category.value)}</span>
                      </div>
                      <Progress value={category.percentage} className="h-2" />
                      <div className="text-right">
                        <span className="text-xs text-gray-500">{category.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Platform Health</CardTitle>
                <CardDescription>Key operational metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-green-600">{analyticsData.platform.uptime}%</p>
                    <p className="text-sm text-green-700">Uptime</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <Activity className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-blue-600">{analyticsData.platform.successRate}%</p>
                    <p className="text-sm text-blue-700">Success Rate</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-purple-600">{analyticsData.platform.mobileUsage}%</p>
                    <p className="text-sm text-purple-700">Mobile Usage</p>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <AlertCircle className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-orange-600">{analyticsData.platform.supportTickets}</p>
                    <p className="text-sm text-orange-700">Open Tickets</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Revenue Tab */}
        <TabsContent value="revenue" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">{formatCurrency(analyticsData.revenue.total)}</p>
                <p className="text-sm text-gray-600">Total Revenue</p>
                <Badge className="mt-2 bg-green-100 text-green-800">+{analyticsData.revenue.growth}% Growth</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{formatCurrency(analyticsData.revenue.monthly[5])}</p>
                <p className="text-sm text-gray-600">This Month</p>
                <Badge className="mt-2 bg-blue-100 text-blue-800">Current</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Target className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-600">{formatCurrency(analyticsData.predictions.nextQuarterRevenue)}</p>
                <p className="text-sm text-gray-600">Projected Next Quarter</p>
                <Badge className="mt-2 bg-purple-100 text-purple-800">Forecast</Badge>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Revenue by Category</CardTitle>
              <CardDescription>Detailed breakdown of revenue sources</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.revenue.categories.map((category, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${
                        index === 0 ? 'bg-blue-100' :
                        index === 1 ? 'bg-green-100' :
                        index === 2 ? 'bg-purple-100' :
                        index === 3 ? 'bg-orange-100' : 'bg-gray-100'
                      }`}>
                        {index === 0 && <Building className="h-5 w-5 text-blue-600" />}
                        {index === 1 && <Camera className="h-5 w-5 text-green-600" />}
                        {index === 2 && <ChefHat className="h-5 w-5 text-purple-600" />}
                        {index === 3 && <Palette className="h-5 w-5 text-orange-600" />}
                        {index === 4 && <Music className="h-5 w-5 text-gray-600" />}
                      </div>
                      <div>
                        <p className="font-medium">{category.name}</p>
                        <p className="text-sm text-gray-600">{category.percentage}% of total revenue</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">{formatCurrency(category.value)}</p>
                      <Badge className="bg-gray-100 text-gray-800">{category.percentage}%</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{formatNumber(analyticsData.users.total)}</p>
                <p className="text-sm text-gray-600">Total Users</p>
                <Badge className="mt-2 bg-blue-100 text-blue-800">+{analyticsData.users.growth}% Growth</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Heart className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">{formatNumber(analyticsData.users.newSignups)}</p>
                <p className="text-sm text-gray-600">New Signups</p>
                <Badge className="mt-2 bg-green-100 text-green-800">This month</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-600">{formatNumber(analyticsData.users.clients)}</p>
                <p className="text-sm text-gray-600">Active Clients</p>
                <Badge className="mt-2 bg-purple-100 text-purple-800">75% of users</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Building className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-yellow-600">{formatNumber(analyticsData.users.vendors)}</p>
                <p className="text-sm text-gray-600">Active Vendors</p>
                <Badge className="mt-2 bg-yellow-100 text-yellow-800">25% of users</Badge>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Vendors Tab */}
        <TabsContent value="vendors" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <Building className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{analyticsData.vendors.total}</p>
                <p className="text-sm text-gray-600">Total Vendors</p>
                <Badge className="mt-2 bg-blue-100 text-blue-800">Active</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Star className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-yellow-600">{analyticsData.vendors.averageRating}</p>
                <p className="text-sm text-gray-600">Average Rating</p>
                <Badge className="mt-2 bg-yellow-100 text-yellow-800">Platform average</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <MessageCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">{analyticsData.vendors.responseRate}%</p>
                <p className="text-sm text-gray-600">Response Rate</p>
                <Badge className="mt-2 bg-green-100 text-green-800">Excellent</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-600">{analyticsData.vendors.averageResponseTime}</p>
                <p className="text-sm text-gray-600">Avg Response Time</p>
                <Badge className="mt-2 bg-purple-100 text-purple-800">Fast</Badge>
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
                  { name: 'Royal Palace Gardens', rating: 4.8, bookings: 45, revenue: 1250000, category: 'Venue' },
                  { name: 'Capture Moments Studio', rating: 4.9, bookings: 67, revenue: 890000, category: 'Photography' },
                  { name: 'Spice Garden Catering', rating: 4.7, bookings: 52, revenue: 1100000, category: 'Catering' },
                  { name: 'Elite Decorators', rating: 4.6, bookings: 38, revenue: 750000, category: 'Decoration' },
                  { name: 'Melodic Beats', rating: 4.5, bookings: 29, revenue: 580000, category: 'Music' }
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
                          <span>•</span>
                          <span>{vendor.category}</span>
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

        {/* Bookings Tab */}
        <TabsContent value="bookings" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{analyticsData.bookings.total}</p>
                <p className="text-sm text-gray-600">Total Bookings</p>
                <Badge className="mt-2 bg-blue-100 text-blue-800">+{analyticsData.bookings.growth}% Growth</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">{analyticsData.bookings.confirmed}</p>
                <p className="text-sm text-gray-600">Confirmed</p>
                <Badge className="mt-2 bg-green-100 text-green-800">78.8%</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-yellow-600">{analyticsData.bookings.pending}</p>
                <p className="text-sm text-gray-600">Pending</p>
                <Badge className="mt-2 bg-yellow-100 text-yellow-800">16.9%</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <XCircle className="h-8 w-8 text-red-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-red-600">{analyticsData.bookings.cancelled}</p>
                <p className="text-sm text-gray-600">Cancelled</p>
                <Badge className="mt-2 bg-red-100 text-red-800">4.3%</Badge>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Platform Tab */}
        <TabsContent value="platform" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <Activity className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">{analyticsData.platform.successRate}%</p>
                <p className="text-sm text-gray-600">Booking Success Rate</p>
                <Badge className="mt-2 bg-green-100 text-green-800">High success</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{analyticsData.platform.uptime}%</p>
                <p className="text-sm text-gray-600">Platform Uptime</p>
                <Badge className="mt-2 bg-blue-100 text-blue-800">Excellent</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-600">{analyticsData.platform.mobileUsage}%</p>
                <p className="text-sm text-gray-600">Mobile Usage</p>
                <Badge className="mt-2 bg-purple-100 text-purple-800">Mobile-first</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <AlertCircle className="h-8 w-8 text-red-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-red-600">{analyticsData.platform.supportTickets}</p>
                <p className="text-sm text-gray-600">Support Tickets</p>
                <Badge className="mt-2 bg-red-100 text-red-800">Open tickets</Badge>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Predictions Tab */}
        <TabsContent value="predictions" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">{formatCurrency(analyticsData.predictions.nextQuarterRevenue)}</p>
                <p className="text-sm text-gray-600">Predicted Revenue</p>
                <Badge className="mt-2 bg-green-100 text-green-800">Next quarter</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{analyticsData.predictions.expectedBookings}</p>
                <p className="text-sm text-gray-600">Expected Bookings</p>
                <Badge className="mt-2 bg-blue-100 text-blue-800">Next quarter</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-600">{analyticsData.predictions.userGrowth}%</p>
                <p className="text-sm text-gray-600">User Growth</p>
                <Badge className="mt-2 bg-purple-100 text-purple-800">Predicted growth</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <MapPin className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-yellow-600">{analyticsData.predictions.marketExpansion}</p>
                <p className="text-sm text-gray-600">Market Expansion</p>
                <Badge className="mt-2 bg-yellow-100 text-yellow-800">New cities</Badge>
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
                      <p className="text-2xl font-bold text-green-600">{formatCurrency(analyticsData.predictions.nextQuarterRevenue)}</p>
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
  );
};

export default AdminAnalytics;