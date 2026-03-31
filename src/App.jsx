import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Greeting from './components/Greeting'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicePage from './pages/ServicePage'
import TeamPage from './pages/TeamPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      {/* Navbar tampil di SEMUA halaman */}
      <Navbar />

      {/* Hanya konten halaman yang berganti */}
      <Routes>
        <Route path="/"         element={<HomePage />} />
        <Route path="/about"    element={<AboutPage />} />
        <Route path="/services" element={<ServicePage />} />
        <Route path="/team"     element={<TeamPage />} />
        <Route path="/contact"  element={<ContactPage />} />
        <Route path="*"         element={<NotFoundPage />} />
      </Routes>

      {/* Footer tampil di SEMUA halaman */}
      <Footer />
    </BrowserRouter>
  )
}