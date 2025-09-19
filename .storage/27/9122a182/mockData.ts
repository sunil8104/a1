import { Vendor, Freelancer, Category, Booking, Notification, Community, FreelancerType } from '../types';

export const categories: Category[] = [
  {
    id: 'venues',
    name: 'Venues',
    icon: '🏛️',
    description: 'Wedding halls, banquet halls, outdoor venues',
    vendorCount: 150,
    averagePrice: { min: 50000, max: 500000 }
  },
  {
    id: 'catering',
    name: 'Catering',
    icon: '🍽️',
    description: 'Food and beverage services',
    vendorCount: 200,
    averagePrice: { min: 500, max: 2000 }
  },
  {
    id: 'photography',
    name: 'Photography',
    icon: '📸',
    description: 'Wedding photographers and videographers',
    vendorCount: 120,
    averagePrice: { min: 25000, max: 150000 }
  },
  {
    id: 'decoration',
    name: 'Decoration',
    icon: '🎨',
    description: 'Floral and venue decoration',
    vendorCount: 80,
    averagePrice: { min: 15000, max: 100000 }
  },
  {
    id: 'music',
    name: 'Music & DJ',
    icon: '🎵',
    description: 'Live bands, DJs, and sound systems',
    vendorCount: 90,
    averagePrice: { min: 10000, max: 75000 }
  },
  {
    id: 'makeup',
    name: 'Makeup Artists',
    icon: '💄',
    description: 'Bridal makeup and styling',
    vendorCount: 100,
    averagePrice: { min: 8000, max: 50000 }
  },
  {
    id: 'freelancers',
    name: 'Freelancers',
    icon: '👥',
    description: 'Chefs, pandits, priests, and coordinators',
    vendorCount: 180,
    averagePrice: { min: 2000, max: 25000 }
  }
];

export const venues: Vendor[] = [
  {
    id: 'v1',
    name: 'Grand Palace Banquet Hall',
    category: 'venues',
    rating: 4.8,
    reviewCount: 245,
    price: { min: 80000, max: 150000, unit: 'per day' },
    location: 'Delhi',
    images: ['/api/placeholder/400/300', '/api/placeholder/400/300'],
    description: 'Luxurious banquet hall with modern amenities and elegant decor.',
    services: ['AC Hall', 'Parking', 'Catering Kitchen', 'Bridal Room'],
    availability: [new Date('2024-03-15'), new Date('2024-03-22')],
    contact: { phone: '+91-9876543210', email: 'info@grandpalace.com' },
    verified: true,
    featured: true
  },
  {
    id: 'v2',
    name: 'Royal Garden Resort',
    category: 'venues',
    rating: 4.6,
    reviewCount: 189,
    price: { min: 120000, max: 250000, unit: 'per day' },
    location: 'Mumbai',
    images: ['/api/placeholder/400/300', '/api/placeholder/400/300'],
    description: 'Beautiful outdoor venue with garden setting and premium facilities.',
    services: ['Garden Area', 'Pool Side', 'Multiple Halls', 'Guest Rooms'],
    availability: [new Date('2024-03-20'), new Date('2024-04-05')],
    contact: { phone: '+91-9876543211', email: 'bookings@royalgarden.com' },
    verified: true,
    featured: false
  }
];

export const catering: Vendor[] = [
  {
    id: 'c1',
    name: 'Spice Route Catering',
    category: 'catering',
    rating: 4.7,
    reviewCount: 320,
    price: { min: 800, max: 1500, unit: 'per plate' },
    location: 'Delhi',
    images: ['/api/placeholder/400/300', '/api/placeholder/400/300'],
    description: 'Multi-cuisine catering with traditional and modern dishes.',
    services: ['North Indian', 'South Indian', 'Continental', 'Live Counters'],
    availability: [new Date('2024-03-18'), new Date('2024-03-25')],
    contact: { phone: '+91-9876543212', email: 'orders@spiceroute.com' },
    verified: true,
    featured: true
  },
  {
    id: 'c2',
    name: 'Royal Feast Caterers',
    category: 'catering',
    rating: 4.5,
    reviewCount: 280,
    price: { min: 600, max: 1200, unit: 'per plate' },
    location: 'Mumbai',
    images: ['/api/placeholder/400/300', '/api/placeholder/400/300'],
    description: 'Traditional Indian cuisine specialists with royal recipes.',
    services: ['Gujarati Thali', 'Punjabi Cuisine', 'Rajasthani Dishes', 'Sweets'],
    availability: [new Date('2024-03-22'), new Date('2024-04-08')],
    contact: { phone: '+91-9876543213', email: 'info@royalfeast.com' },
    verified: true,
    featured: false
  }
];

