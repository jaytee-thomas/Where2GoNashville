import './Onboarding.css'

function Onboarding({ onNext }) {
  return (
    <div className="onboarding-screen">
      <h1 className="onboarding-title">How are you exploring tonight?</h1>
      <p className="onboarding-subtitle">Personalize your Nashville experience.</p>
      
      <div className="button-group">
        <button className="btn-primary" onClick={onNext}>
          I'm Local
        </button>
        <button className="btn-secondary" onClick={onNext}>
          I'm Visiting
        </button>
      </div>
    </div>
  )
}

export default Onboarding

