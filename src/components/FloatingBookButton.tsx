import { Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';

interface FloatingBookButtonProps {
  onNavigate: (page: string) => void;
}

export default function FloatingBookButton({ onNavigate }: FloatingBookButtonProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      onClick={() => onNavigate('trips')}
      className={`fixed bottom-8 right-8 z-40 flex items-center gap-2 px-6 py-4 bg-teal-600 hover:bg-teal-700 text-white rounded-full shadow-2xl transition-all transform hover:scale-110 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
      }`}
    >
      <Calendar className="h-5 w-5" />
      <span className="font-semibold">Book Now</span>
    </button>
  );
}
