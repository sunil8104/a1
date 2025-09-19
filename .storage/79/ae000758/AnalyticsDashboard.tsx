import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  AreaChart, 
  Area, 
  ScatterChart, 
  Scatter,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  DollarSign, 
  Calendar, 
  Star, 
  Target, 
  Activity, 
  BarChart3, 
  PieChart as PieChartIcon, 
  LineChart as LineChartIcon,
  Download,
  Filter,
  RefreshCw,
  Eye,
  ArrowUp,
  ArrowDown,
  Minus,
  Brain,
  Zap,
  Award,
  Clock,
  MapPin,
  Heart,
  MessageCircle,
  CheckCircle,
  AlertTriangle,
  Info,
  Settings,
  Share2,
  Bookmark,
  Search
} from 'lucide-react';

interface AnalyticsData {
  platformMetrics: {
    totalUsers: number;
    activeBookings: number;
    totalRevenue: number;
    conversionRate: number;
    growthRate: number;
  };
  revenueData: Array<{
    month: string;
    revenue: number;
    bookings: number;
    commission: number;
  }>;
  vendorPerformance: Array<{
    name: string;
    bookings: number;
    revenue: number;
    rating: number;
    responseTime: number;
  }>;
  categoryBreakdown: Array<{
    category: string;
    value: number;
    color: string;
  }>;
  userGrowth: Array<{
    month: string;
    clients: number;
    vendors: number;
    total: number;
  }>;
  bookingTrends: Array<{
    date: string;
    bookings: number;
    revenue: number;
    avgValue: number;
  }>;
  geographicData: Array<{
    city: string;
    bookings: number;
    revenue: number;
    vendors: number;
  }>;
  predictiveData: Array<{
    month: string;
    predicted: number;
    actual: number;
    confidence: number;
  }>;
}

