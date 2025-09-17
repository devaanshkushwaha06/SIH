// Interactive Map using OpenLayers for Jharkhand Eco-Culture Explorer
class InteractiveMap {
    constructor() {
        this.map = null;
        this.vectorSource = null;
        this.vectorLayer = null;
        this.currentFilter = 'all';
        
        // Jharkhand locations data
        this.locations = {
            eco: [
                { name: "Netarhat Hills", coords: [84.2677, 23.4837], type: "eco", description: "Hill station known for sunrise and sunset views" },
                { name: "Hundru Falls", coords: [85.5903, 23.4275], type: "eco", description: "Beautiful waterfall near Ranchi" },
                { name: "Dassam Falls", coords: [85.7647, 23.3722], type: "eco", description: "Scenic waterfall on Kanchi River" },
                { name: "Rock Garden", coords: [85.3096, 23.3441], type: "eco", description: "Beautiful rock formations and gardens" }
            ],
            culture: [
                { name: "Jagannath Temple Ranchi", coords: [85.3096, 23.3441], type: "culture", description: "Famous temple replica of Puri Jagannath" },
                { name: "Deoghar Temple", coords: [86.7017, 24.4855], type: "culture", description: "Sacred Shiva temple complex" },
                { name: "Rajrappa Temple", coords: [85.5140, 23.6102], type: "culture", description: "Ancient temple at confluence of rivers" }
            ],
            wildlife: [
                { name: "Betla National Park", coords: [84.1870, 23.8866], type: "wildlife", description: "Wildlife sanctuary with tigers and elephants" },
                { name: "Dalma Wildlife Sanctuary", coords: [86.1915, 22.8946], type: "wildlife", description: "Wildlife sanctuary known for elephant herds" },
                { name: "Hazaribagh Wildlife Sanctuary", coords: [85.3000, 24.0000], type: "wildlife", description: "Rich biodiversity and scenic landscapes" }
            ],
            waterfalls: [
                { name: "Jonha Falls", coords: [85.7647, 23.3722], type: "waterfalls", description: "Also known as Gautamdhara Falls" },
                { name: "Lodh Falls", coords: [84.0435, 23.5945], type: "waterfalls", description: "Highest waterfall in Jharkhand" },
                { name: "Hirni Falls", coords: [85.2799, 23.6102], type: "waterfalls", description: "Beautiful cascade in serene surroundings" }
            ]
        };
    }

    async initializeMap() {
        try {
            console.log('🗺️ Initializing OpenLayers map...');
            
            // Create vector source for markers
            this.vectorSource = new ol.source.Vector();

            // Create vector layer for markers
            this.vectorLayer = new ol.layer.Vector({
                source: this.vectorSource,
                style: (feature) => this.createMarkerStyle(feature)
            });

            // Initialize map
            this.map = new ol.Map({
                target: 'interactiveMap',
                layers: [
                    // Base map layer (OpenStreetMap)
                    new ol.layer.Tile({
                        source: new ol.source.OSM()
                    }),
                    this.vectorLayer
                ],
                view: new ol.View({
                    center: ol.proj.fromLonLat([85.2799, 23.6102]), // Centered on Jharkhand
                    zoom: 7,
                    minZoom: 6,
                    maxZoom: 18
                }),
                controls: ol.control.defaults().extend([
                    new ol.control.FullScreen(),
                    new ol.control.ScaleLine()
                ])
            });

            // Add initial markers
            this.addMarkers('all');

            // Add click handler for markers
            this.addClickHandler();

            // Setup filter buttons
            this.setupFilterButtons();

            console.log('✅ Map initialized successfully');

        } catch (error) {
            console.error('❌ Failed to initialize map:', error);
            this.showMapError();
        }
    }

    createMarkerStyle(feature) {
        const type = feature.get('type');
        let color;
        
        switch(type) {
            case 'eco':
                color = '#4CAF50';
                break;
            case 'culture':
                color = '#FF9800';
                break;
            case 'wildlife':
                color = '#795548';
                break;
            case 'waterfalls':
                color = '#2196F3';
                break;
            default:
                color = '#9C27B0';
        }

        return new ol.style.Style({
            image: new ol.style.Circle({
                radius: 10,
                fill: new ol.style.Fill({ color: color }),
                stroke: new ol.style.Stroke({
                    color: '#fff',
                    width: 3
                })
            }),
            text: new ol.style.Text({
                text: feature.get('name'),
                offsetY: -25,
                fill: new ol.style.Fill({ color: '#000' }),
                stroke: new ol.style.Stroke({ color: '#fff', width: 2 }),
                font: '12px sans-serif'
            })
        });
    }

