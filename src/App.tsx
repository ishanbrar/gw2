import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import WhatIsSikhi from './pages/WhatIsSikhi'
import SikhHistoryMuseum from './pages/SikhHistoryMuseum'
import VisitorsGuide from './pages/VisitorsGuide'
import CampSignup from './pages/CampSignup'
import Contact from './pages/Contact'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    const timer = setTimeout(() => { setIsLoading(false) }, 2000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) { return <LoadingScreen /> }

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-custom">
        <Header />
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/why" element={<WhatIsSikhi />} />
            <Route path="/museum" element={<SikhHistoryMuseum />} />
            <Route path="/how" element={<VisitorsGuide />} />
            <Route path="/camp" element={<CampSignup />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}
export default App
