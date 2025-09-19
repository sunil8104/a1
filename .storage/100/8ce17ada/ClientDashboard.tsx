import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Progress } from '../components/ui/progress';
import AIVendorRecommendations from '../components/AIVendorRecommendations';
import { 
  Calendar, 
  MapPin, 
  Users, 
  DollarSign, 
  CheckCircle, 
  Clock, 
  Star, 
  Heart, 
  MessageCircle, 
  Phone, 
  Mail,
  Camera,
  Music,
  ChefHat,
  Building,
  Palette,
  Gift,
  Car,
  Flower,
  Crown,
  Bell,
  FileText,
  CreditCard,
  TrendingUp,
  AlertCircle,
  Plus,
  Edit,
  Eye,
  Download,
  Share2,
  Brain,
  Sparkles,
  Target,
  Zap
} from 'lucide-react';

interface ClientData {
  id: string;
  name: string;
  email: string;
  phone: string;
  weddingDate: string;
  venue: string;
  budget: number;
  guestCount: number;
  status: string;
  completionPercentage: number;
  partnerName: string;
}

interface BookingItem {
  id: string;
  vendorName: string;
  category: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  amount: number;
  date: string;
  rating?: number;
}

interface Task {
  id: string;
  title: string;
  category: string;
  dueDate: string;
  status: 'completed' | 'pending' | 'overdue';
  priority: 'high' | 'medium' | 'low';
}

