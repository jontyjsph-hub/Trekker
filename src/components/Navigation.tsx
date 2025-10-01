import { useState, useEffect } from 'react';
import { Mountain, Menu, X } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'trips', label: 'Trips' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white shadow-lg py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <button
            onClick={() => onNavigate('home')}
            className={`flex items-center gap-2 text-2xl font-bold transition-colors ${
              isScrolled ? 'text-slate-800' : 'text-white'
            }`}
          >
            <Mountain className="h-8 w-8" />
            <span>WildTrek</span>
          </button>

          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-base font-medium transition-all relative group ${
                  isScrolled ? 'text-slate-700' : 'text-white'
                } ${
                  currentPage === item.id ? 'opacity-100' : 'opacity-90 hover:opacity-100'
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 ${
                    currentPage === item.id ? 'w-full' : 'w-0 group-hover:w-full'
                  } ${isScrolled ? 'bg-teal-600' : 'bg-white'}`}
                />
              </button>
            ))}
            <button
              onClick={() => onNavigate('trips')}
              className={`px-6 py-2 rounded-full font-medium transition-all transform hover:scale-105 ${
                isScrolled
                  ? 'bg-teal-600 text-white hover:bg-teal-700'
                  : 'bg-white text-slate-800 hover:bg-slate-100'
              }`}
            >
              Book Now
            </button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? 'text-slate-800' : 'text-white'
            }`}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 bg-white rounded-lg shadow-xl">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-6 py-3 text-slate-700 hover:bg-slate-50 transition-colors ${
                  currentPage === item.id ? 'bg-teal-50 text-teal-700 font-semibold' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                onNavigate('trips');
                setIsMobileMenuOpen(false);
              }}
              className="w-full mx-6 mt-3 px-6 py-2 bg-teal-600 text-white rounded-full font-medium hover:bg-teal-700 transition-colors"
            >
              Book Now
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
