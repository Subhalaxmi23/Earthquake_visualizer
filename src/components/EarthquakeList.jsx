import { useState } from 'react'
import './EarthquakeList.css'

function EarthquakeList({ 
  earthquakes, 
  selectedEarthquake, 
  onEarthquakeClick, 
  filter, 
  onFilterChange,
  loading,
  error
}) {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false)

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString()
  }

  const getMagnitudeColor = (magnitude) => {
    if (magnitude >= 7) return '#8B0000'
    if (magnitude >= 6) return '#FF4500'
    if (magnitude >= 5) return '#FF8C00'
    if (magnitude >= 4) return '#FFD700'
    if (magnitude >= 3) return '#ADFF2F'
    return '#32CD32'
  }

  if (error) {
    return (
      <div className="earthquake-list error-state">
        <div className="error-message">
          <h3>⚠️ Error Loading Data</h3>
          <p>{error}</p>
          <p className="error-hint">Please check your internet connection and try again.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="earthquake-list">
      <div className="list-header">
        <h2>Earthquakes ({earthquakes.length})</h2>
        <button 
          className="filter-toggle"
          onClick={() => setIsFiltersOpen(!isFiltersOpen)}
          aria-label="Toggle filters"
        >
          🔍 Filters
        </button>
      </div>

      {isFiltersOpen && (
        <div className="filters-panel">
          <div className="filter-group">
            <label htmlFor="search">Search Location</label>
            <input
              id="search"
              type="text"
              placeholder="Search by location..."
              value={filter.searchTerm}
              onChange={(e) => onFilterChange({ searchTerm: e.target.value })}
              className="filter-input"
            />
          </div>
          <div className="filter-group">
            <label htmlFor="minMagnitude">
              Min Magnitude: {filter.minMagnitude.toFixed(1)}
            </label>
            <input
              id="minMagnitude"
              type="range"
              min="0"
              max="10"
              step="0.1"
              value={filter.minMagnitude}
              onChange={(e) => onFilterChange({ minMagnitude: parseFloat(e.target.value) })}
              className="filter-slider"
            />
          </div>
          <div className="filter-group">
            <label htmlFor="maxMagnitude">
              Max Magnitude: {filter.maxMagnitude.toFixed(1)}
            </label>
            <input
              id="maxMagnitude"
              type="range"
              min="0"
              max="10"
              step="0.1"
              value={filter.maxMagnitude}
              onChange={(e) => onFilterChange({ maxMagnitude: parseFloat(e.target.value) })}
              className="filter-slider"
            />
          </div>
        </div>
      )}

      <div className="list-content">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading earthquake data...</p>
          </div>
        ) : earthquakes.length === 0 ? (
          <div className="empty-state">
            <p>No earthquakes found matching your filters.</p>
            <p className="empty-hint">Try adjusting your search criteria.</p>
          </div>
        ) : (
          <div className="earthquake-items">
            {earthquakes.map((earthquake) => (
              <div
                key={earthquake.id}
                className={`earthquake-item ${
                  selectedEarthquake?.id === earthquake.id ? 'selected' : ''
                }`}
                onClick={() => onEarthquakeClick(earthquake)}
              >
                <div className="earthquake-magnitude">
                  <div
                    className="magnitude-badge"
                    style={{ backgroundColor: getMagnitudeColor(earthquake.magnitude) }}
                  >
                    {earthquake.magnitude.toFixed(1)}
                  </div>
                </div>
                <div className="earthquake-details">
                  <h3 className="earthquake-place">{earthquake.place}</h3>
                  <div className="earthquake-meta">
                    <span className="earthquake-time">
                      🕐 {formatTime(earthquake.time)}
                    </span>
                    <span className="earthquake-depth">
                      📍 Depth: {earthquake.coordinates[2].toFixed(1)} km
                    </span>
                  </div>
                </div>
                <div className="earthquake-arrow">→</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default EarthquakeList

