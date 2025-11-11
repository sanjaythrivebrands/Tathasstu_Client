'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { ProtectedRoute } from '@/lib/auth';
import { userAPI, eventsAPI } from '@/lib/api';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface User {
  name: string;
  email: string;
  mobile: string;
  dob: string;
  birthPlace: string;
  residencePlace: string;
  birthStar: string;
  nakshatra: string;
}

interface Event {
  _id: string;
  title: string;
  description: string;
  image: string;
  date: string;
  type: string;
  link: string;
}

// Dummy events data - dates will be calculated dynamically
const getDummyEvents = (): Event[] => {
  const now = Date.now();
  return [
    {
      _id: '1',
      title: 'Weekly Tarot Reading Session',
      description: 'Join us for a live tarot reading session',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
      date: new Date(now + 2 * 24 * 60 * 60 * 1000).toISOString(),
      type: 'class',
      link: '/classes/tarot-weekly',
    },
    {
      _id: '2',
      title: 'Astrology Masterclass Video',
      description: 'Watch our latest astrology masterclass',
      image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400',
      date: new Date(now + 5 * 24 * 60 * 60 * 1000).toISOString(),
      type: 'video',
      link: '/videos/astrology-masterclass',
    },
    {
      _id: '3',
      title: 'Numerology Module 3',
      description: 'Advanced numerology techniques module',
      image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400',
      date: new Date(now + 7 * 24 * 60 * 60 * 1000).toISOString(),
      type: 'module',
      link: '/modules/numerology-3',
    },
    {
      _id: '4',
      title: 'Live Q&A Session',
      description: 'Ask questions to our expert astrologers',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
      date: new Date(now + 10 * 24 * 60 * 60 * 1000).toISOString(),
      type: 'class',
      link: '/classes/qa-session',
    },
    {
      _id: '5',
      title: 'Birth Chart Analysis Workshop',
      description: 'Learn to analyze birth charts in detail',
      image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400',
      date: new Date(now + 14 * 24 * 60 * 60 * 1000).toISOString(),
      type: 'class',
      link: '/classes/birth-chart',
    },
    {
      _id: '6',
      title: 'Advanced Tarot Techniques Video',
      description: 'Master advanced tarot reading techniques',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
      date: new Date(now + 21 * 24 * 60 * 60 * 1000).toISOString(),
      type: 'video',
      link: '/videos/advanced-tarot',
    },
    {
      _id: '7',
      title: 'Vedic Astrology Fundamentals',
      description: 'Learn the basics of Vedic astrology',
      image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400',
      date: new Date(now + 25 * 24 * 60 * 60 * 1000).toISOString(),
      type: 'class',
      link: '/classes/vedic-astrology',
    },
    {
      _id: '8',
      title: 'Crystal Healing Workshop',
      description: 'Discover the power of crystal healing',
      image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400',
      date: new Date(now + 28 * 24 * 60 * 60 * 1000).toISOString(),
      type: 'class',
      link: '/classes/crystal-healing',
    },
    {
      _id: '9',
      title: 'Palmistry Reading Masterclass',
      description: 'Master the art of palm reading',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
      date: new Date(now + 30 * 24 * 60 * 60 * 1000).toISOString(),
      type: 'video',
      link: '/videos/palmistry',
    },
    {
      _id: '10',
      title: 'Meditation & Mindfulness Session',
      description: 'Find inner peace through guided meditation',
      image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400',
      date: new Date(now + 35 * 24 * 60 * 60 * 1000).toISOString(),
      type: 'class',
      link: '/classes/meditation',
    },
  ];
};

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [panchangView, setPanchangView] = useState<'today' | 'tomorrow' | 'week' | 'month'>('today');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, eventsRes] = await Promise.all([
          userAPI.getProfile(),
          eventsAPI.getUpcoming(),
        ]);
        setUser(userRes.data);
        // Use API events if available, otherwise use dummy data
        setEvents(eventsRes.data && eventsRes.data.length > 0 ? eventsRes.data : getDummyEvents());
      } catch (error) {
        console.error('Error fetching data:', error);
        // Use dummy data on error
        setEvents(getDummyEvents());
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <ProtectedRoute>
        <DashboardLayout>
          <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6">
          <h1 className="text-3xl font-bold text-gray-800">My Astro</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Today's Horoscope Section */}
              <div className="bg-gradient-to-r from-primary-500 to-purple-600 rounded-lg shadow-md p-6 text-white">
                <h2 className="text-xl font-semibold mb-2">Today's Horoscope</h2>
                <p className="text-primary-100">
                  The stars align in your favor today. Trust your intuition and embrace new opportunities that come your way.
                </p>
              </div>

              {/* Panchang Section */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-4">Panchang</h2>
                <div className="flex space-x-2 mb-4">
                  <button
                    onClick={() => setPanchangView('today')}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      panchangView === 'today'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Today
                  </button>
                  <button
                    onClick={() => setPanchangView('tomorrow')}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      panchangView === 'tomorrow'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Tomorrow
                  </button>
                  <button
                    onClick={() => setPanchangView('week')}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      panchangView === 'week'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    This Week
                  </button>
                  <button
                    onClick={() => setPanchangView('month')}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      panchangView === 'month'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    This Month
                  </button>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-600">
                    Panchang details for {panchangView === 'today' ? 'today' : panchangView === 'tomorrow' ? 'tomorrow' : panchangView === 'week' ? 'this week' : 'this month'} will be displayed here.
                  </p>
                </div>
              </div>

              {/* User Details Card */}
              {user && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-xl font-semibold mb-4">Basic Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-500">Name</label>
                      <p className="font-semibold">{user.name}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Mobile</label>
                      <p className="font-semibold">{user.mobile || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Email</label>
                      <p className="font-semibold">{user.email}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Date of Birth</label>
                      <p className="font-semibold">
                        {user.dob ? new Date(user.dob).toLocaleDateString() : 'N/A'}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Birth Place</label>
                      <p className="font-semibold">{user.birthPlace || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Residence Place</label>
                      <p className="font-semibold">{user.residencePlace || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Birth Star</label>
                      <p className="font-semibold">{user.birthStar || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Nakshatra</label>
                      <p className="font-semibold">{user.nakshatra || 'N/A'}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Upcoming Events */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-4">Upcoming Events</h2>
                {events.length > 0 ? (
                  <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={16}
                    slidesPerView={1}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{
                      delay: 3000,
                      disableOnInteraction: false,
                    }}
                    loop={events.length > 1}
                    className="events-swiper"
                    style={{ paddingBottom: '40px' }}
                  >
                    {events.map((event) => (
                      <SwiperSlide key={event._id}>
                        <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer h-full">
                          <img
                            src={event.image || 'https://via.placeholder.com/300x200'}
                            alt={event.title}
                            className="w-full h-32 object-cover rounded-lg mb-2"
                          />
                          <h3 className="font-semibold text-gray-800 mb-1">{event.title}</h3>
                          <p className="text-sm text-gray-600 mb-2 line-clamp-2">{event.description}</p>
                          <p className="text-xs text-gray-500 mb-2">
                            {new Date(event.date).toLocaleDateString()}
                          </p>
                          <a
                            href={event.link}
                            className="text-primary-600 text-sm hover:underline inline-block"
                          >
                            View Details →
                          </a>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                ) : (
                  <p className="text-gray-500 text-center py-4">No upcoming events</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}

