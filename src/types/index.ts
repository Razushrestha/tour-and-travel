export interface TrekPackage {
  id: string;
  name: string;
  duration: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard' | 'Extreme';
  price: number;
  image: string;
  description: string;
  highlights: string[];
  itinerary?: ItineraryDay[];
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  altitude?: number;
  walkingHours?: string;
}

export interface TourPackage {
  id: string;
  name: string;
  duration: string;
  type: 'Cultural' | 'Wildlife' | 'Spiritual' | 'Adventure';
  price: number;
  image: string;
  description: string;
  includes: string[];
}

export interface ClimbingPackage {
  id: string;
  name: string;
  height: number;
  duration: string;
  difficulty: 'Technical' | 'Non-Technical';
  season: string;
  price: number;
  image: string;
  description: string;
  requirements: string[];
}

export interface ContactInfo {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  tourType?: string;
  preferredDate?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  image: string;
  bio: string;
  experience: string;
  specialties: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  rating: number;
  comment: string;
  tour: string;
  date: string;
  image?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  category: string;
  tags: string[];
  image: string;
  readTime: string;
}

export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
  canonical?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

export interface FilterOptions {
  difficulty?: string[];
  duration?: string[];
  priceRange?: [number, number];
  type?: string[];
}

export interface PaginationData {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}