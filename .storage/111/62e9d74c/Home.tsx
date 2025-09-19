import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { 
  Heart, 
  Star, 
  MapPin, 
  Calendar, 
  Users, 
  Camera, 
  Music, 
  ChefHat, 
  Sparkles,
  Building,
  Flower,
  Car,
  ArrowRight,
  CheckCircle,
  Trophy,
  Shield,
  Clock,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';

const Home: React.FC = () => {
  const generateDemoClientId = () => {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `DEMO${timestamp}${random}`;
  };

  const featuredVendors = [
    {
      id: 1,
      name: 'Royal Palace Gardens',
      category: 'Wedding Venue',
      rating: 4.8,
      reviews: 234,
      price: '₹2,50,000',
      location: 'Udaipur, Rajasthan',
      image: '/api/placeholder/400/300',
      verified: true
    },
    {
      id: 2,
      name: 'Maharaja Catering',
      category: 'Catering Services',
      rating: 4.7,
      reviews: 189,
      price: '₹1,200/plate',
      location: 'Jaipur, Rajasthan',
      image: '/api/placeholder/400/300',
      verified: true
    },
    {
      id: 3,
      name: 'Vivah Photography',
      category: 'Wedding Photography',
      rating: 4.9,
      reviews: 156,
      price: '₹85,000',
      location: 'Mumbai, Maharashtra',
      image: '/api/placeholder/400/300',
      verified: true
    }
  ];

  const services = [
    { icon: Building, name: 'Venues', count: '500+', color: 'bg-orange-500' },
    { icon: Camera, name: 'Photography', count: '200+', color: 'bg-red-500' },
    { icon: ChefHat, name: 'Catering', count: '300+', color: 'bg-yellow-500' },
    { icon: Sparkles, name: 'Makeup', count: '150+', color: 'bg-pink-500' },
    { icon: Music, name: 'Music & DJ', count: '100+', color: 'bg-blue-500' },
    { icon: Flower, name: 'Decoration', count: '250+', color: 'bg-green-500' },
    { icon: Car, name: 'Transportation', count: '80+', color: 'bg-purple-500' },
    { icon: Users, name: 'Pandit Ji', count: '50+', color: 'bg-saffron-500' }
  ];

  const testimonials = [
    {
      name: 'Priya & Rahul',
      location: 'Delhi',
      text: 'UTSAVA made our wedding planning so easy! Found amazing vendors and everything was perfect.',
      rating: 5,
      image: '/api/placeholder/100/100'
    },
    {
      name: 'Anjali & Vikram',
      location: 'Mumbai',
      text: 'Best platform for Indian weddings. Authentic vendors and great service quality.',
      rating: 5,
      image: '/api/placeholder/100/100'
    },
    {
      name: 'Meera & Arjun',
      location: 'Bangalore',
      text: 'Our dream wedding came true with UTSAVA. Highly recommend to all couples!',
      rating: 5,
      image: '/api/placeholder/100/100'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center bg-gradient-to-r from-orange-100 via-red-100 to-pink-100 border-b-4 border-orange-200">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-200/20 to-red-200/20"></div>
        <div className="relative max-w-6xl mx-auto">
          <div className="flex justify-center items-center mb-6">
            <span className="text-6xl mr-4">🕉</span>
            <div className="text-center">
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent mb-2">
                UTSAVA
              </h1>
              <p className="text-2xl text-orange-700 font-bold">शुभ विवाह</p>
            </div>
            <span className="text-6xl ml-4">🕉</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-orange-800 mb-4">
            Your Dream Indian Wedding Starts Here
          </h2>
          <p className="text-xl text-orange-700 mb-8 max-w-3xl mx-auto">
            Plan your perfect wedding with authentic Indian traditions. Connect with verified vendors, 
            explore beautiful venues, and create memories that last a lifetime.
          </p>
          
          <div className="flex justify-center space-x-6 text-4xl mb-8">
            <span>🌺</span>
            <span>💒</span>
            <span>💍</span>
            <span>🎊</span>
            <span>🌺</span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/client-registration">
              <Button size="lg" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-4 text-lg shadow-xl">
                <Heart className="mr-2 h-5 w-5" />
                Start Planning Your Wedding
              </Button>
            </Link>
            <Link to={`/client-dashboard/${generateDemoClientId()}`}>
              <Button size="lg" variant="outline" className="border-2 border-orange-400 text-orange-700 hover:bg-orange-100 px-8 py-4 text-lg">
                <Calendar className="mr-2 h-5 w-5" />
                Explore Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-orange-50 to-red-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-orange-800 mb-4">Wedding Services</h2>
            <p className="text-xl text-orange-700">Everything you need for your perfect Indian wedding</p>
            <div className="flex justify-center mt-4 space-x-2 text-2xl">
              <span>🎭</span>
              <span>🎪</span>
              <span>🎨</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="text-center hover:shadow-xl transition-all border-2 border-orange-200 bg-gradient-to-br from-white to-orange-50">
                  <CardContent className="p-6">
                    <div className={`${service.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="font-bold text-lg text-orange-800 mb-2">{service.name}</h3>
                    <p className="text-orange-600 font-medium">{service.count} Vendors</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Vendors Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-red-50 to-pink-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-red-800 mb-4">Featured Wedding Vendors</h2>
            <p className="text-xl text-red-700">Handpicked vendors for your special day</p>
            <div className="flex justify-center mt-4 space-x-2 text-2xl">
              <span>⭐</span>
              <span>🏆</span>
              <span>⭐</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredVendors.map((vendor) => (
              <Card key={vendor.id} className="overflow-hidden hover:shadow-2xl transition-all border-2 border-red-200 bg-gradient-to-br from-white to-red-50">
                <div className="relative">
                  <img 
                    src={vendor.image} 
                    alt={vendor.name}
                    className="w-full h-48 object-cover"
                  />
                  {vendor.verified && (
                    <Badge className="absolute top-3 left-3 bg-green-500 shadow-lg">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl text-red-800 mb-2">{vendor.name}</h3>
                  <p className="text-red-600 mb-3 font-medium">{vendor.category}</p>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="ml-1 font-medium text-red-800">{vendor.rating}</span>
                    </div>
                    <span className="text-red-600">({vendor.reviews} reviews)</span>
                  </div>
                  
                  <div className="flex items-center gap-1 mb-4">
                    <MapPin className="h-4 w-4 text-red-500" />
                    <span className="text-red-600">{vendor.location}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-red-600">{vendor.price}</span>
                    <Button className="bg-gradient-to-r from-red-500 to-pink-500">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-yellow-50 to-orange-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-yellow-800 mb-4">Why Choose UTSAVA?</h2>
            <p className="text-xl text-yellow-700">Making Indian weddings magical since day one</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center border-2 border-yellow-200 bg-gradient-to-br from-white to-yellow-50">
              <CardContent className="p-6">
                <Shield className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="font-bold text-lg text-yellow-800 mb-2">Verified Vendors</h3>
                <p className="text-yellow-700">All vendors are thoroughly verified and background checked</p>
              </CardContent>
            </Card>
            
            <Card className="text-center border-2 border-orange-200 bg-gradient-to-br from-white to-orange-50">
              <CardContent className="p-6">
                <Trophy className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
                <h3 className="font-bold text-lg text-orange-800 mb-2">Best Quality</h3>
                <p className="text-orange-700">Premium quality services for your special moments</p>
              </CardContent>
            </Card>
            
            <Card className="text-center border-2 border-red-200 bg-gradient-to-br from-white to-red-50">
              <CardContent className="p-6">
                <Clock className="h-16 w-16 text-blue-500 mx-auto mb-4" />
                <h3 className="font-bold text-lg text-red-800 mb-2">24/7 Support</h3>
                <p className="text-red-700">Round the clock customer support for all your needs</p>
              </CardContent>
            </Card>
            
            <Card className="text-center border-2 border-pink-200 bg-gradient-to-br from-white to-pink-50">
              <CardContent className="p-6">
                <Heart className="h-16 w-16 text-pink-500 mx-auto mb-4" />
                <h3 className="font-bold text-lg text-pink-800 mb-2">Personalized</h3>
                <p className="text-pink-700">Customized wedding planning according to your traditions</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-pink-50 to-purple-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-pink-800 mb-4">Happy Couples</h2>
            <p className="text-xl text-pink-700">What our clients say about their UTSAVA experience</p>
            <div className="flex justify-center mt-4 space-x-2 text-2xl">
              <span>💕</span>
              <span>👰</span>
              <span>🤵</span>
              <span>💕</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 border-pink-200 bg-gradient-to-br from-white to-pink-50">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full border-2 border-pink-300"
                    />
                    <div className="ml-4">
                      <h4 className="font-bold text-pink-800">{testimonial.name}</h4>
                      <p className="text-pink-600 text-sm">{testimonial.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <p className="text-pink-700 italic">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Plan Your Dream Wedding?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of couples who trusted UTSAVA for their special day
          </p>
          
          <div className="flex justify-center space-x-4 text-3xl mb-8">
            <span>🎉</span>
            <span>💒</span>
            <span>👰</span>
            <span>🤵</span>
            <span>🎉</span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/client-registration">
              <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 text-lg shadow-xl">
                <Heart className="mr-2 h-5 w-5" />
                Start Your Journey
              </Button>
            </Link>
            <Link to="/vendor-onboarding">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-red-600 px-8 py-4 text-lg">
                <Users className="mr-2 h-5 w-5" />
                Join as Vendor
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-orange-800 to-red-800 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <span className="text-2xl mr-2">🕉</span>
                <div>
                  <h3 className="text-2xl font-bold">UTSAVA</h3>
                  <p className="text-orange-200">शुभ विवाह</p>
                </div>
              </div>
              <p className="text-orange-200">
                Making Indian weddings magical with authentic traditions and modern convenience.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Services</h4>
              <ul className="space-y-2 text-orange-200">
                <li>Wedding Venues</li>
                <li>Photography</li>
                <li>Catering Services</li>
                <li>Decoration</li>
                <li>Music & Entertainment</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Support</h4>
              <ul className="space-y-2 text-orange-200">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Terms of Service</li>
                <li>Privacy Policy</li>
                <li>Refund Policy</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Connect</h4>
              <div className="space-y-2 text-orange-200">
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  <span>hello@utsava.com</span>
                </div>
              </div>
              <div className="flex space-x-4 mt-4">
                <Facebook className="h-6 w-6 text-orange-200 hover:text-white cursor-pointer" />
                <Instagram className="h-6 w-6 text-orange-200 hover:text-white cursor-pointer" />
                <Twitter className="h-6 w-6 text-orange-200 hover:text-white cursor-pointer" />
              </div>
            </div>
          </div>
          
          <div className="border-t border-orange-600 mt-8 pt-8 text-center text-orange-200">
            <p>&copy; 2024 UTSAVA. All rights reserved. Made with ❤️ for Indian weddings.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;