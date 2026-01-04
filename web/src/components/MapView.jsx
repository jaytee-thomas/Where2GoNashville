import './MapView.css'

function MapView({ onNavigate }) {
  return (
    <div className="map-screen">
      <div className="header">
        <h1 className="header-title">Map</h1>
      </div>
      
      <div className="map-container">
        <div className="map-placeholder">
          <p>🗺️</p>
          <p>Map view coming soon</p>
          <p className="map-hint">This will show all events on an interactive map</p>
        </div>
      </div>

      <div className="nav-bar">
        <button className="nav-btn" onClick={() => onNavigate('home')}>Home</button>
        <button className="nav-btn" onClick={() => onNavigate('today')}>Today</button>
        <button className="nav-btn active" onClick={() => onNavigate('map')}>Map</button>
        <button className="nav-btn" onClick={() => onNavigate('vibes')}>Vibes</button>
      </div>
    </div>
  )
}

export default MapView

