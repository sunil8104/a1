import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  Upload, 
  Calendar, 
  Briefcase,
  Users,
  Shield,
  CheckCircle,
  AlertCircle,
  FileText,
  Camera
} from 'lucide-react';

interface FormData {
  fullName: string;
  fatherName: string;
  religion: string;
  caste: string;
  address: string;
  state: string;
  country: string;
  dateOfBirth: string;
  profession: string;
  referenceSource: string;
  clientReferenceId: string;
  mobileNumber: string;
  email: string;
  alternateContact: string;
  emergencyContactName: string;
  emergencyContactRelation: string;
  emergencyContactNumber: string;
  idProof: File | null;
  profilePhoto: File | null;
  maritalStatus: string;
  preferredLanguages: string[];
  agreeToTerms: boolean;
}

interface ValidationErrors {
  [key: string]: string;
}

const ClientRegistration: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    fatherName: '',
    religion: '',
    caste: '',
    address: '',
    state: '',
    country: 'India',
    dateOfBirth: '',
    profession: '',
    referenceSource: '',
    clientReferenceId: '',
    mobileNumber: '',
    email: '',
    alternateContact: '',
    emergencyContactName: '',
    emergencyContactRelation: '',
    emergencyContactNumber: '',
    idProof: null,
    profilePhoto: null,
    maritalStatus: '',
    preferredLanguages: [],
    agreeToTerms: false
  });

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [clientId, setClientId] = useState('');

  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat',
    'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
    'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
    'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir', 'Ladakh'
  ];

  const religions = ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist', 'Jain', 'Other'];
  const professions = ['Private Employee', 'Government Employee', 'Self-Employed', 'Business', 'Student', 'Other'];
  const referenceSources = ['Client Reference', 'Social Media', 'Advertisement', 'Google Search', 'Friend/Family', 'Other'];
  const maritalStatuses = ['Single', 'Engaged', 'Married', 'Divorced', 'Widowed'];
  const languages = ['Hindi', 'English', 'Bengali', 'Telugu', 'Marathi', 'Tamil', 'Gujarati', 'Kannada', 'Malayalam', 'Punjabi'];

  const generateClientId = () => {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substring(2, 8);
    return `VIV${timestamp}${random}`.toUpperCase();
  };

  const validateField = (name: string, value: any): string => {
    switch (name) {
      case 'fullName':
      case 'fatherName':
        if (!value.trim()) return 'This field is required';
        if (!/^[a-zA-Z\s]+$/.test(value)) return 'Only letters and spaces allowed';
        return '';
      
      case 'email':
        if (!value.trim()) return 'Email is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email format';
        return '';
      
      case 'mobileNumber':
        if (!value.trim()) return 'Mobile number is required';
        if (!/^\+91[6-9]\d{9}$/.test(value)) return 'Invalid mobile number format (+91XXXXXXXXXX)';
        return '';
      
      case 'dateOfBirth':
        if (!value) return 'Date of birth is required';
        const birthDate = new Date(value);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        if (age < 18) return 'Must be at least 18 years old';
        return '';
      
      case 'address':
      case 'state':
      case 'religion':
      case 'profession':
        if (!value.trim()) return 'This field is required';
        return '';
      
      case 'clientReferenceId':
        if (formData.referenceSource === 'Client Reference' && !value.trim()) {
          return 'Client Reference ID is required';
        }
        return '';
      
      case 'idProof':
        if (!value) return 'ID proof is required';
        const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'];
        if (!allowedTypes.includes(value.type)) return 'Only PDF, JPG, PNG files allowed';
        if (value.size > 5 * 1024 * 1024) return 'File size must be less than 5MB';
        return '';
      
      case 'agreeToTerms':
        if (!value) return 'You must agree to terms and conditions';
        return '';
      
      default:
        return '';
    }
  };

  const handleInputChange = (name: string, value: any) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Real-time validation
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleFileUpload = (name: string, file: File | null) => {
    setFormData(prev => ({ ...prev, [name]: file }));
    if (file) {
      const error = validateField(name, file);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};
    
    // Validate all required fields
    Object.keys(formData).forEach(key => {
      if (key !== 'caste' && key !== 'alternateContact' && key !== 'emergencyContactName' && 
          key !== 'emergencyContactRelation' && key !== 'emergencyContactNumber' && 
          key !== 'profilePhoto' && key !== 'maritalStatus' && key !== 'preferredLanguages') {
        const error = validateField(key, formData[key as keyof FormData]);
        if (error) newErrors[key] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Generate unique client ID
    const newClientId = generateClientId();
    setClientId(newClientId);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      // Redirect to planning dashboard
      window.location.href = `/client-dashboard/${newClientId}`;
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Welcome to VIVAHA
          </h1>
          <p className="text-lg text-muted-foreground">
            Let's start planning your perfect wedding journey
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Personal Information
              </CardTitle>
              <CardDescription>
                Please provide your basic personal details
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Full Name *</label>
                  <Input
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    placeholder="Enter your full name"
                    className={errors.fullName ? 'border-red-500' : ''}
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.fullName}
                    </p>
                  )}
                </div>
                
                <div>
                  <label className="text-sm font-medium">Father's Name *</label>
                  <Input
                    value={formData.fatherName}
                    onChange={(e) => handleInputChange('fatherName', e.target.value)}
                    placeholder="Enter father's name"
                    className={errors.fatherName ? 'border-red-500' : ''}
                  />
                  {errors.fatherName && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.fatherName}
                    </p>
                  )}
                </div>
                
                <div>
                  <label className="text-sm font-medium">Religion *</label>
                  <select
                    value={formData.religion}
                    onChange={(e) => handleInputChange('religion', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg ${errors.religion ? 'border-red-500' : 'border-input'}`}
                  >
                    <option value="">Select Religion</option>
                    {religions.map(religion => (
                      <option key={religion} value={religion}>{religion}</option>
                    ))}
                  </select>
                  {errors.religion && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.religion}
                    </p>
                  )}
                </div>
                
                <div>
                  <label className="text-sm font-medium">Caste (Optional)</label>
                  <Input
                    value={formData.caste}
                    onChange={(e) => handleInputChange('caste', e.target.value)}
                    placeholder="Enter caste (optional)"
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium">Date of Birth *</label>
                  <Input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                    className={errors.dateOfBirth ? 'border-red-500' : ''}
                  />
                  {errors.dateOfBirth && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.dateOfBirth}
                    </p>
                  )}
                </div>
                
                <div>
                  <label className="text-sm font-medium">Profession *</label>
                  <select
                    value={formData.profession}
                    onChange={(e) => handleInputChange('profession', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg ${errors.profession ? 'border-red-500' : 'border-input'}`}
                  >
                    <option value="">Select Profession</option>
                    {professions.map(profession => (
                      <option key={profession} value={profession}>{profession}</option>
                    ))}
                  </select>
                  {errors.profession && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.profession}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Mobile Number *</label>
                  <Input
                    value={formData.mobileNumber}
                    onChange={(e) => handleInputChange('mobileNumber', e.target.value)}
                    placeholder="+91XXXXXXXXXX"
                    className={errors.mobileNumber ? 'border-red-500' : ''}
                  />
                  {errors.mobileNumber && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.mobileNumber}
                    </p>
                  )}
                </div>
                
                <div>
                  <label className="text-sm font-medium">Email Address *</label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="your.email@example.com"
                    className={errors.email ? 'border-red-500' : ''}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.email}
                    </p>
                  )}
                </div>
                
                <div>
                  <label className="text-sm font-medium">Alternate Contact (Optional)</label>
                  <Input
                    value={formData.alternateContact}
                    onChange={(e) => handleInputChange('alternateContact', e.target.value)}
                    placeholder="+91XXXXXXXXXX"
                  />
                </div>
              </div>
              
              {/* Emergency Contact */}
              <div>
                <h4 className="font-medium mb-3">Emergency Contact (Optional)</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium">Name</label>
                    <Input
                      value={formData.emergencyContactName}
                      onChange={(e) => handleInputChange('emergencyContactName', e.target.value)}
                      placeholder="Emergency contact name"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Relation</label>
                    <Input
                      value={formData.emergencyContactRelation}
                      onChange={(e) => handleInputChange('emergencyContactRelation', e.target.value)}
                      placeholder="Relation (Father, Mother, etc.)"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Phone Number</label>
                    <Input
                      value={formData.emergencyContactNumber}
                      onChange={(e) => handleInputChange('emergencyContactNumber', e.target.value)}
                      placeholder="+91XXXXXXXXXX"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Address Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Address Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Full Address *</label>
                <textarea
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter your complete address"
                  rows={3}
                  className={`w-full px-3 py-2 border rounded-lg ${errors.address ? 'border-red-500' : 'border-input'}`}
                />
                {errors.address && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.address}
                  </p>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">State *</label>
                  <select
                    value={formData.state}
                    onChange={(e) => handleInputChange('state', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg ${errors.state ? 'border-red-500' : 'border-input'}`}
                  >
                    <option value="">Select State</option>
                    {indianStates.map(state => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                  {errors.state && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.state}
                    </p>
                  )}
                </div>
                
                <div>
                  <label className="text-sm font-medium">Country *</label>
                  <Input
                    value={formData.country}
                    onChange={(e) => handleInputChange('country', e.target.value)}
                    disabled
                    className="bg-gray-100"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reference Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                How did you know about us?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Reference Source *</label>
                  <select
                    value={formData.referenceSource}
                    onChange={(e) => handleInputChange('referenceSource', e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-lg"
                  >
                    <option value="">Select Source</option>
                    {referenceSources.map(source => (
                      <option key={source} value={source}>{source}</option>
                    ))}
                  </select>
                </div>
                
                {formData.referenceSource === 'Client Reference' && (
                  <div>
                    <label className="text-sm font-medium">Client Reference ID *</label>
                    <Input
                      value={formData.clientReferenceId}
                      onChange={(e) => handleInputChange('clientReferenceId', e.target.value)}
                      placeholder="Enter client reference ID"
                      className={errors.clientReferenceId ? 'border-red-500' : ''}
                    />
                    {errors.clientReferenceId && (
                      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" />
                        {errors.clientReferenceId}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Document Upload */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Document Upload
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">ID Proof * (PDF, JPG, PNG - Max 5MB)</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                    <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={(e) => handleFileUpload('idProof', e.target.files?.[0] || null)}
                      className="hidden"
                      id="idProof"
                    />
                    <label htmlFor="idProof" className="cursor-pointer">
                      <Button type="button" variant="outline" size="sm">
                        Choose File
                      </Button>
                    </label>
                    {formData.idProof && (
                      <p className="text-sm text-green-600 mt-2 flex items-center justify-center gap-1">
                        <CheckCircle className="h-4 w-4" />
                        {formData.idProof.name}
                      </p>
                    )}
                  </div>
                  {errors.idProof && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.idProof}
                    </p>
                  )}
                </div>
                
                <div>
                  <label className="text-sm font-medium">Profile Photo (Optional)</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                    <Camera className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png"
                      onChange={(e) => handleFileUpload('profilePhoto', e.target.files?.[0] || null)}
                      className="hidden"
                      id="profilePhoto"
                    />
                    <label htmlFor="profilePhoto" className="cursor-pointer">
                      <Button type="button" variant="outline" size="sm">
                        Choose Photo
                      </Button>
                    </label>
                    {formData.profilePhoto && (
                      <p className="text-sm text-green-600 mt-2 flex items-center justify-center gap-1">
                        <CheckCircle className="h-4 w-4" />
                        {formData.profilePhoto.name}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Information (Optional)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Marital Status</label>
                  <select
                    value={formData.maritalStatus}
                    onChange={(e) => handleInputChange('maritalStatus', e.target.value)}
                    className="w-full px-3 py-2 border border-input rounded-lg"
                  >
                    <option value="">Select Status</option>
                    {maritalStatuses.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="text-sm font-medium">Preferred Languages</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {languages.map(language => (
                      <Badge
                        key={language}
                        variant={formData.preferredLanguages.includes(language) ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => {
                          const updatedLanguages = formData.preferredLanguages.includes(language)
                            ? formData.preferredLanguages.filter(l => l !== language)
                            : [...formData.preferredLanguages, language];
                          handleInputChange('preferredLanguages', updatedLanguages);
                        }}
                      >
                        {language}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Terms and Conditions */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={formData.agreeToTerms}
                  onChange={(e) => handleInputChange('agreeToTerms', e.target.checked)}
                  className="mt-1"
                  id="agreeToTerms"
                />
                <label htmlFor="agreeToTerms" className="text-sm">
                  I agree to the <span className="text-pink-600 cursor-pointer">Terms & Conditions</span> and{' '}
                  <span className="text-pink-600 cursor-pointer">Refund Policy</span> *
                </label>
              </div>
              {errors.agreeToTerms && (
                <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.agreeToTerms}
                </p>
              )}
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="text-center">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 px-12 py-3 text-lg"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Creating Your Account...
                </>
              ) : (
                'Start Planning My Wedding'
              )}
            </Button>
          </div>

          {clientId && (
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-green-800 font-medium">
                Registration Successful! Your Client ID: <span className="font-bold">{clientId}</span>
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default ClientRegistration;