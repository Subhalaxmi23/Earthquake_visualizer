import { useState, useEffect } from 'react'
import EarthquakeMap from './components/EarthquakeMap'
import EarthquakeList from './components/EarthquakeList'
import Header from './components/Header'
import './App.css'

function App() {
  const [earthquakes, setEarthquakes] = useState([])
  const [filteredEarthquakes, setFilteredEarthquakes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedEarthquake, setSelectedEarthquake] = useState(null)
  const [filter, setFilter] = useState({
    minMagnitude: 0,
    maxMagnitude: 10,
    searchTerm: ''
  })

  useEffect(() => {
    fetchEarthquakes()
    // Refresh every 5 minutes
    const interval = setInterval(fetchEarthquakes, 300000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    applyFilters()
  }, [earthquakes, filter])

  const fetchEarthquakes = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch(
        'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson'
      )
      
      if (!response.ok) {
        throw new Error('Failed to fetch earthquake data')
      }
      
      const data = await response.json()
      const earthquakeData = data.features.map(feature => ({
        id: feature.id,
        magnitude: feature.properties.mag,
        place: feature.properties.place,
        time: feature.properties.time,
        url: feature.properties.url,
        coordinates: feature.geometry.coordinates,
        type: feature.properties.type,
        title: feature.properties.title
      }))
      
      setEarthquakes(earthquakeData)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching earthquakes:', err)
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = earthquakes.filter(eq => {
      const matchesMagnitude = 
        eq.magnitude >= filter.minMagnitude && 
        eq.magnitude <= filter.maxMagnitude
      
      const matchesSearch = 
        filter.searchTerm === '' ||
        eq.place.toLowerCase().includes(filter.searchTerm.toLowerCase()) ||
        eq.title.toLowerCase().includes(filter.searchTerm.toLowerCase())
      
      return matchesMagnitude && matchesSearch
    })
    
    // Sort by magnitude (highest first)
    filtered.sort((a, b) => b.magnitude - a.magnitude)
    
    setFilteredEarthquakes(filtered)
  }

  const handleEarthquakeClick = (earthquake) => {
    setSelectedEarthquake(earthquake)
  }

  const handleFilterChange = (newFilter) => {
    setFilter(prev => ({ ...prev, ...newFilter }))
  }

  return (
    <div className="app">
      <Header 
        earthquakeCount={filteredEarthquakes.length}
        lastUpdated={earthquakes.length > 0 ? earthquakes[0]?.time : null}
        onRefresh={fetchEarthquakes}
        loading={loading}
      />
      <div className="app-container">
        <EarthquakeList
          earthquakes={filteredEarthquakes}
          selectedEarthquake={selectedEarthquake}
          onEarthquakeClick={handleEarthquakeClick}
          filter={filter}
          onFilterChange={handleFilterChange}
          loading={loading}
          error={error}
        />
        <EarthquakeMap
          earthquakes={filteredEarthquakes}
          selectedEarthquake={selectedEarthquake}
          onEarthquakeClick={handleEarthquakeClick}
        />
      </div>
    </div>
  )
}

export default App

