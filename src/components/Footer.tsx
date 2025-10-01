import { Mountain, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Mountain className="h-8 w-8 text-teal-400" />
              <span className="text-2xl font-bold">WildTrek</span>
            </div>
            <p className="text-slate-400 mb-4">
              Experience unforgettable adventures across the world's most stunning landscapes.
            </p>
            <div className="flex gap-4">
              <button className="p-2 bg-slate-800 rounded-full hover:bg-teal-600 transition-all transform hover:scale-110">
                <Facebook className="h-5 w-5" />
              </button>
              <button className="p-2 bg-slate-800 rounded-full hover:bg-teal-600 transition-all transform hover:scale-110">
                <Instagram className="h-5 w-5" />
              </button>
              <button className="p-2 bg-slate-800 rounded-full hover:bg-teal-600 transition-all transform hover:scale-110">
                <Twitter className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'Trips', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => onNavigate(item.toLowerCase())}
                    className="text-slate-400 hover:text-teal-400 transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-slate-400">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0 text-teal-400" />
                <span>123 Adventure Lane, Mountain View, CA 94043</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <Phone className="h-5 w-5 flex-shrink-0 text-teal-400" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <Mail className="h-5 w-5 flex-shrink-0 text-teal-400" />
                <span>hello@wildtrek.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-slate-400 mb-4">
              Subscribe to get special offers and trip updates.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full px-4 py-2 bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all"
                required
              />
              <button
                type="submit"
                disabled={subscribed}
                className="w-full px-4 py-2 bg-teal-600 hover:bg-teal-700 rounded-lg font-medium transition-all transform hover:scale-105 disabled:bg-green-600 disabled:cursor-not-allowed"
              >
                {subscribed ? '✓ Subscribed!' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
          <p>&copy; {new Date().getFullYear()} WildTrek. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
