import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Upload, 
  Calendar, 
  FileText, 
  Shield, 
  Users, 
  Star,
  Camera,
  CreditCard,
  Phone,
  Mail,
  MapPin,
  Building,
  Award,
  BookOpen,
  Settings
} from 'lucide-react';

const VendorOnboarding: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const onboardingSteps = [
    {
      id: 1,
      title: 'Pre-Registration & Initial Setup',
      description: 'Basic business information and portfolio submission',
      icon: Building,
      status: 'current'
    },
    {
      id: 2,
      title: 'Verification & Compliance',
      description: 'Document verification and background checks',
      icon: Shield,
      status: 'pending'
    },
    {
      id: 3,
      title: 'Platform Integration & Training',
      description: 'Profile setup and platform training',
      icon: BookOpen,
      status: 'pending'
    },
    {
      id: 4,
      title: 'Quality Assurance & Activation',
      description: 'Final review and profile activation',
      icon: Award,
      status: 'pending'
    },
    {
      id: 5,
      title: 'Ongoing Management',
      description: 'Regular check-ins and performance reviews',
      icon: Settings,
      status: 'pending'
    }
  ];

  const markStepComplete = (stepId: number) => {
    if (!completedSteps.includes(stepId)) {
      setCompletedSteps([...completedSteps, stepId]);
    }
    if (stepId < onboardingSteps.length) {
      setCurrentStep(stepId + 1);
    }
  };

  const getStepStatus = (stepId: number) => {
    if (completedSteps.includes(stepId)) return 'completed';
    if (stepId === currentStep) return 'current';
    return 'pending';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Vendor Onboarding</h1>
        <p className="text-muted-foreground">Join VIVAHA's network of trusted wedding vendors</p>
      </div>

      {/* Progress Steps */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            {onboardingSteps.map((step, index) => {
              const Icon = step.icon;
              const status = getStepStatus(step.id);
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className={`flex items-center justify-center w-12 h-12 rounded-full ${
                      status === 'completed' 
                        ? 'bg-green-500 text-white' 
                        : status === 'current'
                        ? 'bg-pink-500 text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}>
                      {status === 'completed' ? (
                        <CheckCircle className="h-6 w-6" />
                      ) : (
                        <Icon className="h-6 w-6" />
                      )}
                    </div>
                    <div className="mt-2 text-center">
                      <p className="text-sm font-medium">{step.title}</p>
                      <p className="text-xs text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                  {index < onboardingSteps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-4 ${
                      completedSteps.includes(step.id) ? 'bg-green-500' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      <Tabs value={currentStep.toString()} className="w-full">
        {/* Step 1: Pre-Registration & Initial Setup */}
        <TabsContent value="1" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Pre-Registration & Initial Setup
              </CardTitle>
              <CardDescription>
                Provide your business information and showcase your work
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Business Information */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Business Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Business Name</label>
                    <Input placeholder="Enter your business name" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">GSTIN Number</label>
                    <Input placeholder="Enter GSTIN number" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">PAN Number</label>
                    <Input placeholder="Enter PAN number" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Business Category</label>
                    <select className="w-full mt-1 px-3 py-2 border border-input bg-background rounded-lg">
                      <option value="">Select category</option>
                      <option value="venue">Venue</option>
                      <option value="photography">Photography</option>
                      <option value="catering">Catering</option>
                      <option value="decoration">Decoration</option>
                      <option value="beauty">Beauty & Wellness</option>
                      <option value="entertainment">Entertainment</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Contact Phone</label>
                    <Input placeholder="Enter contact number" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email Address</label>
                    <Input type="email" placeholder="Enter email address" className="mt-1" />
                  </div>
                </div>
              </div>

              {/* Service Areas */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Service Areas</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Primary Location</label>
                    <Input placeholder="Enter primary service location" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Additional Service Areas</label>
                    <textarea 
                      className="w-full mt-1 px-3 py-2 border border-input bg-background rounded-lg"
                      rows={3}
                      placeholder="List additional areas you serve"
                    />
                  </div>
                </div>
              </div>

              {/* Portfolio Upload */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Portfolio & Work Samples</h3>
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-lg font-medium mb-2">Upload Photos</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Upload high-quality photos of your work (max 20 photos)
                    </p>
                    <Button className="bg-gradient-to-r from-pink-500 to-purple-600">
                      <Upload className="h-4 w-4 mr-2" />
                      Choose Photos
                    </Button>
                  </div>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-lg font-medium mb-2">Upload Videos</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Upload video samples of your work (max 5 videos, 50MB each)
                    </p>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Choose Videos
                    </Button>
                  </div>
                </div>
              </div>

              {/* Services & Pricing */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Services & Packages</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Service Description</label>
                    <textarea 
                      className="w-full mt-1 px-3 py-2 border border-input bg-background rounded-lg"
                      rows={4}
                      placeholder="Describe your services in detail"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium">Starting Price</label>
                      <Input type="number" placeholder="₹ 0" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Maximum Price</label>
                      <Input type="number" placeholder="₹ 0" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Price Unit</label>
                      <select className="w-full mt-1 px-3 py-2 border border-input bg-background rounded-lg">
                        <option value="per_day">Per Day</option>
                        <option value="per_event">Per Event</option>
                        <option value="per_plate">Per Plate</option>
                        <option value="per_person">Per Person</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Team Information */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Team & Certifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Team Size</label>
                    <Input type="number" placeholder="Number of team members" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Years of Experience</label>
                    <Input type="number" placeholder="Years in business" className="mt-1" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-sm font-medium">Certifications & Awards</label>
                    <textarea 
                      className="w-full mt-1 px-3 py-2 border border-input bg-background rounded-lg"
                      rows={3}
                      placeholder="List your certifications, awards, and achievements"
                    />
                  </div>
                </div>
              </div>

              {/* Terms Agreement */}
              <div className="border rounded-lg p-4 bg-gray-50">
                <div className="flex items-start gap-3">
                  <input type="checkbox" className="mt-1" />
                  <div>
                    <p className="text-sm font-medium">Terms of Service & Privacy Agreement</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      I agree to VIVAHA's Terms of Service and Privacy Policy. I understand the platform guidelines and commission structure.
                    </p>
                  </div>
                </div>
              </div>

              <Button 
                onClick={() => markStepComplete(1)}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600"
              >
                Complete Registration & Continue
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Step 2: Verification & Compliance */}
        <TabsContent value="2" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Verification & Compliance
              </CardTitle>
              <CardDescription>
                Submit required documents for verification and compliance
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Document Upload */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Required Documents</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <FileText className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="font-medium">Identity Documents</p>
                        <p className="text-sm text-muted-foreground">Aadhaar, PAN, Passport</p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Documents
                    </Button>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <Building className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="font-medium">Business Documents</p>
                        <p className="text-sm text-muted-foreground">Registration, License</p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Documents
                    </Button>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <FileText className="h-5 w-5 text-purple-500" />
                      <div>
                        <p className="font-medium">Tax Documents</p>
                        <p className="text-sm text-muted-foreground">GST Certificate, ITR</p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Documents
                    </Button>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <CreditCard className="h-5 w-5 text-orange-500" />
                      <div>
                        <p className="font-medium">Bank Details</p>
                        <p className="text-sm text-muted-foreground">Account, IFSC, Cheque</p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Documents
                    </Button>
                  </Card>
                </div>
              </div>

              {/* Insurance Information */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Insurance Coverage</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <input type="checkbox" className="mt-1" />
                    <div>
                      <p className="font-medium">Public Liability Insurance</p>
                      <p className="text-sm text-muted-foreground">
                        Required for venue and equipment-based services
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <input type="checkbox" className="mt-1" />
                    <div>
                      <p className="font-medium">Professional Indemnity Insurance</p>
                      <p className="text-sm text-muted-foreground">
                        Recommended for service-based businesses
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="text-sm font-medium">Insurance Provider</label>
                      <Input placeholder="Enter insurance company name" className="mt-1" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Policy Number</label>
                      <Input placeholder="Enter policy number" className="mt-1" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Background Check */}
              <div className="border rounded-lg p-4 bg-blue-50">
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-blue-500 mt-1" />
                  <div>
                    <p className="font-medium text-blue-900">Background Check</p>
                    <p className="text-sm text-blue-700 mt-1">
                      A background verification will be conducted for security and trust purposes. 
                      This includes criminal record check and reference verification.
                    </p>
                  </div>
                </div>
              </div>

              <Button 
                onClick={() => markStepComplete(2)}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600"
              >
                Submit for Verification
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Step 3: Platform Integration & Training */}
        <TabsContent value="3" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Platform Integration & Training
              </CardTitle>
              <CardDescription>
                Set up your profile and learn to use the platform effectively
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Profile Setup */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Profile Setup</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <Users className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="font-medium">Profile Verification</p>
                        <Badge className="bg-green-500">Completed</Badge>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Your vendor profile has been created and verified
                    </p>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <Calendar className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="font-medium">Availability Calendar</p>
                        <Badge variant="outline">Setup Required</Badge>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full mt-2">
                      Configure Calendar
                    </Button>
                  </Card>
                </div>
              </div>

              {/* Training Sessions */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Training & Onboarding</h3>
                <div className="space-y-4">
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <BookOpen className="h-5 w-5 text-purple-500" />
                        <div>
                          <p className="font-medium">Platform Overview Session</p>
                          <p className="text-sm text-muted-foreground">Live webinar - 1 hour</p>
                        </div>
                      </div>
                      <Button className="bg-gradient-to-r from-pink-500 to-purple-600">
                        Join Session
                      </Button>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Settings className="h-5 w-5 text-blue-500" />
                        <div>
                          <p className="font-medium">Dashboard Tutorial</p>
                          <p className="text-sm text-muted-foreground">Interactive guide - 30 minutes</p>
                        </div>
                      </div>
                      <Button variant="outline">
                        Start Tutorial
                      </Button>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CreditCard className="h-5 w-5 text-green-500" />
                        <div>
                          <p className="font-medium">Booking & Payment Flow</p>
                          <p className="text-sm text-muted-foreground">Test environment - 20 minutes</p>
                        </div>
                      </div>
                      <Button variant="outline">
                        Test Flow
                      </Button>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Dashboard Features */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Dashboard Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <Calendar className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="font-medium">Booking Management</p>
                      <p className="text-sm text-muted-foreground">Manage inquiries and bookings</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <Mail className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="font-medium">Client Messages</p>
                      <p className="text-sm text-muted-foreground">Communicate with clients</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <div>
                      <p className="font-medium">Reviews & Ratings</p>
                      <p className="text-sm text-muted-foreground">Monitor feedback</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 border rounded-lg">
                    <CreditCard className="h-5 w-5 text-purple-500" />
                    <div>
                      <p className="font-medium">Payment Analytics</p>
                      <p className="text-sm text-muted-foreground">Track earnings</p>
                    </div>
                  </div>
                </div>
              </div>

              <Button 
                onClick={() => markStepComplete(3)}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600"
              >
                Complete Training
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Step 4: Quality Assurance & Activation */}
        <TabsContent value="4" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Quality Assurance & Activation
              </CardTitle>
              <CardDescription>
                Final review and profile activation process
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Review Checklist */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Quality Review Checklist</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 border rounded-lg bg-green-50">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="font-medium">Portfolio Quality</p>
                      <p className="text-sm text-muted-foreground">High-quality images and professional presentation</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 border rounded-lg bg-green-50">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="font-medium">Pricing Standards</p>
                      <p className="text-sm text-muted-foreground">Competitive and transparent pricing structure</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 border rounded-lg bg-yellow-50">
                    <Clock className="h-5 w-5 text-yellow-500" />
                    <div>
                      <p className="font-medium">Profile Content Review</p>
                      <p className="text-sm text-muted-foreground">Content meets quality and accuracy standards</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 border rounded-lg bg-gray-50">
                    <AlertCircle className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="font-medium">Mock Booking Test</p>
                      <p className="text-sm text-muted-foreground">Test booking flow and response time</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Activation Status */}
              <div className="border rounded-lg p-6 bg-blue-50">
                <div className="text-center">
                  <Clock className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-blue-900 mb-2">Profile Under Review</h3>
                  <p className="text-blue-700 mb-4">
                    Our quality assurance team is reviewing your profile. This typically takes 24-48 hours.
                  </p>
                  <Badge className="bg-blue-500">Review in Progress</Badge>
                </div>
              </div>

              {/* Contact Information */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Need Help?</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="font-medium">Phone Support</p>
                        <p className="text-sm text-muted-foreground">+91 1800-123-4567</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="font-medium">Email Support</p>
                        <p className="text-sm text-muted-foreground">vendors@vivaha.com</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>

              <Button 
                onClick={() => markStepComplete(4)}
                disabled
                className="w-full bg-gray-400"
              >
                Waiting for Approval
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Step 5: Ongoing Management */}
        <TabsContent value="5" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Ongoing Management
              </CardTitle>
              <CardDescription>
                Regular check-ins, performance reviews, and continuous improvement
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Performance Dashboard */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Performance Overview</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="p-4 bg-green-50">
                    <div className="text-center">
                      <Star className="h-8 w-8 text-green-500 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-green-700">4.8</p>
                      <p className="text-sm text-green-600">Average Rating</p>
                    </div>
                  </Card>
                  <Card className="p-4 bg-blue-50">
                    <div className="text-center">
                      <Calendar className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-blue-700">24</p>
                      <p className="text-sm text-blue-600">Bookings This Month</p>
                    </div>
                  </Card>
                  <Card className="p-4 bg-purple-50">
                    <div className="text-center">
                      <CreditCard className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-purple-700">₹2.4L</p>
                      <p className="text-sm text-purple-600">Monthly Revenue</p>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Regular Check-ins */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Regular Check-ins</h3>
                <div className="space-y-4">
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Monthly Performance Review</p>
                        <p className="text-sm text-muted-foreground">Next review: March 15, 2024</p>
                      </div>
                      <Badge className="bg-green-500">Scheduled</Badge>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Quarterly Business Review</p>
                        <p className="text-sm text-muted-foreground">Growth planning and feedback session</p>
                      </div>
                      <Badge variant="outline">Upcoming</Badge>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Compliance & Renewals */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Compliance & Renewals</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Insurance Renewal</p>
                      <p className="text-sm text-muted-foreground">Due: December 2024</p>
                    </div>
                    <Badge className="bg-green-500">Current</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Document Verification</p>
                      <p className="text-sm text-muted-foreground">Annual renewal required</p>
                    </div>
                    <Badge className="bg-green-500">Current</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Quality Audit</p>
                      <p className="text-sm text-muted-foreground">Bi-annual quality assessment</p>
                    </div>
                    <Badge variant="outline">Scheduled</Badge>
                  </div>
                </div>
              </div>

              {/* Training & Updates */}
              <div>
                <h3 className="text-lg font-semibold mb-4">Ongoing Training</h3>
                <div className="space-y-4">
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">New Feature Training</p>
                        <p className="text-sm text-muted-foreground">Learn about latest platform updates</p>
                      </div>
                      <Button variant="outline">Join Session</Button>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Best Practices Workshop</p>
                        <p className="text-sm text-muted-foreground">Improve your business performance</p>
                      </div>
                      <Button variant="outline">Register</Button>
                    </div>
                  </Card>
                </div>
              </div>

              <Button 
                onClick={() => markStepComplete(5)}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600"
              >
                Continue to Dashboard
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default VendorOnboarding;