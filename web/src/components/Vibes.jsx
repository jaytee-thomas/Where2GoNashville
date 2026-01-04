import './Vibes.css'

function Vibes({ onNavigate }) {
  const vibes = [
    { emoji: "🎸", label: "Live Music" },
    { emoji: "🍸", label: "Rooftop & Lounge" },
    { emoji: "🕺", label: "Party Mode" },
    { emoji: "🥂", label: "Date Night" },
    { emoji: "🧡", label: "Bachelorette" },
    { emoji: "🍔", label: "Foodie" }
  ]

  return (
    <div className="vibes-screen">
      <div className="header">
        <h1 className="header-title">Choose Your Vibe</h1>
      </div>
      
      <div className="vibes-grid">
        {vibes.map((vibe, index) => (
          <div key={index} className="vibe-card" onClick={() => onNavigate('today')}>
            <span className="vibe-emoji">{vibe.emoji}</span>
            <span className="vibe-label">{vibe.label}</span>
          </div>
        ))}
      </div>

      <div className="nav-bar">
        <button className="nav-btn" onClick={() => onNavigate('home')}>Home</button>
        <button className="nav-btn" onClick={() => onNavigate('today')}>Today</button>
        <button className="nav-btn" onClick={() => onNavigate('map')}>Map</button>
        <button className="nav-btn active" onClick={() => onNavigate('vibes')}>Vibes</button>
      </div>
    </div>
  )
}

export default Vibes