const ClientDashboard: React.FC = () => {
  const { clientId } = useParams<{ clientId: string }>();
  const [activeTab, setActiveTab] = useState('overview');
  const [clientData, setClientData] = useState<ClientData | null>(null);
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setClientData({
        id: clientId || '1',
        name: 'Priya & Arjun',
        email: 'priya.arjun@email.com',
        phone: '+91 98765 43210',
        weddingDate: '2024-12-15',
        venue: 'Royal Palace Gardens, Mumbai',
        budget: 1500000,
        guestCount: 300,
        status: 'Planning',
        completionPercentage: 65,
        partnerName: 'Arjun Sharma'
      });

      setBookings([
        {
          id: '1',
          vendorName: 'Royal Palace Gardens',
          category: 'Venue',
          status: 'confirmed',
          amount: 500000,
          date: '2024-01-15',
          rating: 4.9
        },
        {
          id: '2',
          vendorName: 'Capture Moments Studio',
          category: 'Photography',
          status: 'confirmed',
          amount: 120000,
          date: '2024-01-20',
          rating: 4.8
        },
        {
          id: '3',
          vendorName: 'Spice Garden Catering',
          category: 'Catering',
          status: 'pending',
          amount: 450000,
          date: '2024-02-01'
        },
        {
          id: '4',
          vendorName: 'Elite Decorators',
          category: 'Decoration',
          status: 'pending',
          amount: 200000,
          date: '2024-02-05'
        }
      ]);

      setTasks([
        {
          id: '1',
          title: 'Finalize catering menu',
          category: 'Catering',
          dueDate: '2024-02-10',
          status: 'pending',
          priority: 'high'
        },
        {
          id: '2',
          title: 'Book makeup artist',
          category: 'Beauty',
          dueDate: '2024-02-15',
          status: 'pending',
          priority: 'medium'
        },
        {
          id: '3',
          title: 'Send invitations',
          category: 'Invitations',
          dueDate: '2024-02-20',
          status: 'pending',
          priority: 'high'
        }
      ]);

      setIsLoading(false);
    }, 1000);
  }, [clientId]);

  const getCategoryIcon = (category: string) => {
    const icons = {
      'Venue': Building,
      'Photography': Camera,
      'Catering': ChefHat,
      'Decoration': Palette,
      'Music': Music,
      'Beauty': Crown,
      'Transport': Car,
      'Flowers': Flower,
      'Invitations': FileText,
      'Gifts': Gift
    };
    return icons[category as keyof typeof icons] || Building;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const calculateDaysUntilWedding = (weddingDate: string) => {
    const today = new Date();
    const wedding = new Date(weddingDate);
    const diffTime = wedding.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  if (isLoading || !clientData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="p-8 text-center">
            <div className="animate-spin h-12 w-12 border-4 border-pink-600 border-t-transparent rounded-full mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold mb-2">Loading Dashboard...</h3>
            <p className="text-gray-600">Preparing your wedding planning details</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const daysUntilWedding = calculateDaysUntilWedding(clientData.weddingDate);
  const totalSpent = bookings.reduce((sum, booking) => sum + booking.amount, 0);
  const remainingBudget = clientData.budget - totalSpent;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">{clientData.name}</h1>
              <div className="flex items-center space-x-6 text-pink-100">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>{new Date(clientData.weddingDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>{clientData.venue}</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-2" />
                  <span>{clientData.guestCount} guests</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold mb-2">{daysUntilWedding}</div>
              <div className="text-pink-100">days to go</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="vendors" className="flex items-center gap-2">
              <Brain className="h-4 w-4" />
              AI Vendors
            </TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
            <TabsTrigger value="budget">Budget</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Progress Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Wedding Planning Progress
                  <Badge className="bg-pink-100 text-pink-800">
                    {clientData.completionPercentage}% Complete
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Progress value={clientData.completionPercentage} className="mb-4" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="font-semibold text-green-900">2 Confirmed</p>
                    <p className="text-sm text-green-700">Vendors booked</p>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <Clock className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                    <p className="font-semibold text-yellow-900">2 Pending</p>
                    <p className="text-sm text-yellow-700">Awaiting confirmation</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <TrendingUp className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <p className="font-semibold text-blue-900">3 Tasks</p>
                    <p className="text-sm text-blue-700">Due this week</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Budget</p>
                      <p className="text-2xl font-bold text-green-600">{formatCurrency(clientData.budget)}</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Amount Spent</p>
                      <p className="text-2xl font-bold text-blue-600">{formatCurrency(totalSpent)}</p>
                    </div>
                    <CreditCard className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Remaining</p>
                      <p className="text-2xl font-bold text-purple-600">{formatCurrency(remainingBudget)}</p>
                    </div>
                    <Bell className="h-8 w-8 text-purple-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Days Left</p>
                      <p className="text-2xl font-bold text-red-600">{daysUntilWedding}</p>
                    </div>
                    <Calendar className="h-8 w-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-3 bg-green-50 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <div className="flex-1">
                      <p className="font-medium">Venue booking confirmed</p>
                      <p className="text-sm text-gray-600">Royal Palace Gardens - 2 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-3 bg-blue-50 rounded-lg">
                    <Camera className="h-5 w-5 text-blue-600" />
                    <div className="flex-1">
                      <p className="font-medium">Photography package selected</p>
                      <p className="text-sm text-gray-600">Capture Moments Studio - 3 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-3 bg-yellow-50 rounded-lg">
                    <Clock className="h-5 w-5 text-yellow-600" />
                    <div className="flex-1">
                      <p className="font-medium">Catering proposal received</p>
                      <p className="text-sm text-gray-600">Spice Garden Catering - 1 week ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Vendors Tab */}
          <TabsContent value="vendors" className="space-y-6">
            <AIVendorRecommendations 
              clientId={clientData.id}
              weddingDate={clientData.weddingDate}
              budget={clientData.budget}
              location="Mumbai"
            />
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Your Bookings</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Booking
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {bookings.map((booking) => {
                const IconComponent = getCategoryIcon(booking.category);
                return (
                  <Card key={booking.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-gray-100 rounded-lg">
                            <IconComponent className="h-5 w-5 text-gray-600" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{booking.vendorName}</CardTitle>
                            <CardDescription>{booking.category}</CardDescription>
                          </div>
                        </div>
                        <Badge className={getStatusColor(booking.status)}>
                          {booking.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Amount:</span>
                          <span className="font-semibold">{formatCurrency(booking.amount)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Booked on:</span>
                          <span>{new Date(booking.date).toLocaleDateString()}</span>
                        </div>
                        {booking.rating && (
                          <div className="flex items-center justify-between">
                            <span className="text-gray-600">Rating:</span>
                            <div className="flex items-center">
                              <Star className="h-4 w-4 text-yellow-500 fill-current mr-1" />
                              <span>{booking.rating}</span>
                            </div>
                          </div>
                        )}
                        <div className="flex space-x-2 pt-2">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </Button>
                          <Button size="sm" variant="outline">
                            <MessageCircle className="h-4 w-4 mr-2" />
                            Contact
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Tasks Tab */}
          <TabsContent value="tasks" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Wedding Tasks</h2>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Task
              </Button>
            </div>

            <div className="space-y-4">
              {tasks.map((task) => (
                <Card key={task.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-3">
                          <div className={`w-4 h-4 rounded-full ${
                            task.status === 'completed' ? 'bg-green-500' : 
                            task.status === 'overdue' ? 'bg-red-500' : 'bg-yellow-500'
                          }`}></div>
                          <div>
                            <h3 className="font-medium">{task.title}</h3>
                            <p className="text-sm text-gray-600">{task.category}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge className={getPriorityColor(task.priority)}>
                          {task.priority}
                        </Badge>
                        <span className="text-sm text-gray-600">
                          Due: {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Budget Tab */}
          <TabsContent value="budget" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Budget Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-green-600 mb-2">
                      {formatCurrency(clientData.budget)}
                    </div>
                    <p className="text-gray-600">Total Wedding Budget</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600 mb-2">
                        {formatCurrency(totalSpent)}
                      </div>
                      <p className="text-blue-800">Amount Spent</p>
                      <p className="text-sm text-blue-600">
                        {((totalSpent / clientData.budget) * 100).toFixed(1)}% of budget
                      </p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600 mb-2">
                        {formatCurrency(remainingBudget)}
                      </div>
                      <p className="text-green-800">Remaining</p>
                      <p className="text-sm text-green-600">
                        {((remainingBudget / clientData.budget) * 100).toFixed(1)}% available
                      </p>
                    </div>
                  </div>

                  <Progress value={(totalSpent / clientData.budget) * 100} className="h-3" />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Timeline Tab */}
          <TabsContent value="timeline" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Wedding Timeline</CardTitle>
                <CardDescription>Track your progress towards the big day</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {[
                    { phase: 'Planning Phase', status: 'completed', date: '6 months ago' },
                    { phase: 'Vendor Selection', status: 'in-progress', date: 'Current' },
                    { phase: 'Final Preparations', status: 'upcoming', date: '2 months before' },
                    { phase: 'Wedding Day', status: 'upcoming', date: clientData.weddingDate }
                  ].map((phase, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className={`w-4 h-4 rounded-full ${
                        phase.status === 'completed' ? 'bg-green-500' :
                        phase.status === 'in-progress' ? 'bg-blue-500' : 'bg-gray-300'
                      }`}></div>
                      <div className="flex-1">
                        <h3 className="font-medium">{phase.phase}</h3>
                        <p className="text-sm text-gray-600">{phase.date}</p>
                      </div>
                      <Badge className={
                        phase.status === 'completed' ? 'bg-green-100 text-green-800' :
                        phase.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }>
                        {phase.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ClientDashboard;