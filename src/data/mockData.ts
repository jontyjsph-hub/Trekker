import { Trip, Testimonial } from '../types';

export const mockTrips: Trip[] = [
  {
    id: '1',
    title: 'Everest Base Camp Trek',
    slug: 'everest-base-camp-trek',
    description: 'Experience the adventure of a lifetime with our Everest Base Camp trek. Walk in the footsteps of legendary mountaineers as you journey through stunning Himalayan landscapes, traditional Sherpa villages, and breathtaking mountain vistas. This iconic trek offers an unforgettable blend of natural beauty, cultural immersion, and personal achievement.',
    shortDescription: 'Journey to the foot of the world\'s highest peak through stunning Himalayan landscapes',
    destination: 'Nepal, Himalayas',
    durationDays: 14,
    difficulty: 'challenging',
    price: 1899,
    maxParticipants: 12,
    imageUrl: 'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg?auto=compress&cs=tinysrgb&w=1600',
    galleryImages: [
      'https://images.pexels.com/photos/2422265/pexels-photo-2422265.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/1612351/pexels-photo-1612351.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=1600'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Kathmandu',
        description: 'Welcome to Nepal! Transfer to hotel and trip briefing.',
        activities: ['Airport pickup', 'Hotel check-in', 'Welcome dinner', 'Trek orientation']
      },
      {
        day: 2,
        title: 'Fly to Lukla & Trek to Phakding',
        description: 'Scenic mountain flight and begin trekking.',
        activities: ['Early morning flight', 'Trek start', 'Village exploration']
      },
      {
        day: 3,
        title: 'Phakding to Namche Bazaar',
        description: 'Trek to the famous Sherpa capital.',
        activities: ['Cross suspension bridges', 'Enter Sagarmatha National Park', 'First Everest views']
      }
    ],
    includedItems: [
      'Professional mountain guide',
      'All accommodation during trek',
      'Three meals per day on trek',
      'Domestic flights',
      'Permits and entrance fees',
      'Porter service',
      'First aid kit'
    ],
    excludedItems: [
      'International flights',
      'Travel insurance',
      'Personal expenses',
      'Alcoholic beverages',
      'Tips for guides and porters'
    ],
    tripType: 'mountain',
    availableDates: ['2025-03-15', '2025-04-20', '2025-05-10', '2025-09-15', '2025-10-20'],
    featured: true,
    active: true
  },
  {
    id: '2',
    title: 'Amazon Rainforest Expedition',
    slug: 'amazon-rainforest-expedition',
    description: 'Immerse yourself in the world\'s largest rainforest with our Amazon expedition. Discover incredible biodiversity, encounter exotic wildlife, and learn from indigenous communities. This adventure combines wildlife spotting, canoe trips, and jungle walks for an authentic Amazon experience.',
    shortDescription: 'Explore the world\'s most biodiverse ecosystem with expert naturalist guides',
    destination: 'Ecuador, Amazon Basin',
    durationDays: 7,
    difficulty: 'moderate',
    price: 1299,
    maxParticipants: 10,
    imageUrl: 'https://images.pexels.com/photos/975771/pexels-photo-975771.jpeg?auto=compress&cs=tinysrgb&w=1600',
    galleryImages: [
      'https://images.pexels.com/photos/1048039/pexels-photo-1048039.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/1459505/pexels-photo-1459505.jpeg?auto=compress&cs=tinysrgb&w=1600'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Quito to Amazon',
        description: 'Journey from the capital to the jungle.',
        activities: ['City departure', 'Jungle lodge arrival', 'Orientation walk']
      },
      {
        day: 2,
        title: 'Canopy Walk & Wildlife',
        description: 'Explore from above and below.',
        activities: ['Canopy tower climb', 'Bird watching', 'Night safari']
      }
    ],
    includedItems: [
      'Expert naturalist guide',
      'Jungle lodge accommodation',
      'All meals',
      'Canoe trips',
      'Wildlife excursions',
      'Rubber boots provided'
    ],
    excludedItems: [
      'Flights to Ecuador',
      'Travel insurance',
      'Personal items',
      'Alcoholic drinks'
    ],
    tripType: 'jungle',
    availableDates: ['2025-02-10', '2025-03-25', '2025-06-15', '2025-08-20'],
    featured: true,
    active: true
  },
  {
    id: '3',
    title: 'Patagonia Ice Trek',
    slug: 'patagonia-ice-trek',
    description: 'Discover the raw beauty of Patagonia with our glacier trekking expedition. Marvel at towering ice formations, pristine mountain lakes, and dramatic peaks. This adventure takes you through one of the world\'s most spectacular wilderness areas.',
    shortDescription: 'Trek across ancient glaciers and explore the dramatic landscapes of Patagonia',
    destination: 'Argentina & Chile',
    durationDays: 10,
    difficulty: 'challenging',
    price: 2199,
    maxParticipants: 10,
    imageUrl: 'https://images.pexels.com/photos/1559821/pexels-photo-1559821.jpeg?auto=compress&cs=tinysrgb&w=1600',
    galleryImages: [
      'https://images.pexels.com/photos/2437299/pexels-photo-2437299.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg?auto=compress&cs=tinysrgb&w=1600'
    ],
    itinerary: [
      {
        day: 1,
        title: 'El Calafate Arrival',
        description: 'Welcome to Patagonia.',
        activities: ['Airport transfer', 'Town orientation', 'Gear check']
      }
    ],
    includedItems: [
      'Certified mountain guides',
      'Accommodation',
      'Meals during trek',
      'Glacier equipment',
      'Park permits',
      'Ground transportation'
    ],
    excludedItems: [
      'International flights',
      'Travel insurance',
      'Personal gear',
      'Tips'
    ],
    tripType: 'mountain',
    availableDates: ['2025-01-15', '2025-02-20', '2025-11-10', '2025-12-15'],
    featured: true,
    active: true
  },
  {
    id: '4',
    title: 'Sahara Desert Adventure',
    slug: 'sahara-desert-adventure',
    description: 'Experience the magic of the Sahara Desert with our camel trekking adventure. Sleep under star-filled skies, ride camels across golden dunes, and immerse yourself in Berber culture. This journey offers a perfect blend of adventure and cultural discovery.',
    shortDescription: 'Camel trek through golden sand dunes and sleep under the stars',
    destination: 'Morocco, Sahara',
    durationDays: 5,
    difficulty: 'easy',
    price: 799,
    maxParticipants: 15,
    imageUrl: 'https://images.pexels.com/photos/1166209/pexels-photo-1166209.jpeg?auto=compress&cs=tinysrgb&w=1600',
    galleryImages: [
      'https://images.pexels.com/photos/1423809/pexels-photo-1423809.jpeg?auto=compress&cs=tinysrgb&w=1600',
      'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=1600'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Marrakech to Erg Chebbi',
        description: 'Journey into the desert.',
        activities: ['Atlas Mountains crossing', 'Berber villages', 'Camel ride']
      }
    ],
    includedItems: [
      'Local guide',
      'Desert camp accommodation',
      'All meals',
      'Camel trekking',
      'Transportation',
      'Cultural activities'
    ],
    excludedItems: [
      'Flights',
      'Travel insurance',
      'Personal expenses'
    ],
    tripType: 'desert',
    availableDates: ['2025-03-01', '2025-04-15', '2025-10-01', '2025-11-15'],
    featured: false,
    active: true
  },
  {
    id: '5',
    title: 'Norwegian Fjords Kayaking',
    slug: 'norwegian-fjords-kayaking',
    description: 'Paddle through some of the world\'s most spectacular fjords. This sea kayaking adventure combines stunning coastal scenery, wildlife encounters, and the midnight sun. Experience Norway\'s dramatic landscape from a unique perspective.',
    shortDescription: 'Sea kayak through dramatic fjords under the midnight sun',
    destination: 'Norway, Western Fjords',
    durationDays: 8,
    difficulty: 'moderate',
    price: 1599,
    maxParticipants: 12,
    imageUrl: 'https://images.pexels.com/photos/1562058/pexels-photo-1562058.jpeg?auto=compress&cs=tinysrgb&w=1600',
    galleryImages: [
      'https://images.pexels.com/photos/2387532/pexels-photo-2387532.jpeg?auto=compress&cs=tinysrgb&w=1600'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Bergen Arrival',
        description: 'Welcome to the gateway to the fjords.',
        activities: ['City tour', 'Safety briefing', 'Equipment fitting']
      }
    ],
    includedItems: [
      'Expert kayak guides',
      'All kayaking equipment',
      'Accommodation',
      'Meals',
      'Ferry transfers',
      'Safety gear'
    ],
    excludedItems: [
      'Flights',
      'Travel insurance',
      'Personal items'
    ],
    tripType: 'coastal',
    availableDates: ['2025-06-01', '2025-06-20', '2025-07-15', '2025-08-10'],
    featured: false,
    active: true
  },
  {
    id: '6',
    title: 'Kilimanjaro Summit Climb',
    slug: 'kilimanjaro-summit-climb',
    description: 'Climb Africa\'s highest peak via the scenic Machame Route. This challenging trek rewards climbers with unforgettable sunrise views from Uhuru Peak and diverse ecosystems from rainforest to arctic conditions.',
    shortDescription: 'Summit Africa\'s highest peak and stand on the roof of the continent',
    destination: 'Tanzania, Mount Kilimanjaro',
    durationDays: 9,
    difficulty: 'extreme',
    price: 2499,
    maxParticipants: 8,
    imageUrl: 'https://images.pexels.com/photos/2229887/pexels-photo-2229887.jpeg?auto=compress&cs=tinysrgb&w=1600',
    galleryImages: [
      'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&cs=tinysrgb&w=1600'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arusha to Machame Gate',
        description: 'Begin the journey.',
        activities: ['Registration', 'Trek to camp', 'Acclimatization']
      }
    ],
    includedItems: [
      'Professional mountain guides',
      'Mountain camping equipment',
      'All meals on mountain',
      'Park fees and permits',
      'Porter service',
      'Emergency oxygen'
    ],
    excludedItems: [
      'International flights',
      'Visa fees',
      'Travel insurance',
      'Personal hiking gear',
      'Tips'
    ],
    tripType: 'mountain',
    availableDates: ['2025-02-01', '2025-03-15', '2025-08-20', '2025-09-10'],
    featured: false,
    active: true
  }
];

export const mockTestimonials: Testimonial[] = [
  {
    id: '1',
    tripId: '1',
    customerName: 'Sarah Chen',
    customerImage: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    review: 'The Everest Base Camp trek was absolutely life-changing! Our guide was incredibly knowledgeable and the entire team made sure we were safe and comfortable throughout. The views were beyond anything I could have imagined.',
    tripDate: '2024-10-15',
    featured: true
  },
  {
    id: '2',
    tripId: '2',
    customerName: 'Marcus Johnson',
    customerImage: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    review: 'The Amazon expedition exceeded all expectations. We saw incredible wildlife including monkeys, sloths, and countless bird species. The lodge was comfortable and our naturalist guide was passionate and informative.',
    tripDate: '2024-08-22',
    featured: true
  },
  {
    id: '3',
    tripId: '3',
    customerName: 'Elena Rodriguez',
    customerImage: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    review: 'Patagonia is truly one of the most beautiful places on Earth. The glacier trekking was challenging but incredibly rewarding. The organization was flawless and the landscapes were absolutely stunning.',
    tripDate: '2024-12-05',
    featured: true
  },
  {
    id: '4',
    tripId: '4',
    customerName: 'Ahmed Hassan',
    customerImage: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
    review: 'Magical experience sleeping under the stars in the Sahara. The camel trek was smooth and the Berber hospitality was incredible. Perfect introduction to desert adventure!',
    tripDate: '2024-11-10',
    featured: true
  }
];