interface AnalyticsDashboardProps {
  userType: 'admin' | 'vendor' | 'client';
  userId?: string;
}

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ userType, userId }) => {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedDateRange, setSelectedDateRange] = useState('30d');
  const [activeTab, setActiveTab] = useState('overview');
  const [refreshing, setRefreshing] = useState(false);

  // Mock data generator
  const generateMockData = (): AnalyticsData => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad'];
    const categories = [
      { category: 'Venues', color: '#8884d8' },
      { category: 'Photography', color: '#82ca9d' },
      { category: 'Catering', color: '#ffc658' },
      { category: 'Makeup', color: '#ff7300' },
      { category: 'Music', color: '#00ff88' },
      { category: 'Decoration', color: '#ff0088' }
    ];

    return {
      platformMetrics: {
        totalUsers: 15420,
        activeBookings: 1247,
        totalRevenue: 12500000,
        conversionRate: 68.5,
        growthRate: 23.4
      },
      revenueData: months.map(month => ({
        month,
        revenue: Math.floor(Math.random() * 2000000) + 800000,
        bookings: Math.floor(Math.random() * 200) + 100,
        commission: Math.floor(Math.random() * 200000) + 80000
      })),
      vendorPerformance: Array.from({ length: 10 }, (_, i) => ({
        name: `Vendor ${i + 1}`,
        bookings: Math.floor(Math.random() * 50) + 10,
        revenue: Math.floor(Math.random() * 500000) + 100000,
        rating: Math.round((Math.random() * 1.5 + 3.5) * 10) / 10,
        responseTime: Math.floor(Math.random() * 8) + 1
      })),
      categoryBreakdown: categories.map(cat => ({
        ...cat,
        value: Math.floor(Math.random() * 30) + 10
      })),
      userGrowth: months.map(month => {
        const clients = Math.floor(Math.random() * 500) + 200;
        const vendors = Math.floor(Math.random() * 100) + 50;
        return {
          month,
          clients,
          vendors,
          total: clients + vendors
        };
      }),
      bookingTrends: Array.from({ length: 30 }, (_, i) => ({
        date: `Day ${i + 1}`,
        bookings: Math.floor(Math.random() * 50) + 20,
        revenue: Math.floor(Math.random() * 200000) + 50000,
        avgValue: Math.floor(Math.random() * 10000) + 5000
      })),
      geographicData: cities.map(city => ({
        city,
        bookings: Math.floor(Math.random() * 200) + 50,
        revenue: Math.floor(Math.random() * 1000000) + 200000,
        vendors: Math.floor(Math.random() * 50) + 10
      })),
      predictiveData: months.slice(0, 6).map(month => ({
        month,
        predicted: Math.floor(Math.random() * 2000000) + 1000000,
        actual: Math.floor(Math.random() * 1800000) + 900000,
        confidence: Math.floor(Math.random() * 20) + 80
      }))
    };
  };

  useEffect(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setAnalyticsData(generateMockData());
      setLoading(false);
    }, 1500);
  }, [selectedDateRange]);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setAnalyticsData(generateMockData());
      setRefreshing(false);
    }, 1000);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const getGrowthIcon = (rate: number) => {
    if (rate > 0) return <ArrowUp className="h-4 w-4 text-green-600" />;
    if (rate < 0) return <ArrowDown className="h-4 w-4 text-red-600" />;
    return <Minus className="h-4 w-4 text-gray-600" />;
  };

  const getGrowthColor = (rate: number) => {
    if (rate > 0) return 'text-green-600';
    if (rate < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  if (loading || !analyticsData) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center mb-8">
          <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full mr-3"></div>
          <div>
            <h3 className="text-lg font-semibold">Loading Analytics...</h3>
            <p className="text-gray-600">Analyzing platform data and generating insights</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-6">
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <BarChart3 className="h-8 w-8 mr-3 text-blue-600" />
            Advanced Analytics Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Comprehensive insights and business intelligence for {userType === 'admin' ? 'platform management' : userType === 'vendor' ? 'vendor performance' : 'wedding planning'}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <select
            value={selectedDateRange}
            onChange={(e) => setSelectedDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <Button variant="outline" onClick={handleRefresh} disabled={refreshing}>
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-3xl font-bold text-gray-900">
                  {formatCurrency(analyticsData.platformMetrics.totalRevenue)}
                </p>
                <div className="flex items-center mt-1">
                  {getGrowthIcon(analyticsData.platformMetrics.growthRate)}
                  <span className={`text-sm ml-1 ${getGrowthColor(analyticsData.platformMetrics.growthRate)}`}>
                    {analyticsData.platformMetrics.growthRate}% vs last period
                  </span>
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
                <p className="text-sm font-medium text-gray-600">Active Bookings</p>
                <p className="text-3xl font-bold text-gray-900">
                  {formatNumber(analyticsData.platformMetrics.activeBookings)}
                </p>
                <div className="flex items-center mt-1">
                  <ArrowUp className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-green-600 ml-1">12% increase</span>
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
                <p className="text-sm font-medium text-gray-600">Total Users</p>
                <p className="text-3xl font-bold text-gray-900">
                  {formatNumber(analyticsData.platformMetrics.totalUsers)}
                </p>
                <div className="flex items-center mt-1">
                  <ArrowUp className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-green-600 ml-1">8% growth</span>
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
                <p className="text-3xl font-bold text-gray-900">
                  {analyticsData.platformMetrics.conversionRate}%
                </p>
                <div className="flex items-center mt-1">
                  <ArrowUp className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-green-600 ml-1">5% improvement</span>
                </div>
              </div>
              <div className="p-3 bg-orange-100 rounded-full">
                <Target className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Analytics Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="vendors">Vendors</TabsTrigger>
          <TabsTrigger value="geographic">Geographic</TabsTrigger>
          <TabsTrigger value="predictive">Predictive</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <LineChartIcon className="h-5 w-5 mr-2 text-blue-600" />
                  Revenue Trends
                </CardTitle>
                <CardDescription>Monthly revenue and booking performance</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={analyticsData.revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value, name) => [
                      name === 'revenue' ? formatCurrency(value as number) : value,
                      name === 'revenue' ? 'Revenue' : 'Bookings'
                    ]} />
                    <Legend />
                    <Line type="monotone" dataKey="revenue" stroke="#8884d8" strokeWidth={2} />
                    <Line type="monotone" dataKey="bookings" stroke="#82ca9d" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Category Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PieChartIcon className="h-5 w-5 mr-2 text-green-600" />
                  Service Categories
                </CardTitle>
                <CardDescription>Booking distribution by service type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={analyticsData.categoryBreakdown}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ category, value }) => `${category}: ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {analyticsData.categoryBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* User Growth */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-purple-600" />
                User Growth Analytics
              </CardTitle>
              <CardDescription>Client and vendor registration trends</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={analyticsData.userGrowth}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="clients" stackId="1" stroke="#8884d8" fill="#8884d8" />
                  <Area type="monotone" dataKey="vendors" stackId="1" stroke="#82ca9d" fill="#82ca9d" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Revenue Tab */}
        <TabsContent value="revenue" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
                  <p className="text-3xl font-bold text-green-600">₹1.2M</p>
                  <Badge className="mt-2 bg-green-100 text-green-800">+15% MoM</Badge>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-600">Commission Earned</p>
                  <p className="text-3xl font-bold text-blue-600">₹180K</p>
                  <Badge className="mt-2 bg-blue-100 text-blue-800">15% Rate</Badge>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-600">Avg Booking Value</p>
                  <p className="text-3xl font-bold text-purple-600">₹85K</p>
                  <Badge className="mt-2 bg-purple-100 text-purple-800">+8% Growth</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Revenue & Commission Analysis</CardTitle>
              <CardDescription>Detailed breakdown of revenue streams and commission tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={analyticsData.revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(value as number)} />
                  <Legend />
                  <Bar dataKey="revenue" fill="#8884d8" />
                  <Bar dataKey="commission" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">New Clients</p>
                    <p className="text-2xl font-bold text-gray-900">2,847</p>
                    <p className="text-sm text-green-600">+12% this month</p>
                  </div>
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">New Vendors</p>
                    <p className="text-2xl font-bold text-gray-900">156</p>
                    <p className="text-sm text-green-600">+8% this month</p>
                  </div>
                  <Award className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Active Users</p>
                    <p className="text-2xl font-bold text-gray-900">8,924</p>
                    <p className="text-sm text-blue-600">Daily active</p>
                  </div>
                  <Activity className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Retention Rate</p>
                    <p className="text-2xl font-bold text-gray-900">78%</p>
                    <p className="text-sm text-green-600">30-day retention</p>
                  </div>
                  <Heart className="h-8 w-8 text-red-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>User Engagement Trends</CardTitle>
              <CardDescription>Daily active users and engagement metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={analyticsData.bookingTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="bookings" stroke="#8884d8" strokeWidth={2} />
                  <Line type="monotone" dataKey="avgValue" stroke="#82ca9d" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Vendors Tab */}
        <TabsContent value="vendors" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-600">Top Performers</p>
                  <p className="text-3xl font-bold text-gold-600">24</p>
                  <Badge className="mt-2 bg-yellow-100 text-yellow-800">5-star rated</Badge>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-600">Avg Response Time</p>
                  <p className="text-3xl font-bold text-green-600">2.4h</p>
                  <Badge className="mt-2 bg-green-100 text-green-800">Excellent</Badge>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-600">Success Rate</p>
                  <p className="text-3xl font-bold text-blue-600">94%</p>
                  <Badge className="mt-2 bg-blue-100 text-blue-800">High Quality</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Vendor Performance Leaderboard</CardTitle>
              <CardDescription>Top performing vendors by bookings and revenue</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.vendorPerformance.slice(0, 5).map((vendor, index) => (
                  <div key={vendor.name} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-full">
                        <span className="text-sm font-bold text-blue-600">#{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{vendor.name}</p>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <span>{vendor.rating}</span>
                          <Clock className="h-3 w-3 ml-2" />
                          <span>{vendor.responseTime}h response</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatCurrency(vendor.revenue)}</p>
                      <p className="text-sm text-gray-600">{vendor.bookings} bookings</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Geographic Tab */}
        <TabsContent value="geographic" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-red-600" />
                Geographic Performance
              </CardTitle>
              <CardDescription>City-wise booking and revenue analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={analyticsData.geographicData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="city" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="bookings" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-4">
                  {analyticsData.geographicData.slice(0, 5).map((city, index) => (
                    <div key={city.city} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{city.city}</p>
                        <p className="text-sm text-gray-600">{city.vendors} vendors</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{formatCurrency(city.revenue)}</p>
                        <p className="text-sm text-gray-600">{city.bookings} bookings</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Predictive Tab */}
        <TabsContent value="predictive" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-600">Predicted Growth</p>
                  <p className="text-3xl font-bold text-blue-600">+28%</p>
                  <Badge className="mt-2 bg-blue-100 text-blue-800">Next Quarter</Badge>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-600">AI Confidence</p>
                  <p className="text-3xl font-bold text-green-600">87%</p>
                  <Badge className="mt-2 bg-green-100 text-green-800">High Accuracy</Badge>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-600">Forecast Revenue</p>
                  <p className="text-3xl font-bold text-purple-600">₹2.1M</p>
                  <Badge className="mt-2 bg-purple-100 text-purple-800">Next Month</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Brain className="h-5 w-5 mr-2 text-purple-600" />
                AI-Powered Predictions
              </CardTitle>
              <CardDescription>Machine learning forecasts and trend analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={analyticsData.predictiveData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(value as number)} />
                  <Legend />
                  <Line type="monotone" dataKey="actual" stroke="#8884d8" strokeWidth={2} />
                  <Line type="monotone" dataKey="predicted" stroke="#82ca9d" strokeWidth={2} strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="h-5 w-5 mr-2 text-yellow-600" />
                AI Insights & Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg">
                  <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-900">Peak Season Approaching</p>
                    <p className="text-sm text-blue-700">Wedding season is expected to increase bookings by 45% in the next 2 months. Consider increasing vendor capacity.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-green-900">High Conversion Rate</p>
                    <p className="text-sm text-green-700">Your platform's conversion rate is 23% above industry average. Photography and venue categories are performing exceptionally well.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-yellow-50 rounded-lg">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-yellow-900">Vendor Response Time</p>
                    <p className="text-sm text-yellow-700">Some vendors have slower response times. Consider implementing automated reminders to improve client satisfaction.</p>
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

export default AnalyticsDashboard;