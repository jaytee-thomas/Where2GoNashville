import './TodayFeed.css'

function TodayFeed({ onNavigate }) {
  const events = [
    {
      title: "Live Band at Tootsie's",
      venue: "Tootsie's Orchid Lounge",
      neighborhood: "Broadway",
      time: "9pm – 1am",
      details: "21+ • No cover"
    },
    {
      title: "Rooftop DJ Night",
      venue: "The Gulch Roof",
      neighborhood: "Gulch",
      time: "8pm – 12am",
      details: "$10 • 21+"
    }
  ]

  return (
    <div className="today-screen">
      <div className="header">
        <h1 className="header-title">Tonight in Nashville</h1>
      </div>
      
      <div className="tabs">
        <button className="tab active">Now</button>
        <button className="tab">Tonight</button>
        <button className="tab">This Weekend</button>
      </div>

      <div className="events-list">
        {events.map((event, index) => (
          <div 
            key={index} 
            className="event-card"
            onClick={() => onNavigate('details')}
          >
            <h3 className="event-title">{event.title}</h3>
            <p className="event-venue">{event.venue} • {event.neighborhood}</p>
            <p className="event-details">{event.time} • {event.details}</p>
          </div>
        ))}
      </div>

      <div className="nav-bar">
        <button className="nav-btn" onClick={() => onNavigate('home')}>Home</button>
        <button className="nav-btn active" onClick={() => onNavigate('today')}>Today</button>
        <button className="nav-btn" onClick={() => onNavigate('map')}>Map</button>
        <button className="nav-btn" onClick={() => onNavigate('vibes')}>Vibes</button>
      </div>
    </div>
  )
}

export default TodayFeed

