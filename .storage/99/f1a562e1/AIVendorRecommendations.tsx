import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Slider } from './ui/slider';
import { 
  Brain, 
  Star, 
  MapPin, 
  DollarSign, 
  Calendar, 
  Heart, 
  Camera, 
  Music, 
  ChefHat, 
  Building, 
  Palette, 
  Sparkles,
  TrendingUp,
  Users,
  Award,
  MessageCircle,
  Filter,
  RefreshCw,
  Zap
} from 'lucide-react';

interface VendorRecommendation {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviews: number;
  location: string;
  priceRange: string;
  matchScore: number;
  specialties: string[];
  availability: string;
  responseTime: string;
  image: string;
  portfolio: string[];
  aiInsights: string[];
}

interface AIVendorRecommendationsProps {
  clientId?: string;
  weddingDate?: string;
  budget?: number;
  location?: string;
}

const AIVendorRecommendations: React.FC<AIVendorRecommendationsProps> = ({
  clientId,
  weddingDate,
  budget = 500000,
  location = "Mumbai"
}) => {
  const [preferences, setPreferences] = useState({
    budget: [budget],
    style: 'traditional',
    priority: 'quality',
    guestCount: [200]
  });

  const [recommendations, setRecommendations] = useState<VendorRecommendation[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  const categories = [
    { id: 'all', name: 'All Categories', icon: Sparkles, color: 'purple' },
    { id: 'venue', name: 'Venues', icon: Building, color: 'blue' },
    { id: 'photography', name: 'Photography', icon: Camera, color: 'green' },
    { id: 'catering', name: 'Catering', icon: ChefHat, color: 'orange' },
    { id: 'decoration', name: 'Decoration', icon: Palette, color: 'pink' },
    { id: 'music', name: 'Music & DJ', icon: Music, color: 'yellow' }
  ];

  // Mock AI-powered vendor recommendations
  const generateRecommendations = () => {
    const mockVendors: VendorRecommendation[] = [
      {
        id: '1',
        name: 'Royal Palace Gardens',
        category: 'venue',
        rating: 4.9,
        reviews: 234,
        location: 'Bandra, Mumbai',
        priceRange: '₹2-5L',
        matchScore: 95,
        specialties: ['Traditional Weddings', 'Garden Setting', 'Royal Decor'],
        availability: 'Available',
        responseTime: '< 2 hours',
        image: '/api/placeholder/300/200',
        portfolio: ['/api/placeholder/150/100', '/api/placeholder/150/100'],
        aiInsights: [
          'Perfect match for traditional style preference',
          'Excellent reviews for similar budget range',
          'High availability for your preferred dates'
        ]
      },
      {
        id: '2',
        name: 'Capture Moments Studio',
        category: 'photography',
        rating: 4.8,
        reviews: 189,
        location: 'Andheri, Mumbai',
        priceRange: '₹80K-2L',
        matchScore: 92,
        specialties: ['Candid Photography', 'Pre-wedding Shoots', 'Drone Coverage'],
        availability: 'Available',
        responseTime: '< 1 hour',
        image: '/api/placeholder/300/200',
        portfolio: ['/api/placeholder/150/100', '/api/placeholder/150/100'],
        aiInsights: [
          'Top-rated for candid wedding photography',
          'Specializes in traditional Indian weddings',
          'Fast response time matches your urgency'
        ]
      },
      {
        id: '3',
        name: 'Spice Garden Catering',
        category: 'catering',
        rating: 4.7,
        reviews: 156,
        location: 'Juhu, Mumbai',
        priceRange: '₹800-1500/plate',
        matchScore: 89,
        specialties: ['Multi-cuisine', 'Live Counters', 'Dietary Options'],
        availability: 'Limited',
        responseTime: '< 3 hours',
        image: '/api/placeholder/300/200',
        portfolio: ['/api/placeholder/150/100', '/api/placeholder/150/100'],
        aiInsights: [
          'Excellent for guest count of 200+',
          'Specializes in traditional Indian cuisine',
          'Flexible menu options within budget'
        ]
      },
      {
        id: '4',
        name: 'Elite Event Decorators',
        category: 'decoration',
        rating: 4.6,
        reviews: 98,
        location: 'Powai, Mumbai',
        priceRange: '₹1-3L',
        matchScore: 87,
        specialties: ['Floral Arrangements', 'Stage Design', 'Lighting'],
        availability: 'Available',
        responseTime: '< 4 hours',
        image: '/api/placeholder/300/200',
        portfolio: ['/api/placeholder/150/100', '/api/placeholder/150/100'],
        aiInsights: [
          'Perfect for traditional wedding themes',
          'Excellent stage and mandap designs',
          'Within your decoration budget range'
        ]
      },
      {
        id: '5',
        name: 'Melodic Beats Entertainment',
        category: 'music',
        rating: 4.5,
        reviews: 67,
        location: 'Malad, Mumbai',
        priceRange: '₹25K-80K',
        matchScore: 85,
        specialties: ['Live Band', 'DJ Services', 'Sound System'],
        availability: 'Available',
        responseTime: '< 2 hours',
        image: '/api/placeholder/300/200',
        portfolio: ['/api/placeholder/150/100', '/api/placeholder/150/100'],
        aiInsights: [
          'Great for traditional and modern music mix',
          'Experienced with Indian wedding ceremonies',
          'Affordable within your entertainment budget'
        ]
      }
    ];

    // Filter by category if selected
    if (selectedCategory === 'all') {
      setRecommendations(mockVendors);
    } else {
      setRecommendations(mockVendors.filter(vendor => vendor.category === selectedCategory));
    }
  };

  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      generateRecommendations();
      setIsLoading(false);
    }, 1000);
  }, [selectedCategory, preferences]);

  const getCategoryIcon = (category: string) => {
    const categoryMap = {
      venue: Building,
      photography: Camera,
      catering: ChefHat,
      decoration: Palette,
      music: Music
    };
    return categoryMap[category as keyof typeof categoryMap] || Building;
  };

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 80) return 'text-blue-600 bg-blue-100';
    if (score >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center p-8">
          <div className="text-center">
            <div className="animate-spin h-8 w-8 border-4 border-purple-600 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-600">AI is analyzing vendors for you...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* AI Recommendation Header */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-purple-600" />
            AI Vendor Recommendations
            <Badge className="bg-purple-100 text-purple-800">
              <Sparkles className="h-3 w-3 mr-1" />
              Powered by AI
            </Badge>
          </CardTitle>
          <CardDescription>
            Personalized vendor suggestions based on your preferences, budget, and wedding style
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-3 bg-white rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600 mx-auto mb-2" />
              <p className="font-semibold text-green-600">95% Match</p>
              <p className="text-sm text-gray-600">Average compatibility</p>
            </div>
            <div className="text-center p-3 bg-white rounded-lg">
              <Users className="h-6 w-6 text-blue-600 mx-auto mb-2" />
              <p className="font-semibold text-blue-600">{recommendations.length} Vendors</p>
              <p className="text-sm text-gray-600">Curated for you</p>
            </div>
            <div className="text-center p-3 bg-white rounded-lg">
              <Award className="h-6 w-6 text-purple-600 mx-auto mb-2" />
              <p className="font-semibold text-purple-600">4.7★ Avg</p>
              <p className="text-sm text-gray-600">Rating quality</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Preference Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Customize Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Budget Range: ₹{preferences.budget[0].toLocaleString()}
              </label>
              <Slider
                value={preferences.budget}
                onValueChange={(value) => setPreferences({...preferences, budget: value})}
                max={2000000}
                min={100000}
                step={50000}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Guest Count: {preferences.guestCount[0]}
              </label>
              <Slider
                value={preferences.guestCount}
                onValueChange={(value) => setPreferences({...preferences, guestCount: value})}
                max={1000}
                min={50}
                step={25}
                className="w-full"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant={preferences.style === 'traditional' ? 'default' : 'outline'}
              onClick={() => setPreferences({...preferences, style: 'traditional'})}
            >
              Traditional
            </Button>
            <Button
              size="sm"
              variant={preferences.style === 'modern' ? 'default' : 'outline'}
              onClick={() => setPreferences({...preferences, style: 'modern'})}
            >
              Modern
            </Button>
            <Button
              size="sm"
              variant={preferences.style === 'fusion' ? 'default' : 'outline'}
              onClick={() => setPreferences({...preferences, style: 'fusion'})}
            >
              Fusion
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const IconComponent = category.icon;
          return (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className="flex items-center gap-2"
            >
              <IconComponent className="h-4 w-4" />
              {category.name}
            </Button>
          );
        })}
      </div>

      {/* Vendor Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {recommendations.map((vendor) => {
          const IconComponent = getCategoryIcon(vendor.category);
          
          return (
            <Card key={vendor.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <IconComponent className="h-5 w-5 text-gray-600" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{vendor.name}</CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <MapPin className="h-3 w-3" />
                        {vendor.location}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge className={`${getMatchScoreColor(vendor.matchScore)} font-semibold`}>
                    {vendor.matchScore}% Match
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Rating and Reviews */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span className="font-semibold ml-1">{vendor.rating}</span>
                    </div>
                    <span className="text-gray-500">({vendor.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <DollarSign className="h-4 w-4" />
                    {vendor.priceRange}
                  </div>
                </div>

                {/* Specialties */}
                <div>
                  <p className="text-sm font-medium mb-2">Specialties:</p>
                  <div className="flex flex-wrap gap-1">
                    {vendor.specialties.map((specialty, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* AI Insights */}
                <div className="bg-purple-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-purple-900 mb-2 flex items-center gap-1">
                    <Zap className="h-3 w-3" />
                    AI Insights:
                  </p>
                  <ul className="space-y-1">
                    {vendor.aiInsights.map((insight, index) => (
                      <li key={index} className="text-xs text-purple-800 flex items-start gap-1">
                        <span className="text-purple-600 mt-1">•</span>
                        {insight}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Availability and Response */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-green-600" />
                    <span className={vendor.availability === 'Available' ? 'text-green-600' : 'text-yellow-600'}>
                      {vendor.availability}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 text-blue-600" />
                    <span className="text-blue-600">Responds {vendor.responseTime}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button className="flex-1" size="sm">
                    <Heart className="h-4 w-4 mr-2" />
                    Add to Shortlist
                  </Button>
                  <Button variant="outline" size="sm">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Contact
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Refresh Recommendations */}
      <div className="text-center pt-4">
        <Button variant="outline" onClick={generateRecommendations}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh Recommendations
        </Button>
      </div>
    </div>
  );
};

export default AIVendorRecommendations;