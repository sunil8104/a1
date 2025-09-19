import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Slider } from './ui/slider';
import { 
  Brain, 
  Star, 
  MapPin, 
  Calendar, 
  Users, 
  DollarSign, 
  TrendingUp, 
  Zap, 
  Target, 
  Award, 
  Clock, 
  CheckCircle,
  Filter,
  Sparkles,
  ThumbsUp,
  Eye,
  Heart,
  MessageCircle,
  Phone,
  Mail,
  ArrowRight,
  Info,
  Lightbulb,
  BarChart3
} from 'lucide-react';

interface ClientPreferences {
  eventTypes: string[];
  budgetRange: [number, number];
  location: string;
  guestCount: number;
  eventDate: string;
  stylePreferences: string[];
  priorities: string[];
}

interface VendorData {
  id: string;
  name: string;
  category: string;
  location: string;
  rating: number;
  totalReviews: number;
  reliabilityScore: number;
  onTimeDelivery: number;
  serviceQuality: number;
  priceRange: [number, number];
  availability: boolean;
  specialties: string[];
  recentBookings: number;
  responseTime: string;
  completedEvents: number;
  profileImage: string;
  portfolioImages: string[];
  verified: boolean;
}

interface AIRecommendation {
  vendor: VendorData;
  matchScore: number;
  confidenceLevel: 'High' | 'Medium' | 'Low';
  reasons: string[];
  aiInsights: string[];
  pricePrediction: number;
  availabilityProbability: number;
  similarClientsBooked: number;
}

interface AIRecommendationEngineProps {
  clientPreferences: ClientPreferences;
  onVendorSelect: (vendorId: string) => void;
  onUpdatePreferences: (preferences: ClientPreferences) => void;
}

