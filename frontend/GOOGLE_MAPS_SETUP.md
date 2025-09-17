# Google Maps Integration Setup Instructions

## 🗺️ Setting up Google Maps API

### Step 1: Get Google Maps API Key

1. **Go to Google Cloud Console:**
   - Visit: https://console.cloud.google.com/

2. **Create a new project (if needed):**
   - Click "New Project"
   - Name it "Jharkhand Tourism Map"

3. **Enable required APIs:**
   - Go to "APIs & Services" > "Library"
   - Enable these APIs:
     - **Maps JavaScript API**
     - **Places API** (for location search)
     - **Directions API** (for navigation)
     - **Geocoding API** (optional)

4. **Create API Key:**
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "API Key"
   - Copy the generated API key

### Step 2: Configure API Key

1. **Update the HTML file:**
   - Open `index.html`
   - Find this line:
   ```html
   <script async defer 
       src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap&libraries=places">
   </script>
   ```
   - Replace `YOUR_API_KEY` with your actual API key

2. **Update the JavaScript file:**
   - Open `google-maps.js`
   - Find this line:
   ```javascript
   const GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY_HERE';
   ```
   - Replace with your actual API key

### Step 3: Set up API Key Restrictions (Recommended)

1. **Application Restrictions:**
   - Go to your API key in Google Cloud Console
   - Under "Application restrictions":
     - Select "HTTP referrers (web sites)"
     - Add: `http://localhost:*/*` (for development)
     - Add your production domain when deploying

2. **API Restrictions:**
   - Under "API restrictions":
     - Select "Restrict key"
     - Choose the APIs you enabled above

### Step 4: Test the Integration

1. **Start your local server:**
   ```bash
   cd frontend
   python -m http.server 8080
   ```

2. **Open in browser:**
   - Visit: http://localhost:8080
   - Check if the map loads with Google Maps
   - Test clicking on location cards

## 🎯 Features Included

### Interactive Google Maps:
- ✅ Custom styled map with Jharkhand theme
- ✅ Responsive design for all devices
- ✅ Custom markers for different location types
- ✅ Info windows with detailed location information
- ✅ Get Directions integration
- ✅ Smooth animations and interactions

### Location Features:
- 🌿 **Eco Tourism** (Green markers)
- 🏛️ **Cultural Sites** (Orange markers)
- 🐅 **Wildlife** (Brown markers)
- 💧 **Waterfalls** (Blue markers)

### Interactive Elements:
- 📍 Click markers to see location details
- 🗺️ Click location cards to zoom to places
- 📱 Responsive design for mobile/tablet
- 🎯 Get Directions to Google Maps
- 📋 Plan Trip functionality (ready for expansion)

## 🛠️ Troubleshooting

### If map doesn't load:
1. **Check API key** - Make sure it's correct and APIs are enabled
2. **Check console** - Open browser dev tools for error messages
3. **Check quotas** - Ensure you haven't exceeded free tier limits
4. **Fallback mode** - If API fails, iframe map will load automatically

### If you see billing errors:
1. **Enable billing** in Google Cloud Console
2. **Set usage limits** to control costs
3. **Use development key** for testing

### Cost Management:
- Google Maps has a **$200/month free credit**
- For basic usage, this should be sufficient
- Monitor usage in Google Cloud Console

## 🚀 Going Live

### For Production:
1. **Update referrer restrictions** with your actual domain
2. **Set up monitoring** for API usage
3. **Consider caching** location data to reduce API calls
4. **Test on different devices** and browsers

### Alternative (Free) Options:
- The fallback iframe map works without API key
- OpenStreetMap integration (already implemented as backup)
- Static map images for non-interactive displays

## 📞 Support

If you encounter issues:
1. Check the browser console for error messages
2. Verify your API key setup in Google Cloud Console
3. Test with a simple HTML page first
4. Check Google Maps documentation: https://developers.google.com/maps/documentation

---

**Note:** For development/testing, you can also use the fallback iframe map which works without an API key but has limited interactivity.