export interface Trip {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  destination: string;
  durationDays: number;
  difficulty: 'easy' | 'moderate' | 'challenging' | 'extreme';
  price: number;
  maxParticipants: number;
  imageUrl: string;
  galleryImages: string[];
  itinerary: ItineraryDay[];
  includedItems: string[];
  excludedItems: string[];
  tripType: 'mountain' | 'jungle' | 'desert' | 'coastal';
  availableDates: string[];
  featured: boolean;
  active: boolean;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  activities: string[];
}

export interface Booking {
  id: string;
  tripId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  startDate: string;
  participants: number;
  totalPrice: number;
  addOns: AddOn[];
  specialRequests: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  bookingReference: string;
}

export interface AddOn {
  id: string;
  name: string;
  price: number;
  selected: boolean;
}

export interface Testimonial {
  id: string;
  tripId?: string;
  customerName: string;
  customerImage: string;
  rating: number;
  review: string;
  tripDate: string;
  featured: boolean;
}
