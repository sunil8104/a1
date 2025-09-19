import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Search, Heart, CheckCircle, Clock, DollarSign, MapPin, Filter, SortAsc, Grid, List } from 'lucide-react';
import HeroSection from './HeroSection';
import CategoryFilter from './CategoryFilter';
import EnhancedVendorCard from './EnhancedVendorCard';
import SearchFilters from './SearchFilters';
import { mockVendors, mockBookings } from '@/data/mockData';
import { SearchFilters as SearchFiltersType, Vendor, VendorCategory } from '@/types';
import { toast } from 'sonner';

const EnhancedClientDashboard: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<SearchFiltersType>({});
  const [selectedCategory, setSelectedCategory] = useState<VendorCategory | undefined>();
  const [sortBy, setSortBy] = useState<'rating' | 'price' | 'reviews'>('rating');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  // Calculate vendor counts by category
  const vendorCounts = useMemo(() => {
    return mockVendors.reduce((acc, vendor) => {
      acc[vendor.category] = (acc[vendor.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }, []);

  // Filter and sort vendors
  const filteredVendors = useMemo(() => {
    let filtered = mockVendors;

    // Apply search query
    if (searchQuery) {
      filtered = filtered.filter(vendor => 
        vendor.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply category filter
    if (selectedCategory) {
      filtered = filtered.filter(vendor => vendor.category === selectedCategory);
    }

    // Apply other filters
    if (filters.location) {
      filtered = filtered.filter(vendor => vendor.location === filters.location);
    }

    if (filters.rating) {
      filtered = filtered.filter(vendor => vendor.rating >= filters.rating!);
    }

    // Sort vendors
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating': {
          return b.rating - a.rating;
        }
        case 'reviews': {
          return b.reviewCount - a.reviewCount;
        }
        case 'price': {
          // Simple price comparison based on first number in price range
          const aPrice = parseInt(a.priceRange.replace(/[^\d]/g, ''));
          const bPrice = parseInt(b.priceRange.replace(/[^\d]/g, ''));
          return aPrice - bPrice;
        }
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, selectedCategory, filters, sortBy]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleCategoryChange = (category: VendorCategory | undefined) => {
    setSelectedCategory(category);
  };

  const handleFiltersChange = (newFilters: SearchFiltersType) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters({});
    setSelectedCategory(undefined);
    setSearchQuery('');
  };

  const handleViewDetails = (vendor: Vendor) => {
    toast.info(`Viewing details for ${vendor.businessName}`);
  };

  const handleMessage = (vendor: Vendor) => {
    toast.info(`Starting chat with ${vendor.businessName}`);
  };

  const handleBookNow = (vendor: Vendor) => {
    toast.success(`Booking request sent to ${vendor.businessName}`);
  };

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <HeroSection />

      {/* Dashboard Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-blue-100" />
              <div className="ml-4">
                <p className="text-sm font-medium text-blue-100">Wedding Date</p>
                <p className="text-2xl font-bold">Mar 15, 2024</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center">
              <DollarSign className="h-8 w-8 text-green-100" />
              <div className="ml-4">
                <p className="text-sm font-medium text-green-100">Budget</p>
                <p className="text-2xl font-bold">₹15,00,000</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-rose-500 to-rose-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-rose-100" />
              <div className="ml-4">
                <p className="text-sm font-medium text-rose-100">Bookings</p>
                <p className="text-2xl font-bold">3/8</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-orange-100" />
              <div className="ml-4">
                <p className="text-sm font-medium text-orange-100">Days Left</p>
                <p className="text-2xl font-bold">85</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="discover" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-white shadow-lg rounded-full p-1">
          <TabsTrigger value="discover" className="rounded-full">Discover Vendors</TabsTrigger>
          <TabsTrigger value="bookings" className="rounded-full">My Bookings</TabsTrigger>
          <TabsTrigger value="favorites" className="rounded-full">Favorites</TabsTrigger>
          <TabsTrigger value="checklist" className="rounded-full">Checklist</TabsTrigger>
        </TabsList>

        <TabsContent value="discover" className="space-y-6">
          {/* Category Filter */}
          <CategoryFilter 
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            vendorCounts={vendorCounts}
          />

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Filters Sidebar */}
            <div className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              <SearchFilters 
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onReset={handleResetFilters}
              />
            </div>

            {/* Main Content Area */}
            <div className="flex-1 space-y-6">
              {/* Search and Controls Bar */}
              <Card className="shadow-lg border-0">
                <CardContent className="p-4">
                  <div className="flex flex-col sm:flex-row gap-4 items-center">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="Search vendors, services, locations..."
                        value={searchQuery}
                        onChange={(e) => handleSearch(e.target.value)}
                        className="pl-10 pr-4 py-2 border-2 border-gray-200 focus:border-rose-400 rounded-full"
                      />
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowFilters(!showFilters)}
                        className="lg:hidden"
                      >
                        <Filter className="h-4 w-4" />
                      </Button>
                      
                      <Select value={sortBy} onValueChange={(value: 'rating' | 'price' | 'reviews') => setSortBy(value)}>
                        <SelectTrigger className="w-40">
                          <SortAsc className="h-4 w-4 mr-2" />
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="rating">Top Rated</SelectItem>
                          <SelectItem value="reviews">Most Reviews</SelectItem>
                          <SelectItem value="price">Price: Low to High</SelectItem>
                        </SelectContent>
                      </Select>

                      <div className="flex border rounded-lg overflow-hidden">
                        <Button
                          variant={viewMode === 'grid' ? 'default' : 'ghost'}
                          size="sm"
                          onClick={() => setViewMode('grid')}
                          className="rounded-none"
                        >
                          <Grid className="h-4 w-4" />
                        </Button>
                        <Button
                          variant={viewMode === 'list' ? 'default' : 'ghost'}
                          size="sm"
                          onClick={() => setViewMode('list')}
                          className="rounded-none"
                        >
                          <List className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <p className="text-gray-600">
                      <span className="font-semibold text-gray-900">{filteredVendors.length}</span> vendors found
                      {selectedCategory && (
                        <span className="ml-2">
                          in <Badge variant="secondary" className="capitalize">{selectedCategory}</Badge>
                        </span>
                      )}
                    </p>
                    
                    {(selectedCategory || searchQuery || Object.keys(filters).length > 0) && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={handleResetFilters}
                        className="text-rose-600 hover:text-rose-700 hover:bg-rose-50"
                      >
                        Clear all filters
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Vendors Grid/List */}
              <div className={`${
                viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' 
                  : 'space-y-4'
              }`}>
                {filteredVendors.map((vendor) => (
                  <EnhancedVendorCard
                    key={vendor.id}
                    vendor={vendor}
                    onViewDetails={handleViewDetails}
                    onMessage={handleMessage}
                    onBookNow={handleBookNow}
                  />
                ))}
              </div>

              {filteredVendors.length === 0 && (
                <Card className="shadow-lg border-0">
                  <CardContent className="p-12 text-center">
                    <div className="text-gray-400 mb-4">
                      <Search className="h-16 w-16 mx-auto" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-900">No vendors found</h3>
                    <p className="text-gray-600 mb-6">Try adjusting your search criteria or filters</p>
                    <Button onClick={handleResetFilters} className="bg-rose-600 hover:bg-rose-700">
                      Clear All Filters
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="bookings" className="space-y-4">
          <div className="grid gap-4">
            {mockBookings.map((booking) => {
              const vendor = mockVendors.find(v => v.id === booking.vendorId);
              return (
                <Card key={booking.id} className="shadow-lg border-0 hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex space-x-4">
                        <img 
                          src={vendor?.images[0]} 
                          alt={vendor?.businessName}
                          className="w-20 h-20 rounded-xl object-cover"
                        />
                        <div>
                          <h3 className="font-semibold text-lg">{vendor?.businessName}</h3>
                          <p className="text-sm text-gray-600 capitalize">{vendor?.category}</p>
                          <p className="text-sm text-gray-500 mt-1">{booking.date} at {booking.time}</p>
                          <Badge 
                            variant={booking.status === 'confirmed' ? 'default' : 'secondary'}
                            className="mt-2"
                          >
                            {booking.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-rose-600">₹{booking.amount.toLocaleString()}</p>
                        <Button variant="outline" size="sm" className="mt-2">
                          View Details
                        </Button>
                      </div>
                    </div>
                    {booking.notes && (
                      <p className="text-sm text-gray-600 mt-4 pt-4 border-t bg-gray-50 p-3 rounded-lg">
                        <span className="font-medium">Notes:</span> {booking.notes}
                      </p>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="favorites" className="space-y-4">
          <Card className="shadow-lg border-0">
            <CardContent className="p-12 text-center">
              <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
              <p className="text-gray-600 mb-6">Start browsing vendors and add them to your favorites!</p>
              <Button className="bg-rose-600 hover:bg-rose-700">
                Discover Vendors
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="checklist" className="space-y-4">
          <Card className="shadow-lg border-0">
            <CardHeader>
              <CardTitle className="text-xl">Wedding Planning Checklist</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { task: 'Book wedding venue', completed: true, category: 'venue' },
                  { task: 'Choose catering service', completed: false, category: 'catering' },
                  { task: 'Book photographer', completed: true, category: 'photography' },
                  { task: 'Select decoration theme', completed: false, category: 'decoration' },
                  { task: 'Arrange transportation', completed: false, category: 'transport' },
                  { task: 'Book makeup artist', completed: false, category: 'makeup' },
                  { task: 'Plan entertainment', completed: false, category: 'music' },
                  { task: 'Send invitations', completed: false, category: 'planning' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center space-x-3">
                      <CheckCircle 
                        className={`h-6 w-6 ${item.completed ? 'text-green-600' : 'text-gray-300'}`}
                      />
                      <span className={`font-medium ${item.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                        {item.task}
                      </span>
                    </div>
                    <Badge variant="outline" className="capitalize">
                      {item.category}
                    </Badge>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-rose-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-rose-900">Progress</span>
                  <span className="text-rose-600 font-semibold">25% Complete</span>
                </div>
                <div className="mt-2 bg-white rounded-full h-2">
                  <div className="bg-rose-600 h-2 rounded-full" style={{width: '25%'}}></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EnhancedClientDashboard;