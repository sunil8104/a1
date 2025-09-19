import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Heart, 
  Share2,
  Calendar,
  Users,
  Camera,
  Award,
  Clock,
  CheckCircle
} from 'lucide-react';

const VendorProfile: React.FC = () => {
  const { id } = useParams();

  const vendor = {
    id: 1,
    name: 'Royal Palace Gardens',
    category: 'Wedding Venue',
    rating: 4.9,
    reviews: 234,
    price: '₹2,50,000',
    location: 'Mumbai, Maharashtra',
    phone: '+91 98765 43210',
    email: 'info@royalpalacegardens.com',
    website: 'www.royalpalacegardens.com',
    description: 'Royal Palace Gardens is a premier wedding venue offering luxurious celebrations in the heart of Mumbai. With stunning architecture, beautiful gardens, and world-class amenities, we create unforgettable wedding experiences.',
    images: [
      '/api/placeholder/800/400',
      '/api/placeholder/400/300',
      '/api/placeholder/400/300',
      '/api/placeholder/400/300'
    ],
    features: [
      'Air Conditioned Halls',
      'Outdoor Garden Area',
      'Valet Parking',
      'Bridal Suite',
      'Professional Sound System',
      'LED Lighting',
      'Catering Kitchen',
      'Guest Accommodation'
    ],
    packages: [
      {
        name: 'Silver Package',
        price: '₹1,50,000',
        guests: '200-300',
        includes: ['Basic Decoration', 'Sound System', 'Parking', 'Basic Lighting']
      },
      {
        name: 'Gold Package',
        price: '₹2,50,000',
        guests: '300-500',
        includes: ['Premium Decoration', 'Professional Sound & Lighting', 'Valet Parking', 'Bridal Suite', 'Welcome Drinks']
      },
      {
        name: 'Platinum Package',
        price: '₹3,50,000',
        guests: '500+',
        includes: ['Luxury Decoration', 'Premium Sound & Lighting', 'Valet Parking', 'Bridal Suite', 'Welcome Drinks', 'Photography Setup', 'Guest Accommodation']
      }
    ]
  };

  const reviews = [
    {
      id: 1,
      name: 'Priya & Rahul',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Absolutely stunning venue! The staff was incredibly helpful and the gardens were perfect for our outdoor ceremony.'
    },
    {
      id: 2,
      name: 'Anjali Sharma',
      rating: 5,
      date: '1 month ago',
      comment: 'Royal Palace Gardens exceeded our expectations. The decoration was beautiful and everything was perfectly organized.'
    },
    {
      id: 3,
      name: 'Vikram Singh',
      rating: 4,
      date: '2 months ago',
      comment: 'Great venue with excellent facilities. The catering arrangements were top-notch. Highly recommended!'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative">
        <img 
          src={vendor.images[0]} 
          alt={vendor.name}
          className="w-full h-96 object-cover rounded-lg"
        />
        <div className="absolute top-4 right-4 flex gap-2">
          <Button variant="outline" size="icon" className="bg-white/80 hover:bg-white">
            <Share2 className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="bg-white/80 hover:bg-white">
            <Heart className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Vendor Info */}
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl">{vendor.name}</CardTitle>
                  <CardDescription className="text-lg">{vendor.category}</CardDescription>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{vendor.rating}</span>
                      <span className="text-muted-foreground">({vendor.reviews} reviews)</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{vendor.location}</span>
                    </div>
                  </div>
                </div>
                <Badge className="bg-green-500">Verified</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{vendor.description}</p>
              <div className="flex flex-wrap gap-2">
                {vendor.features.map((feature, index) => (
                  <Badge key={index} variant="outline" className="flex items-center gap-1">
                    <CheckCircle className="h-3 w-3" />
                    {feature}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="gallery" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="gallery">Gallery</TabsTrigger>
              <TabsTrigger value="packages">Packages</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>
            
            <TabsContent value="gallery" className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {vendor.images.slice(1).map((image, index) => (
                  <img 
                    key={index}
                    src={image} 
                    alt={`${vendor.name} ${index + 1}`}
                    className="w-full h-48 object-cover rounded-lg hover:scale-105 transition-transform cursor-pointer"
                  />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="packages" className="space-y-4">
              <div className="grid gap-4">
                {vendor.packages.map((pkg, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{pkg.name}</CardTitle>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-pink-600">{pkg.price}</div>
                          <div className="text-sm text-muted-foreground">{pkg.guests} guests</div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-2">
                        {pkg.includes.map((item, itemIndex) => (
                          <div key={itemIndex} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm">{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="reviews" className="space-y-4">
              {reviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold">{review.name}</h4>
                        <div className="flex items-center gap-1">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-muted-foreground">{review.date}</span>
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Contact Card */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{vendor.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{vendor.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="h-4 w-4 text-muted-foreground" />
                <span>{vendor.website}</span>
              </div>
              <div className="pt-4 space-y-2">
                <Link to={`/booking/${vendor.id}`}>
                  <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-600">
                    <Calendar className="mr-2 h-4 w-4" />
                    Book Now
                  </Button>
                </Link>
                <Button variant="outline" className="w-full">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Now
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span>Capacity</span>
                </div>
                <span className="font-medium">500+ guests</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-muted-foreground" />
                  <span>Experience</span>
                </div>
                <span className="font-medium">10+ years</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>Response Time</span>
                </div>
                <span className="font-medium">Within 2 hours</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default VendorProfile;