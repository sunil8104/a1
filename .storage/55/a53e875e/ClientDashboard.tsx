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
  Activity,
  Compass,
  Package,
  Gift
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
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [cartItems, setCartItems] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const eventTypes = [
    { id: 'marriage', name: 'Marriage', icon: '💒', description: 'Main Wedding Ceremony' },
    { id: 'engagement', name: 'Engagement', icon: '💍', description: 'Ring Ceremony' },
    { id: 'haldi', name: 'Haldi', icon: '🌼', description: 'Turmeric Ceremony' },
    { id: 'mehendi', name: 'Mehendi', icon: '🎨', description: 'Henna Ceremony' },
    { id: 'sangam', name: 'Sangam', icon: '🎵', description: 'Musical Evening' },
    { id: 'reception', name: 'Reception', icon: '🥂', description: 'Wedding Reception' }
  ];

  const serviceCategories = [
    { id: 'venue', name: 'Venue', icon: Building, color: 'bg-orange-500', description: 'Wedding Venues & Halls' },
    { id: 'catering', name: 'Catering', icon: ChefHat, color: 'bg-red-500', description: 'Food & Catering Services' },
    { id: 'photography', name: 'Photography', icon: Camera, color: 'bg-pink-500', description: 'Wedding Photography' },
    { id: 'decoration', name: 'Decoration', icon: Palette, color: 'bg-yellow-500', description: 'Mandap & Decoration' },
    { id: 'makeup', name: 'Makeup', icon: Sparkles, color: 'bg-purple-500', description: 'Bridal Makeup & Styling' },
    { id: 'music', name: 'Music Band', icon: Music, color: 'bg-blue-500', description: 'Live Music & DJ' },
    { id: 'vehicle', name: 'Vehicle', icon: Car, color: 'bg-green-500', description: 'Wedding Transportation' },
    { id: 'florist', name: 'Florist', icon: Flower, color: 'bg-emerald-500', description: 'Flowers & Garlands' },
    { id: 'bakery', name: 'Bakery', icon: Cake, color: 'bg-orange-600', description: 'Wedding Cakes' },
    { id: 'entertainment', name: 'Entertainment', icon: Music, color: 'bg-teal-500', description: 'Cultural Programs' },
    { id: 'freelancer', name: 'Freelancer', icon: Users, color: 'bg-gray-500', description: 'Independent Services' },
    { id: 'pandit', name: 'Pandit Ji', icon: Users, color: 'bg-saffron-500', description: 'Wedding Priest' }
  ];

  const mockVendors: Vendor[] = [
    {
      id: '1',
      name: 'Shree Ganesh Marriage Hall',
      category: 'venue',
      rating: 4.8,
      reviews: 234,
      price: 250000,
      priceUnit: 'per day',
      location: 'Varanasi, Uttar Pradesh',
      image: '/api/placeholder/300/200',
      verified: true,
      available: true,
      description: 'Traditional wedding venue with beautiful mandap and modern amenities',
      specialties: ['Mandap Setup', 'AC Halls', 'Parking', 'Catering Kitchen']
    },
    {
      id: '2',
      name: 'Maharaja Catering Services',
      category: 'catering',
      rating: 4.7,
      reviews: 189,
      price: 1200,
      priceUnit: 'per plate',
      location: 'Jaipur, Rajasthan',
      image: '/api/placeholder/300/200',
      verified: true,
      available: true,
      description: 'Authentic Rajasthani and North Indian wedding cuisine',
      specialties: ['Rajasthani Thali', 'Live Counters', 'Sweets', 'Traditional Service']
    },
    {
      id: '3',
      name: 'Vivah Photography Studio',
      category: 'photography',
      rating: 4.9,
      reviews: 156,
      price: 85000,
      priceUnit: 'per event',
      location: 'Mumbai, Maharashtra',
      image: '/api/placeholder/300/200',
      verified: true,
      available: true,
      description: 'Traditional and candid wedding photography with cultural touch',
      specialties: ['Pre-wedding', 'Candid', 'Traditional Poses', 'Drone Shots']
    },
    {
      id: '4',
      name: 'Shringar Bridal Makeup',
      category: 'makeup',
      rating: 4.6,
      reviews: 98,
      price: 25000,
      priceUnit: 'per session',
      location: 'Delhi, NCR',
      image: '/api/placeholder/300/200',
      verified: true,
      available: true,
      description: 'Traditional Indian bridal makeup with modern techniques',
      specialties: ['Bridal Makeup', 'Groom Styling', 'Mehendi Look', 'Hair Styling']
    },
    {
      id: '5',
      name: 'Pandit Ramesh Sharma',
      category: 'pandit',
      rating: 4.9,
      reviews: 145,
      price: 15000,
      priceUnit: 'per ceremony',
      location: 'Haridwar, Uttarakhand',
      image: '/api/placeholder/300/200',
      verified: true,
      available: true,
      description: 'Experienced wedding priest for all Hindu ceremonies',
      specialties: ['Vedic Rituals', 'Sanskrit Mantras', 'Muhurat Selection', 'All Ceremonies']
    }
  ];

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, active: true },
    { id: 'events', label: 'Events', icon: Calendar, active: true },
    { id: 'vendors', label: 'Explore Vendors', icon: Compass, active: true },
    { id: 'cart', label: 'Cart', icon: ShoppingCart, active: true },
    { id: 'bookings', label: 'Bookings', icon: FileText, active: true },
    { id: 'wallet', label: 'Wallet', icon: Wallet, active: true },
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

  const removeFromCart = (vendorId: string) => {
    setCartItems(cartItems.filter(id => id !== vendorId));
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
    <div className="flex h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-orange-100 to-red-100 shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 border-r-2 border-orange-200`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between h-16 px-4 border-b-2 border-orange-200 bg-gradient-to-r from-orange-200 to-red-200">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
                <span className="text-white text-sm font-bold">🕉</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  UTSAVA
                </span>
                <span className="text-xs text-orange-600">शुभ विवाह</span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden hover:bg-orange-200"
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
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                      : item.active 
                        ? 'text-orange-700 hover:bg-orange-200'
                        : 'text-gray-400 cursor-not-allowed'
                  }`}
                  disabled={!item.active}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.label}
                  {item.id === 'cart' && cartItems.length > 0 && (
                    <Badge className="ml-auto bg-red-500 text-white">
                      {cartItems.length}
                    </Badge>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-4 border-t-2 border-orange-200 bg-gradient-to-r from-orange-200 to-red-200">
            <div className="flex items-center space-x-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center">
                <User className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-orange-800 truncate">
                  Client ID: {clientId}
                </p>
                <p className="text-xs text-orange-600 truncate">
                  शुभ विवाह योजना
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between h-16 px-4 bg-gradient-to-r from-orange-100 to-red-100 border-b-2 border-orange-200">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(true)}
            className="hover:bg-orange-200"
          >
            <span className="sr-only">Open sidebar</span>
            ☰
          </Button>
          <h1 className="text-lg font-semibold text-orange-800">Wedding Planning</h1>
          <Button variant="ghost" size="icon" className="hover:bg-orange-200">
            <Bell className="h-5 w-5 text-orange-600" />
          </Button>
        </div>

        {/* Content Area */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          <div className="space-y-6">
            {/* Header with Indian Cultural Design */}
            <div className="text-center p-8 bg-gradient-to-r from-orange-100 via-red-100 to-pink-100 rounded-2xl border-2 border-orange-200 shadow-lg">
              <div className="flex justify-center items-center mb-4">
                <span className="text-4xl mr-2">🕉</span>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent">
                  Wedding Planning Dashboard
                </h1>
                <span className="text-4xl ml-2">🕉</span>
              </div>
              <p className="text-orange-700 font-medium">आपके सपनों की शादी की योजना बनाएं</p>
              <div className="flex justify-center mt-4 space-x-4 text-2xl">
                <span>🌺</span>
                <span>💒</span>
                <span>💍</span>
                <span>🎊</span>
                <span>🌺</span>
              </div>
            </div>

            {/* Dashboard Overview */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <Card className="bg-gradient-to-br from-orange-100 to-orange-200 border-orange-300">
                    <CardContent className="p-6">
                      <div className="flex items-center">
                        <Calendar className="h-8 w-8 text-orange-600" />
                        <div className="ml-4">
                          <p className="text-sm font-medium text-orange-700">Events</p>
                          <p className="text-2xl font-bold text-orange-800">{selectedEvents.length}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-gradient-to-br from-red-100 to-red-200 border-red-300">
                    <CardContent className="p-6">
                      <div className="flex items-center">
                        <ShoppingCart className="h-8 w-8 text-red-600" />
                        <div className="ml-4">
                          <p className="text-sm font-medium text-red-700">Cart Items</p>
                          <p className="text-2xl font-bold text-red-800">{cartItems.length}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-gradient-to-br from-pink-100 to-pink-200 border-pink-300">
                    <CardContent className="p-6">
                      <div className="flex items-center">
                        <Heart className="h-8 w-8 text-pink-600" />
                        <div className="ml-4">
                          <p className="text-sm font-medium text-pink-700">Favorites</p>
                          <p className="text-2xl font-bold text-pink-800">{favorites.length}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-gradient-to-br from-yellow-100 to-yellow-200 border-yellow-300">
                    <CardContent className="p-6">
                      <div className="flex items-center">
                        <Wallet className="h-8 w-8 text-yellow-600" />
                        <div className="ml-4">
                          <p className="text-sm font-medium text-yellow-700">Wallet</p>
                          <p className="text-2xl font-bold text-yellow-800">₹25,000</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
                  <CardHeader>
                    <CardTitle className="text-orange-800">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <Button onClick={() => setActiveTab('events')} className="bg-gradient-to-r from-orange-500 to-red-500">
                        <Calendar className="mr-2 h-4 w-4" />
                        Plan Events
                      </Button>
                      <Button onClick={() => setActiveTab('vendors')} variant="outline" className="border-orange-300 text-orange-600">
                        <Compass className="mr-2 h-4 w-4" />
                        Find Vendors
                      </Button>
                      <Button onClick={() => setActiveTab('cart')} variant="outline" className="border-red-300 text-red-600">
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        View Cart
                      </Button>
                      <Button onClick={() => setActiveTab('wallet')} variant="outline" className="border-yellow-300 text-yellow-600">
                        <Wallet className="mr-2 h-4 w-4" />
                        Manage Wallet
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Events Tab */}
            {activeTab === 'events' && (
              <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
                <CardHeader className="bg-gradient-to-r from-orange-100 to-red-100 border-b border-orange-200">
                  <CardTitle className="flex items-center gap-2 text-orange-800">
                    <Calendar className="h-5 w-5" />
                    Select Your Wedding Events
                  </CardTitle>
                  <CardDescription className="text-orange-600">Choose the ceremonies you want to celebrate</CardDescription>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                    {eventTypes.map(event => (
                      <Card 
                        key={event.id}
                        className={`cursor-pointer transition-all border-2 ${
                          selectedEvents.some(e => e.id === event.id) 
                            ? 'ring-2 ring-orange-400 bg-gradient-to-br from-orange-100 to-red-100 border-orange-300' 
                            : 'hover:shadow-lg border-orange-200 bg-white'
                        }`}
                        onClick={() => handleEventSelection(
                          event.id, 
                          !selectedEvents.some(e => e.id === event.id)
                        )}
                      >
                        <CardContent className="p-6 text-center">
                          <div className="text-4xl mb-3">{event.icon}</div>
                          <h3 className="font-bold text-lg text-orange-800 mb-2">{event.name}</h3>
                          <p className="text-sm text-orange-600 mb-3">{event.description}</p>
                          {selectedEvents.some(e => e.id === event.id) && (
                            <CheckCircle className="h-6 w-6 text-green-500 mx-auto" />
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Event Details */}
                  {selectedEvents.length > 0 && (
                    <div className="space-y-4">
                      <h3 className="text-xl font-bold text-orange-800 border-b-2 border-orange-200 pb-2">Event Details</h3>
                      {selectedEvents.map(event => (
                        <Card key={event.id} className="border-orange-200 bg-gradient-to-r from-orange-50 to-red-50">
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-4">
                              <h4 className="font-bold text-lg text-orange-800">{event.name}</h4>
                              <Badge className="bg-gradient-to-r from-orange-500 to-red-500">Selected</Badge>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="text-sm font-medium text-orange-700">Event Date</label>
                                <Input
                                  type="date"
                                  value={event.date}
                                  onChange={(e) => updateEventDetails(event.id, 'date', e.target.value)}
                                  min={new Date().toISOString().split('T')[0]}
                                  className="mt-1 border-orange-200 focus:border-orange-400"
                                />
                              </div>
                              <div>
                                <label className="text-sm font-medium text-orange-700">Budget (₹)</label>
                                <Input
                                  type="number"
                                  value={event.budget || ''}
                                  onChange={(e) => updateEventDetails(event.id, 'budget', parseInt(e.target.value) || 0)}
                                  placeholder="Enter budget"
                                  className="mt-1 border-orange-200 focus:border-orange-400"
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
            )}

            {/* Vendors Tab (Integrated Explore) */}
            {activeTab === 'vendors' && (
              <div className="space-y-6">
                {/* Service Categories */}
                <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
                  <CardHeader className="bg-gradient-to-r from-orange-100 to-red-100 border-b border-orange-200">
                    <CardTitle className="text-orange-800">Service Categories</CardTitle>
                    <CardDescription className="text-orange-600">Choose the services you need for your wedding</CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                      {serviceCategories.map(category => {
                        const Icon = category.icon;
                        return (
                          <Card 
                            key={category.id}
                            className={`cursor-pointer transition-all hover:shadow-lg border-2 ${
                              selectedCategory === category.id 
                                ? 'ring-2 ring-orange-400 bg-gradient-to-br from-orange-100 to-red-100 border-orange-300' 
                                : 'border-orange-200 bg-white'
                            }`}
                            onClick={() => setSelectedCategory(
                              selectedCategory === category.id ? '' : category.id
                            )}
                          >
                            <CardContent className="p-4 text-center">
                              <div className={`${category.color} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg`}>
                                <Icon className="h-6 w-6 text-white" />
                              </div>
                              <h3 className="font-medium text-sm text-orange-800 mb-1">{category.name}</h3>
                              <p className="text-xs text-orange-600">{category.description}</p>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                {/* Search and Filters */}
                <Card className="border-orange-200">
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row gap-4 items-center">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-orange-500" />
                        <Input
                          placeholder="Search vendors, services..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10 border-orange-200 focus:border-orange-400"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="border-orange-300 text-orange-600">
                          <Filter className="h-4 w-4 mr-2" />
                          Filters
                        </Button>
                        <Badge variant="outline" className="border-orange-300 text-orange-600">
                          {filteredVendors.length} vendors found
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Vendor Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredVendors.map(vendor => (
                    <Card key={vendor.id} className="overflow-hidden hover:shadow-xl transition-all border-orange-200 bg-gradient-to-br from-white to-orange-50">
                      <div className="relative">
                        <img 
                          src={vendor.image} 
                          alt={vendor.name}
                          className="w-full h-48 object-cover"
                        />
                        <div className="absolute top-3 left-3 flex gap-2">
                          {vendor.verified && (
                            <Badge className="bg-green-500 shadow-lg">✓ Verified</Badge>
                          )}
                          {vendor.available && (
                            <Badge className="bg-blue-500 shadow-lg">Available</Badge>
                          )}
                        </div>
                        <Button
                          variant="outline"
                          size="icon"
                          className="absolute top-3 right-3 bg-white/90 hover:bg-white border-orange-200"
                          onClick={() => toggleFavorite(vendor.id)}
                        >
                          <Heart className={`h-4 w-4 ${favorites.includes(vendor.id) ? 'fill-red-500 text-red-500' : 'text-orange-600'}`} />
                        </Button>
                      </div>
                      
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-bold text-lg text-orange-800">{vendor.name}</h3>
                            <p className="text-sm text-orange-600 capitalize font-medium">{vendor.category}</p>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium text-orange-800">{vendor.rating}</span>
                            </div>
                            <p className="text-xs text-orange-600">({vendor.reviews} reviews)</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-1 mb-3">
                          <MapPin className="h-4 w-4 text-orange-500" />
                          <span className="text-sm text-orange-600">{vendor.location}</span>
                        </div>
                        
                        <p className="text-sm text-orange-700 mb-3">{vendor.description}</p>
                        
                        <div className="flex flex-wrap gap-1 mb-4">
                          {vendor.specialties.slice(0, 3).map((specialty, index) => (
                            <Badge key={index} variant="outline" className="text-xs border-orange-300 text-orange-600">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <span className="text-lg font-bold text-red-600">
                              {formatPrice(vendor.price)}
                            </span>
                            <span className="text-sm text-orange-600">/{vendor.priceUnit}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            className="flex-1 bg-gradient-to-r from-orange-500 to-red-500"
                            onClick={() => addToCart(vendor.id)}
                            disabled={cartItems.includes(vendor.id)}
                          >
                            <ShoppingCart className="h-4 w-4 mr-1" />
                            {cartItems.includes(vendor.id) ? 'Added' : 'Add to Cart'}
                          </Button>
                          <Button variant="outline" size="sm" className="border-orange-300 text-orange-600">
                            <Phone className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="border-orange-300 text-orange-600">
                            <MessageCircle className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="border-orange-300 text-orange-600">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Cart Tab */}
            {activeTab === 'cart' && (
              <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
                <CardHeader className="bg-gradient-to-r from-orange-100 to-red-100 border-b border-orange-200">
                  <CardTitle className="flex items-center gap-2 text-orange-800">
                    <ShoppingCart className="h-5 w-5" />
                    Your Wedding Cart ({cartItems.length} items)
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  {cartItems.length === 0 ? (
                    <div className="text-center py-12">
                      <ShoppingCart className="h-20 w-20 text-orange-300 mx-auto mb-4" />
                      <h3 className="text-xl font-bold mb-2 text-orange-800">Your cart is empty</h3>
                      <p className="text-orange-600 mb-6">Add some vendors to get started with your wedding planning</p>
                      <Button onClick={() => setActiveTab('vendors')} className="bg-gradient-to-r from-orange-500 to-red-500">
                        <Compass className="mr-2 h-4 w-4" />
                        Browse Vendors
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cartItems.map(vendorId => {
                        const vendor = mockVendors.find(v => v.id === vendorId);
                        if (!vendor) return null;
                        
                        return (
                          <Card key={vendorId} className="border-orange-200 bg-gradient-to-r from-white to-orange-50">
                            <CardContent className="p-4">
                              <div className="flex items-center gap-4">
                                <img 
                                  src={vendor.image} 
                                  alt={vendor.name}
                                  className="w-20 h-20 object-cover rounded-lg border-2 border-orange-200"
                                />
                                <div className="flex-1">
                                  <h3 className="font-bold text-orange-800">{vendor.name}</h3>
                                  <p className="text-sm text-orange-600 capitalize font-medium">{vendor.category}</p>
                                  <div className="flex items-center gap-1 mt-1">
                                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                    <span className="text-sm text-orange-700">{vendor.rating} ({vendor.reviews} reviews)</span>
                                  </div>
                                  <p className="text-lg font-bold text-red-600 mt-2">
                                    {formatPrice(vendor.price)}/{vendor.priceUnit}
                                  </p>
                                </div>
                                <div className="flex flex-col items-center gap-2">
                                  <Button variant="outline" size="sm" className="border-orange-300 text-orange-600">
                                    <MessageCircle className="h-4 w-4 mr-1" />
                                    Chat
                                  </Button>
                                  <Button 
                                    variant="outline" 
                                    size="sm" 
                                    className="border-red-300 text-red-600 hover:bg-red-50"
                                    onClick={() => removeFromCart(vendor.id)}
                                  >
                                    Remove
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                      
                      <div className="border-t-2 border-orange-200 pt-6 bg-gradient-to-r from-orange-100 to-red-100 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xl font-bold text-orange-800">Total Estimated Cost:</span>
                          <span className="text-3xl font-bold text-red-600">
                            {formatPrice(cartItems.reduce((total, vendorId) => {
                              const vendor = mockVendors.find(v => v.id === vendorId);
                              return total + (vendor?.price || 0);
                            }, 0))}
                          </span>
                        </div>
                        <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-lg py-3 shadow-lg">
                          <Gift className="mr-2 h-5 w-5" />
                          Proceed to Booking
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Bookings Tab */}
            {activeTab === 'bookings' && (
              <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
                <CardHeader className="bg-gradient-to-r from-orange-100 to-red-100 border-b border-orange-200">
                  <CardTitle className="flex items-center gap-2 text-orange-800">
                    <FileText className="h-5 w-5" />
                    Your Bookings
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="text-center py-12">
                    <FileText className="h-20 w-20 text-orange-300 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2 text-orange-800">No bookings yet</h3>
                    <p className="text-orange-600 mb-6">Start booking vendors from your cart to see them here</p>
                    <Button onClick={() => setActiveTab('cart')} className="bg-gradient-to-r from-orange-500 to-red-500">
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      View Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Wallet Tab */}
            {activeTab === 'wallet' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Wallet */}
                  <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
                    <CardHeader className="bg-gradient-to-r from-orange-100 to-red-100 border-b border-orange-200">
                      <CardTitle className="flex items-center gap-2 text-orange-800">
                        <Wallet className="h-5 w-5" />
                        UTSAVA Wallet
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                      <div className="text-center p-8 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl shadow-lg">
                        <h3 className="text-3xl font-bold mb-2">₹25,000</h3>
                        <p className="text-orange-100">Available Balance</p>
                        <div className="flex justify-center mt-3 space-x-2 text-lg">
                          <span>💰</span>
                          <span>🪙</span>
                          <span>💎</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-500">
                          <CreditCard className="mr-2 h-4 w-4" />
                          Add Money
                        </Button>
                        <Button variant="outline" className="w-full border-orange-300 text-orange-600">
                          <Clock className="mr-2 h-4 w-4" />
                          History
                        </Button>
                      </div>
                      
                      <div className="space-y-3">
                        <h4 className="font-bold text-orange-800">Recent Transactions</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm p-2 bg-green-50 rounded border border-green-200">
                            <span className="text-green-700">Added to wallet</span>
                            <span className="text-green-600 font-bold">+₹10,000</span>
                          </div>
                          <div className="flex justify-between text-sm p-2 bg-red-50 rounded border border-red-200">
                            <span className="text-red-700">Venue booking advance</span>
                            <span className="text-red-600 font-bold">-₹5,000</span>
                          </div>
                          <div className="flex justify-between text-sm p-2 bg-orange-50 rounded border border-orange-200">
                            <span className="text-orange-700">Cashback received</span>
                            <span className="text-green-600 font-bold">+₹500</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Finance Options */}
                  <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
                    <CardHeader className="bg-gradient-to-r from-yellow-100 to-orange-100 border-b border-yellow-200">
                      <CardTitle className="flex items-center gap-2 text-yellow-800">
                        <CreditCard className="h-5 w-5" />
                        Finance Options
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                      <div className="p-4 border-2 border-yellow-200 rounded-lg bg-gradient-to-r from-yellow-50 to-orange-50">
                        <h4 className="font-bold mb-2 text-yellow-800">Wedding Loan</h4>
                        <p className="text-sm text-yellow-700 mb-3">
                          Get instant approval for up to ₹10 lakhs at competitive rates
                        </p>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-yellow-700">Interest Rate:</span>
                          <span className="font-medium text-yellow-800">12.5% p.a.</span>
                        </div>
                        <div className="flex justify-between text-sm mb-3">
                          <span className="text-yellow-700">Tenure:</span>
                          <span className="font-medium text-yellow-800">Up to 5 years</span>
                        </div>
                        <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500">
                          Apply Now
                        </Button>
                      </div>
                      
                      <div className="p-4 border-2 border-orange-200 rounded-lg bg-gradient-to-r from-orange-50 to-red-50">
                        <h4 className="font-bold mb-2 text-orange-800">EMI Options</h4>
                        <p className="text-sm text-orange-700 mb-3">
                          Convert your bookings into easy EMIs
                        </p>
                        <Button variant="outline" className="w-full border-orange-300 text-orange-600">
                          Check Eligibility
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Payment Methods */}
                <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
                  <CardHeader className="bg-gradient-to-r from-blue-100 to-purple-100 border-b border-blue-200">
                    <CardTitle className="text-blue-800">Payment Methods</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex items-center gap-3 p-4 border-2 border-blue-200 rounded-lg bg-gradient-to-r from-blue-50 to-blue-100 hover:shadow-lg transition-shadow">
                        <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center shadow-md">
                          <span className="text-white text-xs font-bold">UPI</span>
                        </div>
                        <span className="text-sm font-medium text-blue-800">UPI Payment</span>
                      </div>
                      <div className="flex items-center gap-3 p-4 border-2 border-purple-200 rounded-lg bg-gradient-to-r from-purple-50 to-purple-100 hover:shadow-lg transition-shadow">
                        <CreditCard className="h-10 w-10 text-purple-600" />
                        <span className="text-sm font-medium text-purple-800">Debit Card</span>
                      </div>
                      <div className="flex items-center gap-3 p-4 border-2 border-pink-200 rounded-lg bg-gradient-to-r from-pink-50 to-pink-100 hover:shadow-lg transition-shadow">
                        <Wallet className="h-10 w-10 text-pink-600" />
                        <span className="text-sm font-medium text-pink-800">Wallet</span>
                      </div>
                      <div className="flex items-center gap-3 p-4 border-2 border-green-200 rounded-lg bg-gradient-to-r from-green-50 to-green-100 hover:shadow-lg transition-shadow">
                        <Building className="h-10 w-10 text-green-600" />
                        <span className="text-sm font-medium text-green-800">Net Banking</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Other tabs (Budget, Analytics, Messages, Favorites, Profile, Settings) */}
            {['budget', 'analytics', 'messages', 'favorites', 'profile', 'settings'].includes(activeTab) && (
              <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
                <CardHeader className="bg-gradient-to-r from-orange-100 to-red-100 border-b border-orange-200">
                  <CardTitle className="text-orange-800 capitalize">{activeTab}</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🚧</div>
                    <h3 className="text-xl font-bold mb-2 text-orange-800">Coming Soon</h3>
                    <p className="text-orange-600">This feature is under development</p>
                  </div>
                </CardContent>
              </Card>
            )}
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