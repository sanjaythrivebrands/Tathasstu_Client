import axios from 'axios';
import Cookies from 'js-cookie';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Check if bypass mode is enabled
const isBypassMode = () => {
  return typeof window !== 'undefined' && localStorage.getItem('bypass-mode') === 'true';
};

// Add token to requests
api.interceptors.request.use((config) => {
  const token = Cookies.get('token') || localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Mock data for bypass mode
const mockUser = {
  _id: 'mock-user-id',
  name: 'John Doe',
  email: 'john@example.com',
  mobile: '+1234567890',
  dob: '1990-05-15',
  birthPlace: 'New York, USA',
  residencePlace: 'Los Angeles, USA',
  birthStar: 'Taurus',
  nakshatra: 'Rohini',
  billingAddress: {
    street: '123 Main St',
    city: 'Los Angeles',
    state: 'California',
    zipCode: '90001',
    country: 'USA',
  },
  personalInfo: {
    gender: 'Male',
    occupation: 'Software Engineer',
    maritalStatus: 'Single',
  },
  loginSecurity: {
    twoFactorEnabled: false,
    lastLogin: new Date().toISOString(),
  },
  notifications: {
    email: true,
    sms: false,
    push: true,
  },
  documents: [],
};

const mockCourses = [
  {
    _id: '1',
    name: 'Complete Tarot Reading Mastery',
    description: 'Learn the art of tarot reading from basics to advanced techniques',
    category: 'Tarot',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
    price: 299,
    discount: 20,
    rating: 4.8,
    duration: '8 weeks',
    boughtCount: 1250,
  },
  {
    _id: '2',
    name: 'Advanced Astrology Course',
    description: 'Deep dive into astrology, planetary movements, and birth charts',
    category: 'Astrology',
    image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400',
    price: 399,
    discount: 15,
    rating: 4.9,
    duration: '12 weeks',
    boughtCount: 890,
  },
  {
    _id: '3',
    name: 'Numerology Fundamentals',
    description: 'Master the science of numbers and their impact on life',
    category: 'Numerology',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400',
    price: 199,
    discount: 10,
    rating: 4.7,
    duration: '6 weeks',
    boughtCount: 650,
  },
  {
    _id: '4',
    name: 'Vedic Astrology Basics',
    description: 'Introduction to Vedic astrology and its principles',
    category: 'Astrology',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
    price: 249,
    discount: 0,
    rating: 4.6,
    duration: '10 weeks',
    boughtCount: 420,
  },
  {
    _id: '5',
    name: 'Crystal Healing Workshop',
    description: 'Learn how to use crystals for healing and energy work',
    category: 'Others',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400',
    price: 149,
    discount: 25,
    rating: 4.5,
    duration: '4 weeks',
    boughtCount: 320,
  },
  {
    _id: '6',
    name: 'Palmistry Reading Course',
    description: 'Master the ancient art of palm reading and hand analysis',
    category: 'Others',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
    price: 179,
    discount: 15,
    rating: 4.4,
    duration: '5 weeks',
    boughtCount: 280,
  },
  {
    _id: '7',
    name: 'Western Astrology Advanced',
    description: 'Advanced techniques in Western astrology and chart interpretation',
    category: 'Astrology',
    image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400',
    price: 349,
    discount: 20,
    rating: 4.8,
    duration: '14 weeks',
    boughtCount: 550,
  },
  {
    _id: '8',
    name: 'Tarot Card Meanings Deep Dive',
    description: 'Comprehensive guide to all 78 tarot cards and their meanings',
    category: 'Tarot',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
    price: 229,
    discount: 12,
    rating: 4.7,
    duration: '9 weeks',
    boughtCount: 720,
  },
  {
    _id: '9',
    name: 'Numerology Advanced Calculations',
    description: 'Advanced numerology calculations and life path analysis',
    category: 'Numerology',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400',
    price: 279,
    discount: 18,
    rating: 4.6,
    duration: '7 weeks',
    boughtCount: 380,
  },
  {
    _id: '10',
    name: 'Meditation & Spiritual Growth',
    description: 'Transform your life through meditation and spiritual practices',
    category: 'Others',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400',
    price: 159,
    discount: 30,
    rating: 4.9,
    duration: '6 weeks',
    boughtCount: 950,
  },
];

const mockEvents = [
  {
    _id: '1',
    title: 'Weekly Tarot Reading Session',
    description: 'Join us for a live tarot reading session',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    type: 'class',
    link: '/classes/tarot-weekly',
  },
  {
    _id: '2',
    title: 'Astrology Masterclass Video',
    description: 'Watch our latest astrology masterclass',
    image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400',
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    type: 'video',
    link: '/videos/astrology-masterclass',
  },
];

const mockOrders = [
  {
    _id: '1',
    items: [{ courseName: 'Complete Tarot Reading Mastery', price: 239.2, quantity: 1 }],
    totalAmount: 239.2,
    status: 'completed',
    createdAt: new Date().toISOString(),
  },
];

export const authAPI = {
  login: async (email: string, password: string) => {
    if (isBypassMode()) {
      return { token: 'bypass-token', user: { id: 'mock-user-id', name: 'John Doe', email } };
    }
    const response = await api.post('/auth/login', { email, password });
    if (response.data.token) {
      Cookies.set('token', response.data.token, { expires: 7 });
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },
  register: async (name: string, email: string, password: string) => {
    if (isBypassMode()) {
      return { token: 'bypass-token', user: { id: 'mock-user-id', name, email } };
    }
    const response = await api.post('/auth/register', { name, email, password });
    if (response.data.token) {
      Cookies.set('token', response.data.token, { expires: 7 });
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },
  logout: () => {
    Cookies.remove('token');
    localStorage.removeItem('token');
    localStorage.removeItem('bypass-mode');
  },
};

export const userAPI = {
  getProfile: () => {
    if (isBypassMode()) {
      return Promise.resolve({ data: mockUser });
    }
    return api.get('/user/profile');
  },
  updateProfile: (data: any) => {
    if (isBypassMode()) {
      return Promise.resolve({ data: { ...mockUser, ...data } });
    }
    return api.put('/user/profile', data);
  },
  updatePersonalInfo: (data: any) => {
    if (isBypassMode()) {
      return Promise.resolve({ data: { ...mockUser, personalInfo: data } });
    }
    return api.put('/user/personal-info', data);
  },
  updateBillingAddress: (data: any) => {
    if (isBypassMode()) {
      return Promise.resolve({ data: { ...mockUser, billingAddress: data } });
    }
    return api.put('/user/billing-address', data);
  },
  updateNotifications: (data: any) => {
    if (isBypassMode()) {
      return Promise.resolve({ data: { ...mockUser, notifications: data } });
    }
    return api.put('/user/notifications', data);
  },
  uploadDocument: (data: any) => {
    if (isBypassMode()) {
      return Promise.resolve({ data: mockUser });
    }
    return api.post('/user/documents', data);
  },
};

export const coursesAPI = {
  getAll: (category?: string, search?: string) => {
    if (isBypassMode()) {
      let courses = mockCourses;
      if (category && category !== 'All Courses') {
        courses = courses.filter(c => c.category === category);
      }
      return Promise.resolve({ data: courses });
    }
    return api.get('/courses', { params: { category, search } });
  },
  getById: (id: string) => {
    if (isBypassMode()) {
      return Promise.resolve({ data: mockCourses[0] });
    }
    return api.get(`/courses/${id}`);
  },
  getMyCourses: () => {
    if (isBypassMode()) {
      return Promise.resolve({ data: [mockCourses[0]] });
    }
    return api.get('/courses/my-courses/list');
  },
};

export const ordersAPI = {
  getAll: () => {
    if (isBypassMode()) {
      return Promise.resolve({ data: mockOrders });
    }
    return api.get('/orders');
  },
  getById: (id: string) => {
    if (isBypassMode()) {
      return Promise.resolve({ data: mockOrders[0] });
    }
    return api.get(`/orders/${id}`);
  },
  create: (data: any) => {
    if (isBypassMode()) {
      return Promise.resolve({ data: { ...mockOrders[0], ...data } });
    }
    return api.post('/orders', data);
  },
  getStats: () => {
    if (isBypassMode()) {
      return Promise.resolve({ data: { totalOrders: 1, pendingOrders: 0, completedOrders: 1 } });
    }
    return api.get('/orders/stats/summary');
  },
};

export const eventsAPI = {
  getUpcoming: () => {
    if (isBypassMode()) {
      return Promise.resolve({ data: mockEvents });
    }
    return api.get('/events/upcoming');
  },
  getAll: () => {
    if (isBypassMode()) {
      return Promise.resolve({ data: mockEvents });
    }
    return api.get('/events');
  },
};

export default api;

