import './Header.css'

function Header({ earthquakeCount, lastUpdated, onRefresh, loading }) {
  const formatTime = (timestamp) => {
    if (!timestamp) return 'Never'
    try {
      const now = new Date()
      const time = new Date(timestamp)
      const diffInSeconds = Math.floor((now - time) / 1000)
      
      if (diffInSeconds < 60) return 'just now'
      if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`
      if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`
      return `${Math.floor(diffInSeconds / 86400)} days ago`
    } catch {
      return 'Unknown'
    }
  }

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-title">
          <h1>🌍 Earthquake Visualiser</h1>
          <p className="header-subtitle">Real-time Seismic Activity Monitor</p>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-label">Active Earthquakes:</span>
            <span className="stat-value">{earthquakeCount}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Last Updated:</span>
            <span className="stat-value">{formatTime(lastUpdated)}</span>
          </div>
          <button 
            className="refresh-button"
            onClick={onRefresh}
            disabled={loading}
            title="Refresh data"
          >
            {loading ? '⏳' : '🔄'}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header

