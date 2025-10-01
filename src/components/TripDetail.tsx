import { useState } from 'react';
import { ArrowLeft, MapPin, Calendar, Users, Clock, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { mockTrips } from '../data/mockData';

interface TripDetailProps {
  tripId: string;
  onNavigate: (page: string, tripId?: string) => void;
}

export default function TripDetail({ tripId, onNavigate }: TripDetailProps) {
  const trip = mockTrips.find(t => t.id === tripId);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!trip) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Trip not found</h2>
          <button
            onClick={() => onNavigate('trips')}
            className="text-teal-600 hover:text-teal-700"
          >
            Back to Trips
          </button>
        </div>
      </div>
    );
  }

  const allImages = [trip.imageUrl, ...trip.galleryImages];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-800';
      case 'moderate':
        return 'bg-blue-100 text-blue-800';
      case 'challenging':
        return 'bg-orange-100 text-orange-800';
      case 'extreme':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="min-h-screen pt-20">
      <div className="relative h-[60vh] overflow-hidden">
        <img
          src={allImages[currentImageIndex]}
          alt={trip.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

        {allImages.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all shadow-lg"
            >
              <ChevronLeft className="h-6 w-6 text-slate-900" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all shadow-lg"
            >
              <ChevronRight className="h-6 w-6 text-slate-900" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {allImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentImageIndex ? 'w-8 bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </>
        )}

        <button
          onClick={() => onNavigate('trips')}
          className="absolute top-24 left-4 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full flex items-center gap-2 hover:bg-white transition-all shadow-lg"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="font-medium">Back</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getDifficultyColor(trip.difficulty)}`}>
              {trip.difficulty.charAt(0).toUpperCase() + trip.difficulty.slice(1)}
            </span>
            <span className="px-4 py-2 bg-slate-100 text-slate-800 rounded-full text-sm font-semibold capitalize">
              {trip.tripType}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">{trip.title}</h1>

          <div className="flex items-center gap-2 text-slate-600 mb-8">
            <MapPin className="h-5 w-5 text-teal-600" />
            <span className="text-lg">{trip.destination}</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                <Clock className="h-6 w-6 text-teal-600" />
              </div>
              <div>
                <div className="text-sm text-slate-500">Duration</div>
                <div className="font-semibold text-slate-900">{trip.durationDays} Days</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                <Users className="h-6 w-6 text-teal-600" />
              </div>
              <div>
                <div className="text-sm text-slate-500">Group Size</div>
                <div className="font-semibold text-slate-900">Max {trip.maxParticipants}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                <Calendar className="h-6 w-6 text-teal-600" />
              </div>
              <div>
                <div className="text-sm text-slate-500">Available</div>
                <div className="font-semibold text-slate-900">{trip.availableDates.length} Dates</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-sm text-slate-500">Price from</div>
              <div className="text-3xl font-bold text-teal-600">${trip.price}</div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('booking', trip.id)}
            className="w-full md:w-auto px-12 py-4 bg-teal-600 hover:bg-teal-700 text-white rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            Book This Trip
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">About This Trip</h2>
              <p className="text-slate-700 leading-relaxed">{trip.description}</p>
            </div>

            {trip.itinerary.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Itinerary</h2>
                <div className="space-y-6">
                  {trip.itinerary.map((day) => (
                    <div key={day.day} className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center font-bold">
                          {day.day}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">{day.title}</h3>
                        <p className="text-slate-600 mb-3">{day.description}</p>
                        <ul className="space-y-1">
                          {day.activities.map((activity, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                              <div className="w-1.5 h-1.5 bg-teal-600 rounded-full" />
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-4">What's Included</h3>
                <ul className="space-y-3">
                  {trip.includedItems.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-4">What's Not Included</h3>
                <ul className="space-y-3">
                  {trip.excludedItems.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 border-2 border-slate-300 rounded-full flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-24">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Available Dates</h3>
              <div className="space-y-3 mb-6">
                {trip.availableDates.slice(0, 5).map((date) => (
                  <div
                    key={date}
                    className="p-3 bg-slate-50 hover:bg-teal-50 rounded-lg transition-colors cursor-pointer border-2 border-transparent hover:border-teal-200"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-900">
                        {new Date(date).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                      <Calendar className="h-5 w-5 text-slate-400" />
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onNavigate('booking', trip.id)}
                className="w-full px-6 py-4 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold transition-all transform hover:scale-105 shadow-lg mb-4"
              >
                Book Now
              </button>

              <div className="pt-6 border-t border-slate-200">
                <p className="text-sm text-slate-600 mb-2">Need help deciding?</p>
                <button className="text-teal-600 hover:text-teal-700 font-medium">
                  Contact our team →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
