import './Home.css'

function Home({ onNavigate }) {
  return (
    <div className="home-screen">
      <div className="home-header">
        <h1 className="home-title">Where2GoNashville</h1>
        <p className="home-subtitle">Discover Nashville's best events</p>
      </div>
      
      <div className="home-content">
        <div className="quick-actions">
          <button 
            className="action-card primary"
            onClick={() => onNavigate('today')}
          >
            <span className="action-emoji">📅</span>
            <span className="action-label">Today's Events</span>
          </button>
          
          <button 
            className="action-card"
            onClick={() => onNavigate('map')}
          >
            <span className="action-emoji">🗺️</span>
            <span className="action-label">Map View</span>
          </button>
          
          <button 
            className="action-card"
            onClick={() => onNavigate('vibes')}
          >
            <span className="action-emoji">🎭</span>
            <span className="action-label">Find Your Vibe</span>
          </button>
        </div>

        <div className="featured-section">
          <h2 className="section-title">Featured Tonight</h2>
          <div 
            className="featured-card"
            onClick={() => onNavigate('details')}
          >
            <div className="featured-emoji">🎸</div>
            <div className="featured-info">
              <h3 className="featured-title">Live Band at Tootsie's</h3>
              <p className="featured-venue">Tootsie's Orchid Lounge</p>
              <p className="featured-time">9pm – 1am • Broadway</p>
            </div>
          </div>
        </div>
      </div>

      <div className="nav-bar">
        <button className="nav-btn active" onClick={() => onNavigate('home')}>Home</button>
        <button className="nav-btn" onClick={() => onNavigate('today')}>Today</button>
        <button className="nav-btn" onClick={() => onNavigate('map')}>Map</button>
        <button className="nav-btn" onClick={() => onNavigate('vibes')}>Vibes</button>
      </div>
    </div>
  )
}

export default Home

