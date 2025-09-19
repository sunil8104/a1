import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Slider } from '../components/ui/slider';
import AIRecommendationEngine from '../components/AIRecommendationEngine';
import { 
  Settings, 
  MapPin, 
  Calendar, 
  Users, 
  DollarSign, 
  Heart, 
  Sparkles,
  Filter,
  Search,
  Sliders,
  Brain,
  Target,
  Zap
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

const AIVendorExploration: React.FC = () => {
  const [showPreferences, setShowPreferences] = useState(false);
  const [clientPreferences, setClientPreferences] = useState<ClientPreferences>({
    eventTypes: ['Marriage', 'Reception'],
    budgetRange: [100000, 500000],
    location: 'Mumbai',
    guestCount: 200,
    eventDate: '2024-06-15',
    stylePreferences: ['Traditional', 'Elegant'],
    priorities: ['Quality', 'Reliability', 'Budget']
  });

  const eventTypeOptions = [
    'Marriage', 'Reception', 'Engagement', 'Haldi', 'Mehendi', 'Sangeet', 'Ring Ceremony'
  ];

  const styleOptions = [
    'Traditional', 'Modern', 'Fusion', 'Royal', 'Minimalist', 'Elegant', 'Rustic', 'Contemporary'
  ];

  const priorityOptions = [
    'Quality', 'Reliability', 'Budget', 'Availability', 'Reviews', 'Experience', 'Innovation'
  ];

  const locationOptions = [
    'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad'
  ];

  const handlePreferenceUpdate = (newPreferences: ClientPreferences) => {
    setClientPreferences(newPreferences);
  };

  const handleVendorSelect = (vendorId: string) => {
    console.log('Selected vendor:', vendorId);
    // Navigate to vendor profile or booking flow
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-3">
            <Brain className="h-10 w-10 text-purple-600" />
            AI Vendor Discovery
            <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
              <Sparkles className="h-4 w-4 mr-1" />
              Powered by AI
            </Badge>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Let our AI find the perfect vendors for your wedding based on your preferences, budget, and requirements
          </p>
        </div>

        {/* Preferences Panel */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-blue-600" />
                  Your Preferences
                </CardTitle>
                <CardDescription>
                  Customize your preferences to get better AI recommendations
                </CardDescription>
              </div>
              <Button
                variant="outline"
                onClick={() => setShowPreferences(!showPreferences)}
              >
                <Sliders className="h-4 w-4 mr-2" />
                {showPreferences ? 'Hide' : 'Show'} Preferences
              </Button>
            </div>
          </CardHeader>
          
          {showPreferences && (
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Event Types */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Event Types
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {eventTypeOptions.map((type) => (
                      <Badge
                        key={type}
                        variant={clientPreferences.eventTypes.includes(type) ? 'default' : 'outline'}
                        className="cursor-pointer"
                        onClick={() => {
                          const newEventTypes = clientPreferences.eventTypes.includes(type)
                            ? clientPreferences.eventTypes.filter(t => t !== type)
                            : [...clientPreferences.eventTypes, type];
                          handlePreferenceUpdate({
                            ...clientPreferences,
                            eventTypes: newEventTypes
                          });
                        }}
                      >
                        {type}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <MapPin className="h-4 w-4 inline mr-1" />
                    Location
                  </label>
                  <select
                    value={clientPreferences.location}
                    onChange={(e) => handlePreferenceUpdate({
                      ...clientPreferences,
                      location: e.target.value
                    })}
                    className="w-full p-2 border border-gray-300 rounded-md"
                  >
                    {locationOptions.map((location) => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Event Date */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="h-4 w-4 inline mr-1" />
                    Event Date
                  </label>
                  <Input
                    type="date"
                    value={clientPreferences.eventDate}
                    onChange={(e) => handlePreferenceUpdate({
                      ...clientPreferences,
                      eventDate: e.target.value
                    })}
                  />
                </div>

                {/* Guest Count */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Users className="h-4 w-4 inline mr-1" />
                    Guest Count: {clientPreferences.guestCount}
                  </label>
                  <Slider
                    value={[clientPreferences.guestCount]}
                    onValueChange={(value) => handlePreferenceUpdate({
                      ...clientPreferences,
                      guestCount: value[0]
                    })}
                    max={1000}
                    min={50}
                    step={25}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>50</span>
                    <span>1000+</span>
                  </div>
                </div>

                {/* Budget Range */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <DollarSign className="h-4 w-4 inline mr-1" />
                    Budget Range: {formatCurrency(clientPreferences.budgetRange[0])} - {formatCurrency(clientPreferences.budgetRange[1])}
                  </label>
                  <Slider
                    value={clientPreferences.budgetRange}
                    onValueChange={(value) => handlePreferenceUpdate({
                      ...clientPreferences,
                      budgetRange: value as [number, number]
                    })}
                    max={2000000}
                    min={50000}
                    step={25000}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>₹50K</span>
                    <span>₹20L+</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Style Preferences */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Style Preferences
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {styleOptions.map((style) => (
                      <Badge
                        key={style}
                        variant={clientPreferences.stylePreferences.includes(style) ? 'default' : 'outline'}
                        className="cursor-pointer"
                        onClick={() => {
                          const newStyles = clientPreferences.stylePreferences.includes(style)
                            ? clientPreferences.stylePreferences.filter(s => s !== style)
                            : [...clientPreferences.stylePreferences, style];
                          handlePreferenceUpdate({
                            ...clientPreferences,
                            stylePreferences: newStyles
                          });
                        }}
                      >
                        {style}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Priorities */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Priorities
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {priorityOptions.map((priority) => (
                      <Badge
                        key={priority}
                        variant={clientPreferences.priorities.includes(priority) ? 'default' : 'outline'}
                        className="cursor-pointer"
                        onClick={() => {
                          const newPriorities = clientPreferences.priorities.includes(priority)
                            ? clientPreferences.priorities.filter(p => p !== priority)
                            : [...clientPreferences.priorities, priority];
                          handlePreferenceUpdate({
                            ...clientPreferences,
                            priorities: newPriorities
                          });
                        }}
                      >
                        <Target className="h-3 w-3 mr-1" />
                        {priority}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <Button
                  onClick={() => handlePreferenceUpdate(clientPreferences)}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  <Zap className="h-4 w-4 mr-2" />
                  Update AI Recommendations
                </Button>
              </div>
            </CardContent>
          )}
        </Card>

        {/* AI Recommendation Engine */}
        <AIRecommendationEngine
          clientPreferences={clientPreferences}
          onVendorSelect={handleVendorSelect}
          onUpdatePreferences={handlePreferenceUpdate}
        />
      </div>
    </div>
  );
};

export default AIVendorExploration;