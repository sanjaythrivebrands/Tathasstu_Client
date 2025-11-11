require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Course = require('./models/Course');
const Order = require('./models/Order');
const Event = require('./models/Event');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/astro-dashboard';

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Course.deleteMany({});
    await Order.deleteMany({});
    await Event.deleteMany({});
    console.log('Cleared existing data');

    // Create test user
    const user = new User({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      mobile: '+1234567890',
      dob: new Date('1990-05-15'),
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
      notifications: {
        email: true,
        sms: false,
        push: true,
      },
    });
    await user.save();
    console.log('Created user:', user.email);

    // Create dummy user
    const dummyUser = new User({
      name: 'Test User',
      email: 'user@gmail.com',
      password: 'user@123',
      mobile: '+1987654321',
      dob: new Date('1992-08-20'),
      birthPlace: 'Chicago, USA',
      residencePlace: 'San Francisco, USA',
      birthStar: 'Leo',
      nakshatra: 'Magha',
      billingAddress: {
        street: '456 Oak Avenue',
        city: 'San Francisco',
        state: 'California',
        zipCode: '94102',
        country: 'USA',
      },
      personalInfo: {
        gender: 'Female',
        occupation: 'Designer',
        maritalStatus: 'Married',
      },
      notifications: {
        email: true,
        sms: true,
        push: true,
      },
    });
    await dummyUser.save();
    console.log('Created user:', dummyUser.email);

    // Create courses
    const courses = [
      {
        name: 'Complete Tarot Reading Mastery',
        description: 'Learn the art of tarot reading from basics to advanced techniques',
        category: 'Tarot',
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
        price: 299,
        discount: 20,
        rating: 4.8,
        duration: '8 weeks',
        boughtCount: 1250,
        instructor: 'Master Tarot Reader',
        modules: [
          { title: 'Introduction to Tarot', description: 'Basics of tarot cards', duration: '30 min' },
          { title: 'Major Arcana', description: 'Understanding major arcana cards', duration: '45 min' },
        ],
      },
      {
        name: 'Advanced Astrology Course',
        description: 'Deep dive into astrology, planetary movements, and birth charts',
        category: 'Astrology',
        image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400',
        price: 399,
        discount: 15,
        rating: 4.9,
        duration: '12 weeks',
        boughtCount: 890,
        instructor: 'Dr. Astro Expert',
        modules: [
          { title: 'Planetary Positions', description: 'Understanding planetary movements', duration: '40 min' },
        ],
      },
      {
        name: 'Numerology Fundamentals',
        description: 'Master the science of numbers and their impact on life',
        category: 'Numerology',
        image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400',
        price: 199,
        discount: 10,
        rating: 4.7,
        duration: '6 weeks',
        boughtCount: 650,
        instructor: 'Numerology Guru',
        modules: [
          { title: 'Life Path Numbers', description: 'Calculating and understanding life path', duration: '35 min' },
        ],
      },
      {
        name: 'Vedic Astrology Basics',
        description: 'Introduction to Vedic astrology and its principles',
        category: 'Astrology',
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
        price: 249,
        discount: 0,
        rating: 4.6,
        duration: '10 weeks',
        boughtCount: 420,
        instructor: 'Vedic Master',
        modules: [
          { title: 'Vedic Principles', description: 'Core principles of Vedic astrology', duration: '50 min' },
        ],
      },
      {
        name: 'Crystal Healing Workshop',
        description: 'Learn how to use crystals for healing and energy work',
        category: 'Others',
        image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400',
        price: 149,
        discount: 25,
        rating: 4.5,
        duration: '4 weeks',
        boughtCount: 320,
        instructor: 'Crystal Expert',
        modules: [
          { title: 'Crystal Selection', description: 'Choosing the right crystals', duration: '25 min' },
        ],
      },
    ];

    const createdCourses = await Course.insertMany(courses);
    console.log(`Created ${createdCourses.length} courses`);

    // Create orders for the user
    const orders = [
      {
        userId: user._id,
        items: [
          {
            courseId: createdCourses[0]._id,
            courseName: createdCourses[0].name,
            price: createdCourses[0].price - (createdCourses[0].price * createdCourses[0].discount / 100),
            quantity: 1,
          },
        ],
        totalAmount: createdCourses[0].price - (createdCourses[0].price * createdCourses[0].discount / 100),
        status: 'completed',
        paymentMethod: 'Credit Card',
        transactionId: 'TXN001',
      },
      {
        userId: user._id,
        items: [
          {
            courseId: createdCourses[1]._id,
            courseName: createdCourses[1].name,
            price: createdCourses[1].price - (createdCourses[1].price * createdCourses[1].discount / 100),
            quantity: 1,
          },
        ],
        totalAmount: createdCourses[1].price - (createdCourses[1].price * createdCourses[1].discount / 100),
        status: 'completed',
        paymentMethod: 'PayPal',
        transactionId: 'TXN002',
      },
    ];

    await Order.insertMany(orders);
    console.log(`Created ${orders.length} orders`);

    // Create orders for dummy user
    const dummyUserOrders = [
      {
        userId: dummyUser._id,
        items: [
          {
            courseId: createdCourses[2]._id,
            courseName: createdCourses[2].name,
            price: createdCourses[2].price - (createdCourses[2].price * createdCourses[2].discount / 100),
            quantity: 1,
          },
        ],
        totalAmount: createdCourses[2].price - (createdCourses[2].price * createdCourses[2].discount / 100),
        status: 'completed',
        paymentMethod: 'Credit Card',
        transactionId: 'TXN003',
      },
    ];

    await Order.insertMany(dummyUserOrders);
    console.log(`Created ${dummyUserOrders.length} orders for dummy user`);

    // Create events
    const now = new Date();
    const events = [
      {
        title: 'Weekly Tarot Reading Session',
        description: 'Join us for a live tarot reading session',
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
        date: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
        type: 'class',
        link: '/classes/tarot-weekly',
        participants: [user._id],
      },
      {
        title: 'Astrology Masterclass Video',
        description: 'Watch our latest astrology masterclass',
        image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400',
        date: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        type: 'video',
        link: '/videos/astrology-masterclass',
        participants: [user._id],
      },
      {
        title: 'Numerology Module 3',
        description: 'Advanced numerology techniques module',
        image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400',
        date: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        type: 'module',
        link: '/modules/numerology-3',
        participants: [user._id],
      },
      {
        title: 'Live Q&A Session',
        description: 'Ask questions to our expert astrologers',
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
        date: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
        type: 'class',
        link: '/classes/qa-session',
        participants: [user._id],
      },
      {
        title: 'Birth Chart Analysis Workshop',
        description: 'Learn to analyze birth charts in detail',
        image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400',
        date: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        type: 'class',
        link: '/classes/birth-chart',
        participants: [user._id],
      },
      {
        title: 'Advanced Tarot Techniques Video',
        description: 'Master advanced tarot reading techniques',
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
        date: new Date(now.getTime() + 21 * 24 * 60 * 60 * 1000), // 21 days from now
        type: 'video',
        link: '/videos/advanced-tarot',
        participants: [user._id],
      },
    ];

    await Event.insertMany(events);
    console.log(`Created ${events.length} events`);

    // Add dummy user to some events
    const dummyUserEvents = await Event.find().limit(3);
    for (const event of dummyUserEvents) {
      event.participants.push(dummyUser._id);
      await event.save();
    }
    console.log('Added dummy user to events');

    console.log('Seed data created successfully!');
    console.log('\nLogin credentials:');
    console.log('User 1 - Email: john@example.com, Password: password123');
    console.log('User 2 - Email: user@gmail.com, Password: user@123');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();

