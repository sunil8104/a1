import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  Users, 
  UserCheck, 
  TrendingUp, 
  DollarSign, 
  AlertTriangle,
  Calendar,
  FileText,
  Settings,
  BarChart3,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  Clock,
  Star,
  MapPin,
  Phone,
  Mail,
  Shield,
  Activity,
  Wallet,
  CreditCard,
  Building,
  Camera,
  Music,
  ChefHat,
  Sparkles,
  Car,
  Flower,
  Palette,
  Heart,
  Bell
} from 'lucide-react';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Vendor Manager' | 'Client Support' | 'Finance Officer';
  lastLogin: string;
}

interface Client {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  registrationDate: string;
  documentStatus: 'Pending' | 'Verified' | 'Rejected';
  weddingDate?: string;
  budget?: number;
  eventsSelected: string[];
}

interface Vendor {
  id: string;
  name: string;
  category: string;
  location: string;
  reliabilityScore: number;
  onTimeDelivery: number;
  serviceQuality: number;
  status: 'Active' | 'Pending' | 'Suspended';
  totalBookings: number;
  revenue: number;
}

interface Transaction {
  id: string;
  date: string;
  client: string;
  vendor: string;
  amount: number;
  commission: number;
  status: 'Completed' | 'Pending' | 'Failed';
  type: 'Booking' | 'Refund' | 'Payout';
}

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedTimeFrame, setSelectedTimeFrame] = useState('7d');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<AdminUser['role']>('Super Admin');

  // Mock data
  const mockClients: Client[] = [
    {
      id: 'CL001',
      fullName: 'Priya Sharma',
      email: 'priya@example.com',
      mobile: '+91 98765 43210',
      registrationDate: '2024-01-15',
      documentStatus: 'Verified',
      weddingDate: '2024-06-15',
      budget: 500000,
      eventsSelected: ['Marriage', 'Reception', 'Haldi']
    },
    {
      id: 'CL002',
      fullName: 'Anjali Patel',
      email: 'anjali@example.com',
      mobile: '+91 87654 32109',
      registrationDate: '2024-01-20',
      documentStatus: 'Pending',
      weddingDate: '2024-07-20',
      budget: 750000,
      eventsSelected: ['Marriage', 'Engagement', 'Mehendi']
    }
  ];

  const mockVendors: Vendor[] = [
    {
      id: 'VD001',
      name: 'Royal Palace Gardens',
      category: 'Venue',
      location: 'Mumbai, Maharashtra',
      reliabilityScore: 95,
      onTimeDelivery: 98,
      serviceQuality: 4.8,
      status: 'Active',
      totalBookings: 45,
      revenue: 2250000
    },
    {
      id: 'VD002',
      name: 'Capture Moments Studio',
      category: 'Photography',
      location: 'Delhi, NCR',
      reliabilityScore: 92,
      onTimeDelivery: 95,
      serviceQuality: 4.9,
      status: 'Active',
      totalBookings: 78,
      revenue: 1560000
    }
  ];

  const mockTransactions: Transaction[] = [
    {
      id: 'TXN001',
      date: '2024-01-25',
      client: 'Priya Sharma',
      vendor: 'Royal Palace Gardens',
      amount: 250000,
      commission: 25000,
      status: 'Completed',
      type: 'Booking'
    },
    {
      id: 'TXN002',
      date: '2024-01-24',
      client: 'Anjali Patel',
      vendor: 'Capture Moments Studio',
      amount: 85000,
      commission: 8500,
      status: 'Pending',
      type: 'Booking'
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Verified':
      case 'Active':
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Rejected':
      case 'Suspended':
      case 'Failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'venue': return Building;
      case 'photography': return Camera;
      case 'catering': return ChefHat;
      case 'makeup': return Sparkles;
      case 'music': return Music;
      case 'decoration': return Palette;
      case 'vehicle': return Car;
      case 'florist': return Flower;
      default: return Users;
    }
  };

  // Role-based access control
  const hasPermission = (permission: string) => {
    const rolePermissions = {
      'Super Admin': ['create', 'read', 'update', 'delete', 'configure'],
      'Vendor Manager': ['read_all', 'update_vendors', 'manage_vendor_alerts'],
      'Client Support': ['read_clients', 'update_client_status', 'view_wedding_plans'],
      'Finance Officer': ['read_financials', 'manage_payouts']
    };
    return rolePermissions[selectedRole]?.includes(permission) || false;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">UTSAVA Admin</h1>
                <p className="text-sm text-gray-500">Wedding Platform Management</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <select 
              value={selectedRole} 
              onChange={(e) => setSelectedRole(e.target.value as AdminUser['role'])}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option value="Super Admin">Super Admin</option>
              <option value="Vendor Manager">Vendor Manager</option>
              <option value="Client Support">Client Support</option>
              <option value="Finance Officer">Finance Officer</option>
            </select>
            
            <Button variant="outline" size="sm">
              <Bell className="h-4 w-4 mr-2" />
              Alerts
            </Button>
            
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center">
                <span className="text-white text-sm font-medium">A</span>
              </div>
              <span className="text-sm font-medium">Admin User</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="clients">Clients</TabsTrigger>
            <TabsTrigger value="vendors">Vendors</TabsTrigger>
            <TabsTrigger value="weddings">Weddings</TabsTrigger>
            <TabsTrigger value="financials">Financials</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Executive Overview */}
          <TabsContent value="overview" className="space-y-6">
            {/* Time Frame Selector */}
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-900">Executive Overview</h2>
              <div className="flex items-center space-x-2">
                {['24h', '7d', '30d'].map((timeFrame) => (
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

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">New Registrations</p>
                      <p className="text-3xl font-bold text-gray-900">247</p>
                      <p className="text-sm text-green-600">+12% from last week</p>
                    </div>
                    <UserCheck className="h-12 w-12 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Document Queue</p>
                      <p className="text-3xl font-bold text-gray-900">23</p>
                      <p className="text-sm text-orange-600">Pending verification</p>
                    </div>
                    <FileText className="h-12 w-12 text-orange-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Platform Revenue</p>
                      <p className="text-3xl font-bold text-gray-900">₹45.2L</p>
                      <p className="text-sm text-green-600">+18% this month</p>
                    </div>
                    <DollarSign className="h-12 w-12 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Reliability Score</p>
                      <p className="text-3xl font-bold text-gray-900">94.2%</p>
                      <p className="text-sm text-blue-600">Platform average</p>
                    </div>
                    <TrendingUp className="h-12 w-12 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Critical Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  Critical Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="h-2 w-2 bg-red-500 rounded-full"></div>
                      <div>
                        <p className="font-medium text-red-800">Vendor Performance Alert</p>
                        <p className="text-sm text-red-600">3 vendors below 80% reliability threshold</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">Review</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
                      <div>
                        <p className="font-medium text-yellow-800">Payment Processing</p>
                        <p className="text-sm text-yellow-600">15 transactions pending for over 24 hours</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">Review</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Client Management */}
          <TabsContent value="clients" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-900">Client Management</h2>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search clients..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Client Database</CardTitle>
                <CardDescription>Manage client registrations and wedding planning progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-4">Client ID</th>
                        <th className="text-left p-4">Name</th>
                        <th className="text-left p-4">Email</th>
                        <th className="text-left p-4">Mobile</th>
                        <th className="text-left p-4">Registration</th>
                        <th className="text-left p-4">Document Status</th>
                        <th className="text-left p-4">Wedding Date</th>
                        <th className="text-left p-4">Budget</th>
                        <th className="text-left p-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockClients.map((client) => (
                        <tr key={client.id} className="border-b hover:bg-gray-50">
                          <td className="p-4 font-medium">{client.id}</td>
                          <td className="p-4">{client.fullName}</td>
                          <td className="p-4">{client.email}</td>
                          <td className="p-4">{client.mobile}</td>
                          <td className="p-4">{client.registrationDate}</td>
                          <td className="p-4">
                            <Badge className={getStatusColor(client.documentStatus)}>
                              {client.documentStatus}
                            </Badge>
                          </td>
                          <td className="p-4">{client.weddingDate || 'Not set'}</td>
                          <td className="p-4">{client.budget ? formatCurrency(client.budget) : 'Not set'}</td>
                          <td className="p-4">
                            <div className="flex items-center space-x-2">
                              <Button size="sm" variant="outline">
                                <Eye className="h-4 w-4" />
                              </Button>
                              {hasPermission('update_client_status') && (
                                <Button size="sm" variant="outline">
                                  <Edit className="h-4 w-4" />
                                </Button>
                              )}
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

          {/* Vendor Management */}
          <TabsContent value="vendors" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-900">Vendor Management</h2>
              <div className="flex items-center space-x-4">
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Vendor Performance Hub</CardTitle>
                <CardDescription>Monitor vendor KPIs and manage vendor relationships</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-4">Vendor ID</th>
                        <th className="text-left p-4">Name</th>
                        <th className="text-left p-4">Category</th>
                        <th className="text-left p-4">Location</th>
                        <th className="text-left p-4">Reliability</th>
                        <th className="text-left p-4">On-Time Delivery</th>
                        <th className="text-left p-4">Service Quality</th>
                        <th className="text-left p-4">Status</th>
                        <th className="text-left p-4">Revenue</th>
                        <th className="text-left p-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockVendors.map((vendor) => {
                        const CategoryIcon = getCategoryIcon(vendor.category);
                        return (
                          <tr key={vendor.id} className="border-b hover:bg-gray-50">
                            <td className="p-4 font-medium">{vendor.id}</td>
                            <td className="p-4">
                              <div className="flex items-center space-x-2">
                                <CategoryIcon className="h-4 w-4 text-gray-500" />
                                <span>{vendor.name}</span>
                              </div>
                            </td>
                            <td className="p-4">{vendor.category}</td>
                            <td className="p-4">{vendor.location}</td>
                            <td className="p-4">
                              <div className="flex items-center space-x-2">
                                <div className="w-16 bg-gray-200 rounded-full h-2">
                                  <div 
                                    className="bg-green-600 h-2 rounded-full" 
                                    style={{ width: `${vendor.reliabilityScore}%` }}
                                  ></div>
                                </div>
                                <span className="text-sm font-medium">{vendor.reliabilityScore}%</span>
                              </div>
                            </td>
                            <td className="p-4">{vendor.onTimeDelivery}%</td>
                            <td className="p-4">
                              <div className="flex items-center space-x-1">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                <span>{vendor.serviceQuality}</span>
                              </div>
                            </td>
                            <td className="p-4">
                              <Badge className={getStatusColor(vendor.status)}>
                                {vendor.status}
                              </Badge>
                            </td>
                            <td className="p-4">{formatCurrency(vendor.revenue)}</td>
                            <td className="p-4">
                              <div className="flex items-center space-x-2">
                                <Button size="sm" variant="outline">
                                  <Eye className="h-4 w-4" />
                                </Button>
                                {hasPermission('update_vendors') && (
                                  <Button size="sm" variant="outline">
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                )}
                              </div>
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

          {/* Wedding Management */}
          <TabsContent value="weddings" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-900">Wedding & Event Management</h2>
              <Button>
                <Calendar className="h-4 w-4 mr-2" />
                View Calendar
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Weddings</CardTitle>
                  <CardDescription>Events scheduled in the next 30 days</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockClients.filter(c => c.weddingDate).map((client) => (
                      <div key={client.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">{client.fullName}</p>
                          <p className="text-sm text-gray-600">{client.weddingDate}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            {client.eventsSelected.map((event, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {event}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{client.budget ? formatCurrency(client.budget) : 'N/A'}</p>
                          <p className="text-sm text-gray-600">Budget</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Event Statistics</CardTitle>
                  <CardDescription>Popular event types and trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { event: 'Marriage', count: 45, percentage: 85 },
                      { event: 'Reception', count: 38, percentage: 72 },
                      { event: 'Haldi', count: 32, percentage: 60 },
                      { event: 'Mehendi', count: 28, percentage: 53 },
                      { event: 'Engagement', count: 25, percentage: 47 }
                    ].map((item) => (
                      <div key={item.event} className="flex items-center justify-between">
                        <span className="font-medium">{item.event}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${item.percentage}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600 w-8">{item.count}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Financials */}
          <TabsContent value="financials" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-900">Financials & Payments</h2>
              <div className="flex items-center space-x-4">
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                      <p className="text-2xl font-bold text-gray-900">₹45.2L</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Commission Earned</p>
                      <p className="text-2xl font-bold text-gray-900">₹4.52L</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Pending Payouts</p>
                      <p className="text-2xl font-bold text-gray-900">₹2.1L</p>
                    </div>
                    <Wallet className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Transaction Ledger</CardTitle>
                <CardDescription>All platform transactions and payouts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-4">Transaction ID</th>
                        <th className="text-left p-4">Date</th>
                        <th className="text-left p-4">Client</th>
                        <th className="text-left p-4">Vendor</th>
                        <th className="text-left p-4">Amount</th>
                        <th className="text-left p-4">Commission</th>
                        <th className="text-left p-4">Type</th>
                        <th className="text-left p-4">Status</th>
                        <th className="text-left p-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockTransactions.map((transaction) => (
                        <tr key={transaction.id} className="border-b hover:bg-gray-50">
                          <td className="p-4 font-medium">{transaction.id}</td>
                          <td className="p-4">{transaction.date}</td>
                          <td className="p-4">{transaction.client}</td>
                          <td className="p-4">{transaction.vendor}</td>
                          <td className="p-4">{formatCurrency(transaction.amount)}</td>
                          <td className="p-4">{formatCurrency(transaction.commission)}</td>
                          <td className="p-4">
                            <Badge variant="outline">{transaction.type}</Badge>
                          </td>
                          <td className="p-4">
                            <Badge className={getStatusColor(transaction.status)}>
                              {transaction.status}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports & Analytics */}
          <TabsContent value="reports" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-900">Reporting & Analytics</h2>
              <Button>
                <BarChart3 className="h-4 w-4 mr-2" />
                Generate Report
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Vendor Performance Reports</CardTitle>
                  <CardDescription>Generate detailed vendor analytics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <Button variant="outline" className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      PDF
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Excel
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      CSV
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Client Analytics</CardTitle>
                  <CardDescription>Demographics and behavior insights</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <Button variant="outline" className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      PDF
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Excel
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      CSV
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* System Configuration */}
          <TabsContent value="settings" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-900">System Configuration</h2>
              <Button>
                <Settings className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Admin Roles & Permissions</CardTitle>
                  <CardDescription>Manage admin user access levels</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { role: 'Super Admin', users: 2, permissions: 'Full Access' },
                      { role: 'Vendor Manager', users: 3, permissions: 'Vendor Management' },
                      { role: 'Client Support', users: 5, permissions: 'Client Support' },
                      { role: 'Finance Officer', users: 2, permissions: 'Financial Operations' }
                    ].map((roleInfo) => (
                      <div key={roleInfo.role} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">{roleInfo.role}</p>
                          <p className="text-sm text-gray-600">{roleInfo.permissions}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{roleInfo.users} users</p>
                          <Button size="sm" variant="outline">Edit</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Platform Configuration</CardTitle>
                  <CardDescription>Manage system settings and options</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Service Categories</p>
                        <p className="text-sm text-gray-600">Manage vendor categories</p>
                      </div>
                      <Button size="sm" variant="outline">Configure</Button>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Location Management</p>
                        <p className="text-sm text-gray-600">Cities and states</p>
                      </div>
                      <Button size="sm" variant="outline">Configure</Button>
                    </div>
                    
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Policies & Terms</p>
                        <p className="text-sm text-gray-600">Legal documents</p>
                      </div>
                      <Button size="sm" variant="outline">Edit</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;