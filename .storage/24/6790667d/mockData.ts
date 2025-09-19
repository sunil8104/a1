export const mockVendors = [
  {
    id: '1',
    name: 'Royal Palace Gardens',
    category: 'venue' as const,
    rating: 4.9,
    reviewCount: 234,
    price: 250000,
    location: 'Mumbai, Maharashtra',
    image: '/api/placeholder/400/250',
    description: 'Luxurious wedding venue with beautiful gardens and modern amenities.',
    features: ['Air Conditioned', 'Parking', 'Catering', 'Decoration'],
    verified: true,
    availability: true
  },
  {
    id: '2',
    name: 'Capture Moments Studio',
    category: 'photography' as const,
    rating: 4.8,
    reviewCount: 156,
    price: 85000,
    location: 'Delhi, NCR',
    image: '/api/placeholder/400/250',
    description: 'Professional wedding photography with creative storytelling.',
    features: ['Pre-wedding Shoot', 'Candid Photography', 'Video Coverage', 'Drone Shots'],
    verified: true,
    availability: true
  },
  {
    id: '3',
    name: 'Spice Route Catering',
    category: 'catering' as const,
    rating: 4.7,
    reviewCount: 189,
    price: 1200,
    location: 'Bangalore, Karnataka',
    image: '/api/placeholder/400/250',
    description: 'Authentic Indian cuisine with modern presentation.',
    features: ['Multi-cuisine', 'Live Counters', 'Veg & Non-veg', 'Custom Menu'],
    verified: true,
    availability: true
  },
  {
    id: '4',
    name: 'Mehendi Magic',
    category: 'decoration' as const,
    rating: 4.6,
    reviewCount: 98,
    price: 25000,
    location: 'Jaipur, Rajasthan',
    image: '/api/placeholder/400/250',
    description: 'Traditional and modern mehendi designs for your special day.',
    features: ['Bridal Mehendi', 'Guest Mehendi', 'Arabic Designs', 'Indo-Arabic Fusion'],
    verified: true,
    availability: true
  },
  {
    id: '5',
    name: 'Rhythm & Beats',
    category: 'entertainment' as const,
    rating: 4.5,
    reviewCount: 67,
    price: 50000,
    location: 'Chennai, Tamil Nadu',
    image: '/api/placeholder/400/250',
    description: 'Live music and DJ services for unforgettable celebrations.',
    features: ['Live Band', 'DJ Services', 'Sound System', 'Light Show'],
    verified: true,
    availability: true
  }
];

export const mockBookings = [
  {
    id: '1',
    vendorId: '1',
    vendorName: 'Royal Palace Gardens',
    vendorCategory: 'venue' as const,
    eventDate: '2024-12-15',
    bookingDate: '2024-09-01',
    status: 'confirmed' as const,
    amount: 250000,
    guestCount: 300,
    notes: 'Traditional Hindu wedding ceremony'
  },
  {
    id: '2',
    vendorId: '2',
    vendorName: 'Capture Moments Studio',
    vendorCategory: 'photography' as const,
    eventDate: '2024-12-15',
    bookingDate: '2024-09-05',
    status: 'pending' as const,
    amount: 85000,
    guestCount: 300,
    notes: 'Pre-wedding shoot + wedding day coverage'
  },
  {
    id: '3',
    vendorId: '3',
    vendorName: 'Spice Route Catering',
    vendorCategory: 'catering' as const,
    eventDate: '2024-11-20',
    bookingDate: '2024-08-15',
    status: 'completed' as const,
    amount: 360000,
    guestCount: 300,
    notes: 'Multi-cuisine menu with live counters'
  }
];

export const mockCategories = [
  { id: 'venue', name: 'Venues', icon: 'Building', count: 150 },
  { id: 'photography', name: 'Photography', icon: 'Camera', count: 89 },
  { id: 'catering', name: 'Catering', icon: 'Utensils', count: 120 },
  { id: 'entertainment', name: 'Entertainment', icon: 'Music', count: 65 },
  { id: 'decoration', name: 'Decoration', icon: 'Palette', count: 78 },
  { id: 'transportation', name: 'Transportation', icon: 'Car', count: 45 }
];