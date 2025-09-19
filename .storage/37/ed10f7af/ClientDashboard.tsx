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
  DollarSign, 
  Users, 
  Camera, 
  Music, 
  Car, 
  Flower, 
  Cake, 
  Sparkles,
  Phone,
  MessageCircle,
  ShoppingCart,
  Star,
  Heart,
  Filter,
  Search,
  CreditCard,
  Wallet,
  CheckCircle,
  Clock,
  AlertTriangle,
  User,
  ChefHat,
  Palette,
  Mic,
  Truck,
  Gift
} from 'lucide-react';

interface Event {
  id: string;
  name: string;
  date: string;
  budget: number;
  status: 'planning' | 'booked' | 'completed';
}

interface ServiceProvider {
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
  availability: string;
  description: string;
  features: string[];
}

const ClientDashboard: React.FC = () => {
  const { clientId } = useParams<{ clientId: string }>();
  const [selectedEvents, setSelectedEvents] = useState<string[]>(['marriage']);
  const [events, setEvents] = useState<Event[]>([
    { id: 'marriage', name: 'Marriage', date: '2024-12-15', budget: 500000, status: 'planning' },
    { id: 'engagement', name: 'Engagement', date: '2024-11-20', budget: 150000, status: 'planning' }
  ]);
  const [activeCategory, setActiveCategory] = useState('venue');
  const [cartItems, setCartItems] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [filterBudget, setFilterBudget] = useState('');

  const eventTypes = [
    { id: 'marriage', name: 'Marriage', icon: Heart },
    { id: 'engagement', name: 'Engagement', icon: Gift },
    { id: 'haldi', name: 'Haldi', icon: Sparkles },
    { id: 'mehendi', name: 'Mehendi', icon: Palette },
    { id: 'reception', name: 'Reception', icon: Users }
  ];

  const serviceCategories = [
    { id: 'venue', name: 'Venue', icon: MapPin, color: 'bg-blue-500' },
    { id: 'catering', name: 'Catering', icon: ChefHat, color: 'bg-green-500' },
    { id: 'photography', name: 'Photography', icon: Camera, color: 'bg-purple-500' },
    { id: 'decoration', name: 'Decoration', icon: Palette, color: 'bg-pink-500' },
    { id: 'makeup', name: 'Makeup', icon: Sparkles, color: 'bg-orange-500' },
    { id: 'music', name: 'Music Band', icon: Music, color: 'bg-red-500' },
    { id: 'vehicle', name: 'Vehicle', icon: Car, color: 'bg-indigo-500' },
    { id: 'florist', name: 'Florist', icon: Flower, color: 'bg-emerald-500' },
    { id: 'bakery', name: 'Bakery', icon: Cake, color: 'bg-yellow-500' },
    { id: 'entertainment', name: 'Entertainment', icon: Mic, color: 'bg-teal-500' },
    { id: 'freelancer', name: 'Freelancer', icon: User, color: 'bg-gray-500' }
  ];

  const mockProviders: ServiceProvider[] = [
    {
      id: '1',
      name: 'Royal Palace Gardens',
      category: 'venue',
      rating: 4.8,
      reviews: 245,
      price: 150000,
      priceUnit: 'per day',
      location: 'Delhi',
      image: '/api/placeholder/300/200',
      verified: true,
      availability: 'Available',
      description: 'Luxurious wedding venue with beautiful gardens and modern amenities',
      features: ['AC Hall', 'Parking', 'Catering Kitchen', 'Bridal Room']
    },
    {
      id: '2',
      name: 'Spice Route Catering',
      category: 'catering',
      rating: 4.7,
      reviews: 189,
      price: 1200,
      priceUnit: 'per plate',
      location: 'Mumbai',
      image: '/api/placeholder/300/200',
      verified: true,
      availability: 'Available',
      description: 'Multi-cuisine catering with traditional and modern dishes',
      features: ['Veg & Non-Veg', 'Live Counters', 'Custom Menu', 'Service Staff']
    },
    {
      id: '3',
      name: 'Capture Moments Studio',
      category: 'photography',
      rating: 4.9,
      reviews: 156,
      price: 85000,
      priceUnit: 'per event',
      location: 'Bangalore',
      image: '/api/placeholder/300/200',
      verified: true,
      availability: 'Available',
      description: 'Professional wedding photography with creative storytelling',
      features: ['Pre-wedding Shoot', 'Candid Photography', 'Video Coverage', 'Drone Shots']
    },
    {
      id: '4',
      name: 'Bridal Glow Makeup',
      category: 'makeup',
      rating: 4.6,
      reviews: 98,
      price: 25000,
      priceUnit: 'per session',
      location: 'Pune',
      image: '/api/placeholder/300/200',
      verified: true,
      availability: 'Available',
      description: 'Professional bridal makeup with premium products',
      features: ['Bridal Makeup', 'Groom Makeup', 'Mehendi', 'Trial Session']
    }
  ];

  const addEvent = (eventType: string) => {
    if (!selectedEvents.includes(eventType)) {
      setSelectedEvents([...selectedEvents, eventType]);
      const eventName = eventTypes.find(e => e.id === eventType)?.name || eventType;
      const newEvent: Event = {
        id: eventType,
        name: eventName,
        date: '',
        budget: 0,
        status: 'planning'
      };
      setEvents([...events, newEvent]);
    }
  };

  const updateEvent = (eventId: string, field: keyof Event, value: any) => {
    setEvents(events.map(event => 
      event.id === eventId ? { ...event, [field]: value } : event
    ));
  };

  const addToCart = (providerId: string) => {
    if (!cartItems.includes(providerId)) {
      setCartItems([...cartItems, providerId]);
    }
  };

  const removeFromCart = (providerId: string) => {
    setCartItems(cartItems.filter(id => id !== providerId));
  };

  const filteredProviders = mockProviders.filter(provider => {
    const matchesCategory = provider.category === activeCategory;
    const matchesSearch = provider.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         provider.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = !filterLocation || provider.location.toLowerCase().includes(filterLocation.toLowerCase());
    const matchesBudget = !filterBudget || provider.price <= parseInt(filterBudget);
    
    return matchesCategory && matchesSearch && matchesLocation && matchesBudget;
  });

  const totalBudget = events.reduce((sum, event) => sum + event.budget, 0);
  const cartTotal = cartItems.reduce((sum, itemId) => {
    const provider = mockProviders.find(p => p.id === itemId);
    return sum + (provider?.price || 0);
  }, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                Wedding Planning Dashboard
              </h1>
              <p className="text-muted-foreground">Client ID: {clientId}</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" className="relative">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Cart
                {cartItems.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center">
                    {cartItems.length}
                  </Badge>
                )}
              </Button>
              <Button variant="outline">
                <Wallet className="h-4 w-4 mr-2" />
                Wallet
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Event Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Select Your Events
            </CardTitle>
            <CardDescription>
              Choose the events you want to plan and set dates & budgets
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Event Type Selection */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
              {eventTypes.map(eventType => {
                const Icon = eventType.icon;
                const isSelected = selectedEvents.includes(eventType.id);
                
                return (
                  <Card
                    key={eventType.id}
                    className={`cursor-pointer transition-all ${
                      isSelected 
                        ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white' 
                        : 'hover:shadow-md'
                    }`}
                    onClick={() => addEvent(eventType.id)}
                  >
                    <CardContent className="p-4 text-center">
                      <Icon className="h-8 w-8 mx-auto mb-2" />
                      <p className="font-medium">{eventType.name}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Selected Events Configuration */}
            {events.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Configure Your Events</h3>
                {events.map(event => (
                  <Card key={event.id} className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                      <div>
                        <h4 className="font-medium">{event.name}</h4>
                        <Badge className={
                          event.status === 'completed' ? 'bg-green-500' :
                          event.status === 'booked' ? 'bg-blue-500' : 'bg-gray-500'
                        }>
                          {event.status}
                        </Badge>
                      </div>
                      <div>
                        <label className="text-sm font-medium">Date</label>
                        <Input
                          type="date"
                          value={event.date}
                          onChange={(e) => updateEvent(event.id, 'date', e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Budget (₹)</label>
                        <Input
                          type="number"
                          value={event.budget}
                          onChange={(e) => updateEvent(event.id, 'budget', parseInt(e.target.value) || 0)}
                          placeholder="Enter budget"
                        />
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Status</p>
                        <select
                          value={event.status}
                          onChange={(e) => updateEvent(event.id, 'status', e.target.value)}
                          className="px-2 py-1 border rounded text-sm"
                        >
                          <option value="planning">Planning</option>
                          <option value="booked">Booked</option>
                          <option value="completed">Completed</option>
                        </select>
                      </div>
                    </div>
                  </Card>
                ))}
                
                <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Total Budget:</span>
                    <span className="text-2xl font-bold text-pink-600">₹{totalBudget.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Service Categories */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Service Categories</CardTitle>
            <CardDescription>
              Browse and book services for your wedding events
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-11 gap-3">
              {serviceCategories.map(category => {
                const Icon = category.icon;
                const isActive = activeCategory === category.id;
                
                return (
                  <Card
                    key={category.id}
                    className={`cursor-pointer transition-all ${
                      isActive 
                        ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white' 
                        : 'hover:shadow-md'
                    }`}
                    onClick={() => setActiveCategory(category.id)}
                  >
                    <CardContent className="p-3 text-center">
                      <div className={`w-8 h-8 rounded-full ${isActive ? 'bg-white/20' : category.color} flex items-center justify-center mx-auto mb-2`}>
                        <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-white'}`} />
                      </div>
                      <p className="text-xs font-medium">{category.name}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Input
                placeholder="Filter by location..."
                value={filterLocation}
                onChange={(e) => setFilterLocation(e.target.value)}
              />
              <Input
                type="number"
                placeholder="Max budget..."
                value={filterBudget}
                onChange={(e) => setFilterBudget(e.target.value)}
              />
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Service Providers */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {filteredProviders.map(provider => (
            <Card key={provider.id} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <img 
                  src={provider.image} 
                  alt={provider.name}
                  className="w-full h-48 object-cover"
                />
                {provider.verified && (
                  <Badge className="absolute top-3 left-3 bg-green-500">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                )}
                <Badge className="absolute top-3 right-3 bg-blue-500">
                  {provider.availability}
                </Badge>
              </div>
              
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-lg">{provider.name}</h3>
                    <p className="text-sm text-muted-foreground capitalize">{provider.category}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{provider.rating}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">({provider.reviews} reviews)</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-1 mb-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{provider.location}</span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">{provider.description}</p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {provider.features.slice(0, 3).map(feature => (
                    <Badge key={feature} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                  {provider.features.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{provider.features.length - 3} more
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-lg font-bold text-pink-600">
                      ₹{provider.price.toLocaleString()}
                    </span>
                    <span className="text-sm text-muted-foreground ml-1">
                      {provider.priceUnit}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex gap-1">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => addToCart(provider.id)}
                    disabled={cartItems.includes(provider.id)}
                    className={`${
                      cartItems.includes(provider.id)
                        ? 'bg-green-500 hover:bg-green-600'
                        : 'bg-gradient-to-r from-pink-500 to-purple-600'
                    }`}
                  >
                    {cartItems.includes(provider.id) ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Added
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="h-4 w-4 mr-1" />
                        Add to Cart
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Cart Summary */}
        {cartItems.length > 0 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Cart Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {cartItems.map(itemId => {
                  const provider = mockProviders.find(p => p.id === itemId);
                  if (!provider) return null;
                  
                  return (
                    <div key={itemId} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{provider.name}</h4>
                        <p className="text-sm text-muted-foreground capitalize">{provider.category}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold">₹{provider.price.toLocaleString()}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeFromCart(itemId)}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  );
                })}
                
                <div className="border-t pt-3">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-semibold">Total:</span>
                    <span className="text-2xl font-bold text-pink-600">₹{cartTotal.toLocaleString()}</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <Button variant="outline">
                      <CreditCard className="h-4 w-4 mr-2" />
                      Pay with Card
                    </Button>
                    <Button variant="outline">
                      <Phone className="h-4 w-4 mr-2" />
                      UPI Payment
                    </Button>
                    <Button className="bg-gradient-to-r from-pink-500 to-purple-600">
                      <Wallet className="h-4 w-4 mr-2" />
                      Pay from Wallet
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Wallet & Financing */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="h-5 w-5" />
                Wallet & Offers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">Wallet Balance</span>
                    <span className="text-xl font-bold text-green-600">₹25,000</span>
                  </div>
                  <Button size="sm" variant="outline">Add Money</Button>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Active Offers</h4>
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <p className="text-sm font-medium">Wedding Special</p>
                    <p className="text-xs text-muted-foreground">Get 10% cashback on bookings above ₹50,000</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Financing Options
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-medium mb-2">Wedding Loan</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Get instant approval for wedding expenses
                  </p>
                  <div className="flex justify-between text-sm">
                    <span>Interest Rate:</span>
                    <span className="font-medium">12% per annum</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Max Amount:</span>
                    <span className="font-medium">₹10,00,000</span>
                  </div>
                  <Button size="sm" className="w-full mt-3">Apply Now</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;