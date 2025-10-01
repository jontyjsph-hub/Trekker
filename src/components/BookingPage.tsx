import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, User, Calendar, Users, CreditCard, CheckCircle2 } from 'lucide-react';
import { mockTrips } from '../data/mockData';

interface BookingPageProps {
  tripId: string;
  onNavigate: (page: string, tripId?: string) => void;
}

export default function BookingPage({ tripId, onNavigate }: BookingPageProps) {
  const trip = mockTrips.find(t => t.id === tripId);
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    startDate: '',
    participants: 1,
    addOns: [] as string[],
    specialRequests: ''
  });
  const [bookingReference, setBookingReference] = useState('');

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

  const addOnsOptions = [
    { id: 'insurance', name: 'Travel Insurance', price: 99 },
    { id: 'gear', name: 'Premium Gear Rental', price: 150 },
    { id: 'photo', name: 'Professional Photo Package', price: 199 },
    { id: 'private', name: 'Private Guide', price: 500 }
  ];

  const totalPrice = trip.price * bookingData.participants +
    addOnsOptions
      .filter(addon => bookingData.addOns.includes(addon.id))
      .reduce((sum, addon) => sum + addon.price, 0);

  const steps = [
    { number: 1, title: 'Your Details', icon: User },
    { number: 2, title: 'Trip Details', icon: Calendar },
    { number: 3, title: 'Add-ons', icon: CreditCard },
    { number: 4, title: 'Confirmation', icon: CheckCircle2 }
  ];

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    const reference = 'TRK-' + Math.random().toString(36).substring(2, 10).toUpperCase();
    setBookingReference(reference);
    setCurrentStep(4);
  };

  const canProceedStep1 = bookingData.customerName && bookingData.customerEmail && bookingData.customerPhone;
  const canProceedStep2 = bookingData.startDate && bookingData.participants > 0;

  return (
    <div className="min-h-screen pt-24 pb-16 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => onNavigate('trip-detail', trip.id)}
          className="mb-6 px-4 py-2 bg-white rounded-full flex items-center gap-2 hover:bg-slate-100 transition-all shadow-sm"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="font-medium">Back to Trip</span>
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Book Your Adventure</h1>
          <p className="text-slate-600">{trip.title}</p>
        </div>

        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all ${
                      currentStep > step.number
                        ? 'bg-green-600 text-white'
                        : currentStep === step.number
                        ? 'bg-teal-600 text-white'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {currentStep > step.number ? (
                      <Check className="h-6 w-6" />
                    ) : (
                      <step.icon className="h-6 w-6" />
                    )}
                  </div>
                  <div className="mt-2 text-sm font-medium text-slate-700 hidden sm:block">
                    {step.title}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`h-1 flex-1 mx-2 transition-all ${
                      currentStep > step.number ? 'bg-green-600' : 'bg-slate-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          {currentStep === 1 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Your Information</h2>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={bookingData.customerName}
                  onChange={(e) => setBookingData({ ...bookingData, customerName: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-500 focus:outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={bookingData.customerEmail}
                  onChange={(e) => setBookingData({ ...bookingData, customerEmail: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-500 focus:outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={bookingData.customerPhone}
                  onChange={(e) => setBookingData({ ...bookingData, customerPhone: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-500 focus:outline-none transition-all"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Trip Details</h2>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Select Start Date *
                </label>
                <select
                  value={bookingData.startDate}
                  onChange={(e) => setBookingData({ ...bookingData, startDate: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-500 focus:outline-none transition-all"
                >
                  <option value="">Choose a date</option>
                  {trip.availableDates.map((date) => (
                    <option key={date} value={date}>
                      {new Date(date).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Number of Participants *
                </label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setBookingData({ ...bookingData, participants: Math.max(1, bookingData.participants - 1) })}
                    className="w-12 h-12 bg-slate-100 hover:bg-slate-200 rounded-xl font-bold transition-all"
                  >
                    -
                  </button>
                  <div className="flex-1 text-center">
                    <div className="text-3xl font-bold text-teal-600">{bookingData.participants}</div>
                    <div className="text-sm text-slate-600">
                      {bookingData.participants === 1 ? 'person' : 'people'}
                    </div>
                  </div>
                  <button
                    onClick={() => setBookingData({ ...bookingData, participants: Math.min(trip.maxParticipants, bookingData.participants + 1) })}
                    className="w-12 h-12 bg-slate-100 hover:bg-slate-200 rounded-xl font-bold transition-all"
                  >
                    +
                  </button>
                </div>
                <p className="text-sm text-slate-500 mt-2">
                  Maximum {trip.maxParticipants} participants per group
                </p>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Enhance Your Experience</h2>

              <div className="space-y-4">
                {addOnsOptions.map((addon) => (
                  <label
                    key={addon.id}
                    className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      bookingData.addOns.includes(addon.id)
                        ? 'border-teal-500 bg-teal-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <input
                        type="checkbox"
                        checked={bookingData.addOns.includes(addon.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setBookingData({
                              ...bookingData,
                              addOns: [...bookingData.addOns, addon.id]
                            });
                          } else {
                            setBookingData({
                              ...bookingData,
                              addOns: bookingData.addOns.filter(id => id !== addon.id)
                            });
                          }
                        }}
                        className="w-5 h-5 text-teal-600 border-slate-300 rounded focus:ring-teal-500"
                      />
                      <div>
                        <div className="font-semibold text-slate-900">{addon.name}</div>
                      </div>
                    </div>
                    <div className="text-lg font-bold text-teal-600">+${addon.price}</div>
                  </label>
                ))}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Special Requests (Optional)
                </label>
                <textarea
                  value={bookingData.specialRequests}
                  onChange={(e) => setBookingData({ ...bookingData, specialRequests: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-500 focus:outline-none transition-all resize-none"
                  rows={4}
                  placeholder="Any dietary restrictions, special accommodations, or other requests..."
                />
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="text-center py-8 animate-fade-in">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="h-12 w-12 text-green-600" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Booking Confirmed!</h2>
              <p className="text-lg text-slate-600 mb-6">
                Your adventure awaits! We've sent a confirmation email to <br />
                <span className="font-semibold text-slate-900">{bookingData.customerEmail}</span>
              </p>

              <div className="bg-slate-50 rounded-xl p-6 mb-8 max-w-md mx-auto">
                <div className="text-sm text-slate-600 mb-2">Booking Reference</div>
                <div className="text-2xl font-bold text-teal-600 mb-4">{bookingReference}</div>
                <div className="text-sm text-slate-500">Please save this reference for your records</div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => onNavigate('home')}
                  className="px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-full font-semibold transition-all"
                >
                  Back to Home
                </button>
                <button
                  onClick={() => onNavigate('trips')}
                  className="px-8 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-full font-semibold transition-all"
                >
                  Browse More Trips
                </button>
              </div>
            </div>
          )}
        </div>

        {currentStep < 4 && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <div className="text-sm text-slate-600 mb-1">Total Price</div>
                <div className="text-3xl font-bold text-teal-600">${totalPrice.toFixed(2)}</div>
                <div className="text-sm text-slate-500">
                  {bookingData.participants} {bookingData.participants === 1 ? 'person' : 'people'}
                  {bookingData.addOns.length > 0 && ` + ${bookingData.addOns.length} add-ons`}
                </div>
              </div>

              <div className="flex gap-3 w-full sm:w-auto">
                {currentStep > 1 && (
                  <button
                    onClick={handleBack}
                    className="flex-1 sm:flex-none px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-full font-semibold transition-all flex items-center justify-center gap-2"
                  >
                    <ArrowLeft className="h-5 w-5" />
                    Back
                  </button>
                )}
                {currentStep < 3 && (
                  <button
                    onClick={handleNext}
                    disabled={(currentStep === 1 && !canProceedStep1) || (currentStep === 2 && !canProceedStep2)}
                    className="flex-1 sm:flex-none px-6 py-3 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-full font-semibold transition-all flex items-center justify-center gap-2"
                  >
                    Next
                    <ArrowRight className="h-5 w-5" />
                  </button>
                )}
                {currentStep === 3 && (
                  <button
                    onClick={handleSubmit}
                    className="flex-1 sm:flex-none px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-full font-semibold transition-all flex items-center justify-center gap-2"
                  >
                    Confirm Booking
                    <Check className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
