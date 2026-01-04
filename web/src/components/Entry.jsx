import './Entry.css'

function Entry({ onNavigate }) {
  return (
    <div className="entry-screen">
      <div className="entry-content">
        <h1 className="entry-title">Where2GoNashville</h1>
        <p className="entry-subtitle">Discover Nashville's best events</p>
        
        <div className="entry-buttons">
          <button 
            className="btn-enter"
            onClick={() => onNavigate('onboarding')}
          >
            Enter
          </button>
          
          <button 
            className="btn-login"
            onClick={() => onNavigate('login')}
          >
            Login
          </button>
          
          <button 
            className="btn-register"
            onClick={() => onNavigate('register')}
          >
            Register
          </button>
        </div>
      </div>
    </div>
  )
}

export default Entry