    addMarkers(filter) {
        // Clear existing markers
        this.vectorSource.clear();

        // Add markers based on filter
        Object.keys(this.locations).forEach(category => {
            if (filter === 'all' || filter === category) {
                this.locations[category].forEach(location => {
                    const marker = new ol.Feature({
                        geometry: new ol.geom.Point(
                            ol.proj.fromLonLat(location.coords)
                        ),
                        name: location.name,
                        type: location.type,
                        description: location.description
                    });
                    this.vectorSource.addFeature(marker);
                });
            }
        });
    }

    addClickHandler() {
        this.map.on('click', (event) => {
            const feature = this.map.forEachFeatureAtPixel(event.pixel, (feature) => feature);
            
            if (feature) {
                const name = feature.get('name');
                const type = feature.get('type');
                const description = feature.get('description');
                
                // Show popup with location info
                this.showLocationPopup(name, type, description, event.coordinate);
            }
        });

        // Change cursor on hover
        this.map.on('pointermove', (event) => {
            const feature = this.map.forEachFeatureAtPixel(event.pixel, (feature) => feature);
            this.map.getTargetElement().style.cursor = feature ? 'pointer' : '';
        });
    }

    showLocationPopup(name, type, description, coordinates) {
        // Remove existing popups
        const existingPopups = document.querySelectorAll('.map-popup');
        existingPopups.forEach(popup => popup.remove());

        // Create popup element
        const popupElement = document.createElement('div');
        popupElement.className = 'map-popup';
        popupElement.innerHTML = `
            <div class="popup-content">
                <button class="popup-close">&times;</button>
                <h3>${name}</h3>
                <p class="popup-type">${type.charAt(0).toUpperCase() + type.slice(1)}</p>
                <p class="popup-description">${description}</p>
                <button class="plan-trip-btn" onclick="window.MapService.planTrip('${name}', '${type}')">
                    Plan Trip
                </button>
            </div>
        `;

        // Create overlay
        const popup = new ol.Overlay({
            element: popupElement,
            positioning: 'bottom-center',
            offset: [0, -10],
            autoPan: true,
            autoPanAnimation: {
                duration: 250
            }
        });

        this.map.addOverlay(popup);
        popup.setPosition(coordinates);

        // Close popup handler
        popupElement.querySelector('.popup-close').onclick = () => {
            this.map.removeOverlay(popup);
        };
    }

    setupFilterButtons() {
        const buttons = document.querySelectorAll('.map-btn');
        buttons.forEach(button => {
            button.addEventListener('click', () => {
                // Update active button
                buttons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // Update markers
                const filter = button.dataset.filter;
                this.currentFilter = filter;
                this.addMarkers(filter);
            });
        });
    }

    planTrip(locationName, type) {
        console.log(`Planning trip to ${locationName} (${type})`);
        // Trigger existing trip planning functionality
        if (window.showTripPlanner) {
            window.showTripPlanner();
        }
    }

    showMapError() {
        const mapContainer = document.getElementById('interactiveMap');
        if (mapContainer) {
            mapContainer.innerHTML = `
                <div class="map-error">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h3>Map Loading Error</h3>
                    <p>Unable to load the interactive map.</p>
                    <button onclick="window.MapService.initializeMap()" class="retry-btn">Retry</button>
                </div>
            `;
        }
    }
}

// Initialize map when DOM and OpenLayers are loaded
document.addEventListener('DOMContentLoaded', function() {
    // Wait a bit to ensure OpenLayers is fully loaded
    setTimeout(() => {
        if (typeof ol !== 'undefined') {
            console.log('OpenLayers loaded successfully');
            window.MapService = new InteractiveMap();
            window.MapService.initializeMap();
        } else {
            console.error('OpenLayers not loaded');
        }
    }, 1000);
});