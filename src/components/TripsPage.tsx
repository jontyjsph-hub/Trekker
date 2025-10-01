import { useState, useRef } from 'react';
import { Search, SlidersHorizontal, MapPin, Calendar, TrendingUp, X } from 'lucide-react';
import { mockTrips } from '../data/mockData';
import { Trip } from '../types';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface TripsPageProps {
  onNavigate: (page: string, tripId?: string) => void;
}

export default function TripsPage({ onNavigate }: TripsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  const tripsRef = useRef<HTMLDivElement>(null);
  const isTripsVisible = useScrollAnimation(tripsRef, 0.1);

  const filteredTrips = mockTrips.filter((trip) => {
    const matchesSearch =
      trip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trip.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trip.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = selectedType === 'all' || trip.tripType === selectedType;
    const matchesDifficulty = selectedDifficulty === 'all' || trip.difficulty === selectedDifficulty;

    return matchesSearch && matchesType && matchesDifficulty;
  });

  const tripTypes = [
    { value: 'all', label: 'All Types' },
    { value: 'mountain', label: 'Mountain' },
    { value: 'jungle', label: 'Jungle' },
    { value: 'desert', label: 'Desert' },
    { value: 'coastal', label: 'Coastal' }
  ];

  const difficulties = [
    { value: 'all', label: 'All Levels' },
    { value: 'easy', label: 'Easy' },
    { value: 'moderate', label: 'Moderate' },
    { value: 'challenging', label: 'Challenging' },
    { value: 'extreme', label: 'Extreme' }
  ];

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
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            Discover Your Next <span className="text-teal-600">Adventure</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Browse our curated collection of treks and expeditions around the world
          </p>
        </div>

        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search trips, destinations..."
                className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-200 rounded-xl focus:border-teal-500 focus:outline-none transition-all"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="sm:w-auto px-6 py-4 bg-white border-2 border-slate-200 rounded-xl hover:border-teal-500 transition-all flex items-center justify-center gap-2 font-medium"
            >
              <SlidersHorizontal className="h-5 w-5" />
              Filters
              {(selectedType !== 'all' || selectedDifficulty !== 'all') && (
                <span className="w-2 h-2 bg-teal-600 rounded-full" />
              )}
            </button>
          </div>

          {showFilters && (
            <div className="bg-white border-2 border-slate-200 rounded-xl p-6 animate-slide-down">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-slate-900">Filter Trips</h3>
                <button
                  onClick={() => {
                    setSelectedType('all');
                    setSelectedDifficulty('all');
                  }}
                  className="text-sm text-teal-600 hover:text-teal-700 font-medium"
                >
                  Clear All
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-3">Trip Type</label>
                  <div className="space-y-2">
                    {tripTypes.map((type) => (
                      <button
                        key={type.value}
                        onClick={() => setSelectedType(type.value)}
                        className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                          selectedType === type.value
                            ? 'bg-teal-600 text-white'
                            : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-3">Difficulty Level</label>
                  <div className="space-y-2">
                    {difficulties.map((diff) => (
                      <button
                        key={diff.value}
                        onClick={() => setSelectedDifficulty(diff.value)}
                        className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                          selectedDifficulty === diff.value
                            ? 'bg-teal-600 text-white'
                            : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {diff.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {selectedType !== 'all' && (
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-medium">
                {tripTypes.find(t => t.value === selectedType)?.label}
                <button
                  onClick={() => setSelectedType('all')}
                  className="hover:bg-teal-200 rounded-full p-0.5 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </span>
            )}
            {selectedDifficulty !== 'all' && (
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-medium">
                {difficulties.find(d => d.value === selectedDifficulty)?.label}
                <button
                  onClick={() => setSelectedDifficulty('all')}
                  className="hover:bg-teal-200 rounded-full p-0.5 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </span>
            )}
          </div>
        </div>

        <div className="mb-6 text-slate-600">
          Found <span className="font-semibold text-slate-900">{filteredTrips.length}</span> trips
        </div>

        <div ref={tripsRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTrips.map((trip, index) => (
            <div
              key={trip.id}
              className={`group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer ${
                isTripsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{
                transitionDelay: `${Math.min(index * 100, 500)}ms`,
                transitionDuration: '700ms'
              }}
              onClick={() => onNavigate('trip-detail', trip.id)}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={trip.imageUrl}
                  alt={trip.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(trip.difficulty)}`}>
                    {trip.difficulty.charAt(0).toUpperCase() + trip.difficulty.slice(1)}
                  </span>
                </div>
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-slate-800">
                  {trip.durationDays} days
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-teal-300 transition-colors">
                    {trip.title}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-slate-600 mb-3">
                  <MapPin className="h-4 w-4 text-teal-600" />
                  <span className="text-sm">{trip.destination}</span>
                </div>

                <p className="text-slate-600 mb-4 line-clamp-2">{trip.shortDescription}</p>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div>
                    <div className="text-sm text-slate-500">From</div>
                    <div className="text-2xl font-bold text-teal-600">${trip.price}</div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate('trip-detail', trip.id);
                    }}
                    className="px-6 py-2 bg-slate-100 hover:bg-teal-600 hover:text-white text-slate-800 rounded-full font-semibold transition-all"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTrips.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🏔️</div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">No trips found</h3>
            <p className="text-slate-600 mb-6">Try adjusting your filters or search terms</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedType('all');
                setSelectedDifficulty('all');
              }}
              className="px-6 py-3 bg-teal-600 text-white rounded-full font-semibold hover:bg-teal-700 transition-all"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
