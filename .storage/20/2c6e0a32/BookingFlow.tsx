import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Calendar } from '../components/ui/calendar';
import { 
  Calendar as CalendarIcon, 
  Users, 
  Clock, 
  MapPin, 
  Phone, 
  Mail,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  CreditCard
} from 'lucide-react';

const BookingFlow: React.FC = () => {
  const { vendorId } = useParams();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedPackage, setSelectedPackage] = useState('');
  const [guestCount, setGuestCount] = useState(200);

  const vendor = {
    id: 1,
    name: 'Royal Palace Gardens',
    category: 'Wedding Venue',
    rating: 4.9,
    reviews: 234,
    location: 'Mumbai, Maharashtra',
    image: '/api/placeholder/400/250'
  };

  const packages = [
    {
      id: 'silver',
      name: 'Silver Package',
      price: 150000,
      guests: '200-300',
      includes: ['Basic Decoration', 'Sound System', 'Parking', 'Basic Lighting']
    },
    {
      id: 'gold',
      name: 'Gold Package',
      price: 250000,
      guests: '300-500',
      includes: ['Premium Decoration', 'Professional Sound & Lighting', 'Valet Parking', 'Bridal Suite', 'Welcome Drinks']
    },
    {
      id: 'platinum',
      name: 'Platinum Package',
      price: 350000,
      guests: '500+',
      includes: ['Luxury Decoration', 'Premium Sound & Lighting', 'Valet Parking', 'Bridal Suite', 'Welcome Drinks', 'Photography Setup', 'Guest Accommodation']
    }
  ];

  const steps = [
    { id: 1, title: 'Select Date & Package', description: 'Choose your wedding date and package' },
    { id: 2, title: 'Event Details', description: 'Provide event information' },
    { id: 3, title: 'Contact Information', description: 'Your contact details' },
    { id: 4, title: 'Payment', description: 'Complete your booking' }
  ];

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <img 
          src={vendor.image} 
          alt={vendor.name}
          className="w-16 h-16 object-cover rounded-lg"
        />
        <div>
          <h1 className="text-2xl font-bold">{vendor.name}</h1>
          <p className="text-muted-foreground">{vendor.category}</p>
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{vendor.location}</span>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                  currentStep >= step.id 
                    ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {currentStep > step.id ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    step.id
                  )}
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium">{step.title}</p>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${
                    currentStep > step.id ? 'bg-gradient-to-r from-pink-500 to-purple-600' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {currentStep === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Select Date & Package</CardTitle>
                <CardDescription>Choose your preferred wedding date and package</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Date Selection */}
                <div>
                  <h3 className="font-semibold mb-3">Select Wedding Date</h3>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border"
                  />
                </div>

                {/* Package Selection */}
                <div>
                  <h3 className="font-semibold mb-3">Choose Package</h3>
                  <div className="space-y-3">
                    {packages.map((pkg) => (
                      <div
                        key={pkg.id}
                        className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                          selectedPackage === pkg.id 
                            ? 'border-pink-500 bg-pink-50' 
                            : 'border-muted hover:border-pink-300'
                        }`}
                        onClick={() => setSelectedPackage(pkg.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold">{pkg.name}</h4>
                            <p className="text-sm text-muted-foreground">{pkg.guests} guests</p>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-pink-600">{formatPrice(pkg.price)}</div>
                          </div>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {pkg.includes.map((item, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 2 && (
            <Card>
              <CardHeader>
                <CardTitle>Event Details</CardTitle>
                <CardDescription>Tell us more about your wedding</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Bride's Name</label>
                    <input
                      type="text"
                      className="w-full mt-1 px-3 py-2 border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      placeholder="Enter bride's name"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Groom's Name</label>
                    <input
                      type="text"
                      className="w-full mt-1 px-3 py-2 border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      placeholder="Enter groom's name"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Number of Guests</label>
                  <input
                    type="number"
                    value={guestCount}
                    onChange={(e) => setGuestCount(parseInt(e.target.value))}
                    className="w-full mt-1 px-3 py-2 border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Special Requirements</label>
                  <textarea
                    className="w-full mt-1 px-3 py-2 border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    rows={4}
                    placeholder="Any special requirements or requests..."
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 3 && (
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>We'll use this information to contact you</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">First Name</label>
                    <input
                      type="text"
                      className="w-full mt-1 px-3 py-2 border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      placeholder="Enter first name"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Last Name</label>
                    <input
                      type="text"
                      className="w-full mt-1 px-3 py-2 border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                      placeholder="Enter last name"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Email Address</label>
                  <input
                    type="email"
                    className="w-full mt-1 px-3 py-2 border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    placeholder="Enter email address"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full mt-1 px-3 py-2 border border-input bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                    placeholder="Enter phone number"
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === 4 && (
            <Card>
              <CardHeader>
                <CardTitle>Payment</CardTitle>
                <CardDescription>Complete your booking with payment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2">Booking Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Package:</span>
                      <span>{packages.find(p => p.id === selectedPackage)?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Date:</span>
                      <span>{selectedDate?.toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Guests:</span>
                      <span>{guestCount}</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between font-semibold">
                      <span>Total Amount:</span>
                      <span>{formatPrice(packages.find(p => p.id === selectedPackage)?.price || 0)}</span>
                    </div>
                  </div>
                </div>
                <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-600">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Proceed to Payment
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Booking Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedDate && (
                <div className="flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                  <span>{selectedDate.toLocaleDateString()}</span>
                </div>
              )}
              {selectedPackage && (
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  <span>{packages.find(p => p.id === selectedPackage)?.name}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span>{guestCount} guests</span>
              </div>
              {selectedPackage && (
                <div className="pt-4 border-t">
                  <div className="text-2xl font-bold text-pink-600">
                    {formatPrice(packages.find(p => p.id === selectedPackage)?.price || 0)}
                  </div>
                  <p className="text-sm text-muted-foreground">Total amount</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button 
          variant="outline" 
          onClick={prevStep}
          disabled={currentStep === 1}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>
        <Button 
          onClick={nextStep}
          disabled={currentStep === steps.length}
          className="bg-gradient-to-r from-pink-500 to-purple-600"
        >
          {currentStep === steps.length ? 'Complete Booking' : 'Next'}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default BookingFlow;