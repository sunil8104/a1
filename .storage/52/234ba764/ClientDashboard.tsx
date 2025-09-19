import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Input } from '../components/ui/input';
import { 
  Calendar,
  MapPin,
  Users,
  DollarSign,
  Search,
  Filter,
  Star,
  Phone,
  MessageCircle,
  ShoppingCart,
  Heart,
  Camera,
  Music,
  Car,
  Flower,
  Cake,
  Sparkles,
  ChefHat,
  Palette,
  Building,
  CreditCard,
  Wallet,
  Clock,
  CheckCircle,
  Play,
  Eye,
  Share2,
  Settings,
  User,
  Bell,
  Home,
  FileText,
  BarChart3,
  TrendingUp,
  Activity
} from 'lucide-react';

interface Event {
  id: string;
  name: string;
  date: string;
  budget: number;
  selected: boolean;
}

interface Vendor {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviews: number;
  price: number;
  priceUnit: string;
  location: string;
  image: string;
  verified: boolean;
  available: boolean;
  description: string;
  specialties: string[];
}

const ClientDashboard: React.FC = () => {
  const { clientId } = useParams();
  const [selectedEvents, setSelectedEvents] = useState<Event[]>([]);
  const [activeTab, setActiveTab] = useState('events');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [cartItems, setCartItems] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const eventTypes = [
    { id: 'marriage', name: 'Marriage', icon: '💒' },
    { id: 'engagement', name: 'Engagement', icon: '💍' },
    { id: 'haldi', name: 'Haldi', icon: '🌼' },
    { id: 'mehendi', name: 'Mehendi', icon: '🎨' },
    { id: 'reception', name: 'Reception', icon: '🥂' }
  ];

  const serviceCategories = [
    { id: 'venue', name: 'Venue', icon: Building, color: 'bg-blue-500' },
    { id: 'catering', name: 'Catering', icon: ChefHat, color: 'bg-green-500' },
    { id: 'photography', name: 'Photography', icon: Camera, color: 'bg-purple-500' },
    { id: 'decoration', name: 'Decoration', icon: Palette, color: 'bg-pink-500' },
    { id: 'makeup', name: 'Makeup', icon: Sparkles, color: 'bg-yellow-500' },
    { id: 'music', name: 'Music Band', icon: Music, color: 'bg-red-500' },
    { id: 'vehicle', name: 'Vehicle', icon: Car, color: 'bg-indigo-500' },
    { id: 'florist', name: 'Florist', icon: Flower, color: 'bg-emerald-500' },
    { id: 'bakery', name: 'Bakery', icon: Cake, color: 'bg-orange-500' },
    { id: 'entertainment', name: 'Entertainment', icon: Music, color: 'bg-teal-500' },
    { id: 'freelancer', name: 'Freelancer', icon: Users, color: 'bg-gray-500' }
  ];

  const mockVendors: Vendor[] = [
    {
      id: '1',
      name: 'Royal Palace Gardens',
      category: 'venue',
      rating: 4.8,
      reviews: 234,
      price: 250000,
      priceUnit: 'per day',
      location: 'Mumbai, Maharashtra',
      image: '/api/placeholder/300/200',
      verified: true,
      available: true,
      description: 'Luxurious wedding venue with beautiful gardens and modern amenities',
      specialties: ['Garden Wedding', 'Indoor Hall', 'Parking', 'Catering Kitchen']
    },
    {
      id: '2',
      name: 'Spice Route Catering',
      category: 'catering',
      rating: 4.7,
      reviews: 189,
      price: 1200,
      priceUnit: 'per plate',
      location: 'Delhi, NCR',
      image: '/api/placeholder/300/200',
      verified: true,
      available: true,
      description: 'Multi-cuisine catering with traditional and modern dishes',
      specialties: ['North Indian', 'South Indian', 'Continental', 'Live Counters']
    },
    {
      id: '3',
      name: 'Capture Moments Studio',
      category: 'photography',
      rating: 4.9,
      reviews: 156,
      price: 85000,
      priceUnit: 'per event',
      location: 'Bangalore, Karnataka',
      image: '/api/placeholder/300/200',
      verified: true,
      available: true,
      description: 'Professional wedding photography with creative storytelling',
      specialties: ['Pre-wedding', 'Candid', 'Traditional', 'Drone Shots']
    },
    {
      id: '4',
      name: 'Bridal Glow Makeup',
      category: 'makeup',
      rating: 4.6,
      reviews: 98,
      price: 25000,
      priceUnit: 'per session',
      location: 'Pune, Maharashtra',
      image: '/api/placeholder/300/200',
      verified: true,
      available: true,
      description: 'Professional bridal makeup and styling services',
      specialties: ['Bridal Makeup', 'Groom Makeup', 'Mehendi', 'Hair Styling']
    }
  ];

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, active: true },
    { id: 'events', label: 'Events', icon: Calendar, active: true },
    { id: 'vendors', label: 'Vendors', icon: Users, active: true },
    { id: 'bookings', label: 'Bookings', icon: FileText, active: true },
    { id: 'budget', label: 'Budget', icon: DollarSign, active: true },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, active: true },
    { id: 'messages', label: 'Messages', icon: MessageCircle, active: true },
    { id: 'favorites', label: 'Favorites', icon: Heart, active: true },
    { id: 'profile', label: 'Profile', icon: User, active: true },
    { id: 'settings', label: 'Settings', icon: Settings, active: true }
  ];

  const handleEventSelection = (eventId: string, selected: boolean) => {
    if (selected) {
      const newEvent: Event = {
        id: eventId,
        name: eventTypes.find(e => e.id === eventId)?.name || '',
        date: '',
        budget: 0,
        selected: true
      };
      setSelectedEvents([...selectedEvents, newEvent]);
    } else {
      setSelectedEvents(selectedEvents.filter(e => e.id !== eventId));
    }
  };

  const updateEventDetails = (eventId: string, field: 'date' | 'budget', value: string | number) => {
    setSelectedEvents(selectedEvents.map(event => 
      event.id === eventId ? { ...event, [field]: value } : event
    ));
  };

  const addToCart = (vendorId: string) => {
    if (!cartItems.includes(vendorId)) {
      setCartItems([...cartItems, vendorId]);
    }
  };

  const toggleFavorite = (vendorId: string) => {
    if (favorites.includes(vendorId)) {
      setFavorites(favorites.filter(id => id !== vendorId));
    } else {
      setFavorites([...favorites, vendorId]);
    }
  };

  const filteredVendors = mockVendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vendor.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || vendor.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between h-16 px-4 border-b">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
                <Heart className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                UTSAVA
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden"
            >
              <span className="sr-only">Close sidebar</span>
              ✕
            </Button>
          </div>

          {/* Sidebar Navigation */}
          <nav className="flex-1 px-4 py-4 space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white'
                      : item.active 
                        ? 'text-gray-700 hover:bg-gray-100'
                        : 'text-gray-400 cursor-not-allowed'
                  }`}
                  disabled={!item.active}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.label}
                  {!item.active && (
                    <Badge variant="secondary" className="ml-auto text-xs">
                      Soon
                    </Badge>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-4 border-t">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
                <User className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  Client ID: {clientId}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  Wedding Planning
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between h-16 px-4 bg-white border-b">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="sr-only">Open sidebar</span>
            ☰
          </Button>
          <h1 className="text-lg font-semibold">Wedding Planning</h1>
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
          </Button>
        </div>

        {/* Content Area */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <div className="space-y-6">
            {/* Header */}
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-2">Wedding Planning Dashboard</h1>
              <p className="text-muted-foreground">Plan your perfect wedding with UTSAVA</p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="events">Event Selection</TabsTrigger>
                <TabsTrigger value="services">Services</TabsTrigger>
                <TabsTrigger value="cart">Cart ({cartItems.length})</TabsTrigger>
                <TabsTrigger value="wallet">Wallet & Finance</TabsTrigger>
              </TabsList>

              {/* Event Selection Tab */}
              <TabsContent value="events" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Select Your Events
                    </CardTitle>
                    <CardDescription>Choose the events you want to plan</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
                      {eventTypes.map(event => (
                        <Card 
                          key={event.id}
                          className={`cursor-pointer transition-all ${
                            selectedEvents.some(e => e.id === event.id) 
                              ? 'ring-2 ring-pink-500 bg-pink-50' 
                              : 'hover:shadow-md'
                          }`}
                          onClick={() => handleEventSelection(
                            event.id, 
                            !selectedEvents.some(e => e.id === event.id)
                          )}
                        >
                          <CardContent className="p-4 text-center">
                            <div className="text-3xl mb-2">{event.icon}</div>
                            <h3 className="font-semibold">{event.name}</h3>
                            {selectedEvents.some(e => e.id === event.id) && (
                              <CheckCircle className="h-5 w-5 text-green-500 mx-auto mt-2" />
                            )}
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    {/* Event Details */}
                    {selectedEvents.length > 0 && (
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Event Details</h3>
                        {selectedEvents.map(event => (
                          <Card key={event.id}>
                            <CardContent className="p-4">
                              <div className="flex items-center justify-between mb-4">
                                <h4 className="font-semibold text-lg">{event.name}</h4>
                                <Badge className="bg-pink-500">Selected</Badge>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-medium">Event Date</label>
                                  <Input
                                    type="date"
                                    value={event.date}
                                    onChange={(e) => updateEventDetails(event.id, 'date', e.target.value)}
                                    min={new Date().toISOString().split('T')[0]}
                                    className="mt-1"
                                  />
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Budget (₹)</label>
                                  <Input
                                    type="number"
                                    value={event.budget || ''}
                                    onChange={(e) => updateEventDetails(event.id, 'budget', parseInt(e.target.value) || 0)}
                                    placeholder="Enter budget"
                                    className="mt-1"
                                  />
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Services Tab */}
              <TabsContent value="services" className="space-y-6">
                {/* Service Categories */}
                <Card>
                  <CardHeader>
                    <CardTitle>Service Categories</CardTitle>
                    <CardDescription>Choose the services you need for your wedding</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                      {serviceCategories.map(category => {
                        const Icon = category.icon;
                        return (
                          <Card 
                            key={category.id}
                            className={`cursor-pointer transition-all hover:shadow-md ${
                              selectedCategory === category.id ? 'ring-2 ring-pink-500' : ''
                            }`}
                            onClick={() => setSelectedCategory(
                              selectedCategory === category.id ? '' : category.id
                            )}
                          >
                            <CardContent className="p-4 text-center">
                              <div className={`${category.color} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2`}>
                                <Icon className="h-6 w-6 text-white" />
                              </div>
                              <h3 className="font-medium text-sm">{category.name}</h3>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Search and Filters */}
                <Card>
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row gap-4 items-center">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search vendors, services..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <Filter className="h-4 w-4 mr-2" />
                          Filters
                        </Button>
                        <Badge variant="outline">
                          {filteredVendors.length} vendors found
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Vendor Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredVendors.map(vendor => (
                    <Card key={vendor.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="relative">
                        <img 
                          src={vendor.image} 
                          alt={vendor.name}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute top-3 left-3 flex gap-2">
                          {vendor.verified && (
                            <Badge className="bg-green-500">Verified</Badge>
                          )}
                          {vendor.available && (
                            <Badge className="bg-blue-500">Available</Badge>
                          )}
                        </div>
                        <Button
                          variant="outline"
                          size="icon"
                          className="absolute top-3 right-3 bg-white/80 hover:bg-white"
                          onClick={() => toggleFavorite(vendor.id)}
                        >
                          <Heart className={`h-4 w-4 ${favorites.includes(vendor.id) ? 'fill-red-500 text-red-500' : ''}`} />
                        </Button>
                      </div>
                      
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">{vendor.name}</h3>
                            <p className="text-sm text-muted-foreground capitalize">{vendor.category}</p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{vendor.rating}</span>
                            </div>
                            <p className="text-xs text-muted-foreground">({vendor.reviews} reviews)</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-1 mb-3">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{vendor.location}</span>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-3">{vendor.description}</p>
                        
                        <div className="flex flex-wrap gap-1 mb-4">
                          {vendor.specialties.slice(0, 3).map((specialty, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <span className="text-lg font-bold text-pink-600">
                              {formatPrice(vendor.price)}
                            </span>
                            <span className="text-sm text-muted-foreground">/{vendor.priceUnit}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                            onClick={() => addToCart(vendor.id)}
                            disabled={cartItems.includes(vendor.id)}
                          >
                            <ShoppingCart className="h-4 w-4 mr-1" />
                            {cartItems.includes(vendor.id) ? 'Added' : 'Add to Cart'}
                          </Button>
                          <Button variant="outline" size="sm">
                            <Phone className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <MessageCircle className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Cart Tab */}
              <TabsContent value="cart" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ShoppingCart className="h-5 w-5" />
                      Your Cart ({cartItems.length} items)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {cartItems.length === 0 ? (
                      <div className="text-center py-8">
                        <ShoppingCart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Your cart is empty</h3>
                        <p className="text-muted-foreground mb-4">Add some vendors to get started</p>
                        <Button onClick={() => setActiveTab('services')}>
                          Browse Services
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {cartItems.map(vendorId => {
                          const vendor = mockVendors.find(v => v.id === vendorId);
                          if (!vendor) return null;
                          
                          return (
                            <Card key={vendorId}>
                              <CardContent className="p-4">
                                <div className="flex items-center gap-4">
                                  <img 
                                    src={vendor.image} 
                                    alt={vendor.name}
                                    className="w-16 h-16 object-cover rounded-lg"
                                  />
                                  <div className="flex-1">
                                    <h3 className="font-semibold">{vendor.name}</h3>
                                    <p className="text-sm text-muted-foreground capitalize">{vendor.category}</p>
                                    <p className="text-sm font-medium text-pink-600">
                                      {formatPrice(vendor.price)}/{vendor.priceUnit}
                                    </p>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Button variant="outline" size="sm">
                                      <MessageCircle className="h-4 w-4" />
                                    </Button>
                                    <Button variant="outline" size="sm">
                                      Remove
                                    </Button>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          );
                        })}
                        
                        <div className="border-t pt-4">
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-lg font-semibold">Total Estimated Cost:</span>
                            <span className="text-2xl font-bold text-pink-600">
                              {formatPrice(cartItems.reduce((total, vendorId) => {
                                const vendor = mockVendors.find(v => v.id === vendorId);
                                return total + (vendor?.price || 0);
                              }, 0))}
                            </span>
                          </div>
                          <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-600">
                            Proceed to Booking
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Wallet & Finance Tab */}
              <TabsContent value="wallet" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Wallet */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Wallet className="h-5 w-5" />
                        UTSAVA Wallet
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="text-center p-6 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg">
                        <h3 className="text-2xl font-bold">₹25,000</h3>
                        <p className="text-pink-100">Available Balance</p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <Button variant="outline" className="w-full">
                          Add Money
                        </Button>
                        <Button variant="outline" className="w-full">
                          Transaction History
                        </Button>
                      </div>
                      
                      <div className="space-y-2">
                        <h4 className="font-semibold">Recent Transactions</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Added to wallet</span>
                            <span className="text-green-600">+₹10,000</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span>Venue booking advance</span>
                            <span className="text-red-600">-₹5,000</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Finance Options */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <CreditCard className="h-5 w-5" />
                        Finance Options
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">Wedding Loan</h4>
                        <p className="text-sm text-muted-foreground mb-3">
                          Get instant approval for up to ₹10 lakhs at competitive rates
                        </p>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Interest Rate:</span>
                          <span className="font-medium">12.5% p.a.</span>
                        </div>
                        <div className="flex justify-between text-sm mb-3">
                          <span>Tenure:</span>
                          <span className="font-medium">Up to 5 years</span>
                        </div>
                        <Button variant="outline" className="w-full">
                          Apply Now
                        </Button>
                      </div>
                      
                      <div className="p-4 border rounded-lg">
                        <h4 className="font-semibold mb-2">EMI Options</h4>
                        <p className="text-sm text-muted-foreground mb-3">
                          Convert your bookings into easy EMIs
                        </p>
                        <Button variant="outline" className="w-full">
                          Check Eligibility
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Payment Methods */}
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Methods</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex items-center gap-2 p-3 border rounded-lg">
                        <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                          <span className="text-white text-xs font-bold">UPI</span>
                        </div>
                        <span className="text-sm">UPI Payment</span>
                      </div>
                      <div className="flex items-center gap-2 p-3 border rounded-lg">
                        <CreditCard className="h-8 w-8 text-gray-600" />
                        <span className="text-sm">Debit Card</span>
                      </div>
                      <div className="flex items-center gap-2 p-3 border rounded-lg">
                        <Wallet className="h-8 w-8 text-purple-600" />
                        <span className="text-sm">Wallet</span>
                      </div>
                      <div className="flex items-center gap-2 p-3 border rounded-lg">
                        <Building className="h-8 w-8 text-green-600" />
                        <span className="text-sm">Net Banking</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" 
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default ClientDashboard;