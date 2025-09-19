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
    { icon: Building, name: 'Venues', count: '500+', color: 'bg-gold' },
    { icon: Camera, name: 'Photography', count: '200+', color: 'bg-deep-maroon' },
    { icon: ChefHat, name: 'Catering', count: '300+', color: 'bg-sage-green' },
    { icon: Sparkles, name: 'Makeup', count: '150+', color: 'bg-blush-pink' },
    { icon: Music, name: 'Music & DJ', count: '100+', color: 'bg-gold' },
    { icon: Flower, name: 'Decoration', count: '250+', color: 'bg-sage-green' },
    { icon: Car, name: 'Transportation', count: '80+', color: 'bg-deep-maroon' },
    { icon: Users, name: 'Pandit Ji', count: '50+', color: 'bg-gold' }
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
    <div className="min-h-screen bg-ivory-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center bg-wedding-gradient">
        <div className="absolute inset-0 bg-gradient-to-br from-blush-pink/30 via-ivory-white/50 to-sage-green/30"></div>
        <div className="relative max-w-6xl mx-auto">
          <div className="flex justify-center items-center mb-8">
            <span className="text-6xl mr-4">🕉</span>
            <div className="text-center">
              <h1 className="text-6xl md:text-8xl font-heading font-bold text-deep-maroon mb-2">
                UTSAVA
              </h1>
              <p className="text-3xl font-script text-gold">शुभ विवाह</p>
            </div>
            <span className="text-6xl ml-4">🕉</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-heading font-semibold text-deep-maroon mb-6">
            Your Dream Indian Wedding Starts Here
          </h2>
          <p className="text-xl font-body text-gray-700 mb-10 max-w-4xl mx-auto leading-relaxed">
            Plan your perfect wedding with authentic Indian traditions. Connect with verified vendors, 
            explore beautiful venues, and create memories that last a lifetime.
          </p>
          
          <div className="flex justify-center space-x-8 text-5xl mb-10">
            <span>🌺</span>
            <span>💒</span>
            <span>💍</span>
            <span>🎊</span>
            <span>🌺</span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/client-registration">
              <Button size="lg" className="bg-gold-gradient hover:shadow-wedding text-white px-10 py-4 text-lg font-body font-semibold rounded-full shadow-elegant">
                <Heart className="mr-3 h-6 w-6" />
                Start Planning Your Wedding
              </Button>
            </Link>
            <Link to={`/client-dashboard/${generateDemoClientId()}`}>
              <Button size="lg" variant="outline" className="border-2 border-gold text-gold hover:bg-gold hover:text-white px-10 py-4 text-lg font-body font-semibold rounded-full">
                <Calendar className="mr-3 h-6 w-6" />
                Explore Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-ivory-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-heading font-bold text-deep-maroon mb-6">Wedding Services</h2>
            <p className="text-xl font-body text-gray-700 mb-6">Everything you need for your perfect Indian wedding</p>
            <div className="flex justify-center mt-6 space-x-3 text-3xl">
              <span>🎭</span>
              <span>🎪</span>
              <span>🎨</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="text-center hover:shadow-wedding transition-all duration-300 border-2 border-gold/20 bg-white rounded-2xl group">
                  <CardContent className="p-8">
                    <div className={`${service.color} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="font-heading font-bold text-xl text-deep-maroon mb-3">{service.name}</h3>
                    <p className="text-gold font-body font-semibold text-lg">{service.count} Vendors</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Vendors Section */}
      <section className="py-20 px-4 bg-blush-pink/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-heading font-bold text-deep-maroon mb-6">Featured Wedding Vendors</h2>
            <p className="text-xl font-body text-gray-700 mb-6">Handpicked vendors for your special day</p>
            <div className="flex justify-center mt-6 space-x-3 text-3xl">
              <span>⭐</span>
              <span>🏆</span>
              <span>⭐</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredVendors.map((vendor) => (
              <Card key={vendor.id} className="overflow-hidden hover:shadow-wedding transition-all duration-300 border-2 border-gold/20 bg-white rounded-2xl group">
                <div className="relative">
                  <img 
                    src={vendor.image} 
                    alt={vendor.name}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {vendor.verified && (
                    <Badge className="absolute top-4 left-4 bg-sage-green text-white shadow-lg">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>
                <CardContent className="p-8">
                  <h3 className="font-heading font-bold text-2xl text-deep-maroon mb-3">{vendor.name}</h3>
                  <p className="text-gold font-body font-semibold mb-4">{vendor.category}</p>
                  
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="ml-2 font-body font-semibold text-deep-maroon">{vendor.rating}</span>
                    </div>
                    <span className="text-gray-600 font-body">({vendor.reviews} reviews)</span>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-6">
                    <MapPin className="h-5 w-5 text-sage-green" />
                    <span className="text-gray-700 font-body">{vendor.location}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-heading font-bold text-gold">{vendor.price}</span>
                    <Button className="bg-gold-gradient hover:shadow-elegant text-white rounded-full px-6">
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
      <section className="py-20 px-4 bg-sage-green/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-heading font-bold text-deep-maroon mb-6">Why Choose UTSAVA?</h2>
            <p className="text-xl font-body text-gray-700">Making Indian weddings magical since day one</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center border-2 border-sage-green/30 bg-white rounded-2xl hover:shadow-wedding transition-all duration-300">
              <CardContent className="p-8">
                <Shield className="h-20 w-20 text-sage-green mx-auto mb-6" />
                <h3 className="font-heading font-bold text-xl text-deep-maroon mb-4">Verified Vendors</h3>
                <p className="text-gray-700 font-body">All vendors are thoroughly verified and background checked</p>
              </CardContent>
            </Card>
            
            <Card className="text-center border-2 border-gold/30 bg-white rounded-2xl hover:shadow-wedding transition-all duration-300">
              <CardContent className="p-8">
                <Trophy className="h-20 w-20 text-gold mx-auto mb-6" />
                <h3 className="font-heading font-bold text-xl text-deep-maroon mb-4">Best Quality</h3>
                <p className="text-gray-700 font-body">Premium quality services for your special moments</p>
              </CardContent>
            </Card>
            
            <Card className="text-center border-2 border-deep-maroon/30 bg-white rounded-2xl hover:shadow-wedding transition-all duration-300">
              <CardContent className="p-8">
                <Clock className="h-20 w-20 text-deep-maroon mx-auto mb-6" />
                <h3 className="font-heading font-bold text-xl text-deep-maroon mb-4">24/7 Support</h3>
                <p className="text-gray-700 font-body">Round the clock customer support for all your needs</p>
              </CardContent>
            </Card>
            
            <Card className="text-center border-2 border-blush-pink/50 bg-white rounded-2xl hover:shadow-wedding transition-all duration-300">
              <CardContent className="p-8">
                <Heart className="h-20 w-20 text-blush-pink mx-auto mb-6" />
                <h3 className="font-heading font-bold text-xl text-deep-maroon mb-4">Personalized</h3>
                <p className="text-gray-700 font-body">Customized wedding planning according to your traditions</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-ivory-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-heading font-bold text-deep-maroon mb-6">Happy Couples</h2>
            <p className="text-xl font-body text-gray-700 mb-6">What our clients say about their UTSAVA experience</p>
            <div className="flex justify-center mt-6 space-x-3 text-3xl">
              <span>💕</span>
              <span>👰</span>
              <span>🤵</span>
              <span>💕</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-2 border-blush-pink/30 bg-white rounded-2xl hover:shadow-wedding transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full border-3 border-gold shadow-md"
                    />
                    <div className="ml-4">
                      <h4 className="font-heading font-bold text-lg text-deep-maroon">{testimonial.name}</h4>
                      <p className="text-gold font-body">{testimonial.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <p className="text-gray-700 font-body italic leading-relaxed">"{testimonial.text}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-maroon-gradient text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-heading font-bold mb-6">Ready to Plan Your Dream Wedding?</h2>
          <p className="text-xl font-body mb-10 opacity-90">
            Join thousands of couples who trusted UTSAVA for their special day
          </p>
          
          <div className="flex justify-center space-x-4 text-4xl mb-10">
            <span>🎉</span>
            <span>💒</span>
            <span>👰</span>
            <span>🤵</span>
            <span>🎉</span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/client-registration">
              <Button size="lg" className="bg-white text-deep-maroon hover:bg-ivory-white px-10 py-4 text-lg font-body font-semibold rounded-full shadow-elegant">
                <Heart className="mr-3 h-6 w-6" />
                Start Your Journey
              </Button>
            </Link>
            <Link to="/vendor-onboarding">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-deep-maroon px-10 py-4 text-lg font-body font-semibold rounded-full">
                <Users className="mr-3 h-6 w-6" />
                Join as Vendor
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-deep-maroon text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div>
              <div className="flex items-center mb-6">
                <span className="text-3xl mr-3">🕉</span>
                <div>
                  <h3 className="text-3xl font-heading font-bold">UTSAVA</h3>
                  <p className="text-gold font-script text-lg">शुभ विवाह</p>
                </div>
              </div>
              <p className="text-blush-pink font-body leading-relaxed">
                Making Indian weddings magical with authentic traditions and modern convenience.
              </p>
            </div>
            
            <div>
              <h4 className="font-heading font-bold text-xl mb-6 text-gold">Services</h4>
              <ul className="space-y-3 text-blush-pink font-body">
                <li>Wedding Venues</li>
                <li>Photography</li>
                <li>Catering Services</li>
                <li>Decoration</li>
                <li>Music & Entertainment</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-heading font-bold text-xl mb-6 text-gold">Support</h4>
              <ul className="space-y-3 text-blush-pink font-body">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Terms of Service</li>
                <li>Privacy Policy</li>
                <li>Refund Policy</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-heading font-bold text-xl mb-6 text-gold">Connect</h4>
              <div className="space-y-4 text-blush-pink font-body">
                <div className="flex items-center">
                  <Phone className="h-5 w-5 mr-3" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 mr-3" />
                  <span>hello@utsava.com</span>
                </div>
              </div>
              <div className="flex space-x-4 mt-6">
                <Facebook className="h-8 w-8 text-blush-pink hover:text-gold cursor-pointer transition-colors" />
                <Instagram className="h-8 w-8 text-blush-pink hover:text-gold cursor-pointer transition-colors" />
                <Twitter className="h-8 w-8 text-blush-pink hover:text-gold cursor-pointer transition-colors" />
              </div>
            </div>
          </div>
          
          <div className="border-t border-gold/30 mt-12 pt-8 text-center text-blush-pink font-body">
            <p>&copy; 2024 UTSAVA. All rights reserved. Made with ❤️ for Indian weddings.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;