export const freelancers: Freelancer[] = [
  {
    id: 'f1',
    name: 'Pandit Rajesh Sharma',
    category: 'freelancers',
    specialization: 'pandit',
    community: ['hindu'],
    rating: 4.9,
    reviewCount: 150,
    price: { min: 5000, max: 15000, unit: 'per ceremony' },
    location: 'Delhi',
    images: ['/api/placeholder/200/200'],
    description: 'Experienced Hindu priest specializing in Vedic wedding ceremonies.',
    services: ['Wedding Ceremony', 'Engagement', 'Haldi Ceremony', 'Griha Pravesh'],
    availability: [new Date('2024-03-16'), new Date('2024-03-23')],
    contact: { phone: '+91-9876543214', email: 'panditrajesh@gmail.com' },
    verified: true,
    featured: true,
    experience: 15,
    languages: ['Hindi', 'Sanskrit', 'English']
  },
  {
    id: 'f2',
    name: 'Father Michael D\'Souza',
    category: 'freelancers',
    specialization: 'priest',
    community: ['christian'],
    rating: 4.8,
    reviewCount: 95,
    price: { min: 8000, max: 20000, unit: 'per ceremony' },
    location: 'Mumbai',
    images: ['/api/placeholder/200/200'],
    description: 'Catholic priest with experience in Christian wedding ceremonies.',
    services: ['Wedding Mass', 'Blessing Ceremony', 'Pre-marriage Counseling'],
    availability: [new Date('2024-03-19'), new Date('2024-03-26')],
    contact: { phone: '+91-9876543215', email: 'fathermichael@church.com' },
    verified: true,
    featured: false,
    experience: 12,
    languages: ['English', 'Hindi', 'Konkani']
  },
  {
    id: 'f3',
    name: 'Chef Arjun Singh',
    category: 'freelancers',
    specialization: 'chef',
    community: ['hindu', 'sikh'],
    rating: 4.6,
    reviewCount: 180,
    price: { min: 3000, max: 8000, unit: 'per day' },
    location: 'Delhi',
    images: ['/api/placeholder/200/200'],
    description: 'Professional chef specializing in North Indian and Punjabi cuisine.',
    services: ['Live Cooking', 'Menu Planning', 'Traditional Dishes', 'Catering Support'],
    availability: [new Date('2024-03-17'), new Date('2024-03-24')],
    contact: { phone: '+91-9876543216', email: 'chefarjun@gmail.com' },
    verified: true,
    featured: true,
    experience: 10,
    languages: ['Hindi', 'Punjabi', 'English']
  }
];

export const mockVendors = [...venues, ...catering];

export const mockBookings: Booking[] = [
  {
    id: 'b1',
    vendorId: 'v1',
    vendorName: 'Grand Palace Banquet Hall',
    vendorCategory: 'venues',
    eventDate: new Date('2024-04-15'),
    status: 'confirmed',
    amount: 120000,
    services: ['AC Hall', 'Parking', 'Catering Kitchen'],
    createdAt: new Date('2024-02-15')
  },
  {
    id: 'b2',
    vendorId: 'f1',
    vendorName: 'Pandit Rajesh Sharma',
    vendorCategory: 'freelancers',
    eventDate: new Date('2024-04-15'),
    status: 'pending',
    amount: 8000,
    services: ['Wedding Ceremony', 'Haldi Ceremony'],
    createdAt: new Date('2024-02-20')
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 'n1',
    title: 'Booking Confirmed',
    message: 'Your booking with Grand Palace Banquet Hall has been confirmed for April 15, 2024.',
    type: 'booking',
    read: false,
    createdAt: new Date('2024-02-15'),
    actionUrl: '/bookings/b1'
  },
  {
    id: 'n2',
    title: 'Payment Reminder',
    message: 'Payment due for Pandit Rajesh Sharma booking in 3 days.',
    type: 'payment',
    read: false,
    createdAt: new Date('2024-02-18'),
    actionUrl: '/bookings/b2'
  },
  {
    id: 'n3',
    title: 'New Vendor Match',
    message: 'We found 5 new photographers matching your preferences.',
    type: 'promotion',
    read: true,
    createdAt: new Date('2024-02-10'),
    actionUrl: '/explore?category=photography'
  }
];

export const communityOptions = [
  { value: 'hindu', label: 'Hindu', icon: '🕉️' },
  { value: 'muslim', label: 'Muslim', icon: '☪️' },
  { value: 'christian', label: 'Christian', icon: '✝️' },
  { value: 'sikh', label: 'Sikh', icon: '☬' },
  { value: 'buddhist', label: 'Buddhist', icon: '☸️' },
  { value: 'jain', label: 'Jain', icon: '🤲' },
  { value: 'parsi', label: 'Parsi', icon: '🔥' },
  { value: 'jewish', label: 'Jewish', icon: '✡️' }
];

export const freelancerTypes = [
  { value: 'chef', label: 'Chef', icon: '👨‍🍳' },
  { value: 'pandit', label: 'Pandit', icon: '🙏' },
  { value: 'priest', label: 'Priest', icon: '⛪' },
  { value: 'imam', label: 'Imam', icon: '🕌' },
  { value: 'coordinator', label: 'Coordinator', icon: '📋' },
  { value: 'musician', label: 'Musician', icon: '🎵' },
  { value: 'dancer', label: 'Dancer', icon: '💃' }
];