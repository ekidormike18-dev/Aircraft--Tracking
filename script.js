// Coordinates for multi-stop route: USA -> Kenya -> Japan -> China -> Russia -> South Africa -> North America -> Dubai -> Iran -> Kenya
const usa = [40.6413, -73.7781];          // New York JFK, USA
const kenya = [-1.3192, 36.9278];         // Nairobi Jomo Kenyatta Intl, Kenya
const japan = [35.5494, 139.7798];        // Tokyo Haneda, Japan
const china = [31.1443, 121.8083];        // Shanghai Pudong, China
const russia = [55.9726, 37.4146];        // Moscow Sheremetyevo, Russia
const southAfrica = [-26.1337, 28.2420];  // Johannesburg OR Tambo, South Africa
const northAmerica = [33.9416, -118.4085]; // Los Angeles LAX, North America
const dubai = [25.2532, 55.3657];         // Dubai Intl, UAE
const iran = [35.6892, 51.3890];          // Tehran, Iran

// Waypoints in order
const waypoints = [
  usa,
  kenya,
  japan,
  china,
  russia,
  southAfrica,
  northAmerica,
  dubai,
  iran,
  kenya // back to Kenya
];

// Initialize Map
const map = L.map('map').setView([20, 10], 2.5);

// Real-world satellite map tiles (Esri World Imagery)
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
  attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Earthstar Geographics, NASA, NGA, USGS',
  maxZoom: 19
}).addTo(map);

// Draw Route Line
const routeLine = L.polyline(waypoints, {
  color: '#22d3ee',
  weight: 4
}).addTo(map);

// Custom Plane Icon
const planeIcon = L.icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
  iconSize: [40, 40],
  iconAnchor: [20, 20]
});

// Plane Marker (starting at first waypoint: USA)
let planeMarker = L.marker(waypoints[0], { icon: planeIcon }).addTo(map);

// Fit map to route
map.fitBounds(routeLine.getBounds());

// Animate Plane Movement along all waypoints
let progress = 0; // goes from 0 to 1 over the whole route

function animatePlane() {
  const totalSegments = waypoints.length - 1;

  progress += 0.001; // speed
  if (progress > 1) progress = 0;

  const routePosition = progress * totalSegments;
  const segmentIndex = Math.floor(routePosition);
  const segmentProgress = routePosition - segmentIndex;

  const start = waypoints[segmentIndex];
  const end = waypoints[(segmentIndex + 1) % waypoints.length];

  const lat = start[0] + (end[0] - start[0]) * segmentProgress;
  const lng = start[1] + (end[1] - start[1]) * segmentProgress;

  planeMarker.setLatLng([lat, lng]);

  requestAnimationFrame(animatePlane);
}

animatePlane();