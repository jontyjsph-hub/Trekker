import { useState } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import TripsPage from './components/TripsPage';
import TripDetail from './components/TripDetail';
import BookingPage from './components/BookingPage';
import FloatingBookButton from './components/FloatingBookButton';
import ScrollProgress from './components/ScrollProgress';

function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedTripId, setSelectedTripId] = useState<string>('');

  const handleNavigate = (page: string, tripId?: string) => {
    setCurrentPage(page);
    if (tripId) {
      setSelectedTripId(tripId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      <ScrollProgress />
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />

      {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
      {currentPage === 'trips' && <TripsPage onNavigate={handleNavigate} />}
      {currentPage === 'trip-detail' && (
        <TripDetail tripId={selectedTripId} onNavigate={handleNavigate} />
      )}
      {currentPage === 'booking' && (
        <BookingPage tripId={selectedTripId} onNavigate={handleNavigate} />
      )}
      {currentPage === 'about' && (
        <div className="min-h-screen pt-32 pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-5xl font-bold text-slate-900 mb-6">About WildTrek</h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                We're passionate adventurers dedicated to creating unforgettable trekking experiences
                across the world's most stunning landscapes. With over 15 years of experience, we've
                helped thousands of trekkers achieve their mountain dreams safely and sustainably.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-slate-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
                <p className="text-slate-600">
                  To inspire and enable people to explore the world's most beautiful places while
                  promoting sustainable tourism and supporting local communities.
                </p>
              </div>
              <div className="bg-slate-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Values</h3>
                <p className="text-slate-600">
                  Safety first, environmental responsibility, cultural respect, and creating
                  transformative experiences that last a lifetime.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      {currentPage === 'contact' && (
        <div className="min-h-screen pt-32 pb-16">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-5xl font-bold text-slate-900 mb-6">Get in Touch</h1>
              <p className="text-xl text-slate-600">
                Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-500 focus:outline-none transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-500 focus:outline-none transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                  <textarea
                    rows={6}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-teal-500 focus:outline-none transition-all resize-none"
                    placeholder="Your message..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-4 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-semibold transition-all transform hover:scale-105"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      <FloatingBookButton onNavigate={handleNavigate} />
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
