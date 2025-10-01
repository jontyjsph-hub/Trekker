import { useRef, useState, useEffect } from 'react';
import { Mountain, Calendar, Users, TrendingUp, ArrowRight, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useScrollAnimation, useParallax } from '../hooks/useScrollAnimation';
import { mockTrips, mockTestimonials } from '../data/mockData';

interface HomePageProps {
  onNavigate: (page: string, tripId?: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const storyRef1 = useRef<HTMLDivElement>(null);
  const storyRef2 = useRef<HTMLDivElement>(null);
  const storyRef3 = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  const isStory1Visible = useScrollAnimation(storyRef1, 0.3);
  const isStory2Visible = useScrollAnimation(storyRef2, 0.3);
  const isStory3Visible = useScrollAnimation(storyRef3, 0.3);
  const isFeaturesVisible = useScrollAnimation(featuresRef, 0.2);

  const parallaxOffset = useParallax(0.5);

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const featuredTrips = mockTrips.filter(trip => trip.featured);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % mockTestimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % mockTestimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + mockTestimonials.length) % mockTestimonials.length);
  };

  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/2259232/pexels-photo-2259232.jpeg?auto=compress&cs=tinysrgb&w=1600)',
            transform: `translateY(${parallaxOffset}px)`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
            Begin Your Next
            <span className="block text-teal-400 mt-2">Adventure</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-slate-200 animate-slide-up-delay">
            Discover breathtaking landscapes and create unforgettable memories
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up-delay-2">
            <button
              onClick={() => onNavigate('trips')}
              className="px-8 py-4 bg-teal-600 hover:bg-teal-700 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Explore Trips
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="px-8 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded-full text-lg font-semibold transition-all border-2 border-white/30"
            >
              Learn More
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full animate-scroll" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={storyRef1}
            className={`transition-all duration-1000 ${
              isStory1Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <div className="grid md:grid-cols-2 gap-12 items-center mb-32">
              <div className="order-2 md:order-1">
                <div className="inline-block px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-semibold mb-4">
                  Step 1: Preparation
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">
                  Plan Your Journey
                </h2>
                <p className="text-lg text-slate-600 mb-6">
                  Every great adventure begins with careful planning. Our expert team helps you choose the perfect trek based on your experience level, fitness, and dreams. We handle all permits, gear recommendations, and training guidance.
                </p>
                <ul className="space-y-3">
                  {['Expert consultation', 'Gear preparation', 'Physical training guide', 'All permits arranged'].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-slate-700">
                      <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 bg-teal-600 rounded-full" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="order-1 md:order-2">
                <div className="relative">
                  <img
                    src="https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Planning"
                    className="rounded-2xl shadow-2xl"
                  />
                  <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl">
                    <div className="text-3xl font-bold text-teal-600">100+</div>
                    <div className="text-slate-600">Trips Available</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            ref={storyRef2}
            className={`transition-all duration-1000 ${
              isStory2Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <div className="grid md:grid-cols-2 gap-12 items-center mb-32">
              <div>
                <div className="relative">
                  <img
                    src="https://images.pexels.com/photos/1647962/pexels-photo-1647962.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Trekking"
                    className="rounded-2xl shadow-2xl"
                  />
                  <div className="absolute -top-6 -right-6 bg-white p-6 rounded-xl shadow-xl">
                    <div className="text-3xl font-bold text-teal-600">5★</div>
                    <div className="text-slate-600">Average Rating</div>
                  </div>
                </div>
              </div>
              <div>
                <div className="inline-block px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-semibold mb-4">
                  Step 2: The Journey
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">
                  Experience the Adventure
                </h2>
                <p className="text-lg text-slate-600 mb-6">
                  Trek through stunning landscapes with experienced guides who ensure your safety while sharing their deep knowledge of the terrain, culture, and wildlife. Every step brings new discoveries and challenges that push your limits.
                </p>
                <ul className="space-y-3">
                  {['Professional guides', 'Safety-first approach', 'Small group sizes', 'Cultural immersion'].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-slate-700">
                      <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 bg-teal-600 rounded-full" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div
            ref={storyRef3}
            className={`transition-all duration-1000 ${
              isStory3Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1">
                <div className="inline-block px-4 py-2 bg-teal-100 text-teal-800 rounded-full text-sm font-semibold mb-4">
                  Step 3: The Summit
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6">
                  Reach New Heights
                </h2>
                <p className="text-lg text-slate-600 mb-6">
                  Standing at the summit, you'll experience an unmatched sense of achievement. The panoramic views, the camaraderie with fellow adventurers, and the personal growth make every challenge worthwhile. This is where memories are made.
                </p>
                <button
                  onClick={() => onNavigate('trips')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-full font-semibold hover:bg-teal-700 transition-all transform hover:scale-105"
                >
                  Start Your Journey
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
              <div className="order-1 md:order-2">
                <div className="relative">
                  <img
                    src="https://images.pexels.com/photos/618848/pexels-photo-618848.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Summit"
                    className="rounded-2xl shadow-2xl"
                  />
                  <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl">
                    <div className="text-3xl font-bold text-teal-600">10K+</div>
                    <div className="text-slate-600">Happy Trekkers</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={featuresRef}
        className="py-20 bg-slate-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Choose WildTrek</h2>
            <p className="text-xl text-slate-600">We make your adventure dreams come true</p>
          </div>

          <div
            className={`grid md:grid-cols-3 gap-8 transition-all duration-1000 ${
              isFeaturesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}
          >
            {[
              {
                icon: Mountain,
                title: 'Expert Guides',
                description: 'Certified professionals with years of mountain experience'
              },
              {
                icon: Users,
                title: 'Small Groups',
                description: 'Intimate group sizes ensure personalized attention'
              },
              {
                icon: TrendingUp,
                title: 'Success Rate',
                description: '98% summit success rate with safety as priority'
              }
            ].map((feature, index) => (
              <div
                key={feature.title}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mb-6">
                  <feature.icon className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Featured Trips</h2>
            <p className="text-xl text-slate-600">Handpicked adventures for unforgettable experiences</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredTrips.map((trip, index) => (
              <div
                key={trip.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={trip.imageUrl}
                    alt={trip.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-slate-800">
                    {trip.durationDays} days
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-1">{trip.title}</h3>
                    <p className="text-white/90 text-sm">{trip.destination}</p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-slate-600 mb-4 line-clamp-2">{trip.shortDescription}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-slate-400" />
                      <span className="text-sm text-slate-600 capitalize">{trip.difficulty}</span>
                    </div>
                    <div className="text-2xl font-bold text-teal-600">
                      ${trip.price}
                    </div>
                  </div>
                  <button
                    onClick={() => onNavigate('trip-detail', trip.id)}
                    className="w-full px-6 py-3 bg-slate-100 hover:bg-teal-600 hover:text-white text-slate-800 rounded-full font-semibold transition-all transform group-hover:scale-105"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('trips')}
              className="inline-flex items-center gap-2 px-8 py-4 bg-teal-600 text-white rounded-full font-semibold hover:bg-teal-700 transition-all transform hover:scale-105"
            >
              View All Trips
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">What Our Trekkers Say</h2>
            <p className="text-xl text-slate-400">Real experiences from real adventurers</p>
          </div>

          <div className="relative">
            <div className="bg-slate-800 rounded-2xl p-8 md:p-12">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 fill-teal-400 text-teal-400" />
                ))}
              </div>
              <p className="text-lg md:text-xl text-slate-300 mb-8 text-center italic">
                "{mockTestimonials[currentTestimonial].review}"
              </p>
              <div className="flex items-center justify-center gap-4">
                <img
                  src={mockTestimonials[currentTestimonial].customerImage}
                  alt={mockTestimonials[currentTestimonial].customerName}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-lg">
                    {mockTestimonials[currentTestimonial].customerName}
                  </div>
                  <div className="text-slate-400">
                    {new Date(mockTestimonials[currentTestimonial].tripDate).toLocaleDateString('en-US', {
                      month: 'long',
                      year: 'numeric'
                    })}
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white text-slate-900 rounded-full flex items-center justify-center hover:bg-teal-400 transition-colors shadow-lg"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white text-slate-900 rounded-full flex items-center justify-center hover:bg-teal-400 transition-colors shadow-lg"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {mockTestimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentTestimonial ? 'w-8 bg-teal-400' : 'bg-slate-600'
                }`}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
