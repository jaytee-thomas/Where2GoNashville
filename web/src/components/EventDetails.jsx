import './EventDetails.css'

function EventDetails({ onNavigate }) {
  return (
    <div className="details-screen">
      <div className="details-header">
        <button className="back-btn" onClick={() => onNavigate('today')}>
          ← Back
        </button>
      </div>

      <div className="event-image">
        <div className="image-placeholder">🎸</div>
      </div>

      <div className="details-content">
        <h1 className="details-title">Live Band at Tootsie's</h1>
        <p className="details-venue">Tootsie's Orchid Lounge • Broadway</p>
        <p className="details-info">Tonight • 21+ • No cover</p>

        <div className="action-buttons">
          <button className="btn-add">Add to My Night</button>
          <button className="btn-share">Share</button>
        </div>

        <div className="details-description">
          <h3>About This Event</h3>
          <p>Experience authentic Nashville country music at the legendary Tootsie's Orchid Lounge. Live bands perform classic country hits and original songs every night on Broadway.</p>
          
          <h3>What to Expect</h3>
          <p>• Live country band performances</p>
          <p>• Full bar with signature cocktails</p>
          <p>• Standing room and bar seating</p>
          <p>• Famous purple interior</p>
        </div>
      </div>
    </div>
  )
}

export default EventDetails

