'use client';

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { ProtectedRoute } from '@/lib/auth';
import { coursesAPI } from '@/lib/api';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

interface Course {
  _id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  price: number;
  discount: number;
  rating: number;
  duration: string;
  boughtCount: number;
}

export default function CoursesPage() {
  const [myCourses, setMyCourses] = useState<Course[]>([]);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [activeTab, setActiveTab] = useState<string>('All Courses');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const [myCoursesRes, allCoursesRes] = await Promise.all([
          coursesAPI.getMyCourses(),
          coursesAPI.getAll(),
        ]);
        setMyCourses(myCoursesRes.data);
        setAllCourses(allCoursesRes.data);
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const filteredCourses =
    activeTab === 'All Courses'
      ? allCourses
      : allCourses.filter((course) => course.category === activeTab);

  const categories = ['All Courses', 'Tarot', 'Astrology', 'Numerology', 'Others'];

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
          <h1 className="text-3xl font-bold text-gray-800">Courses</h1>

          {/* My Courses Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">My Courses</h2>
            {myCourses.length > 0 ? (
              <Swiper
                modules={[Autoplay]}
                spaceBetween={16}
                slidesPerView={1.5}
                breakpoints={{
                  640: {
                    slidesPerView: 2.2,
                  },
                  1024: {
                    slidesPerView: 3.2,
                  },
                }}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                }}
                loop={myCourses.length > 3}
                className="courses-swiper"
              >
                {myCourses.map((course) => (
                  <SwiperSlide key={course._id} style={{ width: 'auto' }}>
                    <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow h-full w-64">
                      <img
                        src={course.image || 'https://via.placeholder.com/400x250'}
                        alt={course.name}
                        className="w-full h-32 object-cover"
                      />
                      <div className="p-3">
                        <h3 className="font-semibold text-base mb-1 line-clamp-1">{course.name}</h3>
                        <p className="text-xs text-gray-600 mb-2 line-clamp-2">{course.description}</p>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-primary-600 font-semibold text-sm">
                            {course.duration}
                          </span>
                          <span className="text-yellow-500 text-xs">⭐ {course.rating}</span>
                        </div>
                        <button className="w-full mt-2 bg-primary-600 text-white py-1.5 rounded-lg hover:bg-primary-700 transition-colors text-sm">
                          Continue Learning
                        </button>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <p className="text-gray-500 text-center py-8">You haven't purchased any courses yet.</p>
            )}
          </div>

          {/* Search and Buy Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search My Courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                <option>Buy New Courses</option>
                <option>Tarot</option>
                <option>Astrology</option>
                <option>Numerology</option>
                <option>Others</option>
              </select>
            </div>
          </div>

          {/* Explore Courses Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">
              Explore Our World's Best Courses
            </h2>

            {/* Tabs */}
            <div className="flex space-x-2 mb-6 overflow-x-auto">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveTab(category)}
                  className={`px-6 py-2 rounded-lg whitespace-nowrap transition-colors ${
                    activeTab === category
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Course Cards */}
            {filteredCourses.length > 0 ? (
              <Swiper
                modules={[Autoplay]}
                spaceBetween={16}
                slidesPerView={1.5}
                breakpoints={{
                  640: {
                    slidesPerView: 2.2,
                  },
                  1024: {
                    slidesPerView: 3.2,
                  },
                  1280: {
                    slidesPerView: 4.2,
                  },
                }}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                }}
                loop={filteredCourses.length > 4}
                className="courses-swiper"
              >
                {filteredCourses.map((course) => {
                  const finalPrice = course.price - (course.price * course.discount) / 100;
                  return (
                    <SwiperSlide key={course._id} style={{ width: 'auto' }}>
                      <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow h-full w-64">
                        <img
                          src={course.image || 'https://via.placeholder.com/400x250'}
                          alt={course.name}
                          className="w-full h-32 object-cover"
                        />
                        <div className="p-3">
                          <h3 className="font-semibold text-base mb-1 line-clamp-1">{course.name}</h3>
                          <p className="text-xs text-gray-500 mb-2 line-clamp-2">
                            {course.description}
                          </p>
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              {course.discount > 0 && (
                                <span className="text-xs text-gray-500 line-through mr-1">
                                  ${course.price}
                                </span>
                              )}
                              <span className="text-primary-600 font-bold text-sm">${finalPrice.toFixed(2)}</span>
                            </div>
                            <span className="text-yellow-500 text-xs">⭐ {course.rating}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                            <span>{course.duration}</span>
                            <span>{course.boughtCount} bought</span>
                          </div>
                          <button className="w-full bg-primary-600 text-white py-1.5 rounded-lg hover:bg-primary-700 transition-colors text-sm">
                            Buy Now
                          </button>
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            ) : (
              <p className="text-gray-500 text-center py-8">No courses found in this category.</p>
            )}

            <div className="mt-6 text-center">
              <button className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                See All Courses
              </button>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}

