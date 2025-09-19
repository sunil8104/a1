import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  BarChart3, 
  Users, 
  Calendar, 
  DollarSign, 
  AlertTriangle, 
  TrendingUp, 
  FileText, 
  Settings, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit, 
  Trash2, 
  CheckCircle, 
  XCircle, 
  Clock, 
  MapPin, 
  Star, 
  Phone, 
  Mail, 
  Shield, 
  UserCheck, 
  Building, 
  Camera, 
  Music, 
  ChefHat, 
  Palette, 
  Car, 
  Flower, 
  Cake, 
  Sparkles,
  RefreshCw,
  Bell,
  Home,
  LogOut
} from 'lucide-react';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Vendor Manager' | 'Client Support' | 'Finance Officer';
  avatar?: string;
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
  joinDate: string;
  totalBookings: number;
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
  const [currentUser, setCurrentUser] = useState<AdminUser>({
    id: 'admin1',
    name: 'Admin User',
    email: 'admin@utsava.com',
    role: 'Super Admin'
  });

  // Mock data
  const [stats, setStats] = useState({
    newRegistrations24h: 12,
    newRegistrations7d: 89,
    newRegistrations30d: 342,
    documentQueue: 23,
    platformReliability: 94.2,
    monthlyRevenue: 2450000,
    yearlyRevenue: 18750000,
    activeClients: 1250,
    activeVendors: 450,
    pendingBookings: 67
  });

  const [clients, setClients] = useState<Client[]>([
    {
      id: 'CL001',
      fullName: 'Priya Sharma',
      email: 'priya@example.com',
      mobile: '+91 98765 43210',
      registrationDate: '2024-01-15',
      documentStatus: 'Verified',
      weddingDate: '2024-03-20',
      budget: 500000,
      eventsSelected: ['Marriage', 'Reception', 'Haldi']
    },
    {
      id: 'CL002',
      fullName: 'Rahul Gupta',
      email: 'rahul@example.com',
      mobile: '+91 87654 32109',
      registrationDate: '2024-01-18',
      documentStatus: 'Pending',
      weddingDate: '2024-04-15',
      budget: 750000,
      eventsSelected: ['Marriage', 'Engagement', 'Mehendi']
    }
  ]);

  const [vendors, setVendors] = useState<Vendor[]>([
    {
      id: 'VD001',
      name: 'Royal Palace Gardens',
      category: 'Venue',
      location: 'Mumbai, Maharashtra',
      reliabilityScore: 94.5,
      onTimeDelivery: 96.2,
      serviceQuality: 4.8,
      status: 'Active',
      joinDate: '2023-06-15',
      totalBookings: 145
    },
    {
      id: 'VD002',
      name: 'Capture Moments Studio',
      category: 'Photography',
      location: 'Delhi, NCR',
      reliabilityScore: 92.1,
      onTimeDelivery: 94.8,
      serviceQuality: 4.7,
      status: 'Active',
      joinDate: '2023-08-22',
      totalBookings: 98
    }
  ]);

  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 'TXN001',
      date: '2024-01-20',
      client: 'Priya Sharma',
      vendor: 'Royal Palace Gardens',
      amount: 250000,
      commission: 25000,
      status: 'Completed',
      type: 'Booking'
    },
    {
      id: 'TXN002',
      date: '2024-01-19',
      client: 'Rahul Gupta',
      vendor: 'Capture Moments Studio',
      amount: 85000,
      commission: 8500,
      status: 'Pending',
      type: 'Booking'
    }
  ]);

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
        return 'bg-green-500';
      case 'Pending':
        return 'bg-yellow-500';
      case 'Rejected':
      case 'Suspended':
      case 'Failed':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const hasPermission = (permission: string) => {
    const rolePermissions = {
      'Super Admin': ['create', 'read', 'update', 'delete', 'configure'],
      'Vendor Manager': ['read_all', 'update_vendors', 'manage_vendor_alerts'],
      'Client Support': ['read_clients', 'update_client_status', 'view_wedding_plans'],
      'Finance Officer': ['read_financials', 'manage_payouts']
    };
    return rolePermissions[currentUser.role]?.includes(permission) || false;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Shield className="h-8 w-8 text-blue-600" />
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">UTSAVA Admin</h1>
                  <p className="text-sm text-gray-600">Wedding Platform Management</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
                <Badge className="absolute -top-1 -right-1 h-4 w-4 rounded-full p-0 flex items-center justify-center text-xs bg-red-500">
                  3
                </Badge>
              </Button>
              
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{currentUser.name}</p>
                  <p className="text-xs text-gray-600">{currentUser.role}</p>
                </div>
                <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {currentUser.name.charAt(0)}
                  </span>
                </div>
              </div>
              
              <Button variant="ghost" size="icon">
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-7 mb-6">
            <TabsTrigger value="overview">Executive Overview</TabsTrigger>
            <TabsTrigger value="clients">Client Management</TabsTrigger>
            <TabsTrigger value="vendors">Vendor Management</TabsTrigger>
            <TabsTrigger value="weddings">Wedding Management</TabsTrigger>
            <TabsTrigger value="financials">Financials</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="settings">System Config</TabsTrigger>
          </TabsList>

          {/* Executive Overview */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* New Registrations */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">New Registrations</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.newRegistrations24h}</div>
                  <p className="text-xs text-muted-foreground">
                    +{stats.newRegistrations7d} this week
                  </p>
                  <div className="mt-2 space-y-1">
                    <div className="text-xs">7d: {stats.newRegistrations7d}</div>
                    <div className="text-xs">30d: {stats.newRegistrations30d}</div>
                  </div>
                </CardContent>
              </Card>

              {/* Document Queue */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Document Queue</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">{stats.documentQueue}</div>
                  <p className="text-xs text-muted-foreground">Pending verification</p>
                  <Button size="sm" className="mt-2" onClick={() => setActiveTab('clients')}>
                    Review Queue
                  </Button>
                </CardContent>
              </Card>

              {/* Platform Reliability */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Platform Reliability</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{stats.platformReliability}%</div>
                  <p className="text-xs text-muted-foreground">Vendor average score</p>
                  <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full" 
                      style={{ width: `${stats.platformReliability}%` }}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Revenue */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Platform Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(stats.monthlyRevenue)}</div>
                  <p className="text-xs text-muted-foreground">This month</p>
                  <div className="mt-1 text-xs">YTD: {formatCurrency(stats.yearlyRevenue)}</div>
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
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="h-2 w-2 bg-red-500 rounded-full"></div>
                      <div>
                        <p className="font-medium text-red-800">High vendor complaint rate</p>
                        <p className="text-sm text-red-600">Vendor ID: VD045 - 5 complaints this week</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">Investigate</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
                      <div>
                        <p className="font-medium text-yellow-800">Payment processing delay</p>
                        <p className="text-sm text-yellow-600">23 transactions pending for >24h</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">Review</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Active Users</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Clients</span>
                      <span className="font-bold">{stats.activeClients}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Vendors</span>
                      <span className="font-bold">{stats.activeVendors}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Pending Bookings</span>
                      <span className="font-bold text-orange-600">{stats.pendingBookings}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top Performing Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Photography</span>
                      <span className="font-bold">4.8★</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Venues</span>
                      <span className="font-bold">4.7★</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Catering</span>
                      <span className="font-bold">4.6★</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                      <span>New vendor approved: Studio XYZ</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                      <span>Client document verified</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-purple-500 rounded-full"></div>
                      <span>Payment processed: ₹2,50,000</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Client Management */}
          <TabsContent value="clients" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Client Management</h2>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search clients..." className="pl-10 w-64" />
                </div>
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

            <Card>
              <CardHeader>
                <CardTitle>Client Database</CardTitle>
                <CardDescription>Manage client registrations and wedding plans</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Client ID</th>
                        <th className="text-left p-2">Full Name</th>
                        <th className="text-left p-2">Email</th>
                        <th className="text-left p-2">Mobile</th>
                        <th className="text-left p-2">Registration</th>
                        <th className="text-left p-2">Document Status</th>
                        <th className="text-left p-2">Wedding Date</th>
                        <th className="text-left p-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {clients.map((client) => (
                        <tr key={client.id} className="border-b hover:bg-gray-50">
                          <td className="p-2 font-mono text-sm">{client.id}</td>
                          <td className="p-2 font-medium">{client.fullName}</td>
                          <td className="p-2 text-sm">{client.email}</td>
                          <td className="p-2 text-sm">{client.mobile}</td>
                          <td className="p-2 text-sm">{client.registrationDate}</td>
                          <td className="p-2">
                            <Badge className={getStatusColor(client.documentStatus)}>
                              {client.documentStatus}
                            </Badge>
                          </td>
                          <td className="p-2 text-sm">{client.weddingDate || 'Not set'}</td>
                          <td className="p-2">
                            <div className="flex items-center space-x-1">
                              <Button size="sm" variant="outline">
                                <Eye className="h-3 w-3" />
                              </Button>
                              {hasPermission('update_client_status') && (
                                <Button size="sm" variant="outline">
                                  <Edit className="h-3 w-3" />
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
              <h2 className="text-2xl font-bold">Vendor Management</h2>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search vendors..." className="pl-10 w-64" />
                </div>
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

            {/* Vendor Performance Hub */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Total Vendors</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{vendors.length}</div>
                  <p className="text-xs text-muted-foreground">+12 this month</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Average Rating</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4.7</div>
                  <div className="flex items-center">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs text-muted-foreground ml-1">Platform average</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Pending Approvals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">8</div>
                  <p className="text-xs text-muted-foreground">Awaiting review</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Active Bookings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">156</div>
                  <p className="text-xs text-muted-foreground">This month</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Vendor Database</CardTitle>
                <CardDescription>Monitor vendor performance and manage partnerships</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Vendor ID</th>
                        <th className="text-left p-2">Name</th>
                        <th className="text-left p-2">Category</th>
                        <th className="text-left p-2">Location</th>
                        <th className="text-left p-2">Reliability</th>
                        <th className="text-left p-2">On-Time</th>
                        <th className="text-left p-2">Quality</th>
                        <th className="text-left p-2">Status</th>
                        <th className="text-left p-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vendors.map((vendor) => (
                        <tr key={vendor.id} className="border-b hover:bg-gray-50">
                          <td className="p-2 font-mono text-sm">{vendor.id}</td>
                          <td className="p-2 font-medium">{vendor.name}</td>
                          <td className="p-2">
                            <Badge variant="outline">{vendor.category}</Badge>
                          </td>
                          <td className="p-2 text-sm">{vendor.location}</td>
                          <td className="p-2">
                            <div className="flex items-center space-x-2">
                              <div className="w-12 bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-green-600 h-2 rounded-full" 
                                  style={{ width: `${vendor.reliabilityScore}%` }}
                                />
                              </div>
                              <span className="text-sm font-medium">{vendor.reliabilityScore}%</span>
                            </div>
                          </td>
                          <td className="p-2 text-sm">{vendor.onTimeDelivery}%</td>
                          <td className="p-2">
                            <div className="flex items-center">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                              <span className="text-sm">{vendor.serviceQuality}</span>
                            </div>
                          </td>
                          <td className="p-2">
                            <Badge className={getStatusColor(vendor.status)}>
                              {vendor.status}
                            </Badge>
                          </td>
                          <td className="p-2">
                            <div className="flex items-center space-x-1">
                              <Button size="sm" variant="outline">
                                <Eye className="h-3 w-3" />
                              </Button>
                              {hasPermission('update_vendors') && (
                                <Button size="sm" variant="outline">
                                  <Edit className="h-3 w-3" />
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

          {/* Wedding Management */}
          <TabsContent value="weddings" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Wedding & Event Management</h2>
              <Button>
                <Calendar className="h-4 w-4 mr-2" />
                View Calendar
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Weddings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                      <div>
                        <p className="font-medium">Priya & Arjun</p>
                        <p className="text-sm text-muted-foreground">March 20, 2024</p>
                      </div>
                      <Badge>3 days</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                      <div>
                        <p className="font-medium">Kavya & Rohit</p>
                        <p className="text-sm text-muted-foreground">March 25, 2024</p>
                      </div>
                      <Badge variant="outline">8 days</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Event Types This Month</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Marriage Ceremonies</span>
                      <span className="font-bold">23</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Receptions</span>
                      <span className="font-bold">18</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Haldi/Mehendi</span>
                      <span className="font-bold">31</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Engagements</span>
                      <span className="font-bold">12</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Planning Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Complete</span>
                        <span>67%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '67%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>In Progress</span>
                        <span>28%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '28%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Not Started</span>
                        <span>5%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-red-500 h-2 rounded-full" style={{ width: '5%' }}></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Financials */}
          <TabsContent value="financials" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Financials & Payments</h2>
              <div className="flex items-center space-x-2">
                <Button variant="outline">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Sync Payments
                </Button>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Export Ledger
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Total Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(stats.monthlyRevenue)}</div>
                  <p className="text-xs text-muted-foreground">This month</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Commission Earned</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(245000)}</div>
                  <p className="text-xs text-muted-foreground">10% average</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Pending Payouts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">{formatCurrency(89000)}</div>
                  <p className="text-xs text-muted-foreground">To 23 vendors</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Failed Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">3</div>
                  <p className="text-xs text-muted-foreground">Needs attention</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Transaction Ledger</CardTitle>
                <CardDescription>Monitor all platform transactions and payouts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Transaction ID</th>
                        <th className="text-left p-2">Date</th>
                        <th className="text-left p-2">Client</th>
                        <th className="text-left p-2">Vendor</th>
                        <th className="text-left p-2">Amount</th>
                        <th className="text-left p-2">Commission</th>
                        <th className="text-left p-2">Type</th>
                        <th className="text-left p-2">Status</th>
                        <th className="text-left p-2">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map((transaction) => (
                        <tr key={transaction.id} className="border-b hover:bg-gray-50">
                          <td className="p-2 font-mono text-sm">{transaction.id}</td>
                          <td className="p-2 text-sm">{transaction.date}</td>
                          <td className="p-2">{transaction.client}</td>
                          <td className="p-2">{transaction.vendor}</td>
                          <td className="p-2 font-medium">{formatCurrency(transaction.amount)}</td>
                          <td className="p-2 text-green-600">{formatCurrency(transaction.commission)}</td>
                          <td className="p-2">
                            <Badge variant="outline">{transaction.type}</Badge>
                          </td>
                          <td className="p-2">
                            <Badge className={getStatusColor(transaction.status)}>
                              {transaction.status}
                            </Badge>
                          </td>
                          <td className="p-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-3 w-3" />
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

          {/* Reports */}
          <TabsContent value="reports" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Reporting & Analytics</h2>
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
                  <Button className="w-full" variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    Monthly Performance Report (PDF)
                  </Button>
                  <Button className="w-full" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    KPI Data Export (Excel)
                  </Button>
                  <Button className="w-full" variant="outline">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Reliability Trends (CSV)
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Client & Platform Analytics</CardTitle>
                  <CardDescription>Business intelligence reports</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full" variant="outline">
                    <Users className="h-4 w-4 mr-2" />
                    Client Demographics Report
                  </Button>
                  <Button className="w-full" variant="outline">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Revenue Analytics
                  </Button>
                  <Button className="w-full" variant="outline">
                    <Calendar className="h-4 w-4 mr-2" />
                    Booking Trends Report
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* System Configuration */}
          <TabsContent value="settings" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">System Configuration</h2>
              <Badge variant="outline">Super Admin Only</Badge>
            </div>

            {hasPermission('configure') ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Dynamic Option Management</CardTitle>
                    <CardDescription>Manage dropdown options and categories</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button className="w-full" variant="outline">
                      <Building className="h-4 w-4 mr-2" />
                      Manage Vendor Categories
                    </Button>
                    <Button className="w-full" variant="outline">
                      <MapPin className="h-4 w-4 mr-2" />
                      Update Location Options
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Settings className="h-4 w-4 mr-2" />
                      Service Type Configuration
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Admin Roles & Permissions</CardTitle>
                    <CardDescription>Manage admin access and roles</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button className="w-full" variant="outline">
                      <UserCheck className="h-4 w-4 mr-2" />
                      Manage Admin Users
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Shield className="h-4 w-4 mr-2" />
                      Role Permissions
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Settings className="h-4 w-4 mr-2" />
                      Security Settings
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Policies Management</CardTitle>
                    <CardDescription>Update platform policies and terms</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button className="w-full" variant="outline">
                      <FileText className="h-4 w-4 mr-2" />
                      Terms & Conditions
                    </Button>
                    <Button className="w-full" variant="outline">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Refund Policy
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Shield className="h-4 w-4 mr-2" />
                      Privacy Policy
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Platform Settings</CardTitle>
                    <CardDescription>Configure platform-wide settings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Button className="w-full" variant="outline">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Commission Rates
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Bell className="h-4 w-4 mr-2" />
                      Notification Settings
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Settings className="h-4 w-4 mr-2" />
                      System Maintenance
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card>
                <CardContent className="text-center py-8">
                  <Shield className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Access Restricted</h3>
                  <p className="text-muted-foreground">
                    You don't have permission to access system configuration.
                    Contact your Super Admin for access.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;