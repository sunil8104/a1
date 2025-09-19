import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { 
  BarChart3, 
  Users, 
  Calendar, 
  DollarSign, 
  Star, 
  TrendingUp, 
  MessageCircle, 
  Bell, 
  Settings,
  Camera,
  MapPin,
  Phone,
  Mail,
  Globe,
  Edit,
  Plus,
  Eye,
  Download,
  Upload,
  CheckCircle,
  Clock,
  AlertCircle,
  Package,
  CreditCard,
  FileText,
  Image as ImageIcon,
  Trash2
} from 'lucide-react';

interface VendorProfile {
  id: string;
  name: string;
  category: string;
  location: string;
  rating: number;
  totalReviews: number;
  joinDate: string;
  verified: boolean;
  description: string;
  services: string[];
  priceRange: { min: number; max: number };
  contact: {
    phone: string;
    email: string;
    website: string;
  };
}

interface Booking {
  id: string;
  clientName: string;
  eventType: string;
  eventDate: string;
  amount: number;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  paymentStatus: 'paid' | 'pending' | 'partial';
}

interface Review {
  id: string;
  clientName: string;
  rating: number;
  comment: string;
  date: string;
  eventType: string;
}

const VendorDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedTimeFrame, setSelectedTimeFrame] = useState('30d');

  // Mock vendor profile
  const vendorProfile: VendorProfile = {
    id: 'VD001',
    name: 'Royal Palace Gardens',
    category: 'Venue',
    location: 'Mumbai, Maharashtra',
    rating: 4.8,
    totalReviews: 156,
    joinDate: '2023-06-15',
    verified: true,
    description: 'Luxury wedding venue with beautiful gardens and modern amenities. Perfect for grand celebrations.',
    services: ['Wedding Ceremonies', 'Receptions', 'Engagement Parties', 'Corporate Events'],
    priceRange: { min: 150000, max: 500000 },
    contact: {
      phone: '+91 98765 43210',
      email: 'info@royalpalacegardens.com',
      website: 'www.royalpalacegardens.com'
    }
  };

  // Mock bookings data
  const bookings: Booking[] = [
    {
      id: 'BK001',
      clientName: 'Priya Sharma',
      eventType: 'Wedding Reception',
      eventDate: '2024-03-15',
      amount: 250000,
      status: 'confirmed',
      paymentStatus: 'partial'
    },
    {
      id: 'BK002',
      clientName: 'Anjali Patel',
      eventType: 'Engagement Party',
      eventDate: '2024-02-28',
      amount: 150000,
      status: 'pending',
      paymentStatus: 'pending'
    },
    {
      id: 'BK003',
      clientName: 'Rahul Gupta',
      eventType: 'Wedding Ceremony',
      eventDate: '2024-01-20',
      amount: 350000,
      status: 'completed',
      paymentStatus: 'paid'
    }
  ];

  // Mock reviews
  const reviews: Review[] = [
    {
      id: 'RV001',
      clientName: 'Priya Sharma',
      rating: 5,
      comment: 'Absolutely stunning venue! The staff was incredibly helpful and the gardens were perfect for our photos.',
      date: '2024-01-22',
      eventType: 'Wedding Reception'
    },
    {
      id: 'RV002',
      clientName: 'Meera Singh',
      rating: 4,
      comment: 'Beautiful location with great amenities. Food quality was excellent. Highly recommended!',
      date: '2024-01-18',
      eventType: 'Wedding Ceremony'
    }
  ];

  // Mock analytics data
  const analytics = {
    totalRevenue: 1250000,
    monthlyRevenue: 450000,
    totalBookings: 45,
    monthlyBookings: 8,
    averageRating: 4.8,
    profileViews: 2340,
    inquiries: 67,
    conversionRate: 23.5
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
      case 'completed':
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'partial':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
      case 'completed':
      case 'paid':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'cancelled':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? 'text-yellow-400 fill-yellow-400'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Vendor Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="h-12 w-12">
                <AvatarFallback className="bg-blue-600 text-white">
                  {vendorProfile.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-2xl font-bold text-gray-900">{vendorProfile.name}</h1>
                  {vendorProfile.verified && (
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                  )}
                </div>
                <p className="text-gray-600">{vendorProfile.category} • {vendorProfile.location}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
                <Badge className="ml-2 bg-red-500">3</Badge>
              </Button>
              <Button variant="outline" size="sm">
                <MessageCircle className="h-4 w-4 mr-2" />
                Messages
                <Badge className="ml-2 bg-blue-500">5</Badge>
              </Button>
              <Button size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
                      <p className="text-3xl font-bold text-gray-900">{formatCurrency(analytics.monthlyRevenue)}</p>
                      <p className="text-sm text-green-600">+18% from last month</p>
                    </div>
                    <DollarSign className="h-12 w-12 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Bookings</p>
                      <p className="text-3xl font-bold text-gray-900">{analytics.totalBookings}</p>
                      <p className="text-sm text-blue-600">{analytics.monthlyBookings} this month</p>
                    </div>
                    <Calendar className="h-12 w-12 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Average Rating</p>
                      <div className="flex items-center space-x-2">
                        <p className="text-3xl font-bold text-gray-900">{analytics.averageRating}</p>
                        <div className="flex">{renderStars(analytics.averageRating)}</div>
                      </div>
                      <p className="text-sm text-gray-600">{vendorProfile.totalReviews} reviews</p>
                    </div>
                    <Star className="h-12 w-12 text-yellow-500" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Profile Views</p>
                      <p className="text-3xl font-bold text-gray-900">{analytics.profileViews}</p>
                      <p className="text-sm text-purple-600">+{analytics.inquiries} inquiries</p>
                    </div>
                    <Eye className="h-12 w-12 text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Bookings</CardTitle>
                  <CardDescription>Latest booking requests and confirmations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {bookings.slice(0, 3).map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          {getStatusIcon(booking.status)}
                          <div>
                            <p className="font-medium text-gray-900">{booking.clientName}</p>
                            <p className="text-sm text-gray-600">{booking.eventType}</p>
                            <p className="text-xs text-gray-500">{booking.eventDate}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{formatCurrency(booking.amount)}</p>
                          <Badge className={getStatusColor(booking.status)}>
                            {booking.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Bookings
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Reviews</CardTitle>
                  <CardDescription>What clients are saying about your service</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {reviews.slice(0, 2).map((review) => (
                      <div key={review.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium text-gray-900">{review.clientName}</p>
                          <div className="flex">{renderStars(review.rating)}</div>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{review.comment}</p>
                        <p className="text-xs text-gray-500">{review.eventType} • {review.date}</p>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Reviews
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Booking Management</h2>
              <div className="flex items-center space-x-2">
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Booking
                </Button>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>All Bookings</CardTitle>
                <CardDescription>Manage your event bookings and client requests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-4">Booking ID</th>
                        <th className="text-left p-4">Client</th>
                        <th className="text-left p-4">Event Type</th>
                        <th className="text-left p-4">Event Date</th>
                        <th className="text-left p-4">Amount</th>
                        <th className="text-left p-4">Status</th>
                        <th className="text-left p-4">Payment</th>
                        <th className="text-left p-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((booking) => (
                        <tr key={booking.id} className="border-b hover:bg-gray-50">
                          <td className="p-4 font-medium">{booking.id}</td>
                          <td className="p-4">{booking.clientName}</td>
                          <td className="p-4">{booking.eventType}</td>
                          <td className="p-4">{booking.eventDate}</td>
                          <td className="p-4">{formatCurrency(booking.amount)}</td>
                          <td className="p-4">
                            <Badge className={getStatusColor(booking.status)}>
                              {booking.status}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <Badge className={getStatusColor(booking.paymentStatus)}>
                              {booking.paymentStatus}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <Button size="sm" variant="outline">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <MessageCircle className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Profile Management</h2>
              <Button>
                <Edit className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Basic Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Business Name
                        </label>
                        <Input value={vendorProfile.name} readOnly />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Category
                        </label>
                        <Input value={vendorProfile.category} readOnly />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                      </label>
                      <textarea 
                        className="w-full p-3 border border-gray-300 rounded-md"
                        rows={4}
                        value={vendorProfile.description}
                        readOnly
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Services Offered
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {vendorProfile.services.map((service, index) => (
                          <Badge key={index} variant="outline">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Phone Number
                        </label>
                        <div className="flex items-center space-x-2">
                          <Phone className="h-4 w-4 text-gray-400" />
                          <Input value={vendorProfile.contact.phone} readOnly />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Email Address
                        </label>
                        <div className="flex items-center space-x-2">
                          <Mail className="h-4 w-4 text-gray-400" />
                          <Input value={vendorProfile.contact.email} readOnly />
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Website
                      </label>
                      <div className="flex items-center space-x-2">
                        <Globe className="h-4 w-4 text-gray-400" />
                        <Input value={vendorProfile.contact.website} readOnly />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Profile Photo</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Camera className="h-12 w-12 text-gray-400" />
                    </div>
                    <Button variant="outline" className="w-full">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Photo
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Gallery</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                          <ImageIcon className="h-8 w-8 text-gray-400" />
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Photos
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Reviews & Ratings</h2>
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">{analytics.averageRating}</p>
                  <div className="flex justify-center">{renderStars(analytics.averageRating)}</div>
                  <p className="text-sm text-gray-600">{vendorProfile.totalReviews} reviews</p>
                </div>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>All Reviews</CardTitle>
                <CardDescription>Client feedback and ratings for your services</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-10 w-10">
                            <AvatarFallback>{review.clientName.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-gray-900">{review.clientName}</p>
                            <p className="text-sm text-gray-600">{review.eventType}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex">{renderStars(review.rating)}</div>
                          <p className="text-sm text-gray-500">{review.date}</p>
                        </div>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Business Analytics</h2>
              <div className="flex items-center space-x-2">
                {['7d', '30d', '90d'].map((timeFrame) => (
                  <Button
                    key={timeFrame}
                    variant={selectedTimeFrame === timeFrame ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedTimeFrame(timeFrame)}
                  >
                    {timeFrame}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Conversion Rate</p>
                      <p className="text-3xl font-bold text-gray-900">{analytics.conversionRate}%</p>
                      <p className="text-sm text-green-600">+2.1% from last period</p>
                    </div>
                    <TrendingUp className="h-12 w-12 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Profile Views</p>
                      <p className="text-3xl font-bold text-gray-900">{analytics.profileViews}</p>
                      <p className="text-sm text-blue-600">+156 this week</p>
                    </div>
                    <Eye className="h-12 w-12 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Inquiries</p>
                      <p className="text-3xl font-bold text-gray-900">{analytics.inquiries}</p>
                      <p className="text-sm text-purple-600">12 this week</p>
                    </div>
                    <MessageCircle className="h-12 w-12 text-purple-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Response Rate</p>
                      <p className="text-3xl font-bold text-gray-900">94%</p>
                      <p className="text-sm text-green-600">Excellent</p>
                    </div>
                    <CheckCircle className="h-12 w-12 text-green-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Track your business performance over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Analytics charts will be displayed here</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Payments & Earnings</h2>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Download Statement
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Earnings</p>
                      <p className="text-3xl font-bold text-gray-900">{formatCurrency(analytics.totalRevenue)}</p>
                      <p className="text-sm text-green-600">All time</p>
                    </div>
                    <DollarSign className="h-12 w-12 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Pending Payments</p>
                      <p className="text-3xl font-bold text-gray-900">{formatCurrency(125000)}</p>
                      <p className="text-sm text-orange-600">3 transactions</p>
                    </div>
                    <Clock className="h-12 w-12 text-orange-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Next Payout</p>
                      <p className="text-3xl font-bold text-gray-900">{formatCurrency(85000)}</p>
                      <p className="text-sm text-blue-600">In 2 days</p>
                    </div>
                    <CreditCard className="h-12 w-12 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
                <CardDescription>Track all your earnings and payouts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-4">Date</th>
                        <th className="text-left p-4">Client</th>
                        <th className="text-left p-4">Event</th>
                        <th className="text-left p-4">Amount</th>
                        <th className="text-left p-4">Commission</th>
                        <th className="text-left p-4">Net Earnings</th>
                        <th className="text-left p-4">Status</th>
                        <th className="text-left p-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((booking) => {
                        const commission = booking.amount * 0.1; // 10% commission
                        const netEarnings = booking.amount - commission;
                        
                        return (
                          <tr key={booking.id} className="border-b hover:bg-gray-50">
                            <td className="p-4">{booking.eventDate}</td>
                            <td className="p-4">{booking.clientName}</td>
                            <td className="p-4">{booking.eventType}</td>
                            <td className="p-4">{formatCurrency(booking.amount)}</td>
                            <td className="p-4 text-red-600">-{formatCurrency(commission)}</td>
                            <td className="p-4 font-medium">{formatCurrency(netEarnings)}</td>
                            <td className="p-4">
                              <Badge className={getStatusColor(booking.paymentStatus)}>
                                {booking.paymentStatus}
                              </Badge>
                            </td>
                            <td className="p-4">
                              <Button size="sm" variant="outline">
                                <FileText className="h-4 w-4" />
                              </Button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default VendorDashboard;