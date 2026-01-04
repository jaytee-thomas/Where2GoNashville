import { useState, useEffect } from 'react'
import Splash from './components/Splash'
import Entry from './components/Entry'
import Login from './components/Login'
import Register from './components/Register'
import Onboarding from './components/Onboarding'
import Home from './components/Home'
import TodayFeed from './components/TodayFeed'
import MapView from './components/MapView'
import Vibes from './components/Vibes'
import EventDetails from './components/EventDetails'
import './App.css'

function App() {
  const [currentScreen, setCurrentScreen] = useState('splash')

  // Auto-transition from splash to entry after 2 seconds
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('entry')
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [currentScreen])

  return (
    <div className="app-container">
      {currentScreen === 'splash' && <Splash />}
      {currentScreen === 'entry' && <Entry onNavigate={setCurrentScreen} />}
      {currentScreen === 'login' && <Login onNavigate={setCurrentScreen} />}
      {currentScreen === 'register' && <Register onNavigate={setCurrentScreen} />}
      {currentScreen === 'onboarding' && <Onboarding onNext={() => setCurrentScreen('home')} />}
      {currentScreen === 'home' && <Home onNavigate={setCurrentScreen} />}
      {currentScreen === 'today' && <TodayFeed onNavigate={setCurrentScreen} />}
      {currentScreen === 'map' && <MapView onNavigate={setCurrentScreen} />}
      {currentScreen === 'vibes' && <Vibes onNavigate={setCurrentScreen} />}
      {currentScreen === 'details' && <EventDetails onNavigate={setCurrentScreen} />}
    </div>
  )
}

export default App

