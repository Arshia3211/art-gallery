import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
import ArtworkModal from './components/ArtworkModal.jsx'
import useLenis from './hooks/useLenis.js'

export default function App() {
  const [loading, setLoading] = useState(true)
  useLenis()

  return (
    <>
      <LoadingScreen onComplete={() => setLoading(false)} />
      {!loading && (
        <>
          <CustomCursor />
          <Navbar />
          <main className="relative bg-void-950">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <ArtworkModal />
        </>
      )}
    </>
  )
}
