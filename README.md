# Astro User Dashboard

A modern, responsive User Panel Dashboard for astrology, tarot, and spiritual learning.

## Project Structure

```
├── frontend/          # Next.js frontend application
├── backend/           # Node.js/Express backend API
└── package.json       # Root package.json for running both apps
```

## Features

- 🔐 Secure authentication with JWT
- ⭐ My Astro Dashboard with Panchang and user details
- 📚 Courses browsing and management
- 🛒 Order management and tracking
- ⚙️ Comprehensive settings panel
- 📱 Responsive design

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB running locally or connection string

### Installation

1. Install all dependencies:
```bash
npm run install:all
```

2. Set up environment variables:

Backend: Create `backend/.env` file:
```
MONGODB_URI=mongodb://localhost:27017/astro-dashboard
JWT_SECRET=your-super-secret-jwt-key-change-in-production
PORT=5000
```

Frontend: Create `frontend/.env.local` file (optional):
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

3. Seed the database:
```bash
npm run seed
```

This will create:
- 1 test user (email: `john@example.com`, password: `password123`)
- 5 courses
- 6 events

### Running the Application

Start both frontend and backend:
```bash
npm run dev
```

Or run them separately:

Frontend (port 3000):
```bash
cd frontend && npm run dev
```

Backend (port 5000):
```bash
cd backend && npm run dev
```

### Default Login Credentials

- Email: `john@example.com`
- Password: `password123`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register

### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update profile
- `PUT /api/user/personal-info` - Update personal info
- `PUT /api/user/billing-address` - Update billing address
- `PUT /api/user/notifications` - Update notifications

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `GET /api/courses/my-courses/list` - Get user's purchased courses

### Orders
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create order
- `GET /api/orders/stats/summary` - Get order statistics

### Events
- `GET /api/events/upcoming` - Get upcoming events for user
- `GET /api/events` - Get all events

## Pages

- `/login` - Login page
- `/dashboard` - My Astro dashboard
- `/courses` - Courses page
- `/orders` - Orders page
- `/settings` - Settings page

## Technologies Used

### Frontend
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

## License

MIT

