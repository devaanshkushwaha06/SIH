# Troubleshooting Guide - Jharkhand Eco-Culture Explorer

## Localhost Issues Fixed

### 1. CORS Configuration
- ✅ Updated CORS to allow multiple localhost variations
- ✅ Added support for 127.0.0.1, localhost, and different ports
- ✅ Configured proper HTTP methods

### 2. API Service Improvements
- ✅ Added better error handling for connection issues
- ✅ Implemented user-friendly error messages
- ✅ Added connection testing functionality

### 3. Map Integration
- ✅ Integrated Leaflet.js for interactive maps
- ✅ Added real Jharkhand locations with markers
- ✅ Implemented filtering by category (Eco, Culture, Wildlife, Waterfalls)
- ✅ Added custom markers with different colors for each category

## How to Start the Application

### Option 1: Simple Start (Recommended)
```bash
# Run the simple start script
start-simple.bat
```

### Option 2: Manual Start
```bash
# Terminal 1 - Backend
cd backend
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload

# Terminal 2 - Frontend
cd frontend
python -m http.server 3000
```

### Option 3: PowerShell
```powershell
# Run the PowerShell script
.\start-dev.ps1
```

## Access URLs

- **Frontend**: http://127.0.0.1:3000 or http://localhost:3000
- **Backend API**: http://127.0.0.1:8000 or http://localhost:8000
- **API Documentation**: http://127.0.0.1:8000/docs
- **Health Check**: http://127.0.0.1:8000/health

## Common Issues and Solutions

### 1. "Connection Error" Message
**Problem**: Frontend can't connect to backend
**Solutions**:
- Ensure backend is running on port 8000
- Check if Windows Firewall is blocking the connection
- Try using 127.0.0.1 instead of localhost
- Verify no other service is using port 8000

### 2. Map Not Loading
**Problem**: Interactive map shows error
**Solutions**:
- Check internet connection (Leaflet requires online tiles)
- Ensure JavaScript is enabled
- Check browser console for errors

### 3. CORS Errors
**Problem**: Browser blocks API requests
**Solutions**:
- Backend CORS is configured for multiple origins
- Try different localhost variations
- Clear browser cache

### 4. Port Already in Use
**Problem**: Port 3000 or 8000 is already in use
**Solutions**:
- Kill existing processes using the ports
- Use different ports (modify the start scripts)
- Check Task Manager for running Python processes

## Testing the Integration

### 1. Backend Health Check
Visit: http://127.0.0.1:8000/health
Expected response: `{"status": "healthy", "timestamp": "2025-01-27T00:00:00Z"}`

### 2. Frontend Map Test
- Open http://127.0.0.1:3000
- Scroll to the "Interactive Explorer Map" section
- Click on different filter buttons (All, Eco Sites, Cultural, etc.)
- Click on map markers to see popups
- Try the "Plan Trip" buttons

### 3. API Integration Test
- Open browser developer tools (F12)
- Check Console tab for any errors
- Look for successful API calls in Network tab

## Features Implemented

### Interactive Map
- ✅ Real Leaflet.js integration
- ✅ Jharkhand locations with coordinates
- ✅ Category-based filtering
- ✅ Custom markers for different types
- ✅ Popup information for each location
- ✅ Trip planning integration

### Backend API
- ✅ Health check endpoints
- ✅ CORS configuration
- ✅ Error handling
- ✅ Multiple localhost support

### Frontend
- ✅ Connection error handling
- ✅ User-friendly error messages
- ✅ Map integration
- ✅ Trip planning system

## Next Steps

1. **Test the application** using the provided URLs
2. **Check the map functionality** by clicking different filters
3. **Test trip planning** by clicking on map markers
4. **Verify API connectivity** by checking browser console

If you encounter any issues, check the browser console for detailed error messages and refer to this troubleshooting guide.
