# Life Line Lab - MERN Stack Diagnostic Lab Booking System

A full-featured diagnostic lab booking system built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

### User Features
- 🧪 Browse and search 100+ lab tests
- 🛒 Shopping cart functionality
- 📅 Book appointments with preferred date/time
- 🏠 Home sample collection option
- 📱 Responsive design for all devices
- 📧 Email notifications for booking confirmation
- 📄 Download lab reports online
- 👤 User dashboard to manage bookings

### Admin Features
- 📊 Admin dashboard with analytics
- 📋 Manage all bookings
- 👥 View registered patients
- 📤 Upload patient reports
- 💬 Handle contact messages
- 📧 Automated email notifications

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Nodemailer for emails
- Multer for file uploads

### Frontend
- React 18
- Redux Toolkit
- React Router v6
- Framer Motion
- React Hot Toast
- Axios

## Project Structure

```
WEB SITE/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── utils/           # Email utilities
│   ├── uploads/         # Uploaded reports
│   ├── server.js        # Express server
│   ├── seed.js          # Database seeder
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── store/       # Redux store
│   │   ├── services/    # API service
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd "WEB SITE"
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

4. **Configure Environment Variables**

Create/update `backend/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lifelinelab
JWT_SECRET=your-super-secret-jwt-key-change-in-production
NODE_ENV=development

# Email Configuration (Optional - for email notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

5. **Seed the Database**
```bash
cd backend
npm run seed
```

This will create:
- 100+ lab tests
- Sample health packages
- Admin user
- Sample user

### Running the Application

1. **Start Backend Server**
```bash
cd backend
npm run dev
```
Backend will run on: http://localhost:5000

2. **Start Frontend Development Server**
```bash
cd frontend
npm start
```
Frontend will run on: http://localhost:3000

## Demo Accounts

After seeding, you can use these accounts:

**Admin Account:**
- Email: admin@lifelinelab.com
- Password: admin123

**User Account:**
- Email: john@example.com
- Password: user123

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/password` - Change password

### Tests
- `GET /api/tests` - Get all tests
- `GET /api/tests/:id` - Get single test
- `GET /api/tests/categories` - Get all categories
- `GET /api/tests/packages` - Get health packages

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/my` - Get user's bookings
- `GET /api/bookings/:id` - Get single booking
- `PUT /api/bookings/:id/cancel` - Cancel booking

### Reports
- `GET /api/reports/my` - Get user's reports
- `GET /api/reports/download/:id` - Download report
- `POST /api/reports/upload` - Upload report (admin)

### Admin
- `GET /api/admin/stats` - Get dashboard stats
- `GET /api/admin/bookings` - Get all bookings
- `PUT /api/admin/bookings/:id/status` - Update booking status
- `GET /api/admin/patients` - Get all patients
- `GET /api/admin/reports` - Get all reports

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages (admin)

## Scripts

### Backend
```bash
npm start      # Start production server
npm run dev    # Start development server with nodemon
npm run seed   # Seed the database
```

### Frontend
```bash
npm start      # Start development server
npm run build  # Build for production
npm test       # Run tests
```

## Deployment

### Backend
1. Set `NODE_ENV=production`
2. Configure MongoDB Atlas connection string
3. Set up SMTP for emails
4. Deploy to Heroku, Render, or Railway

### Frontend
1. Update API URL in `.env`
2. Run `npm run build`
3. Deploy to Vercel, Netlify, or your hosting

## License

MIT License - Feel free to use for your projects!

## Support

For support or queries, contact: info@lifelinelab.com
bbjkkdghqwjkdhqwukdxhskgit