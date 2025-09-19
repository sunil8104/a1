import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { 
  Search, 
  MapPin, 
  Star, 
  Heart, 
  Camera, 
  Utensils, 
  Music, 
  Palette,
  Building,
  Car,
  Flower,
  Cake,
  ArrowRight
} from 'lucide-react';

const Home: React.FC = () => {
  const categories = [
    { icon: Building, name: 'Venues', count: 150, color: 'bg-blue-500' },
    { icon: Camera, name: 'Photography', count: 89, color: 'bg-purple-500' },
    { icon: Utensils, name: 'Catering', count: 120, color: 'bg-green-500' },
    { icon: Music, name: 'Entertainment', count: 65, color: 'bg-orange-500' },
    { icon: Palette, name: 'Decoration', count: 78, color: 'bg-pink-500' },
    { icon: Car, name: 'Transportation', count: 45, color: 'bg-indigo-500' },
    { icon: Flower, name: 'Florists', count: 92, color: 'bg-rose-500' },
    { icon: Cake, name: 'Bakery', count: 56, color: 'bg-yellow-500' },
  ];

  const featuredVendors = [
    {
      id: 1,
      name: 'Royal Palace Gardens',
      category: 'Venue',
      rating: 4.9,
      reviews: 234,
      price: '₹2,50,000',
      image: '/api/placeholder/400/250',
      location: 'Mumbai, Maharashtra',
      badge: 'Premium'
    },
    {
      id: 2,
      name: 'Capture Moments Studio',
      category: 'Photography',
      rating: 4.8,
      reviews: 156,
      price: '₹85,000',
      image: '/api/placeholder/400/250',
      location: 'Delhi, NCR',
      badge: 'Popular'
    },
    {
      id: 3,
      name: 'Spice Route Catering',
      category: 'Catering',
      rating: 4.7,
      reviews: 189,
      price: '₹1,200/plate',
      image: '/api/placeholder/400/250',
      location: 'Bangalore, Karnataka',
      badge: 'Trending'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative px-8 py-16 md:py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Your Perfect Wedding
              <span className="block text-pink-200">Starts Here</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-pink-100">
              Discover, compare, and book the best wedding vendors in your city. 
              From venues to photographers, we've got everything covered.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/explore">
                <Button size="lg" className="bg-white text-purple-600 hover:bg-pink-50 font-semibold px-8">
                  Start Planning
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600 px-8">
                Browse Vendors
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-white rounded-xl shadow-lg p-6 border">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="What are you looking for?"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex-1">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Location"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              />
            </div>
          </div>
          <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 px-8">
            Search
          </Button>
        </div>
      </section>

      {/* Categories Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Browse by Category</h2>
          <Link to="/explore">
            <Button variant="outline">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card key={category.name} className="hover:shadow-lg transition-shadow cursor-pointer group">
                <CardContent className="p-6 text-center">
                  <div className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.count} vendors</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Featured Vendors */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Featured Vendors</h2>
          <Link to="/explore">
            <Button variant="outline">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {featuredVendors.map((vendor) => (
            <Card key={vendor.id} className="overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="relative">
                <img 
                  src={vendor.image} 
                  alt={vendor.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="absolute top-3 right-3 bg-white/80 hover:bg-white"
                >
                  <Heart className="h-4 w-4" />
                </Button>
                <Badge className={`absolute top-3 left-3 ${
                  vendor.badge === 'Premium' ? 'bg-yellow-500' :
                  vendor.badge === 'Popular' ? 'bg-blue-500' : 'bg-green-500'
                }`}>
                  {vendor.badge}
                </Badge>
              </div>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-lg">{vendor.name}</h3>
                    <p className="text-sm text-muted-foreground">{vendor.category}</p>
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
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-pink-600">{vendor.price}</span>
                  <Link to={`/vendor/${vendor.id}`}>
                    <Button size="sm" className="bg-gradient-to-r from-pink-500 to-purple-600">
                      View Details
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Trusted by Thousands</h2>
          <p className="text-muted-foreground">Join the growing community of happy couples</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-600 mb-1">10,000+</div>
            <div className="text-sm text-muted-foreground">Happy Couples</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-1">5,000+</div>
            <div className="text-sm text-muted-foreground">Verified Vendors</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-1">50+</div>
            <div className="text-sm text-muted-foreground">Cities Covered</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-600 mb-1">4.8★</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;