const AIRecommendationEngine: React.FC<AIRecommendationEngineProps> = ({
  clientPreferences,
  onVendorSelect,
  onUpdatePreferences
}) => {
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'aiScore' | 'rating' | 'price' | 'availability'>('aiScore');

  // Mock vendor data
  const mockVendors: VendorData[] = [
    {
      id: 'VD001',
      name: 'Royal Palace Gardens',
      category: 'Venue',
      location: 'Mumbai, Maharashtra',
      rating: 4.8,
      totalReviews: 156,
      reliabilityScore: 95,
      onTimeDelivery: 98,
      serviceQuality: 4.9,
      priceRange: [150000, 500000],
      availability: true,
      specialties: ['Traditional Weddings', 'Garden Ceremonies', 'Royal Themes'],
      recentBookings: 12,
      responseTime: '2 hours',
      completedEvents: 145,
      profileImage: '/api/placeholder/100/100',
      portfolioImages: ['/api/placeholder/300/200', '/api/placeholder/300/200'],
      verified: true
    },
    {
      id: 'VD002',
      name: 'Capture Moments Studio',
      category: 'Photography',
      location: 'Delhi, NCR',
      rating: 4.7,
      totalReviews: 89,
      reliabilityScore: 92,
      onTimeDelivery: 96,
      serviceQuality: 4.8,
      priceRange: [50000, 200000],
      availability: true,
      specialties: ['Candid Photography', 'Pre-wedding Shoots', 'Drone Photography'],
      recentBookings: 8,
      responseTime: '1 hour',
      completedEvents: 78,
      profileImage: '/api/placeholder/100/100',
      portfolioImages: ['/api/placeholder/300/200', '/api/placeholder/300/200'],
      verified: true
    },
    {
      id: 'VD003',
      name: 'Spice Garden Catering',
      category: 'Catering',
      location: 'Mumbai, Maharashtra',
      rating: 4.6,
      totalReviews: 134,
      reliabilityScore: 88,
      onTimeDelivery: 94,
      serviceQuality: 4.7,
      priceRange: [800, 2500],
      availability: true,
      specialties: ['North Indian Cuisine', 'Live Counters', 'Vegetarian Specialties'],
      recentBookings: 15,
      responseTime: '3 hours',
      completedEvents: 120,
      profileImage: '/api/placeholder/100/100',
      portfolioImages: ['/api/placeholder/300/200', '/api/placeholder/300/200'],
      verified: true
    },
    {
      id: 'VD004',
      name: 'Elegant Makeup Studio',
      category: 'Makeup',
      location: 'Pune, Maharashtra',
      rating: 4.9,
      totalReviews: 67,
      reliabilityScore: 97,
      onTimeDelivery: 99,
      serviceQuality: 4.9,
      priceRange: [15000, 75000],
      availability: false,
      specialties: ['Bridal Makeup', 'HD Makeup', 'Traditional Looks'],
      recentBookings: 6,
      responseTime: '30 minutes',
      completedEvents: 65,
      profileImage: '/api/placeholder/100/100',
      portfolioImages: ['/api/placeholder/300/200', '/api/placeholder/300/200'],
      verified: true
    }
  ];

  // AI Recommendation Algorithm
  const generateAIRecommendations = (vendors: VendorData[], preferences: ClientPreferences): AIRecommendation[] => {
    return vendors.map(vendor => {
      let matchScore = 0;
      const reasons: string[] = [];
      const aiInsights: string[] = [];

      // Location matching (25% weight)
      if (vendor.location.toLowerCase().includes(preferences.location.toLowerCase())) {
        matchScore += 25;
        reasons.push(`Located in your preferred area: ${vendor.location}`);
      }

      // Budget compatibility (20% weight)
      const budgetOverlap = Math.max(0, Math.min(preferences.budgetRange[1], vendor.priceRange[1]) - 
                                   Math.max(preferences.budgetRange[0], vendor.priceRange[0]));
      if (budgetOverlap > 0) {
        const budgetMatch = (budgetOverlap / (preferences.budgetRange[1] - preferences.budgetRange[0])) * 20;
        matchScore += budgetMatch;
        reasons.push(`Pricing aligns with your budget range`);
      }

      // Performance metrics (30% weight)
      const performanceScore = (vendor.reliabilityScore + vendor.onTimeDelivery + (vendor.serviceQuality * 20)) / 3;
      matchScore += (performanceScore / 100) * 30;
      if (vendor.reliabilityScore > 90) {
        reasons.push(`Exceptional reliability score: ${vendor.reliabilityScore}%`);
      }
      if (vendor.onTimeDelivery > 95) {
        reasons.push(`Outstanding on-time delivery: ${vendor.onTimeDelivery}%`);
      }

      // Availability (15% weight)
      if (vendor.availability) {
        matchScore += 15;
        reasons.push('Currently available for bookings');
      }

      // Rating and reviews (10% weight)
      matchScore += (vendor.rating / 5) * 10;
      if (vendor.rating > 4.5) {
        reasons.push(`Highly rated: ${vendor.rating}/5 stars`);
      }

      // AI Insights based on patterns
      if (vendor.recentBookings > 10) {
        aiInsights.push('High demand vendor - book early to secure dates');
      }
      if (vendor.responseTime.includes('hour') && parseInt(vendor.responseTime) <= 2) {
        aiInsights.push('Quick to respond - typically replies within 2 hours');
      }
      if (vendor.completedEvents > 100) {
        aiInsights.push('Experienced vendor with 100+ completed events');
      }
      if (vendor.verified) {
        aiInsights.push('Verified vendor with authenticated credentials');
      }

      // Collaborative filtering simulation
      const similarClientsBooked = Math.floor(Math.random() * 20) + 5;
      if (similarClientsBooked > 15) {
        aiInsights.push(`Popular choice - ${similarClientsBooked} similar clients booked this vendor`);
      }

      // Price prediction based on demand and seasonality
      const basePriceAvg = (vendor.priceRange[0] + vendor.priceRange[1]) / 2;
      const demandMultiplier = vendor.recentBookings > 10 ? 1.1 : 0.95;
      const pricePrediction = Math.round(basePriceAvg * demandMultiplier);

      // Availability probability
      const availabilityProbability = vendor.availability ? 
        Math.max(60, 100 - (vendor.recentBookings * 3)) : 20;

      // Determine confidence level
      let confidenceLevel: 'High' | 'Medium' | 'Low';
      if (matchScore >= 80) confidenceLevel = 'High';
      else if (matchScore >= 60) confidenceLevel = 'Medium';
      else confidenceLevel = 'Low';

      return {
        vendor,
        matchScore: Math.min(100, Math.round(matchScore)),
        confidenceLevel,
        reasons,
        aiInsights,
        pricePrediction,
        availabilityProbability,
        similarClientsBooked
      };
    }).sort((a, b) => b.matchScore - a.matchScore);
  };

  useEffect(() => {
    setIsLoading(true);
    // Simulate AI processing delay
    setTimeout(() => {
      const aiRecommendations = generateAIRecommendations(mockVendors, clientPreferences);
      setRecommendations(aiRecommendations);
      setIsLoading(false);
    }, 1500);
  }, [clientPreferences]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getConfidenceColor = (level: string) => {
    switch (level) {
      case 'High': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMatchScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* AI Recommendation Header */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-purple-600" />
            AI-Powered Vendor Recommendations
            <Badge className="bg-purple-100 text-purple-800">
              <Sparkles className="h-3 w-3 mr-1" />
              Smart Match
            </Badge>
          </CardTitle>
          <CardDescription>
            Our AI analyzes 50+ factors including vendor performance, client preferences, and booking patterns to find your perfect matches
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{recommendations.length}</div>
              <div className="text-sm text-gray-600">Vendors Analyzed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {recommendations.filter(r => r.confidenceLevel === 'High').length}
              </div>
              <div className="text-sm text-gray-600">High Confidence</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {Math.round(recommendations.reduce((sum, r) => sum + r.matchScore, 0) / recommendations.length) || 0}%
              </div>
              <div className="text-sm text-gray-600">Avg Match Score</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {recommendations.filter(r => r.vendor.availability).length}
              </div>
              <div className="text-sm text-gray-600">Available Now</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Loading State */}
      {isLoading && (
        <Card>
          <CardContent className="p-8 text-center">
            <div className="animate-spin h-12 w-12 border-4 border-purple-600 border-t-transparent rounded-full mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold mb-2">AI is analyzing vendors...</h3>
            <p className="text-gray-600">Processing vendor data, client preferences, and market trends</p>
          </CardContent>
        </Card>
      )}

      {/* Filters and Sorting */}
      {!isLoading && (
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium">Sort by:</span>
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="border rounded px-2 py-1 text-sm"
                >
                  <option value="aiScore">AI Match Score</option>
                  <option value="rating">Customer Rating</option>
                  <option value="price">Price Range</option>
                  <option value="availability">Availability</option>
                </select>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">Confidence:</span>
                {['High', 'Medium', 'Low'].map(level => (
                  <Badge 
                    key={level}
                    variant={selectedFilters.includes(level) ? 'default' : 'outline'}
                    className="cursor-pointer"
                    onClick={() => {
                      setSelectedFilters(prev => 
                        prev.includes(level) 
                          ? prev.filter(f => f !== level)
                          : [...prev, level]
                      );
                    }}
                  >
                    {level}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* AI Recommendations */}
      <div className="space-y-4">
        {recommendations
          .filter(rec => selectedFilters.length === 0 || selectedFilters.includes(rec.confidenceLevel))
          .map((recommendation, index) => (
          <Card key={recommendation.vendor.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <CardContent className="p-0">
              <div className="flex">
                {/* Vendor Image */}
                <div className="w-48 h-48 relative">
                  <img
                    src={recommendation.vendor.profileImage}
                    alt={recommendation.vendor.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-black bg-opacity-75 text-white">
                      #{index + 1} Match
                    </Badge>
                  </div>
                  {recommendation.vendor.verified && (
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-blue-600">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    </div>
                  )}
                </div>

                {/* Vendor Details */}
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{recommendation.vendor.name}</h3>
                      <p className="text-gray-600">{recommendation.vendor.category} • {recommendation.vendor.location}</p>
                      <div className="flex items-center mt-2 space-x-4">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                          <span className="font-medium">{recommendation.vendor.rating}</span>
                          <span className="text-gray-500 text-sm ml-1">({recommendation.vendor.totalReviews} reviews)</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 text-gray-400 mr-1" />
                          <span className="text-sm text-gray-600">{recommendation.vendor.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge className={getConfidenceColor(recommendation.confidenceLevel)}>
                          {recommendation.confidenceLevel} Confidence
                        </Badge>
                        <div className={`text-2xl font-bold ${getMatchScoreColor(recommendation.matchScore)}`}>
                          {recommendation.matchScore}%
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">AI Match Score</p>
                    </div>
                  </div>

                  {/* AI Insights */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Lightbulb className="h-4 w-4 mr-1 text-yellow-500" />
                      Why AI Recommends This Vendor
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {recommendation.reasons.slice(0, 4).map((reason, idx) => (
                        <div key={idx} className="flex items-center text-sm text-gray-700">
                          <CheckCircle className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                          {reason}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AI Insights */}
                  {recommendation.aiInsights.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <Brain className="h-4 w-4 mr-1 text-purple-500" />
                        AI Insights
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {recommendation.aiInsights.map((insight, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            <Info className="h-3 w-3 mr-1" />
                            {insight}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Performance Metrics */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-600">{recommendation.vendor.reliabilityScore}%</div>
                      <div className="text-xs text-gray-600">Reliability</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-600">{recommendation.vendor.onTimeDelivery}%</div>
                      <div className="text-xs text-gray-600">On-Time</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-600">{recommendation.availabilityProbability}%</div>
                      <div className="text-xs text-gray-600">Availability</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-orange-600">{formatCurrency(recommendation.pricePrediction)}</div>
                      <div className="text-xs text-gray-600">AI Price Est.</div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <ThumbsUp className="h-4 w-4" />
                      <span>{recommendation.similarClientsBooked} similar clients booked</span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        View Profile
                      </Button>
                      <Button variant="outline" size="sm">
                        <MessageCircle className="h-4 w-4 mr-1" />
                        Chat
                      </Button>
                      <Button 
                        onClick={() => onVendorSelect(recommendation.vendor.id)}
                        className="bg-purple-600 hover:bg-purple-700"
                        size="sm"
                      >
                        <ArrowRight className="h-4 w-4 mr-1" />
                        Book Now
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* AI Learning Notice */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <BarChart3 className="h-5 w-5 text-blue-600" />
            <div>
              <p className="text-sm font-medium text-blue-900">AI Learning in Progress</p>
              <p className="text-xs text-blue-700">
                Our AI continuously learns from booking patterns and feedback to improve recommendations
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AIRecommendationEngine;