# Jharkhand Eco-Culture Explorer

A smart digital platform for sustainable eco and cultural tourism in Jharkhand, developed for Smart India Hackathon 2025.

## 🌿 Features

- **Interactive Map**: Explore eco-trails, cultural sites, and natural attractions
- **Trip Planning**: AI-powered eco-friendly travel planning with carbon footprint tracking
- **Gamification**: Earn eco-badges and heritage tokens for responsible tourism
- **Local Homestays**: Authentic tribal homestay experiences
- **Multi-language Support**: English, Hindi, and Bhojpuri
- **Offline Capability**: Download content for offline exploration
- **Real-time Analytics**: Track your eco-footprint and achievements

## 🚀 Quick Start

### Prerequisites

- Python 3.11+
- PostgreSQL (for production)
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Project1
   ```

2. **Install Backend Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Set up Environment Variables**
   Create a `.env` file in the `backend` directory:
   ```env
   DATABASE_URL=postgresql+asyncpg://postgres:postgres@localhost:5432/sih
   SECRET_KEY=your-secret-key-change-this-in-production
   ACCESS_TOKEN_EXPIRE_MINUTES=60
   ALLOWED_ORIGINS=["http://localhost:3000", "http://localhost:8000"]
   ```

4. **Start Development Servers**

   **Option 1: Using the provided scripts**
   ```bash
   # Windows
   start-dev.bat
   
   # Or PowerShell
   .\start-dev.ps1
   ```

   **Option 2: Manual start**
   ```bash
   # Terminal 1 - Backend
   cd backend
   python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

   # Terminal 2 - Frontend
   cd frontend
   python -m http.server 3000
   ```

5. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

## 🏗️ Project Structure

```
Project1/
├── backend/                 # FastAPI Backend
│   ├── app/
│   │   ├── core/           # Core configuration and utilities
│   │   ├── models/         # SQLAlchemy database models
│   │   ├── routers/        # API route handlers
│   │   ├── schemas/        # Pydantic data models
│   │   └── services/       # Business logic services
│   ├── alembic/            # Database migrations
│   └── requirements.txt    # Python dependencies
├── frontend/               # HTML/CSS/JS Frontend
│   ├── index.html         # Main HTML file
│   ├── styles.css         # Main stylesheet
│   ├── main-integrated.js # Main JavaScript (backend integrated)
│   ├── api.js             # API service layer
│   ├── auth.js            # Authentication service
│   └── language.js        # Multi-language support
├── docker-compose.yml     # Docker configuration
├── Dockerfile            # Docker image definition
└── start-dev.bat         # Development startup script
```

## 🔧 API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /auth/me` - Get current user

### Sites & Trails
- `GET /sites/` - Get all sites
- `GET /trails/` - Get all trails
- `POST /sites/` - Create new site
- `POST /trails/` - Create new trail

### Trips & Planning
- `GET /trips/` - Get user trips
- `POST /trips/` - Create new trip
- `PUT /trips/{id}` - Update trip

### Gamification
- `GET /gamification/achievements` - Get all achievements
- `GET /gamification/my-achievements` - Get user achievements
- `POST /gamification/achievements/{id}/claim` - Claim achievement

### Analytics
- `GET /analytics/dashboard` - Get dashboard analytics
- `GET /analytics/user-stats` - Get user statistics

### Maps & Location
- `GET /maps/sites` - Get sites near location
- `GET /maps/directions` - Get directions between points

## 🌐 Multi-language Support

The application supports three languages:
- **English** (en) - Default
- **Hindi** (hi) - हिन्दी
- **Bhojpuri** (bho) - भोजपुरी

Language can be switched using the globe icon in the navigation bar.

## 🎮 Gamification System

Users earn points and badges for:
- Exploring different categories (eco, culture, wildlife, waterfalls)
- Planning eco-friendly trips
- Using sustainable transport options
- Supporting local homestays
- Reducing carbon footprint

## 🔒 Authentication

The application supports user authentication with:
- User registration and login
- JWT token-based authentication
- Protected routes and user-specific data
- Session management

## 📱 Responsive Design

The frontend is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- Various screen sizes

## 🚀 Deployment

### Using Docker

1. **Build and run with Docker Compose**
   ```bash
   docker-compose up --build
   ```

2. **Access the application**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:8000

### Manual Deployment

1. **Backend Deployment**
   - Set up PostgreSQL database
   - Configure environment variables
   - Run database migrations
   - Deploy FastAPI application

2. **Frontend Deployment**
   - Serve static files from a web server
   - Configure API endpoints for production
   - Set up HTTPS

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is developed for Smart India Hackathon 2025.

## 👥 Team

**CODE FORGE** - Smart India Hackathon 2025
- Problem Statement: SIH25032

## 📞 Support

For support and questions, please contact the development team or create an issue in the repository.

---

**Smart India Hackathon 2025** | **CODE FORGE** | **Problem Statement: SIH25032**
