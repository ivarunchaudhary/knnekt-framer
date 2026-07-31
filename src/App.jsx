import { BrowserRouter, Routes, Route } from 'react-router-dom'
import useLenis from './hooks/useLenis.js'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import ReadinessScore from './pages/ReadinessScore.jsx'

export default function App() {
  useLenis()
  return (
    <BrowserRouter
      // Opt in early to the v7 behaviours so the console stays clean. Both
      // are no-ops for a single static route, and adopting them now means
      // the v7 upgrade is not a behaviour change.
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/readiness-score" element={<ReadinessScore />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
