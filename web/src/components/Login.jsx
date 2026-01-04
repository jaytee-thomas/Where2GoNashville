import './Login.css'

function Login({ onNavigate }) {
  return (
    <div className="login-screen">
      <div className="login-header">
        <button className="back-btn" onClick={() => onNavigate('entry')}>
          ← Back
        </button>
      </div>
      
      <div className="login-content">
        <h1 className="login-title">Login</h1>
        <p className="login-subtitle">Welcome back to Where2GoNashville</p>
        
        <form className="login-form">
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
              placeholder="Enter your password"
            />
          </div>
          
          <button 
            type="button"
            className="btn-submit"
            onClick={() => onNavigate('home')}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login

