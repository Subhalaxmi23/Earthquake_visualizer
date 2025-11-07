import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import { useEffect } from 'react'
import L from 'leaflet'
import './EarthquakeMap.css'

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

// Custom icon based on magnitude
const createCustomIcon = (magnitude) => {
  const size = Math.max(20, Math.min(50, magnitude * 8))
  const color = getMagnitudeColor(magnitude)
  
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: ${size * 0.4}px;
    ">${magnitude.toFixed(1)}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  })
}

const getMagnitudeColor = (magnitude) => {
  if (magnitude >= 7) return '#8B0000' // Dark red - Major
  if (magnitude >= 6) return '#FF4500' // Orange red - Strong
  if (magnitude >= 5) return '#FF8C00' // Dark orange - Moderate
  if (magnitude >= 4) return '#FFD700' // Gold - Light
  if (magnitude >= 3) return '#ADFF2F' // Green yellow - Minor
  return '#32CD32' // Lime green - Very minor
}

// Component to handle map view updates when selected earthquake changes
function MapController({ selectedEarthquake }) {
  const map = useMap()
  
  useEffect(() => {
    if (selectedEarthquake) {
      const [lng, lat] = selectedEarthquake.coordinates
      map.setView([lat, lng], 8, {
        animate: true,
        duration: 1
      })
    }
  }, [selectedEarthquake, map])
  
  return null
}

function EarthquakeMap({ earthquakes, selectedEarthquake, onEarthquakeClick }) {
  const defaultCenter = [20, 0]
  const defaultZoom = 2

  return (
    <div className="map-container">
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapController selectedEarthquake={selectedEarthquake} />
        {earthquakes.map((earthquake) => {
          const [lng, lat, depth] = earthquake.coordinates
          const isSelected = selectedEarthquake?.id === earthquake.id
          
          return (
            <Marker
              key={earthquake.id}
              position={[lat, lng]}
              icon={createCustomIcon(earthquake.magnitude)}
              eventHandlers={{
                click: () => onEarthquakeClick(earthquake),
              }}
            >
              <Popup>
                <div className="popup-content">
                  <h3 style={{ marginBottom: '0.5rem', color: getMagnitudeColor(earthquake.magnitude) }}>
                    Magnitude {earthquake.magnitude.toFixed(1)}
                  </h3>
                  <p style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>
                    {earthquake.place}
                  </p>
                  <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '0.25rem' }}>
                    Depth: {depth.toFixed(1)} km
                  </p>
                  <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '0.5rem' }}>
                    {new Date(earthquake.time).toLocaleString()}
                  </p>
                  <a 
                    href={earthquake.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ 
                      color: '#2a5298', 
                      textDecoration: 'none',
                      fontSize: '0.85rem'
                    }}
                  >
                    View Details →
                  </a>
                </div>
              </Popup>
            </Marker>
          )
        })}
      </MapContainer>
      <div className="map-legend">
        <h4>Magnitude Scale</h4>
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#8B0000' }}></div>
            <span>7.0+ (Major)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#FF4500' }}></div>
            <span>6.0-6.9 (Strong)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#FF8C00' }}></div>
            <span>5.0-5.9 (Moderate)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#FFD700' }}></div>
            <span>4.0-4.9 (Light)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#ADFF2F' }}></div>
            <span>3.0-3.9 (Minor)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#32CD32' }}></div>
            <span>&lt;3.0 (Very Minor)</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EarthquakeMap

