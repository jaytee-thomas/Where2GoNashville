import './Register.css'

function Register({ onNavigate }) {
  return (
    <div className="register-screen">
      <div className="register-header">
        <button className="back-btn" onClick={() => onNavigate('entry')}>
          ← Back
        </button>
      </div>
      
      <div className="register-content">
        <h1 className="register-title">Register</h1>
        <p className="register-subtitle">Create your account to get started</p>
        
        <form className="register-form">
          <div className="form-group">
            <label className="form-label">Name</label>
            <input 
              type="text" 
              className="form-input"
              placeholder="Enter your name"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Email</label>
            <input 
              type="email" 
              className="form-input"
              placeholder="Enter your email"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-input"
              placeholder="Create a password"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input 
              type="password" 
              className="form-input"
              placeholder="Confirm your password"
            />
          </div>
          
          <button 
            type="button"
            className="btn-submit"
            onClick={() => onNavigate('onboarding')}
          >
            Register
          </button>
        </form>
      </div>
    </div>
  )
}

export default Register

