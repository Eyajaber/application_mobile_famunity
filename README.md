# Famunity - Family Activities Planning Platform

> Mobile application helping Tunisian families discover and plan engaging activities for children and families.

[![React Native](https://img.shields.io/badge/React%20Native-0.72-61DAFB.svg)](https://reactnative.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-14+-339933.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4.4+-47A248.svg)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**Academic Project** | ENSTAB 2023-2024  
**Developers:** Eya JABER & Eya WASSAR | 

---

## 📋 Overview

Famunity addresses the challenge of finding suitable family activities in Tunisia by centralizing information from multiple sources into one user-friendly mobile platform. The app aggregates diverse activities, providing intelligent search and filtering to help families plan quality time together.

### Key Features

- **User Authentication** - Secure registration, login, and password recovery
- **Activity Discovery** - Search and filter by age, location, date, and category
- **Detailed Information** - Complete activity details with contact information
- **User Profiles** - Manage family preferences and children's ages
- **Web Scraping** - Automated data collection using Puppeteer

---

## 📸 Screenshots

<div align="center">
  <img src="Backend/screenshots/get_started.png" alt="Get Started Screen" width="250"/>
  <img src="Backend/screenshots/login.jpg" alt="Login Screen" width="250"/>
  <img src="Backend/screenshots/create_account.jpg" alt="Create Account" width="250"/>
</div>

<div align="center">
  <img src="Backend/screenshots/password.jpg" alt="Password Recovery" width="250"/>
  <img src="Backend/screenshots/activities.png" alt="Activities List" width="250"/>
  <img src="Backend/screenshots/description.png" alt="Activity Details" width="250"/>
</div>

---

## 🛠️ Technology Stack

### Backend
- **Node.js** & **Express.js** - RESTful API
- **MongoDB** & **Mongoose** - Database
- **JWT** & **bcrypt** - Authentication
- **Puppeteer** - Web scraping
- **Nodemailer** - Email service

### Mobile App
- **React Native** - Cross-platform development
- **Axios** - HTTP client
- **AsyncStorage** - Local data persistence
- **React Navigation** - Screen routing

### Tools
- **Visual Studio Code** - IDE
- **Postman** - API testing
- **Git/GitHub** - Version control
- **MongoDB Compass** - Database management

---

## 🚀 Quick Start

### Prerequisites
- Node.js v14+
- MongoDB 4.4+
- React Native CLI
- Android Studio / Xcode

### Installation

```bash
# Clone repository
git clone https://github.com/your-org/famunity.git
cd famunity

# Backend setup
cd Backend
npm install
cp .env.example .env  # Configure environment variables

# Start MongoDB
mongod

# Start backend server
npm start  # Runs on http://localhost:5000

# Mobile app setup (new terminal)
cd ..
npm install

# Run mobile app
npm run android  # For Android
npm run ios      # For iOS
```

### Environment Configuration

Create `Backend/.env`:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/famunity_db
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_password
CLIENT_URL=http://localhost:3000
```

---

## 📂 Project Structure

```
Famunity/
├── Backend/
│   ├── controllers/        # Business logic
│   ├── models/            # Database schemas
│   ├── routes/            # API routes
│   ├── middleware/        # Auth & validation
│   ├── utils/             # Helpers & scraper
│   ├── screenshots/       # App screenshots
│   ├── db.js              # Database connection
│   └── server.js          # Entry point
├── src/
│   ├── screens/           # App screens (Start, Login, Signup, etc.)
│   ├── components/        # Reusable components
│   ├── services/          # API calls
│   └── assets/            # Images & fonts
├── android/               # Android native code
├── ios/                   # iOS native code
└── package.json
```

---

## 📱 Core Screens

| Screen | Description |
|--------|-------------|
| **Get Started** | Welcome screen introducing the app with login/signup options |
| **Sign Up** | User registration form with validation and profile setup |
| **Login** | Secure authentication with email and password |
| **Forgot Password** | Password recovery workflow via email verification |
| **Activities** | Browse, search and filter family activities by various criteria |
| **Activity Details** | Comprehensive activity information with contact and booking options |

---

## 🔌 API Endpoints

### Authentication
```http
POST /api/v1/auth/register         # Create new user account
POST /api/v1/auth/login            # Authenticate user
POST /api/v1/auth/forgot-password  # Initiate password recovery
```

### Activities
```http
GET  /api/v1/activities            # List all activities (with filters)
GET  /api/v1/activities/:id        # Get specific activity details
POST /api/v1/activities            # Create new activity (admin only)
```

### User Profile
```http
GET  /api/v1/users/profile         # Retrieve user profile
PUT  /api/v1/users/profile         # Update user information
```

**Example Request:**
```bash
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password123"}'
```

---

## 🧪 Testing

```bash
npm test                    # Run all tests
npm run test:coverage       # Generate coverage report
npm run test:watch         # Run tests in watch mode
```

---

## 📦 Deployment

### Backend (Heroku)
```bash
heroku create famunity-api
git push heroku main
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
```

### Mobile App
```bash
# Build Android APK
cd android && ./gradlew assembleRelease

# Build iOS (macOS required)
cd ios && xcodebuild -scheme Famunity -configuration Release
```

---

## 🗺️ Roadmap

- [ ] Push notifications for nearby activities
- [ ] Interactive map with activity locations
- [ ] User reviews and ratings system
- [ ] Social sharing features
- [ ] Advanced recommendation algorithm
- [ ] Multi-language support (Arabic, French, English)
- [ ] Favorites and bookmarks
- [ ] Calendar integration
- [ ] Family group management

---

## 👥 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

--

## 📞 Contact

**Project Team**
- Eya JABER - [GitHub](https://github.com/Eyajaber)
- Eya WASSAR - [GitHub](https://github.com/eya-wassar)


**Made with ❤️ for Tunisian families**
