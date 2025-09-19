import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
  CheckCircle,
  AlertCircle,
  FileText,
  Camera,
  Heart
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
  howDidYouKnow: string;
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
  const navigate = useNavigate();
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
    howDidYouKnow: '',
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
  const [clientId, setClientId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa',
    'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
    'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
    'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
    'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir',
    'Ladakh', 'Lakshadweep', 'Puducherry', 'Andaman and Nicobar Islands', 'Chandigarh',
    'Dadra and Nagar Haveli and Daman and Diu'
  ];

  const religions = ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist', 'Jain', 'Other'];
  const professions = ['Private Employee', 'Government Employee', 'Self-Employed', 'Business', 'Student', 'Other'];
  const referralSources = ['Client Reference', 'Social Media', 'Advertisement', 'Google Search', 'Friend/Family', 'Other'];
  const maritalStatuses = ['Single', 'Engaged', 'Married', 'Divorced', 'Widowed'];
  const languages = ['Hindi', 'English', 'Bengali', 'Telugu', 'Marathi', 'Tamil', 'Gujarati', 'Urdu', 'Kannada', 'Odia', 'Punjabi', 'Malayalam'];

  // Generate unique client ID
  const generateClientId = () => {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `VIV${timestamp}${random}`;
  };

  // Validation functions
  const validateName = (name: string) => {
    const nameRegex = /^[a-zA-Z\s]+$/;
    return nameRegex.test(name.trim());
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone);
  };

  const validateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      return age - 1 >= 18;
    }
    return age >= 18;
  };

  const validateFile = (file: File | null, required: boolean = false) => {
    if (!file && required) return false;
    if (!file) return true;
    
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    return allowedTypes.includes(file.type) && file.size <= maxSize;
  };

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    // Required field validations
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (!validateName(formData.fullName)) {
      newErrors.fullName = 'Full name should contain only letters and spaces';
    }

    if (!formData.fatherName.trim()) {
      newErrors.fatherName = 'Father\'s name is required';
    } else if (!validateName(formData.fatherName)) {
      newErrors.fatherName = 'Father\'s name should contain only letters and spaces';
    }

    if (!formData.religion) {
      newErrors.religion = 'Religion is required';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    if (!formData.state) {
      newErrors.state = 'State is required';
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    } else if (!validateAge(formData.dateOfBirth)) {
      newErrors.dateOfBirth = 'You must be at least 18 years old';
    }

    if (!formData.profession) {
      newErrors.profession = 'Profession is required';
    }

    if (!formData.howDidYouKnow) {
      newErrors.howDidYouKnow = 'Please select how you heard about us';
    }

    if (formData.howDidYouKnow === 'Client Reference' && !formData.clientReferenceId.trim()) {
      newErrors.clientReferenceId = 'Client Reference ID is required';
    }

    if (!formData.mobileNumber) {
      newErrors.mobileNumber = 'Mobile number is required';
    } else if (!validatePhone(formData.mobileNumber)) {
      newErrors.mobileNumber = 'Please enter a valid 10-digit mobile number';
    }

    if (!formData.email) {
      newErrors.email = 'Email address is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!validateFile(formData.idProof, true)) {
      newErrors.idProof = 'Valid ID proof is required (PDF, JPG, PNG, max 5MB)';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to terms and conditions';
    }

    // Optional field validations
    if (formData.alternateContact && !validatePhone(formData.alternateContact)) {
      newErrors.alternateContact = 'Please enter a valid alternate contact number';
    }

    if (formData.emergencyContactNumber && !validatePhone(formData.emergencyContactNumber)) {
      newErrors.emergencyContactNumber = 'Please enter a valid emergency contact number';
    }

    if (!validateFile(formData.profilePhoto, false)) {
      newErrors.profilePhoto = 'Profile photo must be JPG, PNG, or PDF (max 5MB)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof FormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleFileUpload = (field: 'idProof' | 'profilePhoto', event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    
    if (file) {
      // Validate file type and size
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
      const maxSize = 5 * 1024 * 1024; // 5MB
      
      if (!allowedTypes.includes(file.type)) {
        setErrors(prev => ({
          ...prev,
          [field]: 'Only PDF, JPG, and PNG files are allowed'
        }));
        return;
      }
      
      if (file.size > maxSize) {
        setErrors(prev => ({
          ...prev,
          [field]: 'File size must be less than 5MB'
        }));
        return;
      }
    }
    
    setFormData(prev => ({
      ...prev,
      [field]: file
    }));

    // Clear error if file is valid
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleLanguageChange = (language: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      preferredLanguages: checked 
        ? [...prev.preferredLanguages, language]
        : prev.preferredLanguages.filter(lang => lang !== language)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Generate unique client ID
    const newClientId = generateClientId();
    setClientId(newClientId);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      // Redirect to client dashboard with the generated client ID
      navigate(`/client-dashboard/${newClientId}`);
    }, 2000);
  };

  // Skip registration function for testing
  const skipRegistration = () => {
    const testClientId = generateClientId();
    navigate(`/client-dashboard/${testClientId}`);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
          Client Registration
        </h1>
        <p className="text-muted-foreground">Join VIVAHA to plan your perfect wedding</p>
        
        {/* Skip Registration Button for Testing */}
        <div className="mt-4">
          <Button 
            onClick={skipRegistration}
            variant="outline"
            className="bg-blue-50 hover:bg-blue-100 border-blue-300"
          >
            Skip Registration (Demo Mode)
          </Button>
          <p className="text-xs text-muted-foreground mt-2">
            Click above to test the dashboard without filling the form
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Personal Information
            </CardTitle>
            <CardDescription>Please provide your basic details</CardDescription>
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
                  className={`w-full px-3 py-2 border border-input bg-background rounded-lg ${errors.religion ? 'border-red-500' : ''}`}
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
                  className={`w-full px-3 py-2 border border-input bg-background rounded-lg ${errors.profession ? 'border-red-500' : ''}`}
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

              <div>
                <label className="text-sm font-medium">Marital Status (Optional)</label>
                <select
                  value={formData.maritalStatus}
                  onChange={(e) => handleInputChange('maritalStatus', e.target.value)}
                  className="w-full px-3 py-2 border border-input bg-background rounded-lg"
                >
                  <option value="">Select Marital Status</option>
                  {maritalStatuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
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
              <label className="text-sm font-medium">Address *</label>
              <textarea
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Enter your complete address"
                rows={3}
                className={`w-full px-3 py-2 border border-input bg-background rounded-lg ${errors.address ? 'border-red-500' : ''}`}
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
                  className={`w-full px-3 py-2 border border-input bg-background rounded-lg ${errors.state ? 'border-red-500' : ''}`}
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
                  placeholder="Country"
                  disabled
                />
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
                  placeholder="Enter 10-digit mobile number"
                  maxLength={10}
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
                  placeholder="Enter email address"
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
                  placeholder="Enter alternate contact number"
                  maxLength={10}
                  className={errors.alternateContact ? 'border-red-500' : ''}
                />
                {errors.alternateContact && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.alternateContact}
                  </p>
                )}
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
                    placeholder="Relation (e.g., Father, Mother)"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium">Phone Number</label>
                  <Input
                    value={formData.emergencyContactNumber}
                    onChange={(e) => handleInputChange('emergencyContactNumber', e.target.value)}
                    placeholder="Emergency contact number"
                    maxLength={10}
                    className={errors.emergencyContactNumber ? 'border-red-500' : ''}
                  />
                  {errors.emergencyContactNumber && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.emergencyContactNumber}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Referral Information */}
        <Card>
          <CardHeader>
            <CardTitle>How did you hear about us?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Referral Source *</label>
              <select
                value={formData.howDidYouKnow}
                onChange={(e) => handleInputChange('howDidYouKnow', e.target.value)}
                className={`w-full px-3 py-2 border border-input bg-background rounded-lg ${errors.howDidYouKnow ? 'border-red-500' : ''}`}
              >
                <option value="">Select how you heard about us</option>
                {referralSources.map(source => (
                  <option key={source} value={source}>{source}</option>
                ))}
              </select>
              {errors.howDidYouKnow && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.howDidYouKnow}
                </p>
              )}
            </div>

            {formData.howDidYouKnow === 'Client Reference' && (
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
                <label className="text-sm font-medium">ID Proof *</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 mb-2">Upload ID Proof</p>
                  <p className="text-xs text-gray-500 mb-3">PDF, JPG, PNG (Max 5MB)</p>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileUpload('idProof', e)}
                    className="hidden"
                    id="idProof"
                  />
                  <label htmlFor="idProof">
                    <Button type="button" variant="outline" className="cursor-pointer">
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
                  <p className="text-sm text-gray-600 mb-2">Upload Profile Photo</p>
                  <p className="text-xs text-gray-500 mb-3">JPG, PNG (Max 5MB)</p>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png"
                    onChange={(e) => handleFileUpload('profilePhoto', e)}
                    className="hidden"
                    id="profilePhoto"
                  />
                  <label htmlFor="profilePhoto">
                    <Button type="button" variant="outline" className="cursor-pointer">
                      Choose File
                    </Button>
                  </label>
                  {formData.profilePhoto && (
                    <p className="text-sm text-green-600 mt-2 flex items-center justify-center gap-1">
                      <CheckCircle className="h-4 w-4" />
                      {formData.profilePhoto.name}
                    </p>
                  )}
                </div>
                {errors.profilePhoto && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.profilePhoto}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Preferred Languages */}
        <Card>
          <CardHeader>
            <CardTitle>Preferred Languages (Optional)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {languages.map(language => (
                <div key={language} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id={language}
                    checked={formData.preferredLanguages.includes(language)}
                    onChange={(e) => handleLanguageChange(language, e.target.checked)}
                    className="rounded"
                  />
                  <label htmlFor={language} className="text-sm">{language}</label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Terms and Conditions */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                id="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={(e) => handleInputChange('agreeToTerms', e.target.checked)}
                className={`mt-1 rounded ${errors.agreeToTerms ? 'border-red-500' : ''}`}
              />
              <div>
                <label htmlFor="agreeToTerms" className="text-sm">
                  I agree to the <a href="#" className="text-pink-600 hover:underline">Terms & Conditions</a> and <a href="#" className="text-pink-600 hover:underline">Refund Policy</a> *
                </label>
                {errors.agreeToTerms && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.agreeToTerms}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="text-center">
          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-lg"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Creating Your Account...
              </>
            ) : (
              <>
                <Heart className="mr-2 h-5 w-5" />
                Register & Start Planning
              </>
            )}
          </Button>
        </div>

        {clientId && (
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-green-800 font-medium">
              Registration Successful! Your Client ID: <span className="font-bold">{clientId}</span>
            </p>
            <p className="text-green-600 text-sm mt-2">
              Redirecting to your dashboard...
            </p>
          </div>
        )}
      </form>
    </div>
  );
};

export default ClientRegistration;