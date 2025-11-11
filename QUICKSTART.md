# Quick Start Guide

## Step 1: Install Dependencies

```bash
npm run install:all
```

## Step 2: Set Up Environment Variables

### Backend
Copy `backend/env.example` to `backend/.env`:
```bash
cp backend/env.example backend/.env
```

Edit `backend/.env` and update MongoDB URI if needed.

### Frontend (Optional)
Copy `frontend/env.example` to `frontend/.env.local`:
```bash
cp frontend/env.example frontend/.env.local
```

## Step 3: Start MongoDB

Make sure MongoDB is running on your system. If using Docker:
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

## Step 4: Seed Database

```bash
npm run seed
```

This creates:
- 1 test user: `john@example.com` / `password123`
- 5 courses
- 6 events

## Step 5: Run the Application

```bash
npm run dev
```

This starts both:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## Step 6: Login

Navigate to http://localhost:3000/login and use:
- Email: `john@example.com`
- Password: `password123`

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check the MONGODB_URI in `backend/.env`

### Port Already in Use
- Change PORT in `backend/.env` for backend
- Change port in `frontend/package.json` scripts for frontend

### API Errors
- Make sure backend is running on port 5000
- Check `NEXT_PUBLIC_API_URL` in frontend env